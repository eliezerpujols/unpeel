import AppKit
import SwiftUI
import XCTest
@testable import UnpeelNative

/// Offscreen review renders for THEMES-2: the real sidebar with all eight
/// folder colors, and the Folder color menu rows (real swatch images), under
/// Default and four themes. Opt-in: UNPEEL_FOLDER_SNAPSHOT_DIR plus a private
/// UNPEEL_HOME. Windows are never ordered on screen.
@MainActor
final class ThemedFolderSnapshotHarnessTests: XCTestCase {
    override func tearDown() async throws {
        Theme.colorThemeDark = nil
        Theme.colorThemeLight = nil
    }

    func testRenderThemedFolders() throws {
        let env = ProcessInfo.processInfo.environment
        guard let dir = env["UNPEEL_FOLDER_SNAPSHOT_DIR"], !dir.isEmpty else {
            throw XCTSkip("Set UNPEEL_FOLDER_SNAPSHOT_DIR to render folder snapshots")
        }
        guard let home = env["UNPEEL_HOME"], !home.isEmpty,
              !home.hasPrefix(NSHomeDirectory() + "/.unpeel") else {
            throw XCTSkip("Folder snapshots need a private UNPEEL_HOME")
        }
        try FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        _ = NSApplication.shared
        SelectionChipPaint.rendersFlatForSnapshots = true
        defer { SelectionChipPaint.rendersFlatForSnapshots = false }
        let model = TerminalThemeModel(
            machineHome: URL(fileURLWithPath: home).appendingPathComponent("theme-home"),
            watch: false
        )

        let store = UnpeelStore(deferInitialScan: true)
        let names = ["website", "billing", "mobile", "docs", "infra", "research", "design", "notes"]
        var projects: [Project] = []
        var colors: [String: ProjectFolderColor] = [:]
        for (index, folder) in ProjectFolderColor.allCases.enumerated() {
            let id = "p\(index)"
            let path = URL(fileURLWithPath: home).appendingPathComponent(names[index])
            try FileManager.default.createDirectory(at: path, withIntermediateDirectories: true)
            projects.append(Project(
                id: id, name: "\(names[index]) · \(folder.title)", path: path.path,
                parentProjectID: nil, sortOrder: nil, isFolder: nil,
                worktreeBranch: nil, workspacesEnabled: nil, mcpBlocked: nil
            ))
            colors[id] = folder
        }
        store.setSessionsForTesting(projects: projects, sessions: [], selectedSessionID: nil)
        store.setProjectFolderColorsForTesting(colors)

        let looks: [(name: String, dark: Bool, theme: String)] = [
            ("default-dark", true, "default"),
            ("default-light", false, "default"),
            ("tokyonight", true, "TokyoNight"),
            ("gruvbox-dark", true, "Gruvbox Dark"),
            ("nord", true, "Nord"),
            ("catppuccin-latte", false, "Catppuccin Latte"),
        ]
        var lines: [String] = []
        for look in looks {
            model.select(look.theme, forDark: look.dark)
            let size = NSSize(width: 520, height: 420)
            let view = HStack(spacing: 0) {
                ZStack {
                    SidebarBackground()
                    SidebarView(store: store, sessionDragController: SidebarSessionDragController())
                }
                .frame(width: 280)
                FolderPickerMock()
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                    .background(SidebarBackground())
            }
            .frame(width: size.width, height: size.height)
            try render(view, size: size, dark: look.dark, to: "\(dir)/folders-\(look.name).png")
            let hexes = ProjectFolderColor.allCases
                .map { "\($0.rawValue)=\($0.accentHex(isDark: look.dark))" }
                .joined(separator: " ")
            lines.append("\(look.name): \(hexes)")
        }
        try lines.joined(separator: "\n").write(
            to: URL(fileURLWithPath: dir).appendingPathComponent("folder-hexes.txt"),
            atomically: true, encoding: .utf8
        )
    }

    private func render<V: View>(_ view: V, size: NSSize, dark: Bool, to path: String) throws {
        let appearance = NSAppearance(named: dark ? .darkAqua : .aqua)
        // Menu swatches resolve against the app's appearance, as a real menu
        // does; this test process has no window on screen.
        NSApp.appearance = appearance
        defer { NSApp.appearance = nil }
        let host = NSHostingView(rootView: view)
        host.appearance = appearance
        host.frame = NSRect(origin: .zero, size: size)
        let window = NSWindow(
            contentRect: NSRect(origin: .zero, size: size),
            styleMask: [.borderless], backing: .buffered, defer: false
        )
        window.isReleasedWhenClosed = false
        window.appearance = appearance
        window.contentView = host
        XCTAssertFalse(window.isVisible)
        for _ in 0..<8 {
            host.layoutSubtreeIfNeeded()
            RunLoop.main.run(until: Date().addingTimeInterval(0.06))
        }
        host.display()
        let rep = try XCTUnwrap(host.bitmapImageRepForCachingDisplay(in: host.bounds))
        host.cacheDisplay(in: host.bounds, to: rep)
        try XCTUnwrap(rep.representation(using: .png, properties: [:]))
            .write(to: URL(fileURLWithPath: path))
        XCTAssertFalse(window.isVisible)
        window.contentView = nil
        window.close()
    }
}

/// The Folder color submenu's rows (an NSMenu cannot render offscreen): the
/// same `FolderColorMenuRow` labels the menu shows, on a menu-like card.
private struct FolderPickerMock: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text("Folder color")
                .font(.system(size: 11, weight: .semibold))
                .foregroundStyle(Theme.mutedForeground)
            FolderColorMenuRow(title: "Default", color: nil, isSelected: false)
            Divider()
            ForEach(ProjectFolderColor.allCases) { color in
                FolderColorMenuRow(title: color.title, color: color, isSelected: color == .blue)
            }
        }
        .font(.system(size: 13))
        .foregroundStyle(Theme.foreground)
        .padding(12)
        .frame(width: 180, alignment: .leading)
        .background(SurfaceBackdrop().clipShape(RoundedRectangle(cornerRadius: 10)))
        .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(Theme.foreground.opacity(0.1)))
    }
}
