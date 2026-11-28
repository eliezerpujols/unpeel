import AppKit
import SwiftUI

/// The generated geometry shares a 24-unit canvas. Stroke widths and
/// appearance are applied here for both the SwiftUI and AppKit surfaces.
struct AppIconArtwork {
    let strokes: String
    var fill = ""
    var cutout = ""
    var glass = false
    var inset = 0
    var minimumStroke = 0.0

    func svg(strokeWidth: Double, inverted: Bool) -> String {
        let stroke = glass ? "url(#glass)" : "#FFFFFF"
        let outline = ##"<g stroke="\##(stroke)" stroke-width="\##(max(minimumStroke, strokeWidth))" stroke-linecap="round" stroke-linejoin="round">\##(strokes)</g>"##
        if !cutout.isEmpty {
            return cutoutSVG(outline: outline)
        }

        let side = 24 - 2 * inset
        let gradient = glass ? Self.glassGradient(inverted: inverted) : ""
        return ##"<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="\##(inset) \##(inset) \##(side) \##(side)" fill="none"><defs>\##(gradient)</defs>\##(fill)\##(outline)</svg>"##
    }

    private func cutoutSVG(outline: String) -> String {
        // AppKit samples SVG masks in user-space units. Scale the shared
        // 24-unit geometry inside a 96-unit mask to keep its edges smooth.
        let mask = ##"<mask id="cutout" maskUnits="userSpaceOnUse" x="0" y="0" width="96" height="96"><rect width="96" height="96" fill="#FFFFFF"/><g transform="scale(4)" fill="none" stroke-linecap="round" stroke-linejoin="round">\##(cutout)</g></mask>"##
        return ##"<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96" fill="none"><defs>\##(mask)</defs><g mask="url(#cutout)"><g transform="scale(4)">\##(fill)</g></g><g transform="scale(4)">\##(outline)</g></svg>"##
    }

    private static func glassGradient(inverted: Bool) -> String {
        let stops = inverted
            ? ##"<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.52"/><stop offset="0.55" stop-color="#FFFFFF" stop-opacity="0.80"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.98"/>"##
            : ##"<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.98"/><stop offset="0.45" stop-color="#FFFFFF" stop-opacity="0.80"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.52"/>"##
        return ##"<linearGradient id="glass" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">\##(stops)</linearGradient>"##
    }
}

enum AppIconWeight: Double {
    case light = 1.3
    case regular = 1.5
    case medium = 1.7
    case semibold = 1.9
    case bold = 2.1
}

@MainActor
private enum AppIconImages {
    struct Key: Hashable {
        let icon: AppIcon
        let size: CGFloat
        let weight: AppIconWeight
        let inverted: Bool
    }

    static var cache: [Key: NSImage] = [:]
}

extension AppIcon {
    /// Point-sized template for AppKit controls and native menu labels.
    @MainActor
    func image(size: CGFloat = 14, weight: AppIconWeight = .regular, inverted: Bool = false) -> NSImage {
        let artwork = artwork
        let key = AppIconImages.Key(icon: self, size: size, weight: weight, inverted: artwork.glass && inverted)
        if let image = AppIconImages.cache[key] { return image }

        let svg = artwork.svg(strokeWidth: weight.rawValue, inverted: key.inverted)
        let imageSize = NSSize(width: size, height: size)
        guard let image = NSImage(data: Data(svg.utf8)) else {
            assertionFailure("Could not decode AppIcon.\(rawValue)")
            return NSImage(size: imageSize)
        }
        image.size = imageSize
        image.isTemplate = true
        AppIconImages.cache[key] = image
        return image
    }

    /// Composite a fixed tint for artwork drawn into another AppKit image
    /// or displayed in the transparent computer-use cursor panel.
    @MainActor
    func tintedImage(_ tint: NSColor, size: CGFloat, weight: AppIconWeight = .regular) -> NSImage {
        let template = image(size: size, weight: weight)
        return NSImage(size: template.size, flipped: false) { rect in
            guard let context = NSGraphicsContext.current?.cgContext else { return false }
            context.beginTransparencyLayer(auxiliaryInfo: nil)
            template.draw(in: rect)
            tint.setFill()
            rect.fill(using: .sourceIn)
            context.endTransparencyLayer()
            return true
        }
    }
}

extension Image {
    /// Keep native menu label icons as plain Images so AppKit can extract them.
    @MainActor
    init(appIcon: AppIcon, size: CGFloat = 14, weight: AppIconWeight = .regular, inverted: Bool = false) {
        self.init(nsImage: appIcon.image(size: size, weight: weight, inverted: inverted))
        self = self.renderingMode(.template)
    }
}

extension Label where Title == Text, Icon == Image {
    @MainActor
    init(_ title: LocalizedStringKey, appIcon: AppIcon) {
        self.init { Text(title) } icon: { Image(appIcon: appIcon) }
    }

    @MainActor
    init(_ title: some StringProtocol, appIcon: AppIcon) {
        self.init { Text(title) } icon: { Image(appIcon: appIcon) }
    }
}

extension Button where Label == SwiftUI.Label<Text, Image> {
    @MainActor
    init(_ title: LocalizedStringKey, appIcon: AppIcon, role: ButtonRole? = nil, action: @escaping () -> Void) {
        self.init(role: role, action: action) { SwiftUI.Label(title, appIcon: appIcon) }
    }

    @MainActor
    init(_ title: some StringProtocol, appIcon: AppIcon, role: ButtonRole? = nil, action: @escaping () -> Void) {
        self.init(role: role, action: action) { SwiftUI.Label(title, appIcon: appIcon) }
    }
}

extension Menu where Label == SwiftUI.Label<Text, Image> {
    @MainActor
    init(_ title: LocalizedStringKey, appIcon: AppIcon, @ViewBuilder content: () -> Content) {
        self.init(content: content) { SwiftUI.Label(title, appIcon: appIcon) }
    }
}

extension NSMenuItem {
    @MainActor
    convenience init(title: String, appIcon: AppIcon, action: Selector?, keyEquivalent: String = "") {
        self.init(title: title, action: action, keyEquivalent: keyEquivalent)
        image = appIcon.image()
    }
}

struct AppIconView: View {
    let icon: AppIcon
    var size: CGFloat = 14
    var weight: AppIconWeight = .regular

    @Environment(\.colorScheme) private var colorScheme

    var body: some View {
        Image(appIcon: icon, size: size, weight: weight, inverted: colorScheme == .light)
    }
}
