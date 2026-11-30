//
//  SidePanelFit.swift
//  UnpeelNative
//
//  When the pane area is too narrow for main and the side panel side by
//  side at a readable width (about 80 terminal columns each), the group
//  shows the expanded view instead: one full-width pane with the whole tab
//  strip. Pure view state: the saved layout and main share never change.
//

import CoreGraphics
import os

enum SidePanelFit {
    /// Two columns of ~440 pt: about 80 terminal columns each at the default
    /// font, plus the pane chrome.
    static let minimumWidth: CGFloat = 880
    /// Extra room before side by side comes back, so a live resize near the
    /// threshold never flickers between the two views.
    static let hysteresis: CGFloat = 24

    static let forcedCollapseHelp = "Widen the window to show side by side"

    /// Whether the width forces the expanded view. An unmeasured (zero)
    /// width keeps the previous answer.
    static func forcesExpanded(width: CGFloat, wasForced: Bool) -> Bool {
        guard width > 0 else { return wasForced }
        return wasForced ? width < minimumWidth + hysteresis : width < minimumWidth
    }
}

/// Every side panel open/close/hide/force/zoom decision, with its reason:
/// `/usr/bin/log show --last 5m --info --predicate 'subsystem == "com.unpeel" && category == "side-panel"'`.
enum SidePanelLog {
    static let log = Logger(subsystem: "com.unpeel", category: "side-panel")
}
