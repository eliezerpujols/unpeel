//
//  ThemedFolderColors.swift
//  UnpeelNative
//
//  Project folder colors under a terminal color theme (THEMES-2). A folder
//  keeps its identity (a "blue" project stays blue) but takes its shade from
//  the active theme's ANSI palette: the light pick in light mode, the dark
//  pick in dark mode. With the Default theme `ProjectFolderColor` keeps its
//  shipped hexes exactly.
//
//  Guards, per theme:
//  - Identity: a slot only counts when its hue is near the folder color's
//    shipped hue (graphite: when it is near-neutral). Otherwise the next slot
//    is tried, and finally the shipped color itself.
//  - Readable: ≥ 3:1 (WCAG non-text) against the themed frame AND surface;
//    lightness moves (OKLab L, hue kept) until it passes.
//  - Distinct: OKLab ΔE ≥ `minimumDistance` from every folder color already
//    placed; a clash tries the next slot, then nudges lightness.
//

import AppKit
import Foundation

enum ThemedFolderColors {
    /// The smallest OKLab distance between two folder colors in one theme.
    /// The shipped dark palette's closest pair (sky/teal) sits near 0.09.
    static let minimumDistance = 0.06
    static let minimumContrast = 3.0

    /// Palette slots tried in order, per folder color.
    static func slots(_ color: ProjectFolderColor) -> [Int] {
        switch color {
        case .rose: return [1, 9]
        case .moss: return [2, 10]
        case .amber: return [3, 11]
        case .blue: return [4, 12]
        case .violet: return [5, 13]
        case .teal: return [6, 14]
        case .sky: return [12, 14, 4, 6]
        case .graphite: return [8, 7, 15]
        }
    }

    /// Placement order: the primaries first, then the colors that most often
    /// share a slot with them (sky with blue/cyan, graphite with grays).
    static let order: [ProjectFolderColor] = [
        .rose, .moss, .amber, .blue, .violet, .teal, .sky, .graphite,
    ]

    private static let lock = NSLock()
    nonisolated(unsafe) private static var cache: [String: [ProjectFolderColor: UInt32]] = [:]

    /// The folder colors for `theme` (0xRRGGBB), cached per theme content.
    static func colors(for theme: TerminalColorTheme) -> [ProjectFolderColor: UInt32] {
        let key = cacheKey(theme)
        lock.lock()
        if let hit = cache[key] {
            lock.unlock()
            return hit
        }
        lock.unlock()
        let computed = compute(theme)
        lock.lock()
        cache[key] = computed
        lock.unlock()
        return computed
    }

    static func color(_ folder: ProjectFolderColor, theme: TerminalColorTheme) -> UInt32 {
        colors(for: theme)[folder] ?? folder.shippedHex(isDark: theme.isDark)
    }

    private static func cacheKey(_ theme: TerminalColorTheme) -> String {
        ([theme.name, String(theme.background), String(theme.foreground)]
            + theme.palette.map { String($0) }).joined(separator: ",")
    }

    private static func compute(_ theme: TerminalColorTheme) -> [ProjectFolderColor: UInt32] {
        let chrome = theme.chrome
        let backgrounds = [chrome.frame, chrome.surface]
        var placed: [ProjectFolderColor: UInt32] = [:]
        for folder in order {
            let shipped = folder.shippedHex(isDark: theme.isDark)
            let themed = slots(folder).map { theme.palette[$0] }
                .filter { keepsIdentity($0, of: folder) }
            let others = Array(placed.values)
            var chosen: UInt32?
            // 1. The theme's own slots, as they are (lifted to 3:1).
            for candidate in themed {
                let readable = readable(candidate, on: backgrounds, dark: theme.isDark)
                if isDistinct(readable, from: others) {
                    chosen = readable
                    break
                }
            }
            // 2. The theme's slot, a shade lighter or darker (Nord's sky is
            //    its blue, lifted), so the folder still looks native.
            if chosen == nil, let first = themed.first {
                chosen = lightnessNudged(
                    readable(first, on: backgrounds, dark: theme.isDark),
                    awayFrom: others, on: backgrounds
                )
            }
            // 3. Unpeel's shipped shade.
            if chosen == nil {
                let readable = readable(shipped, on: backgrounds, dark: theme.isDark)
                if isDistinct(readable, from: others) { chosen = readable }
            }
            let candidates = themed + [shipped]
            if chosen == nil {
                chosen = nudged(
                    readable(candidates[0], on: backgrounds, dark: theme.isDark),
                    awayFrom: Array(placed.values), on: backgrounds
                )
            }
            placed[folder] = chosen
        }
        return placed
    }

    // MARK: Guards

    /// Hue within 40° of the shipped color's hue and some chroma; graphite
    /// wants the opposite (near-neutral).
    static func keepsIdentity(_ value: UInt32, of folder: ProjectFolderColor) -> Bool {
        let lab = OKLab(value)
        if folder == .graphite { return lab.chroma < 0.06 }
        guard lab.chroma >= 0.04 else { return false }
        let target = OKLab(folder.shippedHex(isDark: true)).hue
        var delta = abs(lab.hue - target).truncatingRemainder(dividingBy: 360)
        if delta > 180 { delta = 360 - delta }
        return delta <= hueTolerance(folder)
    }

    /// Degrees of hue drift a slot may have and still read as the folder's
    /// color. ANSI magenta is often pink, so violet allows more.
    static func hueTolerance(_ folder: ProjectFolderColor) -> Double {
        switch folder {
        case .violet: return 75
        case .blue: return 70
        case .rose: return 50
        default: return 40
        }
    }

    static func isDistinct<S: Sequence>(_ value: UInt32, from others: S) -> Bool
        where S.Element == UInt32 {
        let lab = OKLab(value)
        return others.allSatisfy { lab.distance(to: OKLab($0)) >= minimumDistance }
    }

    static func meetsContrast(_ value: UInt32, on backgrounds: [UInt32]) -> Bool {
        backgrounds.allSatisfy {
            TerminalColorTheme.contrastRatio(value, $0) >= minimumContrast
        }
    }

    /// Moves OKLab lightness away from the backgrounds (hue and, where the
    /// gamut allows, chroma kept) until the color reaches 3:1 on all of them.
    static func readable(_ value: UInt32, on backgrounds: [UInt32], dark: Bool) -> UInt32 {
        if meetsContrast(value, on: backgrounds) { return value }
        var lab = OKLab(value)
        let step = dark ? 0.02 : -0.02
        for _ in 0..<60 {
            lab.l = min(1, max(0, lab.l + step))
            let candidate = lab.rgb
            if meetsContrast(candidate, on: backgrounds) { return candidate }
            if lab.l <= 0 || lab.l >= 1 { break }
        }
        return dark ? 0xFFFFFF : 0x000000
    }

    /// Up to ±0.18 OKLab L (hue and chroma kept) while staying at 3:1.
    /// Lighter first: a clash is usually a "bright" slot equal to its base
    /// (TokyoNight 12 = 4), and the bright variant should read lighter.
    static func lightnessNudged(
        _ value: UInt32, awayFrom others: [UInt32], on backgrounds: [UInt32]
    ) -> UInt32? {
        let base = OKLab(value)
        for sign in [1.0, -1.0] {
            for magnitude in stride(from: 0.03, through: 0.18, by: 0.03) {
                var lab = base
                lab.l = min(1, max(0, base.l + sign * magnitude))
                let candidate = lab.rgb
                if meetsContrast(candidate, on: backgrounds),
                   isDistinct(candidate, from: others) {
                    return candidate
                }
            }
        }
        return nil
    }

    /// Last resort for a clash: step lightness both ways (and finally hue),
    /// keeping 3:1, until the color is distinct from everything placed.
    static func nudged(_ value: UInt32, awayFrom others: [UInt32], on backgrounds: [UInt32]) -> UInt32 {
        let base = OKLab(value)
        for magnitude in stride(from: 0.03, through: 1.0, by: 0.03) {
            for sign in [1.0, -1.0] {
                var lab = base
                lab.l = min(1, max(0, base.l + sign * magnitude))
                let candidate = lab.rgb
                if meetsContrast(candidate, on: backgrounds),
                   isDistinct(candidate, from: others) {
                    return candidate
                }
            }
        }
        for degrees in stride(from: 15.0, through: 180, by: 15) {
            for sign in [1.0, -1.0] {
                var lab = base
                lab.rotateHue(by: sign * degrees)
                let candidate = lab.rgb
                if meetsContrast(candidate, on: backgrounds),
                   isDistinct(candidate, from: others) {
                    return candidate
                }
            }
        }
        // Extreme themes (a saturated mid-tone background leaves only a thin
        // band of readable shades): search lightness × hue × chroma and keep
        // the readable color farthest from everything placed.
        var best = value
        var bestDistance = -1.0
        let placed = others.map(OKLab.init)
        for l in stride(from: 0.0, through: 1.0, by: 0.02) {
            for chroma in [0.0, 0.04, 0.08, 0.12] {
                for degrees in stride(from: 0.0, to: 360, by: chroma == 0 ? 360 : 20) {
                    let h = degrees * .pi / 180
                    let candidate = OKLab(l: l, a: chroma * cos(h), b: chroma * sin(h)).rgb
                    guard meetsContrast(candidate, on: backgrounds) else { continue }
                    let lab = OKLab(candidate)
                    let nearest = placed.map { lab.distance(to: $0) }.min() ?? 1
                    if nearest > bestDistance {
                        bestDistance = nearest
                        best = candidate
                    }
                }
            }
        }
        return best
    }
}

extension ProjectFolderColor {
    /// The shipped Unpeel shade (the Default theme), 0xRRGGBB.
    func shippedHex(isDark: Bool) -> UInt32 {
        switch (self, isDark) {
        case (.sky, false): return 0x2095C9
        case (.sky, true): return 0x7DD3FC
        case (.blue, false): return 0x4F73E6
        case (.blue, true): return 0x7EA6FF
        case (.violet, false): return 0x7B5BDA
        case (.violet, true): return 0xB79CFF
        case (.rose, false): return 0xD75F8F
        case (.rose, true): return 0xF79AC0
        case (.amber, false): return 0xB87511
        case (.amber, true): return 0xF8C86A
        case (.moss, false): return 0x5F9A3D
        case (.moss, true): return 0x9DD67A
        case (.teal, false): return 0x159B91
        case (.teal, true): return 0x64DCCB
        case (.graphite, false): return 0x687083
        case (.graphite, true): return 0xB8BCC8
        }
    }

    /// The shade for the appearance: the active color theme's, else shipped.
    func resolvedHex(isDark: Bool) -> UInt32 {
        if let theme = Theme.colorTheme(dark: isDark) {
            return ThemedFolderColors.color(self, theme: theme)
        }
        return shippedHex(isDark: isDark)
    }
}

/// OKLab (Björn Ottosson) over sRGB, for perceptual distance and
/// hue-preserving lightness moves.
struct OKLab {
    var l: Double
    var a: Double
    var b: Double

    init(l: Double, a: Double, b: Double) {
        self.l = l
        self.a = a
        self.b = b
    }

    init(_ value: UInt32) {
        let (r8, g8, b8) = TerminalColorTheme.channels(value)
        func linear(_ c: Double) -> Double {
            let s = c / 255
            return s <= 0.04045 ? s / 12.92 : pow((s + 0.055) / 1.055, 2.4)
        }
        let r = linear(r8), g = linear(g8), bl = linear(b8)
        let lc = cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * bl)
        let mc = cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * bl)
        let sc = cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * bl)
        l = 0.2104542553 * lc + 0.7936177850 * mc - 0.0040720468 * sc
        a = 1.9779984951 * lc - 2.4285922050 * mc + 0.4505937099 * sc
        b = 0.0259040371 * lc + 0.7827717662 * mc - 0.8086757660 * sc
    }

    var chroma: Double { (a * a + b * b).squareRoot() }
    /// Degrees, 0..<360.
    var hue: Double {
        let degrees = atan2(b, a) * 180 / .pi
        return degrees < 0 ? degrees + 360 : degrees
    }

    func distance(to other: OKLab) -> Double {
        let dl = l - other.l, da = a - other.a, db = b - other.b
        return (dl * dl + da * da + db * db).squareRoot()
    }

    mutating func rotateHue(by degrees: Double) {
        let c = chroma
        let h = (hue + degrees) * .pi / 180
        a = c * cos(h)
        b = c * sin(h)
    }

    /// Back to sRGB; out-of-gamut colors lose chroma (hue and L kept).
    var rgb: UInt32 {
        var scaled = self
        for _ in 0..<24 {
            if let value = scaled.inGamutRGB { return value }
            scaled.a *= 0.9
            scaled.b *= 0.9
        }
        return OKLab(l: l, a: 0, b: 0).inGamutRGB ?? 0x808080
    }

    private var inGamutRGB: UInt32? {
        let lc = pow(l + 0.3963377774 * a + 0.2158037573 * b, 3)
        let mc = pow(l - 0.1055613458 * a - 0.0638541728 * b, 3)
        let sc = pow(l - 0.0894841775 * a - 1.2914855480 * b, 3)
        let r = 4.0767416621 * lc - 3.3077115913 * mc + 0.2309699292 * sc
        let g = -1.2684380046 * lc + 2.6097574011 * mc - 0.3413193965 * sc
        let bl = -0.0041960863 * lc - 0.7034169029 * mc + 1.7076671252 * sc
        let tolerance = 0.0005
        guard [r, g, bl].allSatisfy({ $0 >= -tolerance && $0 <= 1 + tolerance }) else {
            return nil
        }
        func gamma(_ c: Double) -> Double {
            let v = min(1, max(0, c))
            return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * pow(v, 1 / 2.4) - 0.055)
        }
        return TerminalColorTheme.pack(gamma(r), gamma(g), gamma(bl))
    }
}
