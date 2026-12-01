import AppKit
import SwiftUI
import UnpeelShared
import XCTest
@testable import UnpeelNative

/// SESSION-ICONS-1/-2: every session row draws an icon in the status slot
/// (the agent's own by default, or the user's pick), with the activity dot
/// on top.
@MainActor
final class SessionIconTests: XCTestCase {
    // MARK: Model

    func testEverySessionIconHasMacArtwork() {
        for icon in UnpeelSessionIcon.allCases {
            XCTAssertNotNil(
                AppIcon(rawValue: "session" + icon.rawValue.prefix(1).uppercased() + icon.rawValue.dropFirst()),
                "no AppIcon for \(icon.rawValue): add its SessionIcon row to hugeicons-mapping.md"
            )
        }
    }

    func testNoPickOrAnUnknownNameShowsTheAgentIcon() {
        var entry = SessionEntry(id: "s-1", projectID: "p", label: "x", command: "claude", createdAt: 0, status: .idle)
        XCTAssertEqual(entry.iconChoice, .agent)
        entry.icon = "spaceship"
        XCTAssertEqual(entry.iconChoice, .agent)
        entry.icon = "leaf"
        XCTAssertEqual(entry.iconChoice, .custom(.leaf))
    }

    func testRemoteSummaryCarriesOnlyAUserPickIntoTheSidebarEntry() {
        func entry(icon: String?, source: String?) -> SessionEntry {
            UnpeelStore.sessionEntry(fromRemote: RemoteSessionSummary(
                id: "s", projectID: "p", title: "t", command: "claude",
                createdAtUnixMs: 1, status: .running, activity: .idle,
                icon: icon, iconSource: source
            ))
        }
        XCTAssertEqual(entry(icon: "lighthouse", source: "user").iconChoice, .custom(.lighthouse))
        XCTAssertEqual(entry(icon: "lighthouse", source: nil).iconChoice, .agent,
                       "a SESSION-ICONS-1 Host's automatic icon is the agent's")
        XCTAssertNil(entry(icon: "lighthouse", source: nil).icon)
        XCTAssertEqual(entry(icon: nil, source: nil).iconChoice, .agent)
    }

    // MARK: Right-side agent glyph

    func testTheRightGlyphHidesOnlyWhileTheSlotShowsTheAgent() {
        func row(_ icon: String?, pending: SessionIconChoice? = nil) -> SessionRowView {
            var session = SessionEntry(id: "s", projectID: "p", label: "x", command: "codex", createdAt: 0, status: .idle)
            session.icon = icon
            var row = SessionRowView(session: session, depth: 1, isSelected: false, onSelect: {})
            row.sessionIcon = pending
            return row
        }
        XCTAssertEqual(row(nil).leadingArtwork, .agent(appID: nil, command: "codex"))
        XCTAssertFalse(row(nil).showsTrailingAgentGlyph, "agent mode: shown once, on the left")
        XCTAssertEqual(row("rocket").leadingArtwork, .custom(.rocket))
        XCTAssertTrue(row("rocket").showsTrailingAgentGlyph, "custom icon: the agent stays legible")
        XCTAssertFalse(row("rocket", pending: .agent).showsTrailingAgentGlyph, "a pending reset")
        XCTAssertTrue(row(nil, pending: .custom(.leaf)).showsTrailingAgentGlyph, "a pending pick")
    }

    // MARK: Row badge

    func testBadgeKeepsTheStatusSlotsPrecedence() {
        func badge(_ status: SessionStatus, unread: Bool = false, childAttention: Bool = false) -> SessionIconBadge? {
            var row = SessionRowView(
                session: SessionEntry(id: "s", projectID: "p", label: "x", command: "claude", createdAt: 0, status: status),
                depth: 1,
                isSelected: false,
                onSelect: {}
            )
            row.isUnread = unread
            if childAttention {
                row.subagent = SubagentParentPresentation(
                    childCount: 1, isCollapsed: true, childNeedsAttention: true, childIsBusy: false
                )
            }
            return row.leadingBadge
        }
        XCTAssertEqual(badge(.busy, unread: true), .spinner(command: "claude"))
        XCTAssertEqual(badge(.attention, unread: true), .attention)
        XCTAssertEqual(badge(.idle, unread: true), .unread)
        XCTAssertEqual(badge(.idle, childAttention: true), .attention, "a collapsed child bubbles up")
        XCTAssertNil(badge(.idle), "no activity: only the icon")
        XCTAssertNil(badge(.exited))
    }

    func testTheDotRendersOnTopOfTheIcon() throws {
        _ = NSApplication.shared
        let center = SessionIconStatusSlot.badgeCenter
        let agentDot = try render(SessionIconStatusSlot(
            artwork: .agent(appID: nil, command: "claude"), badge: .unread
        ))
        let blue = try XCTUnwrap(agentDot.colorAt(
            x: Int(center.x * 4), y: Int(center.y * 4)
        )?.usingColorSpace(.sRGB))
        XCTAssertGreaterThan(blue.blueComponent, blue.redComponent, "the unread dot sits on the agent mark")
        let withDot = try render(SessionIconStatusSlot(artwork: .custom(.rocket), badge: .attention))
        let pixel = try XCTUnwrap(withDot.colorAt(
            x: Int(center.x * 4), y: Int(center.y * 4)
        )?.usingColorSpace(.sRGB))
        // Theme.attention is #F59E0B: the badge, not the icon stroke, owns
        // its corner.
        XCTAssertGreaterThan(pixel.alphaComponent, 0.9)
        XCTAssertEqual(pixel.redComponent, 0xF5 / 255.0, accuracy: 0.06)
        XCTAssertEqual(pixel.greenComponent, 0x9E / 255.0, accuracy: 0.06)
        XCTAssertEqual(pixel.blueComponent, 0x0B / 255.0, accuracy: 0.08)

        // The icon itself still draws everywhere outside the badge.
        let plain = try render(SessionIconStatusSlot(artwork: .custom(.rocket), badge: nil))
        XCTAssertGreaterThan(opaquePixels(plain), 0)
        XCTAssertLessThanOrEqual(
            opaquePixels(withDot, excludingBadge: true),
            opaquePixels(plain, excludingBadge: true),
            "the badge only ever removes icon pixels around itself"
        )
    }

    // MARK: Change through the shared marker (local scope)

    func testPickingAndResettingTheIconUseTheSharedMarkerTheHostReads() throws {
        let env = ProcessInfo.processInfo.environment
        guard let home = env["UNPEEL_HOME"], !home.isEmpty,
              !home.hasPrefix(NSHomeDirectory() + "/.unpeel") else {
            throw XCTSkip("Session icon store tests need a private UNPEEL_HOME")
        }
        _ = NSApplication.shared
        XCTAssertTrue(Keychain.current is InMemoryKeychainBackend)
        let id = "icon-test-\(UUID().uuidString.prefix(8))"
        let dir = URL(fileURLWithPath: home).appendingPathComponent("app-sessions/\(id)")
        let markerURL = dir.appendingPathComponent("icon.json")
        try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        defer { try? FileManager.default.removeItem(at: dir) }
        let store = UnpeelStore(deferInitialScan: true)

        store.setSessionIcon(id, choice: .custom(.cactus))
        XCTAssertEqual(store.pendingSessionIcons[id], .custom(.cactus), "the pick shows immediately")
        let marker = try JSONSerialization.jsonObject(with: Data(contentsOf: markerURL)) as? [String: Any]
        XCTAssertEqual(marker?["icon"] as? String, "cactus")
        XCTAssertEqual(marker?["source"] as? String, "user")
        var published = SessionEntry(id: id, projectID: "p", label: "x", command: "", createdAt: 0, status: .idle)
        published.icon = "cactus"
        store.settlePendingSessionIcons(with: [id: published])
        XCTAssertNil(store.pendingSessionIcons[id], "settles once the state catches up")

        store.setSessionIcon(id, choice: .agent)
        XCTAssertFalse(FileManager.default.fileExists(atPath: markerURL.path), "reset removes the pick")
        published.icon = nil
        store.settlePendingSessionIcons(with: [id: published])
        XCTAssertNil(store.pendingSessionIcons[id])
    }

    // MARK: Helpers

    private func render<V: View>(_ view: V) throws -> NSBitmapImageRep {
        let host = NSHostingView(rootView: view.frame(width: 16, height: 16))
        host.appearance = NSAppearance(named: .darkAqua)
        host.frame = NSRect(x: 0, y: 0, width: 16, height: 16)
        host.layoutSubtreeIfNeeded()
        let rep = try XCTUnwrap(NSBitmapImageRep(
            bitmapDataPlanes: nil, pixelsWide: 64, pixelsHigh: 64,
            bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
            colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0
        ))
        rep.size = host.bounds.size
        host.cacheDisplay(in: host.bounds, to: rep)
        return rep
    }

    /// Opaque pixel count, optionally ignoring the badge's corner.
    private func opaquePixels(_ rep: NSBitmapImageRep, excludingBadge: Bool = false) -> Int {
        let center = SessionIconStatusSlot.badgeCenter
        let radius = SessionIconStatusSlot.cutoutDiameter / 2 + 0.5
        var count = 0
        for y in 0..<rep.pixelsHigh {
            for x in 0..<rep.pixelsWide {
                if excludingBadge {
                    let dx = Double(x) / 4 - center.x
                    let dy = Double(y) / 4 - center.y
                    if (dx * dx + dy * dy).squareRoot() <= radius { continue }
                }
                if (rep.colorAt(x: x, y: y)?.alphaComponent ?? 0) > 0.5 { count += 1 }
            }
        }
        return count
    }
}
