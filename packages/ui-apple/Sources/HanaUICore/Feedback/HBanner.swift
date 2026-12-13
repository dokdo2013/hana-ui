import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Inline status banner for notices, warnings, and errors with optional action and dismiss button.
public struct HBanner: View {
    @Environment(\.hanaTheme) private var theme

    private let tone: HTone
    private let title: String?
    private let message: String?
    private let icon: HIconName?
    private let showIcon: Bool
    private let density: HDensity
    private let actionTitle: String?
    private let onAction: (() -> Void)?
    private let onClose: (() -> Void)?

    public init(
        tone: HTone = .neutral,
        title: String? = nil,
        message: String? = nil,
        icon: HIconName? = nil,
        showIcon: Bool = true,
        density: HDensity = .md,
        actionTitle: String? = nil,
        onAction: (() -> Void)? = nil,
        onClose: (() -> Void)? = nil
    ) {
        self.tone = tone
        self.title = title
        self.message = message
        self.icon = icon
        self.showIcon = showIcon
        self.density = density
        self.actionTitle = actionTitle
        self.onAction = onAction
        self.onClose = onClose
    }

    private var defaultIcon: HIconName? {
        switch tone {
        case .danger, .warning: .warningCircle
        case .success: .checkCircle
        case .info: .info
        case .neutral, .accent, .violet: nil
        }
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
        let resolvedIcon = icon ?? defaultIcon

        HStack(alignment: density == .sm ? .center : .top, spacing: theme.space.s4) {
            if showIcon, let resolvedIcon {
                HIcon(
                    resolvedIcon,
                    size: .sm,
                    weight: .fill,
                    color: theme.color.toneForeground(tone)
                )
                .padding(.top, density == .sm ? 0 : 2)
            }

            VStack(alignment: .leading, spacing: theme.space.s1) {
                if let title {
                    Text(title)
                        .hanaText(density == .sm ? theme.typography.callout : theme.typography.label)
                        .fontWeight(.semibold)
                        .foregroundStyle(theme.color.toneForeground(tone))
                }
                if let message {
                    Text(message)
                        .hanaText(density == .sm ? theme.typography.caption : theme.typography.callout)
                        .foregroundStyle(theme.color.textPrimary)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)

            if let actionTitle, let onAction {
                HButton(actionTitle, variant: .secondary, size: .xs, action: onAction)
            }

            if let onClose {
                HIconButton(icon: .close, label: "Dismiss", variant: .plain, size: .xs, action: onClose)
            }
        }
        .padding(.horizontal, theme.space.s5)
        .padding(.vertical, density == .sm ? theme.space.s3 : theme.space.s4)
        .background(theme.color.toneSubtleBackground(tone), in: shape)
        .overlay(shape.stroke(theme.color.toneBorder(tone).opacity(0.28), lineWidth: theme.border.thin))
        .accessibilityElement(children: .contain)
    }
}
