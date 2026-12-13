import SwiftUI
import HanaUITokens
import HanaUIIcons

public enum HTagVariant: String, CaseIterable, Sendable, Hashable {
    case subtle
    case solid
    case outline
    case overlay
}

public enum HTagSize: String, CaseIterable, Sendable, Hashable {
    case sm
    case md

    public var height: CGFloat {
        switch self {
        case .sm: 20
        case .md: 24
        }
    }
}

/// Compact semantic label tag with subtle/solid/outline/overlay variants and optional dismiss button.
public struct HTag: View {
    @Environment(\.hanaTheme) private var theme

    private let text: String
    private let tone: HTone
    private let variant: HTagVariant
    private let size: HTagSize
    private let dot: Bool
    private let icon: HIconName?
    private let onRemove: (() -> Void)?

    public init(
        _ text: String,
        tone: HTone = .neutral,
        variant: HTagVariant = .subtle,
        size: HTagSize = .md,
        dot: Bool = false,
        icon: HIconName? = nil,
        onRemove: (() -> Void)? = nil
    ) {
        self.text = text
        self.tone = tone
        self.variant = variant
        self.size = size
        self.dot = dot
        self.icon = icon
        self.onRemove = onRemove
    }

    private var bgColor: Color {
        switch variant {
        case .subtle: theme.color.toneSubtleBackground(tone)
        case .solid: theme.color.toneSolid(tone)
        case .outline: .clear
        case .overlay: theme.color.surfaceOnMedia
        }
    }

    private var fgColor: Color {
        switch variant {
        case .subtle: theme.color.toneForeground(tone)
        case .solid: theme.color.toneOnSolid(tone)
        case .outline: theme.color.toneForeground(tone)
        case .overlay: theme.color.textOnMedia
        }
    }

    private var borderColor: Color {
        switch variant {
        case .outline: theme.color.toneBorder(tone)
        case .overlay: theme.color.borderOnMedia
        case .subtle, .solid: .clear
        }
    }

    public var body: some View {
        HStack(spacing: theme.space.s2) {
            if dot {
                Circle()
                    .fill(variant == .solid ? fgColor : theme.color.toneSolid(tone))
                    .frame(width: 6, height: 6)
            } else if let icon {
                HIcon(icon, size: .custom(size == .sm ? 12 : 14), color: fgColor)
            }

            Text(text)
                .hanaText(size == .sm ? theme.typography.caption2 : theme.typography.caption)
                .fontWeight(.medium)
                .lineLimit(1)

            if let onRemove {
                Button {
                    HanaHaptics.light()
                    onRemove()
                } label: {
                    HIcon(.close, size: .custom(12), color: fgColor)
                }
                .buttonStyle(.plain)
                .accessibilityLabel("Remove \(text)")
            }
        }
        .foregroundStyle(fgColor)
        .padding(.horizontal, size == .sm ? theme.space.s3 : theme.space.s4)
        .frame(minHeight: size.height)
        .background(bgColor, in: Capsule())
        .overlay(
            Capsule().stroke(borderColor, lineWidth: (variant == .outline || variant == .overlay) ? theme.border.thin : 0)
        )
    }
}
