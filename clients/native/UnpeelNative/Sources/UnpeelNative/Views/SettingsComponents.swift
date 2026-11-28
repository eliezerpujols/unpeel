//
//  SettingsComponents.swift
//  UnpeelNative
//
//  The Settings page design system. Every page is a grouped Form (macOS
//  renders the rounded group cards and row separators natively) built from
//  the same few pieces:
//
//    Form { … }.settingsForm()          the page: centered column, card style
//    SettingsPaneHeader(title:, description:)   title + one short sentence
//    Section { rows } header: { SettingsSectionHeader(title:) }
//                                        a small heading over one card
//    SettingsRow(title, subtitle:) { control }  title, optional one-line
//                                        gray subtitle, control on the right
//    SettingsToggleRow(title, subtitle:, isOn:)  the common switch row
//    SettingsValueRow(label:, value:)    read-only value row
//
//  Rare or technical detail goes in `.help` tooltips or an "Advanced"
//  disclosure, never in paragraphs under a heading.
//

import SwiftUI

/// Spacing and size tokens for Settings pages.
enum SettingsLayout {
    /// The content column: grouped Form adds 20pt gutters, so cards are
    /// `columnWidth - 40` wide.
    static let columnWidth: CGFloat = 700
    /// Gap above each section heading (card bottom → next heading).
    static let sectionHeadingTop: CGFloat = -6
    static let sectionHeadingBottom: CGFloat = 4
    /// Extra vertical padding inside rows, on top of Form's own insets
    /// (~12–14pt per side in total).
    static let rowVerticalPadding: CGFloat = 4
    static let pageTitleFont = Font.system(size: 24, weight: .semibold)
    static let pageSubtitleFont = Font.system(size: 13)
    static let sectionTitleFont = Font.system(size: 13, weight: .semibold)
    static let rowTitleFont = Font.system(size: 13)
    static let rowSubtitleFont = Font.system(size: 11.5)
    /// Readable measure for header and helper text.
    static let textMeasure: CGFloat = 540
}

extension View {
    /// The shared page style for a Settings Form.
    func settingsForm() -> some View {
        formStyle(.grouped)
            .scrollContentBackground(.hidden)
    }
}

/// Page title and one short sentence. Used as the `header:` of a leading
/// empty Section, so it scrolls with the content under the breadcrumb
/// (grouped-Form rows always grow a card; Section headers do not).
struct SettingsPaneHeader: View {
    let title: String
    var description = ""

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(title)
                .font(SettingsLayout.pageTitleFont)
                .foregroundStyle(Theme.foreground)
            if !description.isEmpty {
                Text(description)
                    .font(SettingsLayout.pageSubtitleFont)
                    .foregroundStyle(Theme.mutedForeground)
                    .lineSpacing(2)
                    .fixedSize(horizontal: false, vertical: true)
                    .frame(maxWidth: SettingsLayout.textMeasure, alignment: .leading)
            }
        }
        .textCase(nil)
        .padding(.top, 8)
        .padding(.bottom, 16)
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

/// A small heading over one group card, with an optional one-line note.
struct SettingsSectionHeader: View {
    let title: String
    var description = ""

    var body: some View {
        VStack(alignment: .leading, spacing: 3) {
            Text(title)
                .font(SettingsLayout.sectionTitleFont)
                .foregroundStyle(Theme.foreground)
            if !description.isEmpty {
                Text(description)
                    .font(.system(size: 12))
                    .foregroundStyle(Theme.mutedForeground)
                    .lineSpacing(2)
                    .fixedSize(horizontal: false, vertical: true)
                    .frame(maxWidth: SettingsLayout.textMeasure, alignment: .leading)
            }
        }
        .textCase(nil)
        .padding(.top, SettingsLayout.sectionHeadingTop)
        .padding(.bottom, SettingsLayout.sectionHeadingBottom)
    }
}

/// A row's leading title and optional one-line gray subtitle.
struct SettingsRowLabel: View {
    let title: String
    var subtitle: String?

    init(_ title: String, subtitle: String? = nil) {
        self.title = title
        self.subtitle = subtitle
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 2) {
            Text(title)
                .font(SettingsLayout.rowTitleFont)
                .foregroundStyle(Theme.foreground)
            if let subtitle, !subtitle.isEmpty {
                Text(subtitle)
                    .font(SettingsLayout.rowSubtitleFont)
                    .foregroundStyle(Theme.mutedForeground)
                    .lineSpacing(1.5)
                    .fixedSize(horizontal: false, vertical: true)
                    .frame(maxWidth: 440, alignment: .leading)
            }
        }
        .padding(.vertical, SettingsLayout.rowVerticalPadding)
    }
}

/// Title (+ subtitle) on the left, any control on the right.
struct SettingsRow<Control: View>: View {
    let title: String
    var subtitle: String?
    @ViewBuilder let control: () -> Control

    init(
        _ title: String,
        subtitle: String? = nil,
        @ViewBuilder control: @escaping () -> Control
    ) {
        self.title = title
        self.subtitle = subtitle
        self.control = control
    }

    var body: some View {
        LabeledContent {
            control()
        } label: {
            SettingsRowLabel(title, subtitle: subtitle)
        }
    }
}

/// The common switch row.
struct SettingsToggleRow: View {
    let title: String
    var subtitle: String?
    @Binding var isOn: Bool

    init(_ title: String, subtitle: String? = nil, isOn: Binding<Bool>) {
        self.title = title
        self.subtitle = subtitle
        self._isOn = isOn
    }

    var body: some View {
        SettingsRow(title, subtitle: subtitle) {
            Toggle("", isOn: $isOn)
                .toggleStyle(.switch)
                .labelsHidden()
                .controlSize(.small)
        }
    }
}

/// Label + trailing value text row (System Settings "About"-style rows).
struct SettingsValueRow: View {
    let label: String
    let value: String

    var body: some View {
        LabeledContent {
            Text(value)
                .font(.system(size: 13))
                .monospacedDigit()
                .foregroundStyle(Theme.mutedForeground)
        } label: {
            SettingsRowLabel(label)
        }
    }
}

/// A row-style "Advanced" disclosure inside a card: tucks rare or technical
/// controls away from the default view.
struct SettingsAdvancedDisclosure<Content: View>: View {
    var title = "Advanced"
    @ViewBuilder let content: () -> Content
    @State private var expanded = false

    var body: some View {
        DisclosureGroup(isExpanded: $expanded) {
            content()
        } label: {
            Text(title)
                .font(SettingsLayout.rowTitleFont)
                .foregroundStyle(Theme.foreground)
        }
    }
}

/// A trailing "Reset" button row, for groups with a revert-to-default.
struct SettingsResetRow: View {
    var title = "Reset to default"
    var disabled = false
    let action: () -> Void

    var body: some View {
        HStack {
            Spacer()
            Button(title, action: action)
                .controlSize(.small)
                .disabled(disabled)
        }
    }
}

/// App color swatches as one trailing row control.
struct AppTintPicker: View {
    let selection: AppTint
    let select: (AppTint) -> Void

    var body: some View {
        HStack(spacing: 2) {
            ForEach(AppTint.allCases) { tint in
                AppTintSwatch(tint: tint, isSelected: selection == tint) {
                    select(tint)
                }
            }
        }
    }
}

/// "Loading…" placeholder card while a workspace's settings arrive.
struct SettingsWaitingSection: View {
    let scopeName: String

    var body: some View {
        Section {
            HStack(spacing: 8) {
                ProgressView().controlSize(.small)
                Text("Loading \(scopeName)'s settings…")
                    .font(.system(size: 13))
                    .foregroundStyle(Theme.mutedForeground)
            }
            .padding(.vertical, SettingsLayout.rowVerticalPadding)
        }
    }
}

/// An error card, shown only while there is a message.
struct SettingsErrorSection: View {
    let message: String?

    var body: some View {
        if let message {
            Section {
                Text(message)
                    .font(.system(size: 12))
                    .foregroundStyle(.red)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
    }
}
