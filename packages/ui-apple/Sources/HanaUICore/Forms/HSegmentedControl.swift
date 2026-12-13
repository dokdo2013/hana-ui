import SwiftUI
import HanaUITokens
import HanaUIIcons

public struct HSegmentOption<Value: Hashable & Sendable>: Identifiable, Sendable {
    public let id: Value
    public let value: Value
    public let label: String
    public let icon: HIconName?
    public let disabled: Bool

    public init(value: Value, label: String, icon: HIconName? = nil, disabled: Bool = false) {
        self.id = value
        self.value = value
        self.label = label
        self.icon = icon
        self.disabled = disabled
    }
}

/// Segmented control replacing SwiftUI Picker(.segmented) with animated pill indicator.
public struct HSegmentedControl<Value: Hashable & Sendable>: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Namespace private var namespace

    private let options: [HSegmentOption<Value>]
    @Binding private var selection: Value
    private let size: HanaControlSize?
    private let block: Bool

    public init(
        options: [HSegmentOption<Value>],
        selection: Binding<Value>,
        size: HanaControlSize? = nil,
        block: Bool = false
    ) {
        self.options = options
        self._selection = selection
        self.size = size
        self.block = block
    }

    private var effectiveSize: HanaControlSize {
        size ?? theme.defaultControlSize
    }

    public var body: some View {
        let outerShape = RoundedRectangle(cornerRadius: effectiveSize.cornerRadius, style: .continuous)
        let innerRadius = max(theme.radius.xs, effectiveSize.cornerRadius - 3)

        HStack(spacing: theme.space.s1) {
            ForEach(options) { option in
                let isSelected = selection == option.value
                Button {
                    guard !option.disabled else { return }
                    HanaHaptics.selection()
                    withAnimation(reduceMotion ? nil : theme.motion.easingOut.animation(duration: theme.motion.fast)) {
                        selection = option.value
                    }
                } label: {
                    HStack(spacing: theme.space.s2) {
                        if let icon = option.icon {
                            HIcon(icon, size: .custom(effectiveSize.iconSize - 2), color: isSelected ? theme.color.textPrimary : theme.color.textSecondary)
                        }
                        Text(option.label)
                            .hanaText(effectiveSize == .xs || effectiveSize == .sm ? theme.typography.caption : theme.typography.label)
                            .fontWeight(isSelected ? .semibold : .medium)
                            .lineLimit(1)
                    }
                    .foregroundStyle(isSelected ? theme.color.textPrimary : theme.color.textSecondary)
                    .padding(.horizontal, theme.space.s4)
                    .frame(maxWidth: block ? .infinity : nil)
                    .frame(height: max(24, effectiveSize.height - 6))
                    .background {
                        if isSelected {
                            RoundedRectangle(cornerRadius: innerRadius, style: .continuous)
                                .fill(theme.color.surface)
                                .hanaShadow(.sm)
                                .matchedGeometryEffect(id: "segmentIndicator", in: namespace)
                        }
                    }
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .disabled(option.disabled)
                .opacity(option.disabled ? 0.45 : 1)
                .accessibilityAddTraits(isSelected ? [.isButton, .isSelected] : .isButton)
            }
        }
        .padding(3)
        .background(theme.color.surfaceSecondary, in: outerShape)
        .overlay(outerShape.stroke(theme.color.border, lineWidth: theme.border.thin))
    }
}
