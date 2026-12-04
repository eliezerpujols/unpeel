import AppKit
import XCTest
@testable import UnpeelNative

@MainActor
final class ThemedFolderColorTests: XCTestCase {
    override func tearDown() async throws {
        Theme.colorThemeDark = nil
        Theme.colorThemeLight = nil
    }

    private func resolved(_ color: NSColor, dark: Bool) -> UInt32 {
        var result: UInt32 = 0
        NSAppearance(named: dark ? .darkAqua : .aqua)!.performAsCurrentDrawingAppearance {
            let rgb = color.usingColorSpace(.sRGB)!
            result = TerminalColorTheme.pack(
                rgb.redComponent * 255, rgb.greenComponent * 255, rgb.blueComponent * 255
            )
        }
        return result
    }

    private func theme(_ name: String) throws -> TerminalColorTheme {
        try XCTUnwrap(TerminalThemeCatalog.theme(named: name), name)
    }

    func testDefaultThemeKeepsTheShippedHexes() {
        let expected: [ProjectFolderColor: (String, String)] = [
            .sky: ("#2095C9", "#7DD3FC"), .blue: ("#4F73E6", "#7EA6FF"),
            .violet: ("#7B5BDA", "#B79CFF"), .rose: ("#D75F8F", "#F79AC0"),
            .amber: ("#B87511", "#F8C86A"), .moss: ("#5F9A3D", "#9DD67A"),
            .teal: ("#159B91", "#64DCCB"), .graphite: ("#687083", "#B8BCC8"),
        ]
        for folder in ProjectFolderColor.allCases {
            let (light, dark) = expected[folder]!
            XCTAssertEqual(folder.accentHex(isDark: false), light)
            XCTAssertEqual(folder.accentHex(isDark: true), dark)
            XCTAssertEqual(TerminalColorTheme.hexString(resolved(folder.nsColor, dark: false)).uppercased(), light)
            XCTAssertEqual(TerminalColorTheme.hexString(resolved(folder.nsColor, dark: true)).uppercased(), dark)
        }
    }

    func testFoldersTakeTheThemesPaletteSlot() throws {
        let dracula = try theme("Dracula")
        Theme.colorThemeDark = dracula
        // Dracula's primaries already pass 3:1 and are distinct: exact slots.
        XCTAssertEqual(resolved(ProjectFolderColor.rose.nsColor, dark: true), dracula.palette[1])
        XCTAssertEqual(resolved(ProjectFolderColor.moss.nsColor, dark: true), dracula.palette[2])
        XCTAssertEqual(resolved(ProjectFolderColor.amber.nsColor, dark: true), dracula.palette[3])
        XCTAssertEqual(resolved(ProjectFolderColor.violet.nsColor, dark: true), dracula.palette[5])
        XCTAssertEqual(resolved(ProjectFolderColor.teal.nsColor, dark: true), dracula.palette[6])
        XCTAssertEqual(
            ProjectFolderColor.moss.accentHex(isDark: true),
            TerminalColorTheme.hexString(dracula.palette[2]).uppercased()
        )
        // Light mode still uses the shipped colors while only a dark pick is set.
        XCTAssertEqual(ProjectFolderColor.moss.accentHex(isDark: false), "#5F9A3D")

        let latte = try theme("Catppuccin Latte")
        Theme.colorThemeLight = latte
        XCTAssertEqual(
            OKLab(resolved(ProjectFolderColor.blue.nsColor, dark: false)).hue,
            OKLab(latte.palette[4]).hue, accuracy: 6
        )
    }

    /// Every catalog theme: 8 distinct shades, each ≥ 3:1 on the themed
    /// frame and surface.
    func testEveryCatalogThemeKeepsFoldersDistinctAndReadable() {
        var failures: [String] = []
        var exactSlots = 0, total = 0
        for theme in TerminalThemeCatalog.builtIn {
            let colors = ThemedFolderColors.colors(for: theme)
            let chrome = theme.chrome
            XCTAssertEqual(colors.count, 8)
            for (folder, value) in colors {
                for bg in [chrome.frame, chrome.surface] {
                    let ratio = TerminalColorTheme.contrastRatio(value, bg)
                    if ratio < ThemedFolderColors.minimumContrast {
                        failures.append("\(theme.name) \(folder) \(String(format: "%.2f", ratio)):1")
                    }
                }
                total += 1
                if ThemedFolderColors.slots(folder).contains(where: { theme.palette[$0] == value }) {
                    exactSlots += 1
                }
            }
            let pairs = Array(colors)
            for i in pairs.indices {
                for j in pairs.indices where j > i {
                    let d = OKLab(pairs[i].value).distance(to: OKLab(pairs[j].value))
                    if d < ThemedFolderColors.minimumDistance {
                        failures.append("\(theme.name) \(pairs[i].key)~\(pairs[j].key) ΔE \(String(format: "%.3f", d))")
                    }
                }
            }
        }
        XCTAssertTrue(failures.isEmpty, failures.prefix(40).joined(separator: " | "))
        print("FOLDER-STATS themes=\(TerminalThemeCatalog.builtIn.count) exactSlot=\(exactSlots)/\(total) failures=\(failures.count)")
    }

    func testCuratedThemesKeepFolderHueIdentity() {
        for theme in TerminalThemeCatalog.curated(dark: true) + TerminalThemeCatalog.curated(dark: false) {
            for folder in ProjectFolderColor.allCases where folder != .graphite {
                let value = ThemedFolderColors.color(folder, theme: theme)
                let hue = OKLab(value).hue
                let target = OKLab(folder.shippedHex(isDark: true)).hue
                var delta = abs(hue - target)
                if delta > 180 { delta = 360 - delta }
                XCTAssertLessThanOrEqual(delta, ThemedFolderColors.hueTolerance(folder) + 10, "\(theme.name) \(folder)")
            }
        }
    }

    func testLiveThemeChangeRecolorsFolders() throws {
        let home = FileManager.default.temporaryDirectory
            .appendingPathComponent("unpeel-folders-\(UUID().uuidString.prefix(8))")
        defer { try? FileManager.default.removeItem(at: home) }
        let model = TerminalThemeModel(machineHome: home, watch: false)
        let folder = ProjectFolderColor.rose
        let color = folder.nsColor  // one object, held like a rendered view would
        model.select("default", forDark: true)
        XCTAssertEqual(resolved(color, dark: true), 0xF79AC0)
        model.select("Nord", forDark: true)
        XCTAssertEqual(resolved(color, dark: true), try theme("Nord").palette[1])
        model.select("Dracula", forDark: true)
        XCTAssertEqual(resolved(color, dark: true), try theme("Dracula").palette[1])
        XCTAssertEqual(folder.accentHex(isDark: true),
                       TerminalColorTheme.hexString(try theme("Dracula").palette[1]).uppercased())
        // Gruvbox's red is too dim on its sidebar: same hue, lifted to 3:1.
        let gruvbox = try theme("Gruvbox Dark")
        model.select(gruvbox.name, forDark: true)
        let lifted = resolved(color, dark: true)
        XCTAssertNotEqual(lifted, gruvbox.palette[1])
        XCTAssertEqual(OKLab(lifted).hue, OKLab(gruvbox.palette[1]).hue, accuracy: 4)
        XCTAssertGreaterThanOrEqual(TerminalColorTheme.contrastRatio(lifted, gruvbox.chrome.frame), 3)
    }
}
