#![cfg(unix)]
//! RESUME-1, end to end: reloading a Session whose launch carried an initial
//! prompt resumes the conversation without sending the prompt again.
//!
//! One test per binary: it points this process's `UNPEEL_HOME` at a private
//! home before any Unpeel code runs, then drives the real `unpeel-host` and
//! `session_ops::reload_session` against a fake `codex` that records argv.

use serde_json::json;
use std::fs;
use std::io::{BufRead, BufReader, Write};
use std::os::unix::fs::PermissionsExt;
use std::os::unix::net::UnixStream;
use std::path::{Path, PathBuf};
use std::time::{Duration, Instant, SystemTime, UNIX_EPOCH};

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

/// Each launch of the fake `codex` appends one record: its argv, one
/// argument per line, closed by `--end--`.
fn launches(log: &Path) -> Vec<Vec<String>> {
    let text = fs::read_to_string(log).unwrap_or_default();
    text.split("--end--\n")
        .filter(|record| !record.is_empty())
        .map(|record| record.lines().map(str::to_string).collect())
        .collect()
}

/// Type into the Session (marks it written-to), through its control socket.
fn type_into(home: &Path, id: &str, text: &str) {
    let socket = home.join("app-sessions").join(id).join("session.sock");
    let mut stream = UnixStream::connect(socket).unwrap();
    stream.set_read_timeout(Some(Duration::from_secs(30))).unwrap();
    let request = json!({ "type": "write", "data": text });
    stream.write_all(format!("{request}\n").as_bytes()).unwrap();
    let mut reply = String::new();
    BufReader::new(stream).read_line(&mut reply).unwrap();
    assert!(reply.contains("\"ok\":true"), "{reply}");
}

fn spawn(home: &Path, id: &str, command: &str) {
    let session: unpeel_core::state::SessionInfo = serde_json::from_value(json!({
        "id": id,
        "project_id": "project",
        "label": "codex-api",
        "custom_title": true,
        "command": command,
        "created_at": 1
    }))
    .unwrap();
    unpeel_core::session_ops::spawn_session(session, &home.to_string_lossy(), None, 80, 24)
        .unwrap();
    unpeel_core::session_host::wait_until_ready(id, Duration::from_secs(30)).unwrap();
}

#[test]
fn reload_resumes_the_conversation_without_resending_the_launch_prompt() {
    let nonce = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap()
        .as_nanos();
    // Short: session sockets live under it (sockaddr_un).
    let home = PathBuf::from("/tmp").join(format!("u-rp-{}-{nonce:x}", std::process::id()));
    let bin = home.join("bin");
    fs::create_dir_all(&bin).unwrap();
    let log = home.join("codex-argv.log");
    let fake = bin.join("codex");
    fs::write(
        &fake,
        format!(
            "#!/bin/bash\nfor a in \"$@\"; do printf '%s\\n' \"$a\"; done >> '{log}'\nprintf -- '--end--\\n' >> '{log}'\nprintf 'fixture codex\\n'\nexec /bin/sleep 300\n",
            log = log.display()
        ),
    )
    .unwrap();
    fs::set_permissions(&fake, fs::Permissions::from_mode(0o755)).unwrap();
    let path = format!("{}:/usr/bin:/bin:/usr/sbin:/sbin", bin.display());
    fs::write(home.join(".bash_profile"), format!("export PATH='{path}'\n")).unwrap();
    let prompt_file = home.join("codex-api.prompt.md");
    fs::write(&prompt_file, "Build the backend API.\nSee docs/plan.").unwrap();
    std::env::set_var("UNPEEL_HOME", &home);
    std::env::set_var("UNPEEL_KEYCHAIN", "memory");
    std::env::set_var("HOME", &home);
    std::env::set_var("SHELL", "/bin/bash");
    std::env::set_var("PATH", &path);
    std::env::set_var("UNPEEL_HOST_CMD", env!("CARGO_BIN_EXE_unpeel-host"));

    // The launch from the report, created by an agent and never typed into:
    // the conversation id is in the command, the prompt is last.
    let conversation = "01a2398e-7b1c-4d2e-9f00-123456789abc";
    let id = "5e551011-0000-4000-8000-00000000000a";
    let command = format!(
        "codex resume '{conversation}' -a never -s workspace-write -c sandbox_workspace_write.network_access=true --add-dir {plan} \"$(cat {prompt})\"",
        plan = home.join("docs/plan").display(),
        prompt = prompt_file.display(),
    );
    spawn(&home, id, &command);
    assert!(
        wait_until(Duration::from_secs(30), || launches(&log).len() == 1),
        "first launch never ran: {:?}",
        launches(&log)
    );
    let flags = vec![
        "-a".to_string(),
        "never".into(),
        "-s".into(),
        "workspace-write".into(),
        "-c".into(),
        "sandbox_workspace_write.network_access=true".into(),
        "--add-dir".into(),
        home.join("docs/plan").display().to_string(),
    ];
    let first = &launches(&log)[0];
    assert_eq!(first[..2], ["resume".to_string(), conversation.to_string()]);
    assert_eq!(first[2..10], flags[..]);
    assert_eq!(first[10..], ["Build the backend API.", "See docs/plan."]);

    // The hook captured the conversation (as Codex's integration does).
    fs::write(
        home.join("app-sessions").join(id).join("provider-session.json"),
        json!({ "provider_session_id": conversation, "provider_runtime": "codex" }).to_string(),
    )
    .unwrap();

    // Reload (Reload Terminal, and the restart banner's Restart).
    unpeel_core::session_ops::reload_session(id, None, 80, 24).unwrap();
    assert!(
        wait_until(Duration::from_secs(30), || launches(&log).len() == 2),
        "reload never relaunched: {:?}",
        launches(&log)
    );
    let second = &launches(&log)[1];
    eprintln!("first launch argv:  {first:?}\nreloaded argv:      {second:?}");
    assert_eq!(second[..2], ["resume".to_string(), conversation.to_string()]);
    assert_eq!(second[2..], flags[..], "flags kept, prompt dropped");

    // The recorded command is now prompt-free, so later restarts are too.
    let manifest: serde_json::Value = serde_json::from_slice(
        &fs::read(home.join("app-sessions").join(id).join("manifest.json")).unwrap(),
    )
    .unwrap();
    let recorded = manifest["session"]["command"].as_str().unwrap();
    assert!(!recorded.contains("prompt.md"), "{recorded}");

    // A second reload after the Session was typed into: still no prompt.
    type_into(&home, id, "x");
    assert!(wait_until(Duration::from_secs(30), || {
        fs::read(home.join("app-sessions").join(id).join("manifest.json"))
            .ok()
            .and_then(|raw| serde_json::from_slice::<serde_json::Value>(&raw).ok())
            .is_some_and(|m| m["has_been_written_to"] == true)
    }));
    unpeel_core::session_ops::reload_session(id, None, 80, 24).unwrap();
    assert!(wait_until(Duration::from_secs(30), || launches(&log).len() == 3));
    assert_eq!(launches(&log)[2], *second);

    let _ = unpeel_core::session_ops::stop_session(id);
    let _ = fs::remove_dir_all(&home);
}
