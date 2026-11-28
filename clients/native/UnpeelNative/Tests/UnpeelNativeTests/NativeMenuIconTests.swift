import AppKit
import SwiftUI
import Testing
@testable import UnpeelNative

@MainActor
struct NativeMenuIconTests {
    @Test
    func appKitItemRetainsItsActionAndShortcut() {
        let action = #selector(NSText.copy(_:))
        let item = NSMenuItem(title: "Copy", appIcon: .copy, action: action, keyEquivalent: "c")

        #expect(item.title == "Copy")
        #expect(item.action == action)
        #expect(item.keyEquivalent == "c")
        expectTemplateImage(item)
    }

    @Test
    func swiftUILabelsReachAppKitAsNativeMenuImages() throws {
        guard #available(macOS 14.4, *) else { return }
        _ = NSApplication.shared
        var renamed = false
        let menu = NSHostingMenu(rootView: Group {
            Button("Rename", appIcon: .edit) { renamed = true }
            Menu("Sort sessions", appIcon: .sort) {
                Picker("Sort sessions", selection: .constant(0)) {
                    Label("Manual", appIcon: .dragOrder).tag(0)
                    Label("Recently updated", appIcon: .history).tag(1)
                }
                .pickerStyle(.inline)
                .labelsHidden()
            }
            Toggle(isOn: .constant(true)) {
                Label("Notify when done", appIcon: .bell)
            }
            Button("Add folder to project…", appIcon: .folderAdd) {}
                .disabled(true)
        })
        menu.update()

        let renameItem = try #require(menu.item(withTitle: "Rename"))
        let sortItem = try #require(menu.item(withTitle: "Sort sessions"))
        let sortMenu = try #require(sortItem.submenu)
        sortMenu.update()
        let manualItem = try #require(sortMenu.item(withTitle: "Manual"))
        let updatedItem = try #require(sortMenu.item(withTitle: "Recently updated"))
        let notifyItem = try #require(menu.item(withTitle: "Notify when done"))
        let addFolderItem = try #require(menu.item(withTitle: "Add folder to project…"))

        for item in [renameItem, sortItem, manualItem, updatedItem, notifyItem, addFolderItem] {
            expectTemplateImage(item)
        }
        #expect(manualItem.state == .on)
        #expect(updatedItem.state == .off)
        #expect(notifyItem.state == .on)
        #expect(!addFolderItem.isEnabled)
        menu.performActionForItem(at: menu.index(of: renameItem))
        #expect(renamed)
    }

    private func expectTemplateImage(_ item: NSMenuItem) {
        #expect(item.view == nil)
        #expect(item.image?.isTemplate == true)
        #expect(item.image?.size == NSSize(width: 14, height: 14))
    }
}
