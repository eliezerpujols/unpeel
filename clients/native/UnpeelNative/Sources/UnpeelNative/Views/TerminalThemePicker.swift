//
//  TerminalThemePicker.swift
//  UnpeelNative
//
//  Settings ▸ Appearance ▸ Themes: a card per theme ("Aa", a `~/` prompt
//  chip, a cursor block and the 16 ANSI colors on the theme's own canvas),
//  one pick for dark mode and one for light mode. Clicking a card applies it
//  everywhere at once (TerminalThemeModel); there is no hover preview.
//

import SwiftUI

struct TerminalThemesSection: View {
    @ObservedObject var model: TerminalThemeModel
    /// Which pick the cards edit. Starts on the appearance Unpeel shows now.
    @State private var editingDark: Bool
    @State private var browsing = false
    @State private var query = ""

    init(model: TerminalThemeModel = .shared, editingDark: Bool? = nil) {
        self.model = model
        _editingDark = State(initialValue: editingDark ?? Theme.isDark(NSApp.effectiveAppearance))
    }

    private static let columns = [
        GridItem(.adaptive(minimum: 138, maximum: 170), spacing: 12, alignment: .top),
    ]

    private var selectedName: String { model.name(forDark: editingDark) }

    var body: some View {
        Section {
            VStack(alignment: .leading, spacing: 14) {
                HStack {
                    SettingsRowLabel(
                        editingDark ? "Dark mode theme" : "Light mode theme",
                        subtitle: editingDark
                            ? "Terminals and the app while Unpeel is dark."
                            : "Terminals and the app while Unpeel is light."
                    )
                    Spacer()
                    Picker("Mode", selection: $editingDark) {
                        Text("Dark").tag(true)
                        Text("Light").tag(false)
                    }
                    .labelsHidden()
                    .pickerStyle(.segmented)
                    .fixedSize()
                }

                group("Default") {
                    card(nil, dark: editingDark)
                }
                group("Built-in") {
                    ForEach(TerminalThemeCatalog.curated(dark: editingDark)) { theme in
                        card(theme, dark: editingDark)
                    }
                }
                let custom = model.customThemes.filter { $0.isDark == editingDark }
                if !custom.isEmpty {
                    group("Custom") {
                        ForEach(custom) { theme in
                            card(theme, dark: editingDark)
                        }
                    }
                }
                browseAll
            }
            .padding(.vertical, SettingsLayout.rowVerticalPadding)
            SettingsToggleRow(
                "Restart Codex to apply theme changes",
                subtitle: "Codex reads colors only when it starts. "
                    + "Idle sessions restart and resume the conversation.",
                isOn: Binding(
                    get: { model.restartAgentsOnThemeChange },
                    set: { model.setRestartAgentsOnThemeChange($0) }
                )
            )
        } header: {
            SettingsSectionHeader(
                title: "Themes",
                description: "Colors every terminal and the window around it. "
                    + "Changes apply at once in every window and workspace."
            )
        }
    }

    private func group<Content: View>(
        _ title: String, @ViewBuilder content: () -> Content
    ) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(title)
                .font(.system(size: 11.5, weight: .medium))
                .foregroundStyle(Theme.mutedForeground)
            LazyVGrid(columns: Self.columns, alignment: .leading, spacing: 14) {
                content()
            }
        }
    }

    private func card(_ theme: TerminalColorTheme?, dark: Bool) -> some View {
        let name = theme?.name ?? TerminalThemeCatalog.defaultName
        return TerminalThemeCard(
            theme: theme,
            defaultIsDark: dark,
            isSelected: selectedName.caseInsensitiveCompare(name) == .orderedSame
        ) {
            model.select(name, forDark: dark)
        }
    }

    @ViewBuilder
    private var browseAll: some View {
        let all = TerminalThemeCatalog.search(query, dark: editingDark)
        VStack(alignment: .leading, spacing: 10) {
            Button {
                browsing.toggle()
            } label: {
                HStack(spacing: 5) {
                    Text(browsing ? "Hide all themes" : "Browse all \(editingDark ? "dark" : "light") themes")
                    AppIconView(icon: browsing ? .chevronUp : .chevronDown, size: 10)
                }
                .font(.system(size: 12, weight: .medium))
                .foregroundStyle(Theme.foreground)
            }
            .buttonStyle(.plain)

            if browsing {
                AppSearchField(prompt: "Search \(all.count) themes", text: $query)
                ScrollView {
                    LazyVGrid(columns: Self.columns, alignment: .leading, spacing: 14) {
                        ForEach(all) { theme in
                            card(theme, dark: editingDark)
                        }
                    }
                    .padding(4)
                }
                .frame(height: 380)
                if all.isEmpty {
                    Text("No \(editingDark ? "dark" : "light") theme matches “\(query)”.")
                        .font(.system(size: 12))
                        .foregroundStyle(Theme.mutedForeground)
                }
            }
        }
    }
}

/// One theme card. `theme == nil` is Unpeel's default palette for the mode.
struct TerminalThemeCard: View {
    let theme: TerminalColorTheme?
    let defaultIsDark: Bool
    let isSelected: Bool
    let action: () -> Void

    private var variant: TerminalPaneStyle.Variant {
        if let theme { return theme.paneVariant }
        let shipped = TerminalPaneStyle()
        return defaultIsDark ? shipped.dark : shipped.light
    }

    private var title: String { theme?.displayName ?? "Unpeel" }

    var body: some View {
        let colors = variant
        let background = Color(hexString: colors.background)
        let foreground = Color(hexString: colors.foreground)
        Button(action: action) {
            VStack(alignment: .leading, spacing: 6) {
                VStack(alignment: .leading, spacing: 8) {
                    HStack(alignment: .firstTextBaseline, spacing: 6) {
                        Text("Aa")
                            .font(.system(size: 17, weight: .semibold))
                            .foregroundStyle(foreground)
                        Spacer(minLength: 0)
                        HStack(spacing: 3) {
                            Text("~/")
                                .font(.system(size: 10, weight: .semibold, design: .monospaced))
                                .foregroundStyle(Color(hexString: colors.palette[2]))
                                .padding(.horizontal, 4)
                                .padding(.vertical, 1)
                                .background(
                                    Color(hexString: colors.palette[2]).opacity(0.16),
                                    in: RoundedRectangle(cornerRadius: 3)
                                )
                            Rectangle()
                                .fill(Color(hexString: colors.cursorColor))
                                .frame(width: 6, height: 12)
                        }
                    }
                    VStack(alignment: .leading, spacing: 4) {
                        ForEach(0..<2, id: \.self) { row in
                            HStack(spacing: 4) {
                                ForEach(0..<8, id: \.self) { column in
                                    Circle()
                                        .fill(Color(hexString: colors.palette[row * 8 + column]))
                                        .frame(width: 9, height: 9)
                                }
                            }
                        }
                    }
                }
                .padding(10)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(background, in: RoundedRectangle(cornerRadius: 8, style: .continuous))
                .overlay(
                    RoundedRectangle(cornerRadius: 8, style: .continuous)
                        .strokeBorder(Theme.foreground.opacity(0.12), lineWidth: 1)
                )
                .padding(3)
                .overlay(
                    RoundedRectangle(cornerRadius: 11, style: .continuous)
                        .strokeBorder(Theme.themeAccent, lineWidth: isSelected ? 2 : 0)
                )

                Text(title)
                    .font(.system(size: 11.5, weight: isSelected ? .semibold : .regular))
                    .foregroundStyle(isSelected ? Theme.foreground : Theme.mutedForeground)
                    .lineLimit(1)
                    .truncationMode(.tail)
                    .padding(.leading, 4)
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .help(theme?.name ?? "Unpeel's own colors")
        .accessibilityLabel(Text(title))
        .accessibilityAddTraits(isSelected ? .isSelected : [])
    }
}

extension Color {
    /// "#rrggbb" (the pane style strings); clear when malformed.
    init(hexString: String) {
        if let value = TerminalColorTheme.parseHex(hexString) {
            self.init(hex: value)
        } else {
            self = .clear
        }
    }
}
