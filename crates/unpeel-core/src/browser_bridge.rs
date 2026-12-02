//! Browser bridge: lets the Agentation overlay that the project browser
//! injects into every page (`clients/browser-overlay`) list the user's open
//! Sessions and paste feedback into the one they pick.
//!
//! - The machine `unpeel serve` supervisor serves it on loopback
//!   (`crates/unpeel-serve/src/browser_bridge_listener.rs`), so one endpoint
//!   covers every local workspace and survives worker restarts.
//! - `~/.unpeel/browser/bridge.json` (0600) holds `{port, token}`. The port
//!   and token are reused across supervisor restarts so an already-open
//!   browser keeps working.
//! - The project browser bakes `{port, token, projectId, projectName, home}`
//!   into its page init script; the overlay keeps the token in a closure.
//! - A send is a user action from the browser: it is pasted (bracketed
//!   paste, never Enter), the same as the user pasting into that terminal.
//! - Images pasted or dropped into a comment upload to
//!   `/browser-bridge/image` and are staged under
//!   `~/.unpeel/browser/agentation-images/` (pruned after
//!   [`STAGED_IMAGE_TTL`]). A send names the staged ids it uses; each one is
//!   copied into the target Session's gallery (`artifacts/uploads/`, removed
//!   with the Session) and its `{{unpeel-image:<id>}}` placeholder becomes
//!   that absolute path.

use std::collections::HashMap;
use std::io::{BufRead, BufReader, Write};
use std::os::unix::net::UnixStream;
use std::path::{Path, PathBuf};
use std::time::{Duration, SystemTime};

use serde::{Deserialize, Serialize};
use serde_json::{json, Value};

use crate::app_paths;
use crate::session_host::{HostedSessionManifest, HostedSessionState, SessionHostCommand};
use crate::session_input;

/// First choice for the bridge port (any free port is used when taken).
pub const PREFERRED_PORT: u16 = 47_801;
/// Largest feedback text a send accepts (Agentation output is a few KB).
pub const MAX_TEXT_BYTES: usize = 256 * 1024;
/// Largest image one comment attachment may be.
pub const MAX_IMAGE_BYTES: usize = 20 * 1024 * 1024;
/// Largest header line before an image's bytes (`{"token":…}`).
pub const MAX_IMAGE_HEADER_BYTES: usize = 16 * 1024;
/// Most images one send may resolve.
pub const MAX_IMAGES_PER_SEND: usize = 64;
/// Staged images nobody sent are removed after this long. Comments live in
/// the page's localStorage, so this is generous.
pub const STAGED_IMAGE_TTL: Duration = Duration::from_secs(30 * 24 * 60 * 60);
/// What a placeholder becomes when its image is gone.
pub const MISSING_IMAGE_TEXT: &str = "(image no longer available)";
/// The overlay bundle, built by `clients/browser-overlay` (`npm run build`).
pub const OVERLAY_BUNDLE: &str = include_str!("../assets/browser/agentation-overlay.js");

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct BridgeConfig {
    pub port: u16,
    pub token: String,
}

pub fn config_path() -> PathBuf {
    app_paths::real_unpeel_home()
        .join("browser")
        .join("bridge.json")
}

pub fn read_config() -> Option<BridgeConfig> {
    let text = std::fs::read_to_string(config_path()).ok()?;
    let config: BridgeConfig = serde_json::from_str(&text).ok()?;
    (config.port != 0 && config.token.len() >= 32).then_some(config)
}

pub fn write_config(config: &BridgeConfig) -> std::io::Result<()> {
    use std::os::unix::fs::OpenOptionsExt;
    let path = config_path();
    if let Some(parent) = path.parent() {
        std::fs::create_dir_all(parent)?;
    }
    let tmp = path.with_extension(format!("json.{}.tmp", std::process::id()));
    let mut file = std::fs::OpenOptions::new()
        .write(true)
        .create(true)
        .truncate(true)
        .mode(0o600)
        .open(&tmp)?;
    file.write_all(serde_json::to_string(config)?.as_bytes())?;
    file.sync_all()?;
    std::fs::rename(&tmp, &path)
}

pub fn new_token() -> String {
    format!(
        "{}{}",
        uuid::Uuid::new_v4().simple(),
        uuid::Uuid::new_v4().simple()
    )
}

/// Constant-time token comparison.
fn token_matches(expected: &str, given: &str) -> bool {
    expected.len() == given.len()
        && expected
            .bytes()
            .zip(given.bytes())
            .fold(0u8, |acc, (a, b)| acc | (a ^ b))
            == 0
}

// MARK: - Workspaces and sessions

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct WorkspaceHome {
    pub name: String,
    pub home: PathBuf,
}

/// The machine home plus every registered workspace home.
pub fn workspace_homes() -> Vec<WorkspaceHome> {
    let real = app_paths::real_unpeel_home();
    let mut homes = vec![WorkspaceHome {
        name: crate::host_name::machine_display_name(),
        home: real.clone(),
    }];
    for record in app_paths::read_workspace_registry(&real) {
        if homes
            .iter()
            .any(|known| same_path(&known.home, &record.home))
        {
            continue;
        }
        homes.push(WorkspaceHome {
            name: record.name,
            home: record.home,
        });
    }
    homes
}

fn same_path(a: &Path, b: &Path) -> bool {
    let canon = |p: &Path| std::fs::canonicalize(p).unwrap_or_else(|_| p.to_path_buf());
    canon(a) == canon(b)
}

fn valid_session_id(id: &str) -> bool {
    !id.is_empty()
        && id.len() <= 128
        && id
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || b == b'-' || b == b'_')
}

/// Same rule as `session_host::socket_path`, for an explicit home.
fn socket_path_at(home: &Path, session_id: &str) -> PathBuf {
    let preferred = home
        .join("app-sessions")
        .join(session_id)
        .join("session.sock");
    if preferred.as_os_str().len() <= 100 {
        return preferred;
    }
    let uid = unsafe { libc::getuid() };
    PathBuf::from("/tmp")
        .join(format!("unpeel-{uid}"))
        .join(format!("{session_id}.sock"))
}

fn process_alive(pid: u32) -> bool {
    pid > 0 && unsafe { libc::kill(pid as libc::pid_t, 0) } == 0
}

#[derive(Debug, Clone, Default)]
struct ProjectInfo {
    id: String,
    name: String,
    parent: Option<String>,
    /// Folder color id (`sky`, `teal`, …) from `project_colors`.
    color: Option<String>,
}

fn projects_at(home: &Path) -> Vec<ProjectInfo> {
    let Ok(text) = std::fs::read_to_string(home.join("app-state.json")) else {
        return Vec::new();
    };
    let Ok(state) = serde_json::from_str::<Value>(&text) else {
        return Vec::new();
    };
    let colors = state.get("project_colors").and_then(Value::as_object);
    state
        .get("projects")
        .and_then(Value::as_array)
        .map(|projects| {
            projects
                .iter()
                .filter_map(|p| {
                    Some(ProjectInfo {
                        id: p.get("id")?.as_str()?.to_owned(),
                        name: p
                            .get("name")
                            .and_then(Value::as_str)
                            .unwrap_or("")
                            .to_owned(),
                        parent: p
                            .get("parent_project_id")
                            .and_then(Value::as_str)
                            .filter(|s| !s.is_empty())
                            .map(str::to_owned),
                        color: p
                            .get("id")
                            .and_then(Value::as_str)
                            .and_then(|id| colors?.get(id)?.as_str())
                            .map(str::to_owned),
                    })
                })
                .collect()
        })
        .unwrap_or_default()
}

fn root_project<'a>(projects: &'a [ProjectInfo], id: &str) -> Option<&'a ProjectInfo> {
    let mut current = projects.iter().find(|p| p.id == id)?;
    for _ in 0..16 {
        match current
            .parent
            .as_deref()
            .and_then(|parent| projects.iter().find(|p| p.id == parent))
        {
            Some(parent) => current = parent,
            None => break,
        }
    }
    Some(current)
}

/// One open (running) Session, as the overlay's picker shows it.
#[derive(Debug, Clone, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct OpenSession {
    pub id: String,
    pub title: String,
    pub project: String,
    pub workspace: String,
    pub home: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub agent: Option<String>,
    /// The project's folder color id (its own, else its root's).
    #[serde(skip_serializing_if = "Option::is_none")]
    pub color: Option<String>,
    pub in_this_project: bool,
    /// Last activity (newest of the output journal and manifest writes).
    #[serde(skip)]
    pub last_active: SystemTime,
}

/// The name the sidebar shows: the shared rename marker (`title.json`, which
/// the Mac app also migrates its older renames into) wins over the manifest
/// label, like the Host's session summary.
fn title_for(manifest: &HostedSessionManifest, session_dir: &Path) -> String {
    let renamed = std::fs::read(session_dir.join("title.json"))
        .ok()
        .and_then(|raw| serde_json::from_slice::<Value>(&raw).ok())
        .and_then(|v| v.get("title")?.as_str().map(|t| t.trim().to_owned()))
        .filter(|t| !t.is_empty());
    if let Some(title) = renamed {
        return title;
    }
    let label = manifest.session.label.trim();
    if !label.is_empty() {
        return label.to_owned();
    }
    let command = manifest.session.command.trim();
    if !command.is_empty() {
        return command
            .split_whitespace()
            .next()
            .unwrap_or(command)
            .to_owned();
    }
    manifest.session.id.chars().take(8).collect()
}

/// Running Sessions in one home. `browser_root` is the browser's own root
/// project id when `home` is the browser's workspace.
fn open_sessions_at(
    workspace: &WorkspaceHome,
    browser_root: Option<&str>,
    fallback_colors: &HashMap<String, String>,
) -> Vec<OpenSession> {
    let projects = projects_at(&workspace.home);
    let color_of = |project: &ProjectInfo| {
        project
            .color
            .clone()
            .or_else(|| fallback_colors.get(&project.id).cloned())
    };
    let Ok(entries) = std::fs::read_dir(workspace.home.join("app-sessions")) else {
        return Vec::new();
    };
    let mut sessions = Vec::new();
    for entry in entries.flatten() {
        let Ok(text) = std::fs::read_to_string(entry.path().join("manifest.json")) else {
            continue;
        };
        let Ok(manifest) = serde_json::from_str::<HostedSessionManifest>(&text) else {
            continue;
        };
        if manifest.state != HostedSessionState::Running || !valid_session_id(&manifest.session.id)
        {
            continue;
        }
        let alive = manifest
            .pid
            .or(manifest.host_pid)
            .is_some_and(process_alive);
        if !alive {
            continue;
        }
        let root = root_project(&projects, &manifest.session.project_id);
        let in_this_project = match (browser_root, root) {
            (Some(browser_root), Some(root)) => root.id == browser_root,
            _ => false,
        };
        let own = projects
            .iter()
            .find(|p| p.id == manifest.session.project_id);
        let color = own.and_then(color_of).or_else(|| root.and_then(color_of));
        sessions.push(OpenSession {
            color,
            id: manifest.session.id.clone(),
            title: title_for(&manifest, &entry.path()),
            project: projects
                .iter()
                .find(|p| p.id == manifest.session.project_id)
                .map(|p| p.name.clone())
                .unwrap_or_default(),
            workspace: workspace.name.clone(),
            home: workspace.home.to_string_lossy().into_owned(),
            agent: crate::session_host::active_runtime_id(&manifest).map(str::to_owned),
            in_this_project,
            last_active: last_active(&entry.path()),
        });
    }
    sessions
}

/// When a Session last did something: output appends to `output.bin`;
/// state changes rewrite `manifest.json`.
fn last_active(dir: &Path) -> SystemTime {
    ["output.bin", "manifest.json"]
        .iter()
        .filter_map(|name| {
            std::fs::metadata(dir.join(name))
                .and_then(|m| m.modified())
                .ok()
        })
        .max()
        .unwrap_or(SystemTime::UNIX_EPOCH)
}

/// Every open Session across all local workspaces, most recently active first.
///
/// `machine_colors` are the Mac app's folder colors for the machine home
/// (they live in its UserDefaults, which the Host reads; scoped workspaces
/// keep theirs in `app-state.json`).
pub fn open_sessions(
    browser_home: Option<&Path>,
    browser_project: Option<&str>,
    machine_colors: &HashMap<String, String>,
) -> Vec<OpenSession> {
    let machine_home = crate::app_paths::real_unpeel_home();
    let none = HashMap::new();
    let mut all = Vec::new();
    for workspace in workspace_homes() {
        let is_browser_home = browser_home.is_some_and(|home| same_path(home, &workspace.home));
        let root = if is_browser_home {
            browser_project
        } else {
            None
        };
        let fallback = if same_path(&workspace.home, &machine_home) {
            machine_colors
        } else {
            &none
        };
        all.extend(open_sessions_at(&workspace, root, fallback));
    }
    all.sort_by_key(|s| std::cmp::Reverse(s.last_active));
    all
}

/// Paste `text` into a running Session in `home` and submit it.
pub fn paste(home: &Path, session_id: &str, text: &str) -> Result<(), String> {
    if !valid_session_id(session_id) {
        return Err("invalid session".into());
    }
    if !known_workspace(home) {
        return Err("unknown workspace".into());
    }
    let sanitized = session_input::sanitize_paste_text(text);
    if sanitized.trim().is_empty() {
        return Err("nothing to send".into());
    }
    let socket = socket_path_at(home, session_id);
    write_session(&socket, &session_input::encode_bracketed_paste(&sanitized))?;
    // Submit like `deliver_prompt`: let the TUI settle the paste, press
    // Enter, then once more in case the first was absorbed by the paste.
    let settle = if session_input::looks_like_it_contains_a_path(&sanitized) {
        session_input::TEXT_SETTLE_DELAY_PATH_MS
    } else {
        session_input::TEXT_SETTLE_DELAY_MS
    };
    std::thread::sleep(Duration::from_millis(settle));
    write_session(&socket, "\r")?;
    std::thread::sleep(Duration::from_millis(
        session_input::ENTER_FOLLOWUP_DELAY_MS,
    ));
    write_session(&socket, "\r")
}

fn known_workspace(home: &Path) -> bool {
    workspace_homes().iter().any(|w| same_path(&w.home, home))
}

/// One `Write` over a Session's control socket (path built for its own home).
fn write_session(socket: &Path, data: &str) -> Result<(), String> {
    let command = SessionHostCommand::Write {
        data: data.to_owned(),
        write_id: None,
    };
    let line = serde_json::to_string(&command).map_err(|e| e.to_string())?;
    let mut stream =
        UnixStream::connect(socket).map_err(|_| "that session isn't running anymore".to_owned())?;
    let timeout = Some(Duration::from_secs(3));
    let _ = stream.set_read_timeout(timeout);
    let _ = stream.set_write_timeout(timeout);
    stream
        .write_all(format!("{line}\n").as_bytes())
        .map_err(|e| format!("send failed: {e}"))?;
    let mut reply = String::new();
    BufReader::new(&stream)
        .read_line(&mut reply)
        .map_err(|e| format!("no reply from session: {e}"))?;
    let reply: Value = serde_json::from_str(reply.trim()).unwrap_or(Value::Null);
    if reply.get("ok").and_then(Value::as_bool) == Some(true) {
        Ok(())
    } else {
        Err(reply
            .get("error")
            .and_then(Value::as_str)
            .unwrap_or("the session refused the message")
            .to_owned())
    }
}

// MARK: - Comment images

/// The upload route: one header line (`{"token":"…"}`), `\n`, then the raw
/// image bytes, so a 20 MB screenshot isn't inflated by base64.
pub const IMAGE_ROUTE: &str = "/browser-bridge/image";
/// Written by the overlay where a send's image path goes.
pub const IMAGE_PLACEHOLDER: &str = "{{unpeel-image:";

pub fn image_staging_dir() -> PathBuf {
    app_paths::real_unpeel_home()
        .join("browser")
        .join("agentation-images")
}

/// PNG, JPEG, GIF or WebP, by magic bytes (never the page's claimed type).
pub fn image_kind(bytes: &[u8]) -> Option<(&'static str, &'static str)> {
    if bytes.starts_with(&[0x89, b'P', b'N', b'G', 0x0d, 0x0a, 0x1a, 0x0a]) {
        Some(("png", "image/png"))
    } else if bytes.starts_with(&[0xff, 0xd8, 0xff]) {
        Some(("jpg", "image/jpeg"))
    } else if bytes.starts_with(b"GIF87a") || bytes.starts_with(b"GIF89a") {
        Some(("gif", "image/gif"))
    } else if bytes.len() >= 12 && bytes.starts_with(b"RIFF") && &bytes[8..12] == b"WEBP" {
        Some(("webp", "image/webp"))
    } else {
        None
    }
}

const IMAGE_EXTENSIONS: [&str; 4] = ["png", "jpg", "gif", "webp"];
const STAGED_PREFIX: &str = "agentation-";

fn valid_image_id(id: &str) -> bool {
    id.len() == 32
        && id
            .bytes()
            .all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b))
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct StagedImage {
    pub id: String,
    pub path: PathBuf,
    pub content_type: &'static str,
    pub size: usize,
}

/// Validate and stage one image in `dir` (0600, atomic). Errors carry the
/// HTTP status to answer with.
pub fn stage_image_at(dir: &Path, bytes: &[u8]) -> Result<StagedImage, (u16, String)> {
    if bytes.is_empty() {
        return Err((400, "the image is empty".into()));
    }
    if bytes.len() > MAX_IMAGE_BYTES {
        return Err((413, "images can be up to 20 MB".into()));
    }
    let Some((extension, content_type)) = image_kind(bytes) else {
        return Err((
            415,
            "only PNG, JPEG, GIF and WebP images can be attached".into(),
        ));
    };
    prune_staged_images(dir, SystemTime::now());
    std::fs::create_dir_all(dir).map_err(|e| (500, format!("could not save the image: {e}")))?;
    let id = uuid::Uuid::new_v4().simple().to_string();
    let path = dir.join(format!("{STAGED_PREFIX}{id}.{extension}"));
    write_private(&path, bytes).map_err(|e| (500, format!("could not save the image: {e}")))?;
    Ok(StagedImage {
        id,
        path,
        content_type,
        size: bytes.len(),
    })
}

fn write_private(path: &Path, bytes: &[u8]) -> std::io::Result<()> {
    use std::os::unix::fs::OpenOptionsExt;
    let tmp = path.with_extension(format!("{}.tmp", std::process::id()));
    let mut file = std::fs::OpenOptions::new()
        .write(true)
        .create(true)
        .truncate(true)
        .mode(0o600)
        .open(&tmp)?;
    file.write_all(bytes)?;
    file.sync_all()?;
    std::fs::rename(&tmp, path)
}

/// Remove staged images older than [`STAGED_IMAGE_TTL`]. Only names this
/// module writes are touched.
pub fn prune_staged_images(dir: &Path, now: SystemTime) -> usize {
    let Ok(entries) = std::fs::read_dir(dir) else {
        return 0;
    };
    let mut removed = 0;
    for entry in entries.flatten() {
        let name = entry.file_name();
        let Some(name) = name.to_str() else { continue };
        if !name.starts_with(STAGED_PREFIX) {
            continue;
        }
        let Ok(metadata) = entry.metadata() else {
            continue;
        };
        let old = metadata
            .modified()
            .ok()
            .and_then(|modified| now.duration_since(modified).ok())
            .is_some_and(|age| age > STAGED_IMAGE_TTL);
        if metadata.is_file() && old && std::fs::remove_file(entry.path()).is_ok() {
            removed += 1;
        }
    }
    removed
}

fn staged_image(dir: &Path, id: &str) -> Option<PathBuf> {
    if !valid_image_id(id) {
        return None;
    }
    IMAGE_EXTENSIONS
        .iter()
        .map(|extension| dir.join(format!("{STAGED_PREFIX}{id}.{extension}")))
        .find(|path| path.is_file())
}

/// Copy each staged image `ids` names into the Session's gallery
/// (`<sessions_root>/<session_id>/artifacts/uploads/`) and replace its
/// `{{unpeel-image:<id>}}` placeholders with the absolute path. Anything
/// that can't be resolved becomes [`MISSING_IMAGE_TEXT`].
pub fn attach_images(
    text: &str,
    ids: &[&str],
    staging: &Path,
    sessions_root: &Path,
    session_id: &str,
) -> String {
    let mut resolved: HashMap<&str, String> = HashMap::new();
    for id in ids {
        if resolved.contains_key(id) {
            continue;
        }
        let Some(source) = staged_image(staging, id) else {
            continue;
        };
        match crate::session_artifacts::publish_local_image_named_at(
            sessions_root,
            session_id,
            &source,
            Some("comment-image"),
        ) {
            Ok(published) => {
                let path = std::path::absolute(&published.path).unwrap_or(published.path);
                resolved.insert(id, quote_path(&path.to_string_lossy()));
            }
            Err(error) => log::warn!("browser bridge: image {id} not attached: {error}"),
        }
    }
    replace_image_placeholders(text, |id| resolved.get(id).cloned())
}

/// A path as one unambiguous word: bare when it is plain, otherwise in
/// double quotes (a workspace home may contain spaces).
fn quote_path(path: &str) -> String {
    if path
        .chars()
        .any(|c| c.is_whitespace() || c == '"' || c == '\\')
    {
        format!("\"{}\"", path.replace('\\', "\\\\").replace('"', "\\\""))
    } else {
        path.to_owned()
    }
}

fn replace_image_placeholders(text: &str, resolve: impl Fn(&str) -> Option<String>) -> String {
    let mut out = String::with_capacity(text.len());
    let mut rest = text;
    while let Some(start) = rest.find(IMAGE_PLACEHOLDER) {
        out.push_str(&rest[..start]);
        let after = &rest[start + IMAGE_PLACEHOLDER.len()..];
        match after.find("}}") {
            Some(end) if end <= 64 => {
                let id = &after[..end];
                out.push_str(&resolve(id).unwrap_or_else(|| MISSING_IMAGE_TEXT.to_owned()));
                rest = &after[end + 2..];
            }
            _ => {
                out.push_str(IMAGE_PLACEHOLDER);
                rest = after;
            }
        }
    }
    out.push_str(rest);
    out
}

/// `/browser-bridge/image`: token line, then the bytes.
pub fn handle_image(body: &[u8], config: &BridgeConfig, staging: &Path) -> (u16, Value) {
    let split = body
        .iter()
        .take(MAX_IMAGE_HEADER_BYTES + 1)
        .position(|byte| *byte == b'\n');
    let (header, bytes) = match split {
        Some(at) => (&body[..at], &body[at + 1..]),
        None => (body, &[][..]),
    };
    let header: Value = serde_json::from_slice(header).unwrap_or(Value::Null);
    let token = header.get("token").and_then(Value::as_str).unwrap_or("");
    if !token_matches(&config.token, token) {
        return (401, json!({ "error": "unauthorized" }));
    }
    match stage_image_at(staging, bytes) {
        Ok(image) => (200, json!({ "image": image })),
        Err((status, error)) => (status, json!({ "error": error })),
    }
}

// MARK: - HTTP handlers (routing lives with the listener)

/// Handle one bridge request body. Returns `(status, json)`.
pub fn handle(
    path: &str,
    body: &[u8],
    config: &BridgeConfig,
    machine_colors: impl FnOnce() -> HashMap<String, String>,
) -> (u16, Value) {
    if path == IMAGE_ROUTE {
        return handle_image(body, config, &image_staging_dir());
    }
    let request: Value = serde_json::from_slice(body).unwrap_or(Value::Null);
    let field = |key: &str| request.get(key).and_then(Value::as_str).unwrap_or("");
    if !token_matches(&config.token, field("token")) {
        return (401, json!({ "error": "unauthorized" }));
    }
    match path {
        "/browser-bridge/sessions" => {
            let home = Some(field("home"))
                .filter(|h| !h.is_empty())
                .map(PathBuf::from);
            let project = Some(field("projectId")).filter(|p| !p.is_empty());
            let sessions = open_sessions(home.as_deref(), project, &machine_colors());
            (200, json!({ "sessions": sessions }))
        }
        "/browser-bridge/send" => {
            let text = field("text");
            if text.len() > MAX_TEXT_BYTES {
                return (413, json!({ "error": "feedback is too long" }));
            }
            let images: Vec<&str> = request
                .get("images")
                .and_then(Value::as_array)
                .map(|ids| ids.iter().filter_map(Value::as_str).collect())
                .unwrap_or_default();
            if images.len() > MAX_IMAGES_PER_SEND {
                return (413, json!({ "error": "too many images" }));
            }
            let home = Path::new(field("home"));
            let session_id = field("sessionId");
            let text = if images.is_empty() && !text.contains(IMAGE_PLACEHOLDER) {
                text.to_owned()
            } else {
                if !valid_session_id(session_id) {
                    return (409, json!({ "error": "invalid session" }));
                }
                if !known_workspace(home) {
                    return (409, json!({ "error": "unknown workspace" }));
                }
                attach_images(
                    text,
                    &images,
                    &image_staging_dir(),
                    &home.join("app-sessions"),
                    session_id,
                )
            };
            match paste(home, session_id, &text) {
                Ok(()) => (200, json!({ "ok": true })),
                Err(error) => (409, json!({ "error": error })),
            }
        }
        _ => (404, json!({ "error": "not found" })),
    }
}

// MARK: - Page init script

/// Opt-out: `UNPEEL_BROWSER_AGENTATION=0`.
pub fn overlay_enabled() -> bool {
    std::env::var("UNPEEL_BROWSER_AGENTATION").map_or(true, |v| v != "0")
}

/// Write the project browser's page init script (bundle wrapped with its
/// bridge config) into `dir` and return its path. None while the bridge
/// has never run or the overlay is disabled.
pub fn write_init_script(dir: &Path, project_id: &str) -> Option<PathBuf> {
    if !overlay_enabled() {
        return None;
    }
    let config = read_config()?;
    let home = app_paths::unpeel_home();
    let projects = projects_at(&home);
    let root = root_project(&projects, project_id);
    let bridge = json!({
        "port": config.port,
        "token": config.token,
        "projectId": root.map(|p| p.id.as_str()).unwrap_or(project_id),
        "projectName": root.map(|p| p.name.as_str()).unwrap_or(""),
        "home": home.to_string_lossy(),
    });
    let script = format!("(function(){{const UNPEEL_BRIDGE={bridge};\n{OVERLAY_BUNDLE}\n}})();\n");
    std::fs::create_dir_all(dir).ok()?;
    let path = dir.join("agentation-init.js");
    let current = std::fs::read_to_string(&path).ok();
    if current.as_deref() != Some(script.as_str()) {
        use std::os::unix::fs::PermissionsExt;
        std::fs::write(&path, &script).ok()?;
        let _ = std::fs::set_permissions(&path, std::fs::Permissions::from_mode(0o600));
    }
    Some(path)
}

/// Chrome flags the overlay needs: let pages reach the loopback bridge
/// without Chrome's per-site "local network access" prompt.
pub const CHROME_ARGS: &str = "--disable-features=LocalNetworkAccessChecks";

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn token_compare_is_exact() {
        assert!(token_matches("abc", "abc"));
        assert!(!token_matches("abc", "abd"));
        assert!(!token_matches("abc", "ab"));
        assert!(!token_matches("abc", ""));
    }

    #[test]
    fn title_prefers_the_shared_rename_marker() {
        let dir = tempfile::tempdir().unwrap();
        let manifest: HostedSessionManifest = serde_json::from_value(json!({
            "session": {"id": "s1", "project_id": "p", "label": "claude",
                        "custom_title": false, "command": "claude", "created_at": 1},
            "cwd": "/tmp", "state": "running"
        }))
        .unwrap();
        assert_eq!(title_for(&manifest, dir.path()), "claude");
        std::fs::write(dir.path().join("title.json"), br#"{"title":"   "}"#).unwrap();
        assert_eq!(title_for(&manifest, dir.path()), "claude");
        std::fs::write(
            dir.path().join("title.json"),
            br#"{"title":"Release notes","updated_at":1}"#,
        )
        .unwrap();
        assert_eq!(title_for(&manifest, dir.path()), "Release notes");
    }

    #[test]
    fn session_ids_reject_paths() {
        assert!(valid_session_id("0a1b-2c_3"));
        for bad in ["", "../x", "a/b", "a b", r"a\b"] {
            assert!(!valid_session_id(bad), "{bad:?}");
        }
    }

    #[test]
    fn socket_path_uses_home_and_short_fallback() {
        let short = socket_path_at(Path::new("/h"), "s1");
        assert_eq!(short, PathBuf::from("/h/app-sessions/s1/session.sock"));
        let deep = "/x".repeat(60);
        let long = socket_path_at(Path::new(&deep), "s1");
        assert!(long.starts_with("/tmp"));
        assert!(long.ends_with("s1.sock"));
    }

    #[test]
    fn unauthorized_requests_are_refused() {
        let config = BridgeConfig {
            port: 1,
            token: "t".repeat(64),
        };
        let (status, _) = handle(
            "/browser-bridge/sessions",
            br#"{"token":"nope"}"#,
            &config,
            HashMap::new,
        );
        assert_eq!(status, 401);
        let (status, _) = handle("/browser-bridge/send", b"not json", &config, HashMap::new);
        assert_eq!(status, 401);
    }

    const PNG: &[u8] = &[0x89, b'P', b'N', b'G', 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13];

    fn image_body(token: &str, bytes: &[u8]) -> Vec<u8> {
        let mut body = format!("{{\"token\":\"{token}\"}}\n").into_bytes();
        body.extend_from_slice(bytes);
        body
    }

    fn config() -> BridgeConfig {
        BridgeConfig {
            port: 1,
            token: "t".repeat(64),
        }
    }

    #[test]
    fn image_route_checks_token_size_and_type() {
        let staging = tempfile::tempdir().unwrap();
        let dir = staging.path().join("images");
        let config = config();

        let (status, _) = handle_image(&image_body("nope", PNG), &config, &dir);
        assert_eq!(status, 401);
        let (status, _) = handle_image(PNG, &config, &dir);
        assert_eq!(status, 401, "no header line is no token");

        let token = config.token.clone();
        let mut huge = PNG.to_vec();
        huge.resize(MAX_IMAGE_BYTES + 1, 0);
        let (status, _) = handle_image(&image_body(&token, &huge), &config, &dir);
        assert_eq!(status, 413);
        // Claimed nothing, sniffed everything: text and SVG are refused.
        for bad in [
            &b"hello there"[..],
            b"<svg xmlns='http://www.w3.org/2000/svg'/>",
            b"RIFF0000AVI ",
        ] {
            let (status, _) = handle_image(&image_body(&token, bad), &config, &dir);
            assert_eq!(status, 415, "{:?}", String::from_utf8_lossy(bad));
        }
        let (status, _) = handle_image(&image_body(&token, b""), &config, &dir);
        assert_eq!(status, 400);
        assert!(!dir.exists() || std::fs::read_dir(&dir).unwrap().next().is_none());

        let (status, json) = handle_image(&image_body(&token, PNG), &config, &dir);
        assert_eq!(status, 200, "{json}");
        let path = PathBuf::from(json["image"]["path"].as_str().unwrap());
        assert!(path.starts_with(&dir));
        assert_eq!(path.extension().unwrap(), "png");
        assert_eq!(std::fs::read(&path).unwrap(), PNG);
        use std::os::unix::fs::PermissionsExt;
        assert_eq!(
            std::fs::metadata(&path).unwrap().permissions().mode() & 0o777,
            0o600
        );
        assert_eq!(json["image"]["contentType"], "image/png");

        for (bytes, ext) in [
            (&[0xff, 0xd8, 0xff, 0xe0][..], "jpg"),
            (b"GIF89a....", "gif"),
            (b"RIFF\0\0\0\0WEBPVP8 ", "webp"),
        ] {
            let image = stage_image_at(&dir, bytes).unwrap();
            assert_eq!(image.path.extension().unwrap(), ext);
        }
    }

    #[test]
    fn the_image_route_refuses_a_bad_token_through_handle() {
        let (status, _) = handle(
            IMAGE_ROUTE,
            &image_body("nope", PNG),
            &config(),
            HashMap::new,
        );
        assert_eq!(status, 401);
    }

    #[test]
    fn paths_with_spaces_are_quoted() {
        assert_eq!(
            quote_path("/Users/a/.unpeel/x.png"),
            "/Users/a/.unpeel/x.png"
        );
        assert_eq!(
            quote_path("/Users/a/My Work/x.png"),
            "\"/Users/a/My Work/x.png\""
        );
        assert_eq!(quote_path("/a/\"q\".png"), "\"/a/\\\"q\\\".png\"");
    }

    #[test]
    fn staged_images_expire_and_only_ours_are_pruned() {
        let staging = tempfile::tempdir().unwrap();
        let image = stage_image_at(staging.path(), PNG).unwrap();
        let other = staging.path().join("keep-me.png");
        std::fs::write(&other, PNG).unwrap();
        let now = SystemTime::now();
        assert_eq!(prune_staged_images(staging.path(), now), 0);
        let later = now + STAGED_IMAGE_TTL + Duration::from_secs(60);
        assert_eq!(prune_staged_images(staging.path(), later), 1);
        assert!(!image.path.exists());
        assert!(other.exists());
    }

    fn fake_session(sessions_root: &Path, id: &str) -> PathBuf {
        let dir = sessions_root.join(id);
        std::fs::create_dir_all(&dir).unwrap();
        std::fs::write(
            dir.join("manifest.json"),
            serde_json::to_vec(&json!({ "session": { "id": id } })).unwrap(),
        )
        .unwrap();
        dir
    }

    #[test]
    fn a_send_carries_paths_in_the_target_session_gallery() {
        let root = tempfile::tempdir().unwrap();
        let staging = root.path().join("staging");
        let sessions = root.path().join("home").join("app-sessions");
        let session_dir = fake_session(&sessions, "s1");
        let one = stage_image_at(&staging, PNG).unwrap();
        let two = stage_image_at(&staging, b"GIF89a....").unwrap();
        let gone = "0".repeat(32);
        let text = format!(
            "Logo is cut off [Image #1] vs [Image #2]\n\
             [Image #1]: {{{{unpeel-image:{}}}}}\n\
             [Image #2]: {{{{unpeel-image:{}}}}}\n\
             [Image #3]: {{{{unpeel-image:{gone}}}}}\n\
             forged {{{{unpeel-image:../../etc/passwd}}}} and {{{{unpeel-image:unterminated",
            one.id, two.id
        );
        let ids = [
            one.id.as_str(),
            two.id.as_str(),
            gone.as_str(),
            "../../etc/passwd",
        ];
        let sent = attach_images(&text, &ids, &staging, &sessions, "s1");

        let uploads = session_dir.join("artifacts").join("uploads");
        let lines: Vec<&str> = sent.lines().collect();
        assert_eq!(lines[0], "Logo is cut off [Image #1] vs [Image #2]");
        let first = PathBuf::from(lines[1].strip_prefix("[Image #1]: ").unwrap());
        let second = PathBuf::from(lines[2].strip_prefix("[Image #2]: ").unwrap());
        for (path, ext) in [(&first, "png"), (&second, "gif")] {
            assert!(path.is_absolute(), "{path:?}");
            assert!(
                path.starts_with(&uploads),
                "{path:?} is in the session gallery"
            );
            assert_eq!(path.extension().unwrap(), ext);
            assert!(path.is_file());
            let name = path.file_name().unwrap().to_str().unwrap();
            assert!(
                name.starts_with("comment-image-") && name.len() < 40,
                "{name}"
            );
        }
        assert_eq!(std::fs::read(&first).unwrap(), PNG);
        assert_eq!(lines[3], format!("[Image #3]: {MISSING_IMAGE_TEXT}"));
        assert_eq!(
            lines[4],
            format!("forged {MISSING_IMAGE_TEXT} and {{{{unpeel-image:unterminated")
        );
        // The staged copy stays for a resend; the session copy goes with
        // the Session (cleanup removes its whole directory).
        assert!(one.path.exists());
        std::fs::remove_dir_all(&session_dir).unwrap();
        assert!(!first.exists() && !second.exists());

        // An unknown session publishes nothing.
        let sent = attach_images(&text, &ids, &staging, &sessions, "missing");
        assert!(sent.contains(&format!("[Image #1]: {MISSING_IMAGE_TEXT}")));
    }

    /// Opt-in: resolve a send the overlay's headless test captured
    /// (`clients/browser-overlay/test/headless.mjs`, `OUT=…`) through the
    /// real Host path, to see the exact text a Session receives.
    #[test]
    fn resolve_a_captured_overlay_send() {
        let Ok(input) = std::env::var("UNPEEL_BRIDGE_RESOLVE_SEND") else {
            return;
        };
        let out = std::env::var("UNPEEL_BRIDGE_RESOLVED_OUT").expect("UNPEEL_BRIDGE_RESOLVED_OUT");
        let sessions = PathBuf::from(
            std::env::var("UNPEEL_BRIDGE_SESSIONS_ROOT").expect("UNPEEL_BRIDGE_SESSIONS_ROOT"),
        );
        let send: Value = serde_json::from_slice(&std::fs::read(input).unwrap()).unwrap();
        let staging = PathBuf::from(send["staging"].as_str().unwrap());
        let ids: Vec<&str> = send["images"]
            .as_array()
            .unwrap()
            .iter()
            .filter_map(Value::as_str)
            .collect();
        fake_session(&sessions, "s1");
        let text = attach_images(
            send["text"].as_str().unwrap(),
            &ids,
            &staging,
            &sessions,
            "s1",
        );
        assert!(!text.contains(IMAGE_PLACEHOLDER), "{text}");
        std::fs::write(out, session_input::sanitize_paste_text(&text)).unwrap();
    }

    #[test]
    fn root_project_walks_parents() {
        let projects = vec![
            ProjectInfo {
                id: "root".into(),
                name: "App".into(),
                parent: None,
                color: None,
            },
            ProjectInfo {
                id: "child".into(),
                name: "wt".into(),
                parent: Some("root".into()),
                color: None,
            },
        ];
        assert_eq!(
            root_project(&projects, "child").map(|p| p.id.as_str()),
            Some("root")
        );
        assert!(root_project(&projects, "missing").is_none());
    }

    #[test]
    fn init_script_wraps_bundle_in_a_closure() {
        // Without a bridge config there is nothing to point the overlay at.
        assert!(OVERLAY_BUNDLE.len() > 1000);
        let wrapped = format!("(function(){{const UNPEEL_BRIDGE={{}};\n{OVERLAY_BUNDLE}\n}})();\n");
        assert!(wrapped.starts_with("(function(){const UNPEEL_BRIDGE="));
    }
}
