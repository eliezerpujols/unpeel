//
//  AppSearchField.swift
//  UnpeelNative
//
//  The app's one inline search field (Settings ▸ Agents / Plugins, the
//  new-pane launcher): search icon, plain text field, quiet filled rounded
//  rectangle. Shared so every list search looks identical.
//

import SwiftUI

struct AppSearchField: View {
    /// The field's resting fill and corner radius; launcher tiles reuse the
    /// fill as their quiet surface.
    static let fill = Theme.foreground.opacity(0.05)
    static let cornerRadius: CGFloat = 8

    let prompt: String
    @Binding var text: String
    var focus: FocusState<Bool>.Binding? = nil
    var onSubmit: () -> Void = {}

    var body: some View {
        HStack(spacing: 7) {
            AppIconView(icon: .search).foregroundStyle(Theme.mutedForeground)
            field
        }
        .font(.system(size: 12))
        .padding(8)
        .background(Self.fill, in: RoundedRectangle(cornerRadius: Self.cornerRadius))
    }

    @ViewBuilder
    private var field: some View {
        let base = TextField(prompt, text: $text)
            .textFieldStyle(.plain)
            .onSubmit(onSubmit)
        if let focus {
            base.focused(focus)
        } else {
            base
        }
    }
}
