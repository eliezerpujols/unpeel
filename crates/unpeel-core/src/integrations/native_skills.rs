//! Unpeel's skills, written into each agent's own skill folder.
//!
//! The `skills` MCP domain serves Unpeel's built-in guidance, but an agent
//! only reaches it after deciding to call Unpeel. Claude, Codex and Gemini
//! each load `SKILL.md` folders from a user skills directory and match them
//! against the task on their own, so the integration also writes Unpeel's
//! skills there: `unpeel-browser` (use the Unpeel browser for web pages) and
//! `unpeel-subagents` (helpers as Unpeel sessions).
//!
//! A runtime opts in by exposing `pub fn user_skills_dir` in its
//! `adapter/setup.rs`. The skills are part of the integration: written by
//! `integrations install`, rewritten by the post-upgrade refresh, removed by
//! [`remove_skills_in`].
//!
//! Ownership is explicit. Each folder Unpeel writes holds a marker file,
//! [`MARKER_FILE`]. A folder with one of these names but no marker is the
//! user's own skill and is never touched; it is reported as a conflict
//! instead. Removal only deletes folders that carry the marker.

use serde::{Deserialize, Serialize};
use std::fs;
use std::path::{Path, PathBuf};

/// Marker file inside every skill folder Unpeel owns.
pub const MARKER_FILE: &str = ".unpeel-skill.json";

const MARKER_OWNER: &str = "unpeel";

pub struct NativeSkill {
    /// Folder name and frontmatter `name`.
    pub name: &'static str,
    /// Frontmatter `description`: what the agent matches the task against.
    /// Kept under 500 characters, the tightest limit among the runtimes.
    pub description: &'static str,
    pub body: &'static str,
}

/// Every skill Unpeel installs, in order.
pub const NATIVE_SKILLS: &[NativeSkill] = &[
    NativeSkill {
        name: "unpeel-browser",
        description: "Use inside an Unpeel session (UNPEEL_SESSION_ID is set) whenever you \
open, show, preview or check a web page, site, localhost URL or dev server, take a page \
screenshot, click through or test a UI in a browser, or handle Agentation comments. Use the \
Unpeel `browser` MCP tool, never Claude in Chrome, a built-in browser, Playwright, `open` or \
Codex's browser plugin. Outside Unpeel, ignore this skill.",
        body: include_str!("../../skills/browser.md"),
    },
    NativeSkill {
        name: "unpeel-subagents",
        description: "Use inside an Unpeel session (UNPEEL_SESSION_ID is set) when the user \
asks to spin up sub-agents or helper agents, parallelize work across agents, or have another \
agent review something: start each helper as its own Unpeel session the user can watch, send \
it the task, wait for it and read the result. Outside Unpeel, ignore this skill.",
        body: include_str!("../../skills/subagents.md"),
    },
];

/// The full `SKILL.md` for one skill.
pub fn render_skill_md(skill: &NativeSkill) -> String {
    format!(
        "---\nname: {}\ndescription: {}\n---\n\n<!-- Managed by Unpeel. Rewritten when Unpeel updates; \
edits here are lost. -->\n\n{}",
        skill.name,
        yaml_double_quoted(skill.description),
        skill.body
    )
}

fn yaml_double_quoted(value: &str) -> String {
    format!("\"{}\"", value.replace('\\', "\\\\").replace('"', "\\\""))
}

#[derive(Debug, Clone, Serialize, Deserialize)]
struct Marker {
    owner: String,
    skill: String,
    #[serde(default)]
    unpeel_version: String,
}

fn marker_for(skill: &str) -> String {
    let marker = Marker {
        owner: MARKER_OWNER.into(),
        skill: skill.into(),
        unpeel_version: env!("CARGO_PKG_VERSION").into(),
    };
    format!(
        "{}\n",
        serde_json::to_string_pretty(&marker).unwrap_or_default()
    )
}

/// Whether `folder` is a skill folder Unpeel wrote.
pub fn is_unpeel_owned(folder: &Path) -> bool {
    let Ok(raw) = fs::read_to_string(folder.join(MARKER_FILE)) else {
        return false;
    };
    serde_json::from_str::<Marker>(&raw).is_ok_and(|marker| marker.owner == MARKER_OWNER)
}

/// What one install pass did in one skills directory.
#[derive(Debug, Default, Clone, PartialEq, Eq, Serialize)]
pub struct SkillsOutcome {
    /// Skills written or rewritten because their content changed.
    pub written: Vec<String>,
    /// Skills already up to date.
    pub unchanged: Vec<String>,
    /// Unpeel-owned skills that are no longer shipped and were removed.
    pub retired: Vec<String>,
    /// Folders with one of our names that Unpeel doesn't own, left alone.
    pub conflicts: Vec<PathBuf>,
}

/// Write every [`NATIVE_SKILLS`] entry into `skills_dir`, rewriting only
/// what changed, and remove Unpeel-owned skills that are no longer shipped.
pub fn install_skills_in(skills_dir: &Path) -> Result<SkillsOutcome, String> {
    install_these_in(skills_dir, NATIVE_SKILLS)
}

fn install_these_in(skills_dir: &Path, skills: &[NativeSkill]) -> Result<SkillsOutcome, String> {
    let mut outcome = SkillsOutcome::default();
    for skill in skills {
        let folder = skills_dir.join(skill.name);
        let exists = folder.symlink_metadata().is_ok();
        if exists && !is_unpeel_owned(&folder) {
            outcome.conflicts.push(folder);
            continue;
        }
        let skill_md = folder.join("SKILL.md");
        let content = render_skill_md(skill);
        let marker = marker_for(skill.name);
        let current = fs::read_to_string(&skill_md).ok();
        let current_marker = fs::read_to_string(folder.join(MARKER_FILE)).ok();
        if current.as_deref() == Some(content.as_str())
            && current_marker.as_deref() == Some(marker.as_str())
        {
            outcome.unchanged.push(skill.name.into());
            continue;
        }
        fs::create_dir_all(&folder)
            .map_err(|error| format!("Failed to create {}: {error}", folder.display()))?;
        // Marker first: a folder is never left holding our SKILL.md without
        // the marker that lets a later pass update or remove it.
        crate::hook_assets::write_file_atomic(
            &folder.join(MARKER_FILE),
            &marker,
            "Unpeel skill marker",
        )?;
        crate::hook_assets::write_file_atomic(&skill_md, &content, "Unpeel skill")?;
        outcome.written.push(skill.name.into());
    }
    let shipped = skills.iter().map(|skill| skill.name).collect::<Vec<_>>();
    for folder in owned_folders(skills_dir) {
        let name = folder_name(&folder);
        if shipped.contains(&name.as_str()) {
            continue;
        }
        remove_owned(&folder)?;
        outcome.retired.push(name);
    }
    Ok(outcome)
}

/// Remove every Unpeel-owned skill folder from `skills_dir`. Folders
/// without the marker are never touched. Returns the removed names.
pub fn remove_skills_in(skills_dir: &Path) -> Result<Vec<String>, String> {
    let mut removed = Vec::new();
    for folder in owned_folders(skills_dir) {
        remove_owned(&folder)?;
        removed.push(folder_name(&folder));
    }
    removed.sort();
    Ok(removed)
}

fn owned_folders(skills_dir: &Path) -> Vec<PathBuf> {
    let Ok(entries) = fs::read_dir(skills_dir) else {
        return Vec::new();
    };
    let mut folders = entries
        .filter_map(Result::ok)
        .filter(|entry| entry.file_type().is_ok_and(|kind| kind.is_dir()))
        .map(|entry| entry.path())
        .filter(|path| is_unpeel_owned(path))
        .collect::<Vec<_>>();
    folders.sort();
    folders
}

fn folder_name(folder: &Path) -> String {
    folder
        .file_name()
        .map(|name| name.to_string_lossy().into_owned())
        .unwrap_or_default()
}

/// Delete an owned folder: only the files Unpeel writes, then the folder
/// if that leaves it empty. Anything the user added inside stays.
fn remove_owned(folder: &Path) -> Result<(), String> {
    for file in ["SKILL.md", MARKER_FILE] {
        let path = folder.join(file);
        if path.symlink_metadata().is_ok() {
            fs::remove_file(&path)
                .map_err(|error| format!("Failed to remove {}: {error}", path.display()))?;
        }
    }
    let _ = fs::remove_dir(folder);
    Ok(())
}

/// The skills directory for `tool`'s runtime, when it has one.
pub fn skills_dir_for(tool: &str) -> Option<PathBuf> {
    let resolve = super::integration_skills_dir(tool)?;
    resolve(&|key| std::env::var_os(key), dirs::home_dir().as_deref())
}

/// Install the skills for `tool`'s runtime. A runtime without a skills
/// directory gets an empty outcome.
pub fn install_for(tool: &str) -> Result<SkillsOutcome, String> {
    match skills_dir_for(tool) {
        Some(dir) => install_skills_in(&dir),
        None => Ok(SkillsOutcome::default()),
    }
}

/// Remove the skills Unpeel installed for `tool`'s runtime.
pub fn remove_for(tool: &str) -> Result<Vec<String>, String> {
    match skills_dir_for(tool) {
        Some(dir) => remove_skills_in(&dir),
        None => Ok(Vec::new()),
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::collections::HashMap;
    use std::ffi::OsString;

    fn temp_dir(tag: &str) -> PathBuf {
        let dir = PathBuf::from(format!("/tmp/ups-{}-{tag}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).unwrap();
        dir
    }

    fn resolve(tool: &str, env: &HashMap<&str, PathBuf>, home: &Path) -> Option<PathBuf> {
        let resolver = crate::integrations::integration_skills_dir(tool)?;
        resolver(
            &|key| env.get(key).map(|value| OsString::from(value.as_os_str())),
            Some(home),
        )
    }

    #[test]
    fn every_skill_has_valid_frontmatter() {
        for skill in NATIVE_SKILLS {
            let md = render_skill_md(skill);
            assert!(md.starts_with(&format!("---\nname: {}\ndescription: \"", skill.name)));
            assert!(
                skill.description.len() < 500,
                "{} description too long",
                skill.name
            );
            assert!(!skill.description.contains('"'));
            assert!(skill.name.len() <= 64);
            assert!(skill
                .name
                .chars()
                .all(|c| c.is_ascii_lowercase() || c == '-'));
        }
        let browser = render_skill_md(&NATIVE_SKILLS[0]);
        for needle in [
            "UNPEEL_SESSION_ID",
            "Claude in Chrome",
            "Playwright",
            "Agentation",
            "screenshot",
        ] {
            assert!(browser.contains(needle), "browser skill mentions {needle}");
        }
    }

    #[test]
    fn install_writes_both_skills_for_claude_codex_and_gemini_honoring_env_dirs() {
        let root = temp_dir("env");
        let home = root.join("home");
        let mut env = HashMap::new();
        // Defaults under the home directory.
        let claude = resolve("claude", &env, &home).unwrap();
        let codex = resolve("codex", &env, &home).unwrap();
        let gemini = resolve("gemini", &env, &home).unwrap();
        assert_eq!(claude, home.join(".claude/skills"));
        assert_eq!(codex, home.join(".codex/skills"));
        assert_eq!(gemini, home.join(".gemini/skills"));
        // The runtimes' own config-dir variables win.
        env.insert("CLAUDE_CONFIG_DIR", root.join("claude-cfg"));
        env.insert("CODEX_HOME", root.join("codex-home"));
        env.insert("GEMINI_CLI_HOME", root.join("gemini-home"));
        let claude = resolve("claude", &env, &home).unwrap();
        let codex = resolve("codex", &env, &home).unwrap();
        let gemini = resolve("gemini", &env, &home).unwrap();
        assert_eq!(claude, root.join("claude-cfg/skills"));
        assert_eq!(codex, root.join("codex-home/skills"));
        assert_eq!(gemini, root.join("gemini-home/.gemini/skills"));
        // Empty values fall back to the default.
        env.insert("CODEX_HOME", PathBuf::new());
        assert_eq!(
            resolve("codex", &env, &home).unwrap(),
            home.join(".codex/skills")
        );
        // Runtimes without a documented skills folder have none.
        assert!(resolve("pi", &env, &home).is_none());

        for dir in [&claude, &codex] {
            let outcome = install_skills_in(dir).unwrap();
            assert_eq!(outcome.written, vec!["unpeel-browser", "unpeel-subagents"]);
            assert!(outcome.conflicts.is_empty());
            for skill in NATIVE_SKILLS {
                let folder = dir.join(skill.name);
                assert_eq!(
                    fs::read_to_string(folder.join("SKILL.md")).unwrap(),
                    render_skill_md(skill)
                );
                assert!(is_unpeel_owned(&folder));
            }
        }
        assert!(!home.exists(), "nothing written under the default home");
        let _ = fs::remove_dir_all(&root);
    }

    #[test]
    fn refresh_rewrites_changed_skills_and_leaves_the_rest_alone() {
        let dir = temp_dir("refresh");
        install_skills_in(&dir).unwrap();
        let subagents = dir.join("unpeel-subagents/SKILL.md");
        let before = fs::metadata(&subagents).unwrap().modified().unwrap();
        std::thread::sleep(std::time::Duration::from_millis(20));
        // An older Unpeel wrote different browser content.
        fs::write(dir.join("unpeel-browser/SKILL.md"), "old content").unwrap();
        // A user's own skill next to ours.
        fs::create_dir_all(dir.join("my-skill")).unwrap();
        fs::write(dir.join("my-skill/SKILL.md"), "mine").unwrap();
        // A skill an older Unpeel shipped and this one no longer does.
        fs::create_dir_all(dir.join("unpeel-retired")).unwrap();
        fs::write(dir.join("unpeel-retired/SKILL.md"), "old").unwrap();
        fs::write(
            dir.join("unpeel-retired").join(MARKER_FILE),
            marker_for("unpeel-retired"),
        )
        .unwrap();

        let outcome = install_skills_in(&dir).unwrap();
        assert_eq!(outcome.written, vec!["unpeel-browser"]);
        assert_eq!(outcome.unchanged, vec!["unpeel-subagents"]);
        assert_eq!(outcome.retired, vec!["unpeel-retired"]);
        assert_eq!(
            fs::read_to_string(dir.join("unpeel-browser/SKILL.md")).unwrap(),
            render_skill_md(&NATIVE_SKILLS[0])
        );
        assert_eq!(
            fs::metadata(&subagents).unwrap().modified().unwrap(),
            before
        );
        assert_eq!(
            fs::read_to_string(dir.join("my-skill/SKILL.md")).unwrap(),
            "mine"
        );
        assert!(!dir.join("unpeel-retired").exists());

        // A second pass changes nothing.
        let again = install_skills_in(&dir).unwrap();
        assert!(again.written.is_empty() && again.retired.is_empty());
        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn a_users_skill_with_our_name_but_no_marker_is_never_overwritten() {
        let dir = temp_dir("foreign");
        fs::create_dir_all(dir.join("unpeel-browser")).unwrap();
        fs::write(dir.join("unpeel-browser/SKILL.md"), "the user's own").unwrap();
        // A marker that isn't ours doesn't count either.
        fs::create_dir_all(dir.join("unpeel-subagents")).unwrap();
        fs::write(dir.join("unpeel-subagents/SKILL.md"), "also theirs").unwrap();
        fs::write(
            dir.join("unpeel-subagents").join(MARKER_FILE),
            "{\"owner\":\"someone\",\"skill\":\"x\"}",
        )
        .unwrap();

        let outcome = install_skills_in(&dir).unwrap();
        assert!(outcome.written.is_empty());
        assert_eq!(
            outcome.conflicts,
            vec![dir.join("unpeel-browser"), dir.join("unpeel-subagents")]
        );
        assert_eq!(
            fs::read_to_string(dir.join("unpeel-browser/SKILL.md")).unwrap(),
            "the user's own"
        );
        assert_eq!(
            fs::read_to_string(dir.join("unpeel-subagents/SKILL.md")).unwrap(),
            "also theirs"
        );
        assert!(remove_skills_in(&dir).unwrap().is_empty());
        assert!(dir.join("unpeel-browser/SKILL.md").exists());
        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn a_symlinked_folder_with_our_name_is_a_conflict() {
        let dir = temp_dir("symlink");
        let elsewhere = dir.join("elsewhere");
        fs::create_dir_all(&elsewhere).unwrap();
        fs::write(elsewhere.join("SKILL.md"), "linked").unwrap();
        std::os::unix::fs::symlink(&elsewhere, dir.join("unpeel-browser")).unwrap();
        let outcome = install_skills_in(&dir).unwrap();
        assert_eq!(outcome.conflicts, vec![dir.join("unpeel-browser")]);
        assert_eq!(
            fs::read_to_string(elsewhere.join("SKILL.md")).unwrap(),
            "linked"
        );
        let _ = fs::remove_dir_all(&dir);
    }

    #[test]
    fn uninstall_removes_only_our_skills() {
        let dir = temp_dir("remove");
        install_skills_in(&dir).unwrap();
        fs::create_dir_all(dir.join("my-skill")).unwrap();
        fs::write(dir.join("my-skill/SKILL.md"), "mine").unwrap();
        // A file the user dropped into our folder survives with its folder.
        fs::write(dir.join("unpeel-subagents/notes.txt"), "keep").unwrap();

        let removed = remove_skills_in(&dir).unwrap();
        assert_eq!(removed, vec!["unpeel-browser", "unpeel-subagents"]);
        assert!(!dir.join("unpeel-browser").exists());
        assert!(!dir.join("unpeel-subagents/SKILL.md").exists());
        assert_eq!(
            fs::read_to_string(dir.join("unpeel-subagents/notes.txt")).unwrap(),
            "keep"
        );
        assert_eq!(
            fs::read_to_string(dir.join("my-skill/SKILL.md")).unwrap(),
            "mine"
        );
        assert!(remove_skills_in(&dir.join("missing")).unwrap().is_empty());
        let _ = fs::remove_dir_all(&dir);
    }

    /// Opt-in: install the skills into `UNPEEL_NATIVE_SKILLS_OUT` with the
    /// real installer, for a sandboxed check against an agent CLI.
    #[test]
    #[ignore]
    fn write_skills_for_inspection() {
        let Some(out) = std::env::var_os("UNPEEL_NATIVE_SKILLS_OUT") else {
            return;
        };
        let outcome = install_skills_in(Path::new(&out)).unwrap();
        println!("{outcome:?}");
    }
}
