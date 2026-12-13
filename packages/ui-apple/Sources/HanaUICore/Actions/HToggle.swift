import SwiftUI
import HanaUITokens
import HanaUIIcons

public enum HToggleVariant: String, CaseIterable, Sendable, Hashable {
    case ghost
    case outline
    case secondary
}

/// Pressable toggle button (matches Web Toggle).
public struct HToggle: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Environment(\.isEnabled) private var envEnabled

    @Binding private var isPressed: Bool
    private let title: String?
    private let icon: HIconName?
    private let variant: HToggleVariant
    private let size: HanaControlSize?
    private let shape: HShape
    private let isDisabled: Bool
    private let accessibilityLabelText: String?

    @State private var isHovered = false

    public init(
        _ title: String? = nil,
        isPressed: Binding<Bool>,
        icon: HIconName? = nil,
        variant: HToggleVariant = .ghost,
        size: HanaControlSize? = nil,
        shape: HShape = .default,
        disabled: Bool = false,
        accessibilityLabel: String? = nil
    ) {
        self.title = title
        self._isPressed = isPressed
        self.icon = icon
        self.variant = variant
        self.size = size
        self.shape = shape
        self.isDisabled = disabled
        self.accessibilityLabelText = accessibilityLabel
    }

    private var effectiveSize: HanaControlSize {
        size ?? theme.defaultControlSize
    }

    private var effectivelyDisabled: Bool {
        isDisabled || !envEnabled
    }

    private var cornerRadius: CGFloat {
        shape == .pill ? theme.radius.full : effectiveSize.cornerRadius
    }

    private var bgColor: Color {
        if isPressed {
            return theme.color.accentSubtle
        }
        switch variant {
        case .ghost:
            return isHovered ? theme.color.stateHover : .clear
        case .outline:
            return isHovered ? theme.color.stateHover : .clear
        case .secondary:
            return isHovered ? theme.color.surfaceTertiary : theme.color.surfaceSecondary
        }
    }

    private var fgColor: Color {
        isPressed ? theme.color.accentSubtleText : theme.color.textPrimary
    }

    private var borderColor: Color {
        if isPressed { return theme.color.accent }
        return variant == .outline ? theme.color.borderStrong : .clear
    }

    private var isIconOnly: Bool {
        title == nil && icon != nil
    }

    public var body: some View {
        let pillShape = RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
        Button {
            guard !effectivelyDisabled else { return }
            HanaHaptics.selection()
            isPressed.toggle()
        } label: {
            HStack(spacing: theme.space.s3) {
                if let icon {
                    HIcon(icon, size: .custom(effectiveSize.iconSize), weight: isPressed ? .bold : .regular, color: fgColor)
                }
                if let title {
                    Text(title)
                        .hanaText(effectiveSize.textStyle)
                        .fontWeight(.medium)
                }
            }
            .foregroundStyle(fgColor)
            .padding(.horizontal, isIconOnly ? 0 : effectiveSize.horizontalPadding)
            .frame(minWidth: isIconOnly ? effectiveSize.height : nil, minHeight: effectiveSize.height)
            .background(bgColor, in: pillShape)
            .overlay(pillShape.stroke(borderColor, lineWidth: (variant == .outline || isPressed) ? theme.border.thin : 0))
            .contentShape(pillShape)
        }
        .buttonStyle(.plain)
        .disabled(effectivelyDisabled)
        .opacity(effectivelyDisabled ? 0.45 : 1)
        .onHover { isHovered = $0 }
        .hanaAnimation(.easeOut(duration: theme.motion.fast), value: isPressed, reduceMotion: reduceMotion)
        .accessibilityLabel(accessibilityLabelText ?? title ?? icon?.rawValue ?? "Toggle")
        .accessibilityAddTraits(isPressed ? [.isButton, .isSelected] : .isButton)
    }
}

public struct HToggleOption<Value: Hashable & Sendable>: Identifiable, Sendable {
    public let id: Value
    public let value: Value
    public let label: String?
    public let icon: HIconName?
    public let disabled: Bool

    public init(value: Value, label: String? = nil, icon: HIconName? = nil, disabled: Bool = false) {
        self.id = value
        self.value = value
        self.label = label
        self.icon = icon
        self.disabled = disabled
    }
}

/// Group of toggle buttons supporting single or multiple selection (matches Web ToggleGroup).
public struct HToggleGroup<Value: Hashable & Sendable>: View {
    @Environment(\.hanaTheme) private var theme

    private let options: [HToggleOption<Value>]
    private let selection: Binding<Set<Value>>
    private let allowsMultiple: Bool
    private let allowsEmpty: Bool
    private let size: HanaControlSize
    private let variant: HToggleVariant
    private let shape: HShape
    private let wrap: Bool

    public init(
        options: [HToggleOption<Value>],
        selection: Binding<Set<Value>>,
        allowsEmpty: Bool = true,
        size: HanaControlSize = .sm,
        variant: HToggleVariant = .outline,
        shape: HShape = .pill,
        wrap: Bool = true
    ) {
        self.options = options
        self.selection = selection
        self.allowsMultiple = true
        self.allowsEmpty = allowsEmpty
        self.size = size
        self.variant = variant
        self.shape = shape
        self.wrap = wrap
    }

    public init(
        options: [HToggleOption<Value>],
        selection: Binding<Value?>,
        allowsEmpty: Bool = true,
        size: HanaControlSize = .sm,
        variant: HToggleVariant = .outline,
        shape: HShape = .pill,
        wrap: Bool = true
    ) {
        self.options = options
        self.selection = Binding<Set<Value>>(
            get: { selection.wrappedValue.map { [$0] } ?? [] },
            set: { newSet in selection.wrappedValue = newSet.first }
        )
        self.allowsMultiple = false
        self.allowsEmpty = allowsEmpty
        self.size = size
        self.variant = variant
        self.shape = shape
        self.wrap = wrap
    }

    public var body: some View {
        Group {
            if wrap {
                HFlowLayout(spacing: theme.space.s3, lineSpacing: theme.space.s3) {
                    toggleItems
                }
            } else {
                HStack(spacing: theme.space.s3) {
                    toggleItems
                }
            }
        }
    }

    @ViewBuilder
    private var toggleItems: some View {
        ForEach(options) { option in
            let isSelected = selection.wrappedValue.contains(option.value)
            let itemBinding = Binding<Bool>(
                get: { isSelected },
                set: { next in
                    var current = selection.wrappedValue
                    if allowsMultiple {
                        if next {
                            current.insert(option.value)
                        } else if allowsEmpty || current.count > 1 {
                            current.remove(option.value)
                        }
                    } else {
                        if next {
                            current = [option.value]
                        } else if allowsEmpty {
                            current = []
                        }
                    }
                    selection.wrappedValue = current
                }
            )
            HToggle(
                option.label,
                isPressed: itemBinding,
                icon: option.icon,
                variant: variant,
                size: size,
                shape: shape,
                disabled: option.disabled
            )
        }
    }
}
