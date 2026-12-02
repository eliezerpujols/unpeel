// Full-permissions adapter (`agents_full_permissions`). Applied by the Host
// at exec time only, never to the stored launch command. Gemini CLI's `--yolo` (`-y`) auto-approves every tool call; `--approval-mode` is the user's own choice.
use crate::integrations::shared::append_flag_unless_present;

pub(super) fn full_permissions(command: &str) -> String {
    append_flag_unless_present(command, "--yolo", &["-y", "--approval-mode"])
}
