import AppKit
import SwiftUI

struct ComputerUseSettingsPanel: View {
    @ObservedObject var store: UnpeelStore
    @ObservedObject private var control = ComputerControl.shared
    @State private var screenRecording = false
    @State private var accessibility = false

    var body: some View {
        Form {
            Section {} header: {
                SettingsPaneHeader(
                    title: "Computer use",
                    description: "Let agents see the screen and use apps on this Mac."
                )
            }
            Section {
                SettingsRow(
                    "Access",
                    subtitle: store.computerUseAccess.detail(unrestricted: store.computerUnrestricted)
                ) {
                    Picker("Access", selection: Binding(
                        get: { store.computerUseAccess },
                        set: { store.setComputerUseAccess($0) }
                    )) {
                        ForEach(ComputerAccess.allCases) { access in
                            Text(access.label).tag(access)
                        }
                    }
                    .labelsHidden()
                    .fixedSize()
                }
                SettingsToggleRow(
                    "Let agents control any app",
                    subtitle: "Includes browsers with your accounts, terminals and Unpeel.",
                    isOn: Binding(
                        get: { store.computerUnrestricted },
                        set: store.setComputerUnrestricted
                    )
                )
            } header: {
                SettingsSectionHeader(title: "Access")
            }
            Section {
                SettingsRow(
                    control.snapshot.paused ? "Paused" : "Pause computer use",
                    subtitle: UnpeelWorkspaceContext.isDefaultInstance && !control.shortcutAvailable
                        ? "The stop shortcut isn't available. Use Pause or the floating Stop button."
                        : "Press \(GlobalShortcut.computerStop.displayString) to stop it any time."
                ) {
                    if control.snapshot.paused {
                        Button("Resume") { control.setPaused(false) }
                    } else {
                        Button("Pause") { control.setPaused(true) }
                    }
                }
                .help("Stops running actions and pauses computer use in every workspace on this Mac.")
            } header: {
                SettingsSectionHeader(title: "Control")
            }
            Section {
                permissionRow(
                    "Screen Recording", subtitle: "To see the screen.", granted: screenRecording
                ) {
                    ComputerPermissions.requestScreenRecording()
                    NSWorkspace.shared.open(ComputerPermissions.screenRecordingSettingsURL)
                }
                permissionRow(
                    "Accessibility", subtitle: "To click and type.", granted: accessibility
                ) {
                    ComputerPermissions.requestAccessibility()
                    NSWorkspace.shared.open(ComputerPermissions.accessibilitySettingsURL)
                }
            } header: {
                SettingsSectionHeader(title: "macOS permissions")
            }
        }
        .settingsForm()
        .onAppear(perform: refreshPermissions)
        .onReceive(NotificationCenter.default.publisher(for: NSApplication.didBecomeActiveNotification)) { _ in
            refreshPermissions()
        }
    }

    private func permissionRow(
        _ name: String, subtitle: String, granted: Bool, grant: @escaping () -> Void
    ) -> some View {
        SettingsRow(name, subtitle: subtitle) {
            HStack(spacing: 12) {
                Text(granted ? "Granted" : "Not granted")
                    .foregroundStyle(Theme.mutedForeground)
                Button("Grant…") {
                    grant()
                    refreshPermissions()
                }
                .accessibilityLabel("Grant \(name)")
                .disabled(granted)
            }
        }
    }

    private func refreshPermissions() {
        control.refresh()
        screenRecording = ComputerPermissions.screenRecording
        accessibility = ComputerPermissions.accessibility
    }
}
