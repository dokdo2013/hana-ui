import SwiftUI
import HanaUITokens

public enum HDividerOrientation: String, CaseIterable, Sendable, Hashable {
    case horizontal
    case vertical
}

/// Hairline separator supporting horizontal/vertical orientations, inset, and optional centered label.
public struct HDivider: View {
    @Environment(\.hanaTheme) private var theme

    private let orientation: HDividerOrientation
    private let inset: CGFloat
    private let label: String?

    public init(
        orientation: HDividerOrientation = .horizontal,
        inset: CGFloat = 0,
        label: String? = nil
    ) {
        self.orientation = orientation
        self.inset = inset
        self.label = label
    }

    public var body: some View {
        switch orientation {
        case .horizontal:
            if let label, !label.isEmpty {
                HStack(spacing: theme.space.s4) {
                    lineHorizontal
                    Text(label)
                        .hanaText(theme.typography.caption)
                        .foregroundStyle(theme.color.textTertiary)
                        .fixedSize()
                    lineHorizontal
                }
                .padding(.horizontal, inset)
            } else {
                lineHorizontal
                    .padding(.horizontal, inset)
            }
        case .vertical:
            Rectangle()
                .fill(theme.color.border)
                .frame(width: theme.border.thin)
                .padding(.vertical, inset)
        }
    }

    private var lineHorizontal: some View {
        Rectangle()
            .fill(theme.color.border)
            .frame(height: theme.border.thin)
    }
}
