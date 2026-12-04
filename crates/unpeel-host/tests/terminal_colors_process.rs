#![cfg(unix)]

//! THEMES-3: a headless Session (no surface attached, `dark_mode: null` like
//! an agent-, CLI- or phone-created one) gets the Mac app's current terminal
//! colors from the machine home's `terminal_colors` record: `COLORFGBG` at
//! launch, and `OSC 10/11/4` replies read at query time, so a record change
//! changes the next reply. With no record the replies keep Unpeel's fixed
//! dark hexes. The manifest records what the program was told.
//!
//! Private homes under /tmp; the child gets its own `UNPEEL_HOME` and `HOME`.

use serde_json::{json, Value};
use std::fs;
use std::path::{Path, PathBuf};
use std::process::{Child, Command, Stdio};
use std::time::{Duration, Instant, SystemTime, UNIX_EPOCH};

fn temp_home(label: &str) -> PathBuf {
    let nonce = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap()
        .as_nanos();
    PathBuf::from("/tmp").join(format!("u-tc-{label}-{}-{nonce:x}", std::process::id()))
}

fn wait_until(timeout: Duration, mut condition: impl FnMut() -> bool) -> bool {
    let deadline = Instant::now() + timeout;
    while Instant::now() < deadline {
        if condition() {
            return true;
        }
        std::thread::sleep(Duration::from_millis(50));
    }
    condition()
}

struct HostProc {
    child: Child,
    pid: u32,
    home: PathBuf,
}

impl Drop for HostProc {
    fn drop(&mut self) {
        unsafe {
            libc::kill(-(self.pid as i32), libc::SIGKILL);
            libc::kill(self.pid as i32, libc::SIGKILL);
        }
        let _ = self.child.wait();
        let _ = fs::remove_dir_all(&self.home);
    }
}

/// The probe: report COLORFGBG, ask OSC 11/10/4;1 and log each raw reply,
/// then wait for `go` and ask OSC 11 again.
const PROBE: &str = r#"
out="$1"; go="$2"
stty raw -echo
ask() {
  printf '\033]%s;?\007' "$1"
  IFS= read -r -s -d $'\007' -t 5 reply
  printf '%s=%s\n' "$1" "${reply#*;}" >> "$out"
}
printf 'fgbg=%s\n' "$COLORFGBG" >> "$out"
ask 11; ask 10; ask 4\;1
for _ in $(seq 1 200); do [ -e "$go" ] && break; sleep 0.05; done
ask 11
echo done >> "$out"
sleep 30
"#;

fn record(appearance: &str) -> Value {
    let palette: Vec<String> = (0..16).map(|i| format!("#{:02x}0000", i * 16)).collect();
    json!({
        "appearance": appearance,
        "light": { "background": "#eff1f5", "foreground": "#4c4f69", "palette": palette },
        "dark":  { "background": "#1a1b26", "foreground": "#c0caf5", "palette": palette },
    })
}

fn write_state(home: &Path, record: Option<Value>) {
    let mut state = json!({ "terminal_theme_dark": "TokyoNight" });
    if let Some(record) = record {
        state["terminal_colors"] = record;
    }
    fs::write(home.join("app-state.json"), state.to_string()).unwrap();
}

fn start(label: &str, record: Option<Value>) -> (HostProc, PathBuf, PathBuf) {
    let home = temp_home(label);
    let session_id = "colors";
    let session_dir = home.join("app-sessions").join(session_id);
    fs::create_dir_all(&session_dir).unwrap();
    write_state(&home, record);
    let script = home.join("probe.sh");
    fs::write(&script, PROBE).unwrap();
    let out = home.join("replies.txt");
    let go = home.join("go");
    let command = format!("/bin/bash {} {} {}", script.display(), out.display(), go.display());
    let launch = session_dir.join("launch.json");
    fs::write(
        &launch,
        serde_json::to_vec(&json!({
            "session": {
                "id": session_id, "project_id": "project", "label": "colors",
                "custom_title": false, "command": command, "created_at": 1
            },
            "cwd": "/tmp", "dark_mode": null, "hook_port": null,
            "mcp_enabled": false, "browser_mcp_enabled": false,
            "computer_mcp_enabled": false, "initial_cols": 80, "initial_rows": 24
        }))
        .unwrap(),
    )
    .unwrap();
    let child = Command::new(env!("CARGO_BIN_EXE_unpeel-host"))
        .arg("__session_host__")
        .arg(&launch)
        .env("UNPEEL_HOME", &home)
        .env("HOME", &home)
        .env("SHELL", "/bin/bash")
        .env("UNPEEL_PTY_CORE", "0")
        .stdin(Stdio::null())
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .spawn()
        .unwrap();
    let pid = child.id();
    (HostProc { child, pid, home: home.clone() }, out, go)
}

fn lines(path: &Path) -> Vec<String> {
    fs::read_to_string(path)
        .unwrap_or_default()
        .lines()
        .map(str::to_string)
        .collect()
}

fn seen(home: &Path) -> Option<Value> {
    let raw = fs::read(home.join("app-sessions/colors/manifest.json")).ok()?;
    let manifest: Value = serde_json::from_slice(&raw).ok()?;
    manifest.get("terminal_colors_seen").cloned()
}

#[test]
fn headless_replies_follow_the_record_live() {
    let (host, out, go) = start("rec", Some(record("light")));
    assert!(
        wait_until(Duration::from_secs(30), || lines(&out).len() >= 4),
        "probe never got its first replies: {:?}",
        lines(&out)
    );
    assert_eq!(
        lines(&out)[..4],
        [
            "fgbg=0;15",
            "11=rgb:efef/f1f1/f5f5",
            "10=rgb:4c4c/4f4f/6969",
            "4;1=1;rgb:1010/0000/0000",
        ]
    );
    assert!(wait_until(Duration::from_secs(5), || seen(&host.home)
        == Some(json!({ "appearance": "light", "background": "#eff1f5" }))));

    // The user switches to dark: the next query answers dark.
    write_state(&host.home, Some(record("dark")));
    fs::write(&go, "").unwrap();
    assert!(
        wait_until(Duration::from_secs(15), || lines(&out).len() >= 6),
        "{:?}",
        lines(&out)
    );
    assert_eq!(lines(&out)[4], "11=rgb:1a1a/1b1b/2626");
    assert!(wait_until(Duration::from_secs(5), || seen(&host.home)
        == Some(json!({ "appearance": "dark", "background": "#1a1b26" }))));
}

#[test]
fn headless_replies_without_a_record_keep_the_fixed_dark_colors() {
    let (host, out, go) = start("none", None);
    assert!(
        wait_until(Duration::from_secs(30), || lines(&out).len() >= 4),
        "{:?}",
        lines(&out)
    );
    assert_eq!(
        lines(&out)[..4],
        [
            "fgbg=15;0",
            "11=rgb:1a1a/1a1a/1f1f",
            "10=rgb:f3f3/f5f5/fbfb",
            "4;1=1;rgb:cdcd/0000/0000",
        ]
    );
    assert!(wait_until(Duration::from_secs(5), || seen(&host.home)
        == Some(json!({ "appearance": "dark", "background": "#1a1a1f" }))));
    fs::write(&go, "").unwrap();
}
