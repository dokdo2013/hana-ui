import SwiftUI
import HanaUITokens
import HanaUIIcons

public enum HIconButtonVariant: String, CaseIterable, Sendable, Hashable {
    case plain
    case soft
    case filled
    case inverse
    case accent
}

/// Icon-only button with optional badge overlay and accessible touch target.
public struct HIconButton: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Environment(\.isEnabled) private var envEnabled

    private let icon: HIconName
    private let label: String
    private let variant: HIconButtonVariant
    private let size: HanaControlSize?
    private let weight: HIconWeight
    private let badgeCount: Int?
    private let badgeDot: Bool
    private let isDisabled: Bool
    private let onLongPress: (() -> Void)?
    private let action: () -> Void

    @State private var isHovered = false

    public init(
        icon: HIconName,
        label: String,
        variant: HIconButtonVariant = .plain,
        size: HanaControlSize? = nil,
        weight: HIconWeight = .regular,
        badgeCount: Int? = nil,
        badgeDot: Bool = false,
        disabled: Bool = false,
        onLongPress: (() -> Void)? = nil,
        action: @escaping () -> Void = {}
    ) {
        self.icon = icon
        self.label = label
        self.variant = variant
        self.size = size
        self.weight = weight
        self.badgeCount = badgeCount
        self.badgeDot = badgeDot
        self.isDisabled = disabled
        self.onLongPress = onLongPress
        self.action = action
    }

    private var effectiveSize: HanaControlSize {
        size ?? theme.defaultControlSize
    }

    private var visualDiameter: CGFloat {
        switch effectiveSize {
        case .xs: 24
        case .sm: 28
        case .md: 36
        case .lg: 40
        }
    }

    private var effectivelyDisabled: Bool {
        isDisabled || !envEnabled
    }

    private func bgColor(pressed: Bool) -> Color {
        switch variant {
        case .plain:
            if pressed { return theme.color.statePressed }
            if isHovered { return theme.color.stateHover }
            return .clear
        case .soft:
            return pressed || isHovered ? theme.color.surfaceTertiary : theme.color.surfaceSecondary
        case .filled:
            return pressed || isHovered ? theme.color.surfaceSecondary : theme.color.surface
        case .inverse:
            return theme.color.surfaceInverse.opacity(pressed ? 0.85 : 1)
        case .accent:
            if pressed { return theme.color.accentPressed }
            if isHovered { return theme.color.accentHover }
            return theme.color.accent
        }
    }

    private var fgColor: Color {
        switch variant {
        case .plain, .soft, .filled: theme.color.textPrimary
        case .inverse: theme.color.textInverse
        case .accent: theme.color.textOnAccent
        }
    }

    public var body: some View {
        Button {
            guard !effectivelyDisabled else { return }
            HanaHaptics.light()
            action()
        } label: {
            ZStack {
                HIcon(icon, size: .custom(effectiveSize.iconSize), weight: weight, color: fgColor)
            }
            .frame(width: visualDiameter, height: visualDiameter)
        }
        .buttonStyle(
            HIconButtonStyle(
                variant: variant,
                borderColor: variant == .filled ? theme.color.border : .clear,
                borderWidth: variant == .filled ? theme.border.thin : 0,
                shadowLevel: variant == .filled ? .sm : .none,
                scalePressed: theme.motion.scalePressed,
                duration: theme.motion.instant,
                reduceMotion: reduceMotion,
                bgProvider: bgColor
            )
        )
        .overlay(alignment: .topTrailing) {
            if badgeCount != nil || badgeDot {
                HBadge(count: badgeCount, dot: badgeDot, tone: .danger, size: .sm)
                    .offset(x: 4, y: -4)
            }
        }
        .frame(minWidth: HanaPlatform.isIOS ? theme.size.touchTarget : visualDiameter,
               minHeight: HanaPlatform.isIOS ? theme.size.touchTarget : visualDiameter)
        .contentShape(Rectangle())
        .disabled(effectivelyDisabled)
        .opacity(effectivelyDisabled ? 0.45 : 1)
        .onHover { isHovered = $0 }
        .hanaLongPress(onLongPress)
        .accessibilityLabel(label)
    }
}

private struct HIconButtonStyle: ButtonStyle {
    let variant: HIconButtonVariant
    let borderColor: Color
    let borderWidth: CGFloat
    let shadowLevel: HanaShadowLevel
    let scalePressed: CGFloat
    let duration: TimeInterval
    let reduceMotion: Bool
    let bgProvider: (Bool) -> Color

    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .background(bgProvider(configuration.isPressed), in: Circle())
            .overlay(Circle().stroke(borderColor, lineWidth: borderWidth))
            .hanaShadow(shadowLevel)
            .scaleEffect(configuration.isPressed && !reduceMotion ? scalePressed : 1)
            .animation(reduceMotion ? nil : .easeOut(duration: duration), value: configuration.isPressed)
    }
}
