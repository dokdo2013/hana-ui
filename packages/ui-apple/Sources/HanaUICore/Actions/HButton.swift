import SwiftUI
import HanaUITokens
import HanaUIIcons

public enum HButtonVariant: String, CaseIterable, Sendable, Hashable {
    case primary
    case secondary
    case outline
    case ghost
    case danger
    case inverse
}

public enum HButtonTone: String, CaseIterable, Sendable, Hashable {
    case neutral
    case danger
    case onMedia
}

/// Hana UI primary action button with full variant/tone/size/shape/loading/shortcut parity.
public struct HButton: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Environment(\.isEnabled) private var envEnabled

    private let title: String
    private let variant: HButtonVariant
    private let tone: HButtonTone
    private let size: HanaControlSize?
    private let shape: HShape
    private let isLoading: Bool
    private let block: Bool
    private let isDisabled: Bool
    private let icon: HIconName?
    private let iconEnd: HIconName?
    private let shortcut: String?
    private let onLongPress: (() -> Void)?
    private let action: () -> Void

    @State private var isHovered = false

    public init(
        _ title: String,
        variant: HButtonVariant = .primary,
        tone: HButtonTone = .neutral,
        size: HanaControlSize? = nil,
        shape: HShape = .default,
        loading: Bool = false,
        block: Bool = false,
        disabled: Bool = false,
        icon: HIconName? = nil,
        iconEnd: HIconName? = nil,
        shortcut: String? = nil,
        onLongPress: (() -> Void)? = nil,
        action: @escaping () -> Void = {}
    ) {
        self.title = title
        self.variant = variant
        self.tone = tone
        self.size = size
        self.shape = shape
        self.isLoading = loading
        self.block = block
        self.isDisabled = disabled
        self.icon = icon
        self.iconEnd = iconEnd
        self.shortcut = shortcut
        self.onLongPress = onLongPress
        self.action = action
    }

    private var effectiveSize: HanaControlSize {
        size ?? theme.defaultControlSize
    }

    private var effectivelyDisabled: Bool {
        isDisabled || isLoading || !envEnabled
    }

    private var cornerRadius: CGFloat {
        shape == .pill ? theme.radius.full : effectiveSize.cornerRadius
    }

    private func backgroundColor(pressed: Bool) -> Color {
        if tone == .onMedia {
            return pressed || isHovered ? theme.color.surfaceOnMediaHover : theme.color.surfaceOnMedia
        }
        switch variant {
        case .primary:
            if pressed { return theme.color.accentPressed }
            if isHovered { return theme.color.accentHover }
            return theme.color.accent
        case .secondary:
            if pressed { return theme.color.surfaceTertiary }
            if isHovered { return theme.color.surfaceTertiary }
            return theme.color.surfaceSecondary
        case .outline:
            if pressed { return theme.color.statePressed }
            if isHovered { return theme.color.stateHover }
            return .clear
        case .ghost:
            if pressed { return theme.color.statePressed }
            if isHovered { return theme.color.stateHover }
            return .clear
        case .danger:
            return theme.color.danger.opacity(pressed ? 0.85 : (isHovered ? 0.92 : 1))
        case .inverse:
            return theme.color.surfaceInverse.opacity(pressed ? 0.85 : (isHovered ? 0.92 : 1))
        }
    }

    private var foregroundColor: Color {
        if tone == .onMedia { return theme.color.textOnMedia }
        if tone == .danger && (variant == .ghost || variant == .outline || variant == .secondary) {
            return theme.color.dangerText
        }
        switch variant {
        case .primary: return theme.color.textOnAccent
        case .secondary, .outline, .ghost: return theme.color.textPrimary
        case .danger: return theme.color.textOnDanger
        case .inverse: return theme.color.textInverse
        }
    }

    private var borderColor: Color {
        if tone == .onMedia { return theme.color.borderOnMedia }
        if variant == .outline {
            return tone == .danger ? theme.color.danger : theme.color.borderStrong
        }
        return .clear
    }

    public var body: some View {
        Button {
            guard !effectivelyDisabled else { return }
            HanaHaptics.light()
            action()
        } label: {
            HStack(spacing: theme.space.s3) {
                if isLoading {
                    HSpinner(size: .sm, color: foregroundColor)
                } else if let icon {
                    HIcon(icon, size: .custom(effectiveSize.iconSize), color: foregroundColor)
                }

                Text(title)
                    .hanaText(effectiveSize.textStyle)
                    .fontWeight(.medium)
                    .lineLimit(1)

                if let iconEnd, !isLoading {
                    HIcon(iconEnd, size: .custom(effectiveSize.iconSize), color: foregroundColor)
                }

                if let shortcut, !shortcut.isEmpty {
                    HKbd(shortcut)
                }
            }
            .foregroundStyle(foregroundColor)
            .padding(.horizontal, effectiveSize.horizontalPadding)
            .frame(minHeight: effectiveSize.height)
            .frame(maxWidth: block ? .infinity : nil)
        }
        .buttonStyle(
            HButtonStyle(
                cornerRadius: cornerRadius,
                borderColor: borderColor,
                borderWidth: (variant == .outline || tone == .onMedia) ? theme.border.thin : 0,
                scalePressed: theme.motion.scalePressed,
                duration: theme.motion.instant,
                reduceMotion: reduceMotion,
                backgroundProvider: backgroundColor
            )
        )
        .disabled(effectivelyDisabled)
        .opacity(effectivelyDisabled ? 0.48 : 1)
        .onHover { hovering in
            isHovered = hovering
        }
        .hanaLongPress(onLongPress)
        .accessibilityLabel(title)
        .accessibilityAddTraits(.isButton)
    }
}

private struct HButtonStyle: ButtonStyle {
    let cornerRadius: CGFloat
    let borderColor: Color
    let borderWidth: CGFloat
    let scalePressed: CGFloat
    let duration: TimeInterval
    let reduceMotion: Bool
    let backgroundProvider: (Bool) -> Color

    func makeBody(configuration: Configuration) -> some View {
        let shape = RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
        configuration.label
            .background(backgroundProvider(configuration.isPressed), in: shape)
            .overlay(shape.stroke(borderColor, lineWidth: borderWidth))
            .contentShape(shape)
            .scaleEffect(configuration.isPressed && !reduceMotion ? scalePressed : 1)
            .animation(reduceMotion ? nil : .easeOut(duration: duration), value: configuration.isPressed)
    }
}
