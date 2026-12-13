import SwiftUI
import HanaUITokens

/// Keyboard shortcut keycap display (e.g. "⌘K", "⇧⌘P").
public struct HKbd: View {
    @Environment(\.hanaTheme) private var theme

    private let keys: [String]

    public init(_ key: String) {
        self.keys = [key]
    }

    public init(_ keys: [String]) {
        self.keys = keys
    }

    public var body: some View {
        HStack(spacing: theme.space.s1) {
            ForEach(Array(keys.enumerated()), id: \.offset) { _, key in
                Text(key)
                    .hanaText(theme.typography.caption2)
                    .fontWeight(.medium)
                    .foregroundStyle(theme.color.textSecondary)
                    .padding(.horizontal, theme.space.s2)
                    .padding(.vertical, theme.space.s1)
                    .frame(minWidth: 20, minHeight: 20)
                    .background(theme.color.surfaceSecondary, in: RoundedRectangle(cornerRadius: theme.radius.xs, style: .continuous))
                    .overlay(
                        RoundedRectangle(cornerRadius: theme.radius.xs, style: .continuous)
                            .stroke(theme.color.borderStrong, lineWidth: theme.border.thin)
                    )
            }
        }
        .accessibilityLabel(keys.joined(separator: " "))
    }
}
