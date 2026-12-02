// Full-permissions adapter (`agents_full_permissions`). Applied by the Host
// at exec time only, never to the stored launch command. Copilot CLI's `--allow-all-tools` runs every tool without asking.
use crate::integrations::shared::append_flag_unless_present;

pub(super) fn full_permissions(command: &str) -> String {
    append_flag_unless_present(command, "--allow-all-tools", &["--allow-all", "--yolo"])
}
