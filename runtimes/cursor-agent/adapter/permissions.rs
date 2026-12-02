// Full-permissions adapter (`agents_full_permissions`). Applied by the Host
// at exec time only, never to the stored launch command. Cursor Agent's `--force` (`-f`) allows commands unless explicitly denied (the catalog's suggested preset).
use crate::integrations::shared::append_flag_unless_present;

pub(super) fn full_permissions(command: &str) -> String {
    append_flag_unless_present(command, "--force", &["-f"])
}
