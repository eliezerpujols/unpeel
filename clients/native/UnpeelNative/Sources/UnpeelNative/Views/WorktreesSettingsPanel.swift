//
//  WorktreesSettingsPanel.swift
//  UnpeelNative
//
//  Settings ▸ Worktrees: gated on the Git worktrees experimental feature.
//  Home of the "Show agent worktrees" toggle (provider-created checkouts
//  in the sidebar) and a list of this workspace's worktree child projects
//  with create / reveal / remove.
//

import SwiftUI

struct WorktreesSettingsPanel: View {
    @ObservedObject var store: UnpeelStore

    private var isLocalScope: Bool { store.selectedHostScope == .local }
    private var isLocalMachine: Bool { store.selectedHostScope.isLocalMachine }

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Form {
                Section {} header: {
                    SettingsPaneHeader(
                        title: "Worktrees",
                        description: "Separate copies of a project, so agents can work side by side."
                    )
                }

                if isLocalScope {
                    agentWorktreesSection
                }
                worktreesListSection
            }
            .settingsForm()
        }
    }

    /// Provider-created linked worktrees in the sidebar. Local-scope only:
    /// discovery runs in this instance's UnpeelStore, not on a remote Host.
    private var agentWorktreesSection: some View {
        Section {
            SettingsToggleRow(
                "Show agent worktrees",
                subtitle: "Show copies agents make for themselves in the sidebar.",
                isOn: $store.showAgentWorktrees
            )
            .help("Some agents, like Claude Code, make their own worktree to work in. "
                + "Turning this off hides them again without deleting anything.")

            if store.isExperimentalEnabled(.sessionsMcp) {
                // Same MCP grant as Settings ▸ Permissions, surfaced here
                // because it is a worktree permission. Same store field.
                SettingsToggleRow(
                    "Let agents create worktrees",
                    subtitle: "You still start sessions in them.",
                    isOn: Binding(
                        get: { store.mcpWorktreeAccess },
                        set: { store.setMcpWorktreeAccess($0) }
                    )
                )
            }
        } header: {
            SettingsSectionHeader(title: "Agents")
        }
    }

    private var worktreesListSection: some View {
        Section {
            if worktreeRows.isEmpty {
                SettingsRowLabel("No worktrees yet", subtitle: emptyListCopy)
            } else {
                ForEach(worktreeRows) { row in
                    worktreeRow(row)
                }
            }

            if isLocalMachine, !gitParentProjects.isEmpty {
                newWorktreeControl
            }
        } header: {
            SettingsSectionHeader(title: "In this workspace")
        }
    }

    private var emptyListCopy: String {
        if isLocalScope, !store.showAgentWorktrees {
            return "Create one from a git project, or show agent worktrees above."
        }
        return "Create one from a git project."
    }

    @ViewBuilder
    private var newWorktreeControl: some View {
        let parents = gitParentProjects
        if parents.count == 1, let parent = parents.first {
            Button {
                store.promptCreateWorktree(projectID: parent.id)
            } label: {
                Label("New worktree…", appIcon: .plus)
            }
        } else {
            Menu {
                ForEach(parents) { parent in
                    Button(parent.name, appIcon: .folder) {
                        store.promptCreateWorktree(projectID: parent.id)
                    }
                }
            } label: {
                Label("New worktree…", appIcon: .plus)
            }
        }
    }

    private func worktreeRow(_ row: WorktreeRow) -> some View {
        HStack(spacing: 10) {
            AppIconView(icon: .branch, size: 13)
                .foregroundStyle(Theme.mutedForeground)
                .frame(width: 18)

            VStack(alignment: .leading, spacing: 1) {
                HStack(spacing: 6) {
                    Text(row.project.name)
                        .font(.system(size: 13))
                        .foregroundStyle(Theme.foreground)
                        .lineLimit(1)
                    if row.isAgentCreated {
                        Text("Agent")
                            .font(.system(size: 10, weight: .medium))
                            .foregroundStyle(Theme.mutedForeground)
                            .padding(.horizontal, 6)
                            .padding(.vertical, 2)
                            .background(Theme.mutedForeground.opacity(0.14), in: Capsule())
                    }
                }
                Text(row.detail)
                    .font(.system(size: 10, design: .monospaced))
                    .foregroundStyle(Theme.mutedForeground)
                    .lineLimit(1)
                    .truncationMode(.middle)
                    .help(row.project.path)
            }

            Spacer(minLength: 8)

            if row.sessionCount > 0 {
                Text(row.sessionCount == 1 ? "1 session" : "\(row.sessionCount) sessions")
                    .font(.system(size: 11))
                    .foregroundStyle(Theme.mutedForeground)
            }

            if isLocalMachine || isLocalScope {
                Menu {
                    if isLocalMachine {
                        Button("Reveal in Finder", appIcon: .search) {
                            store.revealInFinder(path: row.project.path)
                        }
                    }
                    if isLocalScope {
                        if isLocalMachine { Divider() }
                        Button("Remove worktree", appIcon: .trash, role: .destructive) {
                            store.removeWorktreeProject(row.project.id)
                        }
                    }
                } label: {
                    AppIconView(icon: .more, size: 13, weight: .semibold)
                        .foregroundStyle(Theme.mutedForeground)
                        .frame(width: 22, height: 22)
                        .contentShape(Rectangle())
                }
                .menuStyle(.borderlessButton)
                .menuIndicator(.hidden)
                .fixedSize()
                .help("More…")
            }
        }
        .padding(.vertical, 2)
        .contextMenu {
            if isLocalMachine {
                Button("Reveal in Finder", appIcon: .search) {
                    store.revealInFinder(path: row.project.path)
                }
            }
            if isLocalScope {
                Button("Remove worktree", appIcon: .trash, role: .destructive) {
                    store.removeWorktreeProject(row.project.id)
                }
            }
        }
    }

    // MARK: - Data

    private struct WorktreeRow: Identifiable {
        let project: Project
        let parentName: String
        let sessionCount: Int

        var id: String { project.id }

        var isAgentCreated: Bool {
            project.id.hasPrefix("native-auto-worktree-")
        }

        var detail: String {
            let branch = project.worktreeBranch ?? ""
            if parentName.isEmpty {
                return branch.isEmpty ? project.path : "\(branch) · \(project.path)"
            }
            if branch.isEmpty {
                return "\(parentName) · \(project.path)"
            }
            return "\(parentName) · \(branch) · \(project.path)"
        }
    }

    private var worktreeRows: [WorktreeRow] {
        let projects = store.displayProjectsByID
        return projects.values
            .filter(\.isWorktree)
            .map { project in
                let parentName = project.parentProjectID
                    .flatMap { projects[$0]?.name } ?? "Project"
                let sessionCount = store.findDisplayNode(project.id)?.sessions.count ?? 0
                return WorktreeRow(
                    project: project,
                    parentName: parentName,
                    sessionCount: sessionCount
                )
            }
            .sorted {
                if $0.parentName != $1.parentName {
                    return $0.parentName.localizedCaseInsensitiveCompare($1.parentName)
                        == .orderedAscending
                }
                return $0.project.name.localizedCaseInsensitiveCompare($1.project.name)
                    == .orderedAscending
            }
    }

    /// Top-level git projects that can grow a new worktree. Matches the
    /// sidebar's "New worktree…" gate (real project, not a worktree child).
    private var gitParentProjects: [Project] {
        store.displayProjectsByID.values
            .filter {
                $0.parentProjectID == nil
                    && $0.isFolder != true
                    && $0.worktreeBranch == nil
                    && UnpeelStore.isGitRepo(path: $0.path)
            }
            .sorted {
                $0.name.localizedCaseInsensitiveCompare($1.name) == .orderedAscending
            }
    }
}
