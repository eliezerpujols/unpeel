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

                launchingSection
                if UnpeelFeatureFlags.isEnabled(.sessionsMcp) {
                    SessionsAccessSections(store: store)
                }
                if UnpeelFeatureFlags.isEnabled(.browserMcp) {
                    BrowserAccessSections(store: store)
                }
            }
            .settingsForm()
        }
    }

    /// "Launch agents with full permissions": each agent's own
    /// skip-approvals flag at every launch, and its folder pre-trusted.
    private var launchingSection: some View {
        Section {
            SettingsToggleRow(
                "Launch agents with full permissions",
                subtitle: "Agents run commands and change files without asking, and "
                    + "their folders are marked trusted. Only turn this on if you trust "
                    + "every agent you start.",
                isOn: Binding(
                    get: { store.agentsFullPermissions },
                    set: { store.setAgentsFullPermissions($0) }
                )
            )
            .help("Adds each agent's own skip-approvals flag (Claude "
                + "--dangerously-skip-permissions, Codex "
                + "--dangerously-bypass-approvals-and-sandbox, Gemini --yolo…) when it "
                + "starts, restarts or resumes, unless its command already sets a "
                + "permission mode, and trusts the folder for Claude and Codex. Your "
                + "saved commands don't change.")
        } header: {
            SettingsSectionHeader(title: "Launching agents")
        }
    }
}
