//
//  TitlebarLayout.swift
//  UnpeelNative
//
//  Which titlebar items fit. The leading button group sits after the
//  traffic lights, the page title centers on the window, and the trailing
//  group (Open-in, local site) hugs the right edge. In a narrow window they
//  would overlap; this decides, from widths alone, what to drop: first the
//  title, then the pin, then the activity menu, then "+". The sidebar
//  toggle always stays. Hysteresis keeps a live resize from flickering an
//  item in and out at its threshold.
//

import SwiftUI

enum TitlebarItem: Int, CaseIterable, Comparable {
    case sidebarToggle
    case activity
    case pin
    case newSession

    static func < (lhs: Self, rhs: Self) -> Bool { lhs.rawValue < rhs.rawValue }
}

struct TitlebarLayout {
    /// Room kept between groups (and between a group and the title).
    static let gap: CGFloat = 8
    /// Extra room a hidden item needs before it comes back.
    static let hysteresis: CGFloat = 16
    static let buttonWidth: CGFloat = 28
    static let buttonSpacing: CGFloat = 4

    struct Visibility: Equatable {
        var showsTitle = true
        var hiddenItems: Set<TitlebarItem> = []

        func shows(_ item: TitlebarItem) -> Bool { !hiddenItems.contains(item) }
    }

    struct Metrics: Equatable {
        var windowWidth: CGFloat = 0
        /// x of the first leading button (after the traffic lights).
        var leadingInset: CGFloat = 80
        /// Leading buttons present in this state, left to right.
        var items: [TitlebarItem] = [.sidebarToggle, .activity, .pin]
        /// The centered title's natural width; nil when no title strip shows.
        var titleWidth: CGFloat?
        /// From the trailing group's left edge to the window's right edge.
        var trailingWidth: CGFloat = 0
    }

    /// Drop order: the title, then the pin, the activity menu, and "+".
    private static let dropOrder: [Drop] = [.title, .item(.pin), .item(.activity), .item(.newSession)]

    private enum Drop: Equatable {
        case title
        case item(TitlebarItem)
    }

    static func resolve(_ metrics: Metrics, previous: Visibility? = nil) -> Visibility {
        // An unmeasured window (first layout pass) shows everything.
        guard metrics.windowWidth > 0 else { return previous ?? Visibility() }
        let drops = dropOrder.filter { drop in
            switch drop {
            case .title: return metrics.titleWidth != nil
            case let .item(item): return metrics.items.contains(item)
            }
        }
        var level = previous.map { count(of: drops, droppedIn: $0) } ?? 0

        // Too tight for the current level: drop more until it fits.
        while level < drops.count, !fits(metrics, dropping: drops.prefix(level), margin: 0) {
            level += 1
        }
        // Room again: restore only with the hysteresis margin.
        while level > 0, fits(metrics, dropping: drops.prefix(level - 1), margin: hysteresis) {
            level -= 1
        }
        return visibility(dropping: drops.prefix(level))
    }

    /// The leading group's right edge with these items shown.
    static func leadingEdge(_ metrics: Metrics, showing items: [TitlebarItem]) -> CGFloat {
        guard !items.isEmpty else { return metrics.leadingInset }
        let count = CGFloat(items.count)
        return metrics.leadingInset + count * buttonWidth + (count - 1) * buttonSpacing
    }

    private static func fits(
        _ metrics: Metrics,
        dropping drops: ArraySlice<Drop>,
        margin: CGFloat
    ) -> Bool {
        let shown = metrics.items.filter { !drops.contains(.item($0)) }
        let left = leadingEdge(metrics, showing: shown)
        let right = metrics.windowWidth - metrics.trailingWidth
        if let title = metrics.titleWidth, !drops.contains(.title) {
            let titleLeft = (metrics.windowWidth - title) / 2
            let titleRight = titleLeft + title
            return left + gap + margin <= titleLeft && titleRight + gap + margin <= right
        }
        return left + gap + margin <= right
    }

    private static func count(of drops: [Drop], droppedIn visibility: Visibility) -> Int {
        // The level is how far down the drop order the previous result went.
        var level = 0
        for (index, drop) in drops.enumerated() {
            let dropped: Bool
            switch drop {
            case .title: dropped = !visibility.showsTitle
            case let .item(item): dropped = !visibility.shows(item)
            }
            if dropped { level = index + 1 }
        }
        return level
    }

    private static func visibility(dropping drops: ArraySlice<Drop>) -> Visibility {
        var result = Visibility()
        for drop in drops {
            switch drop {
            case .title: result.showsTitle = false
            case let .item(item): result.hiddenItems.insert(item)
            }
        }
        return result
    }
}

// MARK: - Measurement plumbing

/// The centered title's natural width, reported by `TitleBarView`.
struct TitlebarTitleWidthKey: PreferenceKey {
    static let defaultValue: CGFloat? = nil
    static func reduce(value: inout CGFloat?, nextValue: () -> CGFloat?) {
        value = nextValue() ?? value
    }
}

/// The trailing chip group's width including its edge inset.
struct TitlebarTrailingWidthKey: PreferenceKey {
    static let defaultValue: CGFloat = 0
    static func reduce(value: inout CGFloat, nextValue: () -> CGFloat) {
        value = max(value, nextValue())
    }
}

private struct TitlebarShowsTitleKey: EnvironmentKey {
    static let defaultValue = true
}

extension EnvironmentValues {
    /// False when the window is too narrow for the centered title.
    var titlebarShowsTitle: Bool {
        get { self[TitlebarShowsTitleKey.self] }
        set { self[TitlebarShowsTitleKey.self] = newValue }
    }
}

/// Holds the latest measurements without invalidating RootView on every
/// resize frame; only a changed `Visibility` is published as state.
@MainActor
final class TitlebarFitBox {
    var metrics = TitlebarLayout.Metrics()
}
