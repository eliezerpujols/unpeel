//
//  BrowserAccessSections.swift
//  UnpeelNative
//
//  The Browser half of Settings ▸ Permissions.
//

import SwiftUI

/// The Unpeel Browser MCP policies, rendered as Form sections inside
/// `AgentAccessSettingsPanel`: engine status, the app-wide access default
/// (`browser_default_access` in app-state.json, read per call by the
/// `__browser_mcp__` host gate — one global setting, no per-session
/// override), approvals, options, and site rules.
struct BrowserAccessSections: View {
    @ObservedObject var store: UnpeelStore

    private var browserScopeSummary: String {
        switch store.browserSettings.profileMode {
        case "project":
            return "Each project gets one window; its sessions share logins."
        case "session":
            return "Each session gets its own browser. Logins vanish when it closes."
        case "chrome":
            return "Background tabs in your Chrome, with your logins."
        default:
            return "One window; every session shares logins."
        }
    }

    private var browserScopeHelp: String {
        switch store.browserSettings.profileMode {
        case "chrome":
            return "Works while Chrome is open and allows remote debugging "
                + "(chrome://inspect/#remote-debugging). Agents only touch their own tabs. "
                + "Otherwise they use one Unpeel window."
        default:
            return "Each session gets its own tab."
        }
    }

    /// The Host's published engine state (`serve.json.browserEngine`,
    /// written by the workspace worker that installs and verifies the
    /// engine — see docs/agents/browser-mcp.md). nil until read.
    @State private var engine: HostBrowserEngineStatus?

    var body: some View {
        Group {
            accessSection
                .task { await refreshEngineStatus() }
                .onAppear {
                    allowedDomainsDraft = store.browserSettings.allowedDomains
                    executablePathDraft = store.browserSettings.executablePath
                }
            approvalsSection
            optionsSection
            siteRulesSection
        }
    }

    /// Text-field drafts commit on submit/focus-loss instead of per keystroke,
    /// so we don't rewrite app-state.json on every character.
    @State private var allowedDomainsDraft = ""
    @State private var executablePathDraft = ""

    /// The app-wide default (default off: browser automation is opt-in) plus
    /// the engine's install state. The Host installs the engine itself
    /// (`~/.unpeel/browser/bin`); healthy is one quiet row, anything else
    /// names the fix (`unpeel browser install` on the Host) in its tooltip.
    private var accessSection: some View {
        Section {
            SettingsRow("Browser access", subtitle: store.browserDefaultAccess.detail) {
                Picker(
                    "Browser access",
                    selection: Binding(
                        get: { store.browserDefaultAccess },
                        set: { store.setDefaultBrowserAccess($0) }
                    )
                ) {
                    ForEach(BrowserAccess.allCases) { access in
                        Text(access.label).tag(access)
                    }
                }
                .labelsHidden()
                .pickerStyle(.menu)
                .fixedSize()
            }
            .help("Off applies to running sessions right away. Turning it on reaches "
                + "an agent the next time it starts.")

            engineRow
        } header: {
            SettingsSectionHeader(title: "Browser")
        }
    }

    @ViewBuilder
    private var engineRow: some View {
        switch engine?.state {
        case "ready":
            SettingsValueRow(label: "Browser", value: "Ready")
                .help("agent-browser \(engine?.version ?? "") at "
                    + "\(engine?.path ?? "~/.unpeel/browser/bin/agent-browser"), "
                    + "installed and verified by Unpeel.")
        case "installing":
            SettingsRow("Browser", subtitle: "Setting up. Ready in a moment.") {
                ProgressView().controlSize(.small)
            }
        case "disabled":
            SettingsRowLabel(
                "Browser setup is turned off",
                subtitle: "Run `unpeel browser install` to set it up."
            )
            .help("This Mac runs with UNPEEL_BROWSER_ENGINE_INSTALL=0, so Unpeel never "
                + "installs the browser itself. You can also set UNPEEL_AGENT_BROWSER_BIN.")
        case "failed":
            SettingsRowLabel(
                "Browser setup failed",
                subtitle: "Run `unpeel browser install` to try again."
            )
            .help((engine?.error ?? "unknown error")
                + " (pinned agent-browser \(engine?.version ?? ""), checked by sha256)")
        default:
            SettingsRowLabel(
                "Browser not set up yet",
                subtitle: "Unpeel sets it up once its background service runs."
            )
            .help("No engine state published yet (no serve.json). "
                + "`unpeel browser install` sets it up by hand.")
        }
    }

    /// Remembered per-session approvals, shown only in Ask mode.
    @ViewBuilder
    private var approvalsSection: some View {
        if store.browserDefaultAccess == .ask, !store.browserApprovals.isEmpty {
            Section {
                ForEach(store.browserApprovals, id: \.self) { sessionID in
                    SettingsRow(store.sessionDisplayName(sessionID)) {
                        Button("Revoke") {
                            store.revokeBrowserApproval(sessionID: sessionID)
                        }
                        .controlSize(.small)
                    }
                }
            } header: {
                SettingsSectionHeader(title: "Approved browser sessions")
            }
        }
    }

    private var optionsSection: some View {
        Section {
            SettingsToggleRow(
                "Show browser window",
                subtitle: store.browserSettings.headed
                    ? "Watch what the agent does, live."
                    : "Runs in the background. Screenshots still work.",
                isOn: Binding(
                    get: { store.browserSettings.headed },
                    set: { value in store.updateBrowserSettings { $0.headed = value } }
                )
            )

            if store.browserSettings.headed {
                SettingsToggleRow(
                    "Show agent cursor",
                    subtitle: store.browserSettings.showCursor
                        ? "A pointer shows each click. Adds a short pause."
                        : "Actions happen instantly, with no pointer.",
                    isOn: Binding(
                        get: { store.browserSettings.showCursor },
                        set: { value in
                            store.updateBrowserSettings { $0.showCursor = value }
                        }
                    )
                )
            }

            SettingsRow("Windows and logins", subtitle: browserScopeSummary) {
                Picker(
                    "Windows and logins",
                    selection: Binding(
                        get: { store.browserSettings.profileMode },
                        set: { mode in
                            store.updateBrowserSettings { $0.profileMode = mode }
                        }
                    )
                ) {
                    Text("Use my Chrome when it's open").tag("chrome")
                    Text("One window for all projects").tag("shared")
                    Text("One window per project").tag("project")
                    Text("Separate per session").tag("session")
                }
                .labelsHidden()
                .pickerStyle(.menu)
                .fixedSize()
            }
            .help(browserScopeHelp)

            if store.browserSettings.keepsProjectProfile {
                SettingsRow(
                    "Clear saved logins",
                    subtitle: "Deletes saved project logins and cookies."
                ) {
                    Button("Clear…") { store.clearBrowserProfiles() }
                        .controlSize(.small)
                }
                .help("Open project windows keep theirs until every session tab closes.")
            }

            SettingsAdvancedDisclosure {
                SettingsRow(
                    "Browser app",
                    subtitle: "Chrome, Brave, Edge or Arc. Empty finds one for you."
                ) {
                    TextField("Find automatically", text: $executablePathDraft)
                        .textFieldStyle(.roundedBorder)
                        .font(.system(size: 11, design: .monospaced))
                        .frame(width: 200)
                        .onSubmit { commitExecutablePath() }
                }
                .help("Path to a Chromium-based browser. Press Return to apply.")
            }
        } header: {
            SettingsSectionHeader(title: "Browser options")
        }
        .help("Changes apply to the agent's next browser action.")
    }

    private var siteRulesSection: some View {
        Section {
            VStack(alignment: .leading, spacing: 6) {
                TextField("example.com, *.example.com", text: $allowedDomainsDraft)
                    .textFieldStyle(.roundedBorder)
                    .font(.system(size: 12, design: .monospaced))
                    .onSubmit { commitAllowedDomains() }
                Text(store.browserSettings.allowedDomains.trimmingCharacters(in: .whitespaces).isEmpty
                    ? "All sites allowed. List domains to limit browsing, then press Return."
                    : "Only these sites are allowed. Clear the field and press Return to allow all.")
                    .font(SettingsLayout.rowSubtitleFont)
                    .foregroundStyle(Theme.mutedForeground)
                    .fixedSize(horizontal: false, vertical: true)
            }
            .padding(.vertical, SettingsLayout.rowVerticalPadding)
            .help("Separate domains with commas; wildcards like *.example.com work. "
                + "The browser blocks everything else: pages, scripts and requests.")
        } header: {
            SettingsSectionHeader(title: "Allowed sites")
        }
    }

    private func commitAllowedDomains() {
        let value = allowedDomainsDraft.trimmingCharacters(in: .whitespacesAndNewlines)
        store.updateBrowserSettings { $0.allowedDomains = value }
    }

    private func commitExecutablePath() {
        let value = executablePathDraft.trimmingCharacters(in: .whitespacesAndNewlines)
        store.updateBrowserSettings { $0.executablePath = value }
    }

    /// Read the worker's published state; cheap, so re-read every few
    /// seconds while the pane is open until it settles on ready (an install
    /// finishes within seconds of a fresh start).
    private func refreshEngineStatus() async {
        while !Task.isCancelled {
            engine = HostBrowserEngineStatus.read(
                at: LaunchConfig.unpeelDir.appendingPathComponent("serve.json"))
            if engine?.state == "ready" { return }
            try? await Task.sleep(nanoseconds: 3_000_000_000)
        }
    }
}

/// `serve.json.browserEngine` as the Host publishes it (additive;
/// docs/agents/serve.md). Decoded leniently: any missing field is nil, an
/// unknown state renders as "unknown".
struct HostBrowserEngineStatus: Equatable {
    let state: String
    let version: String?
    let path: String?
    let error: String?

    static func read(at url: URL) -> HostBrowserEngineStatus? {
        guard let data = try? Data(contentsOf: url),
              let json = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let engine = json["browserEngine"] as? [String: Any],
              let state = engine["state"] as? String
        else { return nil }
        return HostBrowserEngineStatus(
            state: state,
            version: engine["version"] as? String,
            path: engine["path"] as? String,
            error: engine["error"] as? String
        )
    }
}

// MARK: - Nav row (.settings-row, SettingsView.svelte:211-271)
