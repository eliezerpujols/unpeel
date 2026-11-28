import AppKit
import SwiftUI
import UnpeelShared

/// One Host-backed panel for Local, loopback workspaces, SSH, Direct and Link.
/// Its identity changes with the selected scope; in-flight responses are also
/// fenced by RemoteHostRuntime's connection generation.
struct GitSettingsPanel: View {
    @ObservedObject var store: UnpeelStore
    @ObservedObject var runtime: RemoteHostRuntime
    @State private var settings: RemoteGitSettings?
    @State private var hasLoaded = false
    @State private var name = ""
    @State private var email = ""
    @State private var identityEdited = false
    @State private var errorMessage: String?
    @State private var connectionError: String?
    @State private var submitting = false
    @State private var actionTask: Task<Void, Never>?
    @State private var initiatedLoginID: String?
    @State private var openedLoginID: String?
    @State private var disconnectAccount: String?
    @State private var installerSessionID: String?
    @State private var terminalOwner = UUID()

    private var canRead: Bool { runtime.supportsHostOperation(RemoteControlProtocol.gitSettingsReadCapability) }
    private var canWrite: Bool { runtime.supportsHostOperation(RemoteControlProtocol.gitSettingsSetCapability) }
    private var busy: Bool { submitting || settings?.checking == true || settings?.operation?.isRunning == true }
    private var hostName: String { store.selectedScopeDisplayName ?? "This Mac" }

    var body: some View {
        VStack(spacing: 0) {
            Form {
                Section {} header: {
                    SettingsPaneHeader(title: "Git", description: "GitHub sign-in and your commit name on \(hostName).")
                }
                if canRead {
                    if let settings, hasLoaded {
                        githubSection(settings)
                        identitySection(settings)
                        Section {
                            SettingsRow(
                                "Shared settings",
                                subtitle: "Every workspace under the same user account uses these."
                            ) {
                                Button("Refresh") { perform(.init(action: "refresh")) }
                                    .disabled(busy || !canWrite)
                            }
                        }
                    } else {
                        SettingsWaitingSection(scopeName: hostName)
                    }
                } else {
                    Section {
                        SettingsRowLabel(
                            "Not available yet",
                            subtitle: "Connect to \(hostName) and update Unpeel there to use Git settings."
                        )
                    }
                }
                if let message = errorMessage ?? settings?.operation?.error ?? settings?.error ?? connectionError {
                    Section { Text(message).foregroundStyle(.red).textSelection(.enabled) }
                }
            }
            .settingsForm()

            if let sessionID = installerSessionID {
                VStack(spacing: 0) {
                    HStack {
                        Text("Install GitHub CLI on \(hostName)")
                        Spacer()
                        Button("Check installation") { perform(.init(action: "refresh")) }.disabled(busy)
                        Button { installerSessionID = nil; updateTerminal() } label: { AppIconView(icon: .close, size: 12) }
                            .accessibilityLabel("Hide setup terminal")
                    }.font(.system(size: 12)).padding(12)
                    if let pane = runtime.terminalPane(for: sessionID) {
                        RemoteTerminalPaneHostView(pane: pane, backgroundColor: Theme.terminalBackgroundNSColor, isActive: true)
                            .id(sessionID).frame(height: 230)
                    } else {
                        RemoteTerminalPreparingView(sessionTitle: "GitHub CLI setup", state: runtime.connectionState)
                            .frame(height: 230)
                    }
                }.background(Theme.terminalBackground)
            }
        }
        .task { await poll() }
        .onDisappear {
            actionTask?.cancel()
            runtime.setAuxiliaryTerminalSessions([], owner: terminalOwner)
        }
        .confirmationDialog("Disconnect GitHub on \(hostName)?", isPresented: Binding(
            get: { disconnectAccount != nil }, set: { if !$0 { disconnectAccount = nil } }
        ), titleVisibility: .visible) {
            if let account = disconnectAccount {
                Button("Disconnect @\(account)", role: .destructive) {
                    disconnectAccount = nil
                    perform(.init(action: "disconnectGithub", login: account))
                }
            }
            Button("Cancel", role: .cancel) { disconnectAccount = nil }
        } message: {
            Text("Signs this account out of GitHub CLI on \(hostName), for every workspace under the same user. It stays authorized on GitHub.")
        }
    }

    @ViewBuilder
    private func githubSection(_ settings: RemoteGitSettings) -> some View {
        Section {
            if !settings.githubCliInstalled {
                SettingsRowLabel("GitHub CLI isn't installed", subtitle: "Unpeel uses it to sign in to GitHub.")
                if let command = settings.githubCliInstallCommand {
                    Text(command).font(.system(size: 12, design: .monospaced)).textSelection(.enabled)
                    Button("Install GitHub CLI…") { install(command) }
                        .disabled(submitting || runtime.snapshot?.projects.isEmpty != false)
                    if runtime.snapshot?.projects.isEmpty != false {
                        Text("Add a folder to this workspace first.")
                            .font(.system(size: 12)).foregroundStyle(Theme.mutedForeground)
                    }
                }
                Link("GitHub CLI installation instructions", destination: URL(string: "https://cli.github.com/")!)
            } else {
                HStack {
                    SettingsRowLabel(
                        settings.github.state == "connected" ? "Connected as @\(settings.github.login ?? "")" : settings.github.state == "error" ? "GitHub connection needs attention" : "Not connected",
                        subtitle: settings.github.environmentToken
                            ? "Signed in with a token from the environment."
                            : credentialStorageNote(settings)
                    )
                    Spacer()
                    if busy { ProgressView().controlSize(.small) }
                    if let login = settings.github.login, !settings.github.environmentToken {
                        Button("Disconnect…") { disconnectAccount = login }.disabled(busy || !canWrite)
                    }
                    if settings.github.state != "connected", !settings.github.environmentToken {
                        Button("Sign in with GitHub") {
                            let action = RemoteGitSettingsAction(action: "connectGithub")
                            initiatedLoginID = action.requestID
                            perform(action)
                        }.disabled(busy || !canWrite)
                    }
                }
                if settings.github.state == "connected" {
                    if settings.github.gitConfigured {
                        Label("Git HTTPS access configured", appIcon: .checkCircle)
                            .foregroundStyle(Theme.mutedForeground)
                    } else {
                        Button("Configure Git access") { perform(.init(action: "setupGit")) }
                            .disabled(busy || !canWrite || !settings.gitInstalled)
                    }
                }
                if let operation = settings.operation, operation.isRunning, operation.action == "connectGithub" {
                    if let code = operation.userCode, operation.githubAuthorizationURL != nil {
                        VStack(alignment: .leading, spacing: 8) {
                            Text(code).font(.system(size: 24, weight: .semibold, design: .monospaced)).textSelection(.enabled)
                            Text("Paste this code into GitHub in your browser.")
                                .font(.system(size: 12)).foregroundStyle(Theme.mutedForeground)
                            Button("Copy Code and Open GitHub") { openAuthorization(operation) }
                        }
                    } else {
                        Text("Starting GitHub sign-in…").foregroundStyle(Theme.mutedForeground)
                    }
                    Button("Cancel sign-in") { perform(.init(action: "cancelGithub", operationID: operation.id)) }
                        .disabled(submitting || !canWrite)
                }
            }
        } header: {
            SettingsSectionHeader(title: "GitHub")
        }
        .help("Your GitHub sign-in stays on \(hostName). It is never sent to Unpeel's service.")
    }

    /// One short line about where GitHub CLI keeps the token.
    private func credentialStorageNote(_ settings: RemoteGitSettings) -> String? {
        guard settings.github.state == "connected" else { return nil }
        switch settings.github.credentialStorage {
        case "keyring": return "Saved in the system keychain."
        case "file": return "Saved in a plain-text file. Set up a keychain and sign in again."
        default: return "Run gh auth status to see where it's saved."
        }
    }

    private func identitySection(_ settings: RemoteGitSettings) -> some View {
        Section {
            if settings.gitInstalled {
                TextField("Name", text: Binding(get: { name }, set: { name = $0; identityEdited = true }))
                TextField("Email", text: Binding(get: { email }, set: { email = $0; identityEdited = true }))
                SettingsResetRow(title: "Save") {
                    perform(.init(action: "setIdentity", name: name, email: email))
                }
                .disabled(busy || !canWrite || (name == settings.name && email == settings.email))
            } else {
                SettingsRowLabel("Git isn't installed on \(hostName)")
            }
        } header: {
            SettingsSectionHeader(title: "Commit name and email", description: "Used for new commits.")
        }
        .help("A repository's own Git settings can override these.")
    }

    @MainActor private func poll() async {
        let scope = store.selectedHostScope.paneScopeID
        while !Task.isCancelled, store.selectedHostScope.paneScopeID == scope {
            if canRead {
                do {
                    let value = try await runtime.gitSettings()
                    guard !Task.isCancelled, store.selectedHostScope.paneScopeID == scope else { return }
                    connectionError = nil
                    accept(value)
                } catch is CancellationError {
                    if Task.isCancelled || store.selectedHostScope.paneScopeID != scope { return }
                }
                catch { if !Task.isCancelled, store.selectedHostScope.paneScopeID == scope { connectionError = error.localizedDescription } }
            }
            do { try await Task.sleep(for: .seconds(1)) } catch { return }
        }
    }

    @MainActor private func accept(_ value: RemoteGitSettings) {
        if !identityEdited && !value.checking && value.operation?.isRunning != true {
            name = value.name
            email = value.email
        }
        settings = value
        if !value.checking { hasLoaded = true }
        if let operation = value.operation, operation.id == initiatedLoginID,
           openedLoginID != operation.id, operation.githubAuthorizationURL != nil {
            openedLoginID = operation.id
            openAuthorization(operation)
        }
    }

    @MainActor private func openAuthorization(_ operation: RemoteGitSettings.Operation) {
        guard let url = operation.githubAuthorizationURL, let code = operation.userCode else { return }
        NSPasteboard.general.clearContents()
        NSPasteboard.general.setString(code, forType: .string)
        if !NSWorkspace.shared.open(url) { errorMessage = "Could not open GitHub. Open github.com/login/device and enter the code above." }
    }

    @MainActor private func perform(_ action: RemoteGitSettingsAction) {
        let scope = store.selectedHostScope.paneScopeID
        submitting = true
        errorMessage = nil
        actionTask = Task { @MainActor in
            defer { submitting = false }
            do {
                guard !Task.isCancelled, store.selectedHostScope.paneScopeID == scope else { return }
                try await runtime.setGitSettings(action)
                guard !Task.isCancelled, store.selectedHostScope.paneScopeID == scope else { return }
                if action.action == "setIdentity" { identityEdited = false }
                let value = try await runtime.gitSettings()
                guard !Task.isCancelled, store.selectedHostScope.paneScopeID == scope else { return }
                accept(value)
            } catch is CancellationError { }
            catch { if !Task.isCancelled, store.selectedHostScope.paneScopeID == scope { errorMessage = error.localizedDescription } }
        }
    }

    @MainActor private func install(_ command: String) {
        guard let projectID = runtime.snapshot?.projects.first?.id else { return }
        let scope = store.selectedHostScope.paneScopeID
        submitting = true
        actionTask = Task { @MainActor in
            defer { submitting = false }
            do {
                guard !Task.isCancelled, store.selectedHostScope.paneScopeID == scope else { return }
                let sessionID = try await runtime.createSession(projectID: projectID, command: command, selectOnCreate: false)
                guard !Task.isCancelled, store.selectedHostScope.paneScopeID == scope else { return }
                installerSessionID = sessionID
                updateTerminal()
            } catch { if !Task.isCancelled, store.selectedHostScope.paneScopeID == scope { errorMessage = error.localizedDescription } }
        }
    }

    @MainActor private func updateTerminal() {
        runtime.setAuxiliaryTerminalSessions(installerSessionID.map { Set([$0]) } ?? [], owner: terminalOwner)
    }
}
