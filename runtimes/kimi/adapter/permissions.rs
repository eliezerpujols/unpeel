// Full-permissions adapter (`agents_full_permissions`). Applied by the Host
// at exec time only, never to the stored launch command. Kimi CLI's `--yolo` auto-approves every action (the catalog's suggested preset).
use crate::integrations::shared::append_flag_unless_present;

pub(super) fn full_permissions(command: &str) -> String {
    append_flag_unless_present(command, "--yolo", &["-y", "--yes"])
}
