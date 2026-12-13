import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Hana-styled wrapper around SwiftUI `ShareLink` supporting `URL` and `String` payloads.
public struct HShareAction: View {
    private enum SharePayload: Sendable {
        case url(URL)
        case text(String)
    }

    @Environment(\.hanaTheme) private var theme

    private let title: String
    private let payload: SharePayload
    private let subject: String?
    private let message: String?
    private let variant: HButtonVariant
    private let size: HanaControlSize?
    private let shape: HShape
    private let icon: HIconName?
    private let block: Bool

    public init(
        _ title: String = "Share",
        item: URL,
        subject: String? = nil,
        message: String? = nil,
        variant: HButtonVariant = .secondary,
        size: HanaControlSize? = nil,
        shape: HShape = .default,
        icon: HIconName? = .share,
        block: Bool = false
    ) {
        self.title = title
        self.payload = .url(item)
        self.subject = subject
        self.message = message
        self.variant = variant
        self.size = size
        self.shape = shape
        self.icon = icon
        self.block = block
    }

    public init(
        _ title: String = "Share",
        item: String,
        subject: String? = nil,
        message: String? = nil,
        variant: HButtonVariant = .secondary,
        size: HanaControlSize? = nil,
        shape: HShape = .default,
        icon: HIconName? = .share,
        block: Bool = false
    ) {
        self.title = title
        self.payload = .text(item)
        self.subject = subject
        self.message = message
        self.variant = variant
        self.size = size
        self.shape = shape
        self.icon = icon
        self.block = block
    }

    private var effectiveSize: HanaControlSize {
        size ?? theme.defaultControlSize
    }

    private var cornerRadius: CGFloat {
        shape == .pill ? theme.radius.full : effectiveSize.cornerRadius
    }

    private var backgroundColor: Color {
        switch variant {
        case .primary: theme.color.accent
        case .secondary: theme.color.surfaceSecondary
        case .outline, .ghost: .clear
        case .danger: theme.color.danger
        case .inverse: theme.color.surfaceInverse
        }
    }

    private var foregroundColor: Color {
        switch variant {
        case .primary: theme.color.textOnAccent
        case .secondary, .outline, .ghost: theme.color.textPrimary
        case .danger: theme.color.textOnDanger
        case .inverse: theme.color.textInverse
        }
    }

    private var borderColor: Color {
        variant == .outline ? theme.color.borderStrong : .clear
    }

    @ViewBuilder
    public var body: some View {
        switch payload {
        case .url(let url):
            ShareLink(
                item: url,
                subject: subject.map { Text($0) },
                message: message.map { Text($0) }
            ) {
                buttonLabel
            }
            .buttonStyle(.plain)

        case .text(let text):
            ShareLink(
                item: text,
                subject: subject.map { Text($0) },
                message: message.map { Text($0) }
            ) {
                buttonLabel
            }
            .buttonStyle(.plain)
        }
    }

    private var buttonLabel: some View {
        let shape = RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
        return HStack(spacing: theme.space.s3) {
            if let icon {
                HIcon(icon, size: .custom(effectiveSize.iconSize), color: foregroundColor)
            }
            Text(title)
                .hanaText(effectiveSize.textStyle)
                .foregroundStyle(foregroundColor)
                .lineLimit(1)
        }
        .padding(.horizontal, effectiveSize.horizontalPadding)
        .frame(maxWidth: block ? .infinity : nil)
        .frame(height: effectiveSize.height)
        .background(backgroundColor, in: shape)
        .overlay(shape.stroke(borderColor, lineWidth: variant == .outline ? theme.border.thin : 0))
        .contentShape(shape)
    }
}
