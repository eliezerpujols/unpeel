//
//  SessionsAccessSections.swift
//  UnpeelNative
//
//  The Sessions half of Settings ▸ Permissions.
//

import SwiftUI

/// The Sessions-domain policies of the unified unpeel MCP server, rendered
/// as Form sections inside `AgentAccessSettingsPanel`. The compatibility
/// feature gate is still `sessionsMcp`; nothing here drives a restart.
struct SessionsAccessSections: View {
    @ObservedObject var store: UnpeelStore

    var body: some View {
        Group {
            sessionsSection
            approvedPairsSection
            if UnpeelFeatureFlags.pluginsEnabled {
                approvedAppsSection
            }
        }
    }

    /// Reads are open everywhere; writes to another session follow the
    /// app-wide policy (applied live — the host re-reads it on every write).
    /// Worktree prep (create_worktree/list_worktrees) only shows while the
    /// Worktrees feature is on; session creation stays user-only either way.
    /// Browser screenshots land in the gallery by default; turning that off
    /// keeps diagnostic captures private until an agent publishes one with
    /// `add_to_gallery`.
    private var sessionsSection: some View {
        Section {
            SettingsRow(
                "New sessions get",
                subtitle: Self.defaultAccessDetail(store.mcpDefaultAccess)
            ) {
                Picker(
                    "New sessions get",
                    selection: Binding(
                        get: { store.mcpDefaultAccess },
                        set: { store.setMcpDefaultAccess($0) }
                    )
                ) {
                    ForEach(McpRole.allCases) { role in
                        Text(role.label).tag(role)
                    }
                }
                .labelsHidden()
                .pickerStyle(.menu)
                .fixedSize()
            }
            .help("Applies to every session, including the ones agents start. "
                + "Right-click a session ▸ Agent access to change just that one.")

            SettingsRow(
                "Typing into other sessions",
                subtitle: store.mcpNonChildWriteAccess.detail
            ) {
                Picker(
                    "Typing into other sessions",
                    selection: Binding(
                        get: { store.mcpNonChildWriteAccess },
                        set: { store.setMcpNonChildWriteAccess($0) }
                    )
                ) {
                    ForEach(McpNonChildWriteAccess.allCases) { policy in
                        Text(policy.label).tag(policy)
                    }
                }
                .labelsHidden()
                .pickerStyle(.menu)
                .fixedSize()
            }
            .help("Agents can always read your other sessions. Starting or closing "
                + "sessions needs Create & remove, from New sessions get or a "
                + "session's own Agent access.")

            if UnpeelFeatureFlags.isEnabled(.worktrees) {
                SettingsToggleRow(
                    "Let agents create worktrees",
                    subtitle: "Separate copies of a project. You still start sessions in them.",
                    isOn: Binding(
                        get: { store.mcpWorktreeAccess },
                        set: { store.setMcpWorktreeAccess($0) }
                    )
                )
            }

            SettingsToggleRow(
                "Save browser screenshots",
                subtitle: store.mcpAutoAddBrowserScreenshots
                    ? "They go straight to the session's gallery."
                    : "Only images an agent chooses to share are added.",
                isOn: Binding(
                    get: { store.mcpAutoAddBrowserScreenshots },
                    set: { store.setMcpAutoAddBrowserScreenshots($0) }
                )
            )
            .help("Screenshots you ask for from your phone are always added.")
        } header: {
            SettingsSectionHeader(title: "Sessions")
        }
    }

    /// Subtitle for the default-access picker: what every new session can do.
    static func defaultAccessDetail(_ role: McpRole) -> String {
        switch role {
        case .read:
            return "Read any session. Typing into one follows the rule below."
        case .write:
            return "Read and type into any session without asking."
        case .manage:
            return "Also start sessions and remove the ones it started."
        }
    }

    /// The remembered caller→target pairs the user has approved. Revoking a
    /// pair makes the next write ask again.
    private var approvedPairsSection: some View {
        Section {
            let pairs = approvedPairs
            if pairs.isEmpty {
                SettingsRowLabel(
                    "None yet",
                    subtitle: "Sessions you allow from an approval prompt show up here."
                )
            } else {
                ForEach(pairs, id: \.id) { pair in
                    SettingsRow(
                        "\(store.sessionDisplayName(pair.caller)) → "
                            + "\(store.sessionDisplayName(pair.target))",
                        subtitle: "Can type into this session without asking."
                    ) {
                        Button("Revoke") {
                            store.revokeMcpWriteApproval(
                                caller: pair.caller, target: pair.target
                            )
                        }
                        .controlSize(.small)
                    }
                }
            }
        } header: {
            SettingsSectionHeader(title: "Approved sessions")
        }
        .help("An approval lasts until either session is removed.")
    }

    private var approvedPairs: [(id: String, caller: String, target: String)] {
        store.mcpWriteApprovals
            .flatMap { caller, targets in
                targets.map { (id: "\(caller)→\($0)", caller: caller, target: $0) }
            }
            .sorted { $0.id < $1.id }
    }

    /// App-panel launch approvals ("Apps" are shown as Plugins in the UI).
    private var approvedAppsSection: some View {
        Section {
            let approvals = approvedApps
            if approvals.isEmpty {
                SettingsRowLabel(
                    "None yet",
                    subtitle: "An agent asks before it opens a plugin panel the first time."
                )
            } else {
                ForEach(approvals, id: \.id) { approval in
                    SettingsRow(
                        "\(store.sessionDisplayName(approval.caller)) → \(approval.appID)",
                        subtitle: "Can open this plugin beside it without asking."
                    ) {
                        Button("Revoke") {
                            store.revokeMcpAppOpenApproval(
                                caller: approval.caller, appID: approval.appID
                            )
                        }
                        .controlSize(.small)
                    }
                }
            }
        } header: {
            SettingsSectionHeader(title: "Approved plugins")
        }
    }

    private var approvedApps: [(id: String, caller: String, appID: String)] {
        store.mcpAppOpenApprovals
            .flatMap { caller, apps in
                apps.map { (id: "\(caller)→\($0)", caller: caller, appID: $0) }
            }
            .sorted { $0.id < $1.id }
    }

}
