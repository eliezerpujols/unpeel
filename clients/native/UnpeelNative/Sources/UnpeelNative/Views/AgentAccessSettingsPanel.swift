//
//  AgentAccessSettingsPanel.swift
//  UnpeelNative
//
//  Settings ▸ Permissions (tab id `agentAccess`, titled "Agent access"
//  before the 2026-11 regrouping): what agents may do through Unpeel's tools.
//

import SwiftUI

/// One page for the unified unpeel MCP server's policies: the Sessions
/// domain (open reads, approval-controlled writes, worktrees, gallery,
/// remembered pairs) and the Browser domain (engine, access default,
/// approvals, options, site rules). Which agents *have* the server is the
/// Agents page; this page is what they may do with it. Each half follows
/// its feature gate (`sessionsMcp`, `browserMcp`).
struct AgentAccessSettingsPanel: View {
    @ObservedObject var store: UnpeelStore

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Form {
                Section {} header: {
                    SettingsPaneHeader(
                        title: SettingsTab.agentAccess.title,
                        description: "What agents may do with your other sessions and a browser."
                    )
                    .help("Agents can always read other sessions; anything that changes "
                        + "something follows these rules. They guide agents that use "
                        + "Unpeel's tools. They are not a sandbox.")
                }

                if UnpeelFeatureFlags.isEnabled(.sessionsMcp) {
                    SessionsAccessSections(store: store)
                }
                if UnpeelFeatureFlags.isEnabled(.browserMcp) {
                    BrowserAccessSections(store: store)
                }
                if !UnpeelFeatureFlags.isEnabled(.sessionsMcp), !UnpeelFeatureFlags.isEnabled(.browserMcp) {
                    Section {
                        SettingsRowLabel(
                            "Nothing to set yet",
                            subtitle: "Turn on Sessions use or Browser use in Features."
                        )
                    }
                }
            }
            .settingsForm()
        }
    }
}
