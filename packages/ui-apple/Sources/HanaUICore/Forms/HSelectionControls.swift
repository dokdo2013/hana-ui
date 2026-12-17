import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Hana UI boolean switch replacing SwiftUI Toggle.
public struct HSwitch: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Environment(\.isEnabled) private var envEnabled

    @Binding private var isOn: Bool
    private let label: String?
    private let description: String?
    private let size: HanaControlSize
    private let isDisabled: Bool

    public init(
        _ label: String? = nil,
        isOn: Binding<Bool>,
        description: String? = nil,
        size: HanaControlSize = .md,
        disabled: Bool = false
    ) {
        self.label = label
        self._isOn = isOn
        self.description = description
        self.size = size
        self.isDisabled = disabled
    }

    private var trackWidth: CGFloat {
        switch size {
        case .xs, .sm: 36
        case .md: 44
        case .lg: 52
        }
    }

    private var trackHeight: CGFloat {
        switch size {
        case .xs, .sm: 20
        case .md: 24
        case .lg: 28
        }
    }

    private var knobSize: CGFloat {
        trackHeight - 4
    }

    private var effectivelyDisabled: Bool {
        isDisabled || !envEnabled
    }

    public var body: some View {
        Button {
            guard !effectivelyDisabled else { return }
            HanaHaptics.selection()
            isOn.toggle()
        } label: {
            HStack(spacing: theme.space.s4) {
                if label != nil || description != nil {
                    VStack(alignment: .leading, spacing: theme.space.s1) {
                        if let label {
                            Text(label)
                                .hanaText(theme.typography.body)
                                .foregroundStyle(theme.color.textPrimary)
                        }
                        if let description {
                            Text(description)
                                .hanaText(theme.typography.caption)
                                .foregroundStyle(theme.color.textSecondary)
                        }
                    }
                    Spacer(minLength: theme.space.s4)
                }

                ZStack(alignment: isOn ? .trailing : .leading) {
                    Capsule()
                        .fill(isOn ? theme.color.accent : theme.color.surfaceTertiary)
                        .frame(width: trackWidth, height: trackHeight)
                        .overlay(
                            Capsule().stroke(isOn ? .clear : theme.color.borderControl, lineWidth: theme.border.thin)
                        )

                    Circle()
                        .fill(isOn ? theme.color.textOnAccent : theme.color.surface)
                        .frame(width: knobSize, height: knobSize)
                        .padding(2)
                        .hanaShadow(.sm)
                }
                .hanaAnimation(theme.motion.easingOut.animation(duration: theme.motion.fast), value: isOn, reduceMotion: reduceMotion)
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .disabled(effectivelyDisabled)
        .opacity(effectivelyDisabled ? 0.45 : 1)
        .accessibilityElement(children: .combine)
        .accessibilityLabel(label ?? "Switch")
        .accessibilityValue(isOn ? "On" : "Off")
        .accessibilityAddTraits(.isButton)
    }
}

/// Hana UI checkbox supporting checked, unchecked, and indeterminate states.
/// Md: forms and settings. Sm: a checkbox on a line of body text (to-do lists).
public enum HCheckboxSize: Sendable { case sm, md }

public struct HCheckbox: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Environment(\.isEnabled) private var envEnabled

    @Binding private var isChecked: Bool
    private let label: String?
    private let description: String?
    private let indeterminate: Bool
    private let isDisabled: Bool
    private let size: HCheckboxSize

    public init(
        _ label: String? = nil,
        isChecked: Binding<Bool>,
        description: String? = nil,
        indeterminate: Bool = false,
        disabled: Bool = false,
        size: HCheckboxSize = .md
    ) {
        self.size = size
        self.label = label
        self._isChecked = isChecked
        self.description = description
        self.indeterminate = indeterminate
        self.isDisabled = disabled
    }

    private var effectivelyDisabled: Bool {
        isDisabled || !envEnabled
    }

    private var isFilled: Bool {
        isChecked || indeterminate
    }

    public var body: some View {
        let boxShape = RoundedRectangle(cornerRadius: theme.radius.xs, style: .continuous)
        Button {
            guard !effectivelyDisabled else { return }
            HanaHaptics.selection()
            isChecked.toggle()
        } label: {
            HStack(alignment: .top, spacing: size == .sm ? theme.space.s3 : theme.space.s4) {
                ZStack {
                    boxShape
                        .fill(isFilled ? theme.color.accent : theme.color.surface)
                        .overlay(
                            boxShape.stroke(isFilled ? theme.color.accent : theme.color.borderSelection, lineWidth: theme.border.thick)
                        )

                    if indeterminate {
                        HIcon(.remove, size: .custom(12), weight: .bold, color: theme.color.textOnAccent)
                    } else if isChecked {
                        HIcon(.check, size: .custom(12), weight: .bold, color: theme.color.textOnAccent)
                    }
                }
                .frame(width: size == .sm ? 16 : 18, height: size == .sm ? 16 : 18)
                .padding(.top, size == .sm ? 2 : 1)
                .hanaAnimation(.easeOut(duration: theme.motion.instant), value: isFilled, reduceMotion: reduceMotion)

                if label != nil || description != nil {
                    VStack(alignment: .leading, spacing: theme.space.s1) {
                        if let label {
                            Text(label)
                                .hanaText(theme.typography.body)
                                .foregroundStyle(theme.color.textPrimary)
                        }
                        if let description {
                            Text(description)
                                .hanaText(theme.typography.caption)
                                .foregroundStyle(theme.color.textSecondary)
                        }
                    }
                }
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .disabled(effectivelyDisabled)
        .opacity(effectivelyDisabled ? 0.45 : 1)
        .accessibilityElement(children: .combine)
        .accessibilityLabel(label ?? "Checkbox")
        .accessibilityValue(indeterminate ? "Mixed" : (isChecked ? "Checked" : "Unchecked"))
    }
}

public struct HCheckboxOption<Value: Hashable & Sendable>: Identifiable, Sendable {
    public let id: Value
    public let value: Value
    public let label: String
    public let description: String?
    public let disabled: Bool

    public init(value: Value, label: String, description: String? = nil, disabled: Bool = false) {
        self.id = value
        self.value = value
        self.label = label
        self.description = description
        self.disabled = disabled
    }
}

/// Group of checkboxes with optional "Select all" parent indeterminate checkbox.
public struct HCheckboxGroup<Value: Hashable & Sendable>: View {
    @Environment(\.hanaTheme) private var theme

    private let label: String?
    private let description: String?
    private let error: String?
    private let options: [HCheckboxOption<Value>]
    @Binding private var selection: Set<Value>
    private let selectAllLabel: String?

    public init(
        label: String? = nil,
        description: String? = nil,
        error: String? = nil,
        options: [HCheckboxOption<Value>],
        selection: Binding<Set<Value>>,
        selectAllLabel: String? = nil
    ) {
        self.label = label
        self.description = description
        self.error = error
        self.options = options
        self._selection = selection
        self.selectAllLabel = selectAllLabel
    }

    private var enabledValues: [Value] {
        options.filter { !$0.disabled }.map(\.value)
    }

    private var allChecked: Bool {
        !enabledValues.isEmpty && enabledValues.allSatisfy { selection.contains($0) }
    }

    private var someChecked: Bool {
        !allChecked && enabledValues.contains { selection.contains($0) }
    }

    public var body: some View {
        HField(label: label, description: description, error: error) {
            VStack(alignment: .leading, spacing: theme.space.s4) {
                if let selectAllLabel {
                    HCheckbox(
                        selectAllLabel,
                        isChecked: Binding(
                            get: { allChecked },
                            set: { next in
                                if next {
                                    selection.formUnion(enabledValues)
                                } else {
                                    selection.subtract(enabledValues)
                                }
                            }
                        ),
                        indeterminate: someChecked
                    )
                    HDivider()
                }

                ForEach(options) { option in
                    HCheckbox(
                        option.label,
                        isChecked: Binding(
                            get: { selection.contains(option.value) },
                            set: { checked in
                                if checked { selection.insert(option.value) } else { selection.remove(option.value) }
                            }
                        ),
                        description: option.description,
                        disabled: option.disabled
                    )
                }
            }
        }
    }
}

public struct HRadioOption<Value: Hashable & Sendable>: Identifiable, Sendable {
    public let id: Value
    public let value: Value
    public let label: String
    public let description: String?
    public let disabled: Bool

    public init(value: Value, label: String, description: String? = nil, disabled: Bool = false) {
        self.id = value
        self.value = value
        self.label = label
        self.description = description
        self.disabled = disabled
    }
}

/// Exclusive radio button group replacing SwiftUI Picker(.radioGroup).
public struct HRadioGroup<Value: Hashable & Sendable>: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let label: String?
    private let description: String?
    private let error: String?
    private let options: [HRadioOption<Value>]
    @Binding private var selection: Value

    public init(
        label: String? = nil,
        description: String? = nil,
        error: String? = nil,
        options: [HRadioOption<Value>],
        selection: Binding<Value>
    ) {
        self.label = label
        self.description = description
        self.error = error
        self.options = options
        self._selection = selection
    }

    public var body: some View {
        HField(label: label, description: description, error: error) {
            VStack(alignment: .leading, spacing: theme.space.s4) {
                ForEach(options) { option in
                    let isSelected = selection == option.value
                    Button {
                        guard !option.disabled else { return }
                        HanaHaptics.selection()
                        selection = option.value
                    } label: {
                        HStack(alignment: .top, spacing: theme.space.s4) {
                            ZStack {
                                Circle()
                                    .stroke(isSelected ? theme.color.accent : theme.color.borderSelection, lineWidth: isSelected ? 2 : theme.border.thick)
                                    .background(Circle().fill(theme.color.surface))
                                if isSelected {
                                    Circle()
                                        .fill(theme.color.accent)
                                        .frame(width: 9, height: 9)
                                }
                            }
                            .frame(width: 18, height: 18)
                            .padding(.top, 1)
                            .hanaAnimation(.easeOut(duration: theme.motion.instant), value: isSelected, reduceMotion: reduceMotion)

                            VStack(alignment: .leading, spacing: theme.space.s1) {
                                Text(option.label)
                                    .hanaText(theme.typography.body)
                                    .foregroundStyle(theme.color.textPrimary)
                                if let desc = option.description {
                                    Text(desc)
                                        .hanaText(theme.typography.caption)
                                        .foregroundStyle(theme.color.textSecondary)
                                }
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
        }
    }
}
