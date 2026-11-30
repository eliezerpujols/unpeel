import Foundation
import Testing
import UnpeelShared
@testable import UnpeelNative

struct PluginSettingsListTests {
    @Test func appQuickAccessUsesOneChipWithAllVariantsInHostOrder() {
        let app = RemoteAppSummary(id: "unpeel.app.markdown", name: "Markdown", command: "unpeel-markdown", installed: true)
        let presets = [
            Preset(id: "markdown", label: "Markdown", command: "unpeel-markdown", enabled: true, quickLaunch: true),
            Preset(id: "notes", label: "Notes", command: "unpeel-markdown notes.md", enabled: true, quickLaunch: false),
            Preset(id: "claude", label: "Claude", command: "claude", enabled: true, quickLaunch: true),
        ]
        let groups = collectQuickPresetGroups(presets, apps: [app])
        #expect(groups.map(\.id) == ["unpeel.app.markdown", "claude"])
        #expect(groups[0].presets.map(\.id) == ["markdown", "notes"])
        #expect(groups[0].displayName == "Markdown")
        // Without the App in the Host inventory the starred command is still
        // a chip — a custom one, identified by its leader preset.
        let withoutApp = collectQuickPresetGroups(presets, apps: [])
        #expect(withoutApp.map(\.id) == ["markdown", "claude"])
        #expect(withoutApp[0].cli == nil && withoutApp[0].app == nil)
    }

    @Test func newSessionMenuListsAgentsFirstAndPluginsInTheirOwnSection() {
        UnpeelAppIconCatalog.update([
            RemoteAppSummary(id: "unpeel.app.markdown", name: "Markdown", command: "unpeel-markdown", installed: true),
        ])
        defer { UnpeelAppIconCatalog.update([]) }
        let presets = [
            Preset(id: "markdown", label: "Markdown", command: "unpeel-markdown", enabled: true, quickLaunch: true),
            Preset(id: "codex", label: "codex --yolo", command: "codex --yolo", enabled: true, quickLaunch: true),
            Preset(id: "dev", label: "Dev server", command: "./scripts/dev.sh", enabled: true, quickLaunch: false),
            Preset(id: "notes", label: "Notes", command: "/opt/bin/unpeel-markdown notes.md", enabled: true, quickLaunch: false),
        ]
        let enabled = splitPresetsForNewSessionMenu(presets, pluginsEnabled: true)
        #expect(enabled.agents.map(\.id) == ["codex", "dev"])
        #expect(enabled.plugins.map(\.id) == ["markdown", "notes"])

        let disabled = splitPresetsForNewSessionMenu(presets, pluginsEnabled: false)
        #expect(disabled.agents == enabled.agents)
        #expect(disabled.plugins.isEmpty)
    }

    @Test func diskLaunchChoicesHideFirstPartyPresetsBeforeHostConnection() {
        let presets = [
            "claude", "unpeel-markdown README.md", "unpeel-filetree",
            "'/opt/bin/unpeel-diffs' --cached", "unpeel-usage", "unpeel-other",
        ].enumerated().map { index, command in
            Preset(id: String(index), label: command, command: command, enabled: true, quickLaunch: true)
        }
        let disabled = PluginPresetFilter(pluginsEnabled: false, apps: []).visiblePresets(presets)
        let enabled = PluginPresetFilter(pluginsEnabled: true).visiblePresets(presets)
        #expect(disabled.map(\.command) == ["claude", "unpeel-other"])
        #expect(collectQuickPresetGroups(disabled).map(\.leader.command) == ["claude", "unpeel-other"])
        #expect(enabled == presets)
        // The launcher lists agents in its Agent menu and as search results.
        #expect(LauncherAgentMenu.items(presets: [.newTerminal] + disabled)
            == disabled.map(LauncherAgentMenu.Item.agent) + [.separator, .manageAgents])
        #expect(LauncherAgentMenu.items(presets: [.newTerminal] + enabled)
            == presets.map(LauncherAgentMenu.Item.agent) + [.separator, .manageAgents])
        let searched = LauncherGrid.choices(presets: [.newTerminal] + disabled, query: "unpeel", includesFiles: true)
        #expect(searched.contains(.preset(disabled[1])))
        #expect(!presets.filter { !disabled.contains($0) }.contains { searched.contains(.preset($0)) })
    }

    @Test func hostLaunchChoicesHideCatalogCommandsAndAppIdentities() {
        let app = RemoteAppSummary(id: "local.app.journal", name: "Journal", command: "journal",
                                   installed: true)
        let presets: [RemotePresetSummary] = [
            .init(id: "codex", label: "Codex", command: "codex"),
            .init(id: "notes", label: "Journal", command: "\"/opt/bin/journal\"\tnotes"),
            .init(id: "journal", label: "Journal", command: "a-journal-wrapper", pluginID: app.id),
            .init(id: "usage", label: "Usage", command: "a-usage-wrapper", pluginID: "unpeel.app.usage"),
            .init(id: "dev", label: "Dev server", command: "./scripts/dev.sh"),
        ]
        let enabled = PluginPresetFilter(pluginsEnabled: true, apps: [app]).visibleHostPresets(presets)
        let disabled = PluginPresetFilter(pluginsEnabled: false, apps: [app]).visibleHostPresets(presets)
        #expect(enabled == presets)
        #expect(disabled.map(\.id) == ["codex", "dev"])
    }

    @Test func mixedRowsKeepVariantsTogetherAndIgnoreLegacyProjectOverrides() throws {
        let settings = try JSONDecoder().decode(RemoteWorkspaceSettings.self, from: Data(#"{"pluginOrder":["unpeel.app.markdown","claude"],"availableAgents":[{"id":"claude","name":"Claude","command":"claude","installed":true}],"autoStopArchiveMinutes":120,"sidebarStoppedLimit":5,"browserDefaultAccess":"on","mcpNonchildWriteAccess":"ask","computerAccess":"ask","mcpWorktreeAccess":false,"mcpAutoAddBrowserScreenshots":true}"#.utf8))
        let snapshot = RemoteBootstrapSnapshot(
            macID: "remote", macName: "Remote", folders: [], projects: [],
            presets: [
                .init(id: "base", label: "Project override", command: "ignored", projectID: "project"),
                .init(id: "base", label: "Claude", command: "claude", pluginID: "claude"),
                .init(id: "variant", label: "Plan", command: "claude --plan", pluginID: "claude"),
                .init(id: "markdown", label: "Markdown", command: "unpeel-markdown", pluginID: "unpeel.app.markdown"),
            ],
            workspaceSettings: settings,
            availableApps: [.init(id: "unpeel.app.markdown", name: "Markdown", command: "unpeel-markdown", installed: true)],
            sessions: [], capturedAtUnixMs: 1
        )
        let items = PluginSettingsList.items(in: snapshot, pluginsEnabled: true)
        #expect(items.map(\.id) == ["unpeel.app.markdown", "claude"])
        #expect(items[1].commands.map(\.command) == ["claude", "claude --plan"])

        let agentsOnly = PluginSettingsList.items(in: snapshot, pluginsEnabled: false)
        #expect(agentsOnly == Array(items.dropFirst()))
        #expect(agentsOnly.first?.installed == true)
    }

    @Test func filteredDragPreservesHiddenAndInactiveSlots() {
        #expect(PluginSettingsList.merging(["codex", "claude"], into: ["claude", "hidden", "codex", "inactive"])
                == ["codex", "hidden", "claude", "inactive"])
    }

    @Test func draggingTallCardOpensItsFullHeightBetweenShortRows() {
        // A three-command card is 112pt high. Its 16pt gap moves along with it.
        let ids = ["claude", "codex", "markdown", "git"]
        #expect(PluginListDragController.reordered(ids, source: 0, target: 2) == ["codex", "markdown", "claude", "git"])
        #expect(PluginListDragController.slotOffset(index: 1, source: 0, target: 2, stride: 128) == -128)
        #expect(PluginListDragController.slotOffset(index: 2, source: 0, target: 2, stride: 128) == -128)
        #expect(PluginListDragController.slotOffset(index: 3, source: 0, target: 2, stride: 128) == 0)
        #expect(PluginListDragController.slotOffset(index: 1, source: 0, target: 0, stride: 128) == 0)
    }
}
