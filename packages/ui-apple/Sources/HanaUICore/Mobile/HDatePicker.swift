import SwiftUI
import HanaUITokens

/// Visual presentation style for `HDatePicker` and `HTimePicker`.
public enum HDatePickerStyleOption: String, CaseIterable, Sendable, Hashable {
    case automatic
    case compact
    case graphical
    case wheel
}

/// Hana-styled date picker wrapping native SwiftUI `DatePicker` inside `HField`.
public struct HDatePicker: View {
    @Environment(\.hanaTheme) private var theme

    private let label: String?
    @Binding private var selection: Date
    private let range: ClosedRange<Date>?
    private let displayedComponents: DatePickerComponents
    private let style: HDatePickerStyleOption
    private let description: String?
    private let error: String?
    private let required: Bool
    private let disabled: Bool

    public init(
        label: String? = nil,
        selection: Binding<Date>,
        in range: ClosedRange<Date>? = nil,
        displayedComponents: DatePickerComponents = .date,
        style: HDatePickerStyleOption = .compact,
        description: String? = nil,
        error: String? = nil,
        required: Bool = false,
        disabled: Bool = false
    ) {
        self.label = label
        self._selection = selection
        self.range = range
        self.displayedComponents = displayedComponents
        self.style = style
        self.description = description
        self.error = error
        self.required = required
        self.disabled = disabled
    }

    public var body: some View {
        HField(label: label, description: description, error: error, required: required) {
            styledPicker
                .labelsHidden()
                .tint(theme.color.accent)
                .disabled(disabled)
        }
    }

    @ViewBuilder
    private var basePicker: some View {
        if let range {
            DatePicker(
                label ?? "",
                selection: $selection,
                in: range,
                displayedComponents: displayedComponents
            )
        } else {
            DatePicker(
                label ?? "",
                selection: $selection,
                displayedComponents: displayedComponents
            )
        }
    }

    @ViewBuilder
    private var styledPicker: some View {
        switch style {
        case .automatic:
            basePicker.datePickerStyle(.automatic)
        case .compact:
            basePicker.datePickerStyle(.compact)
        case .graphical:
            basePicker.datePickerStyle(.graphical)
        case .wheel:
            #if os(iOS)
            basePicker.datePickerStyle(.wheel)
            #else
            basePicker.datePickerStyle(.compact)
            #endif
        }
    }
}

/// Dedicated time-picker wrapper (`displayedComponents: .hourAndMinute`) styled with `HField` and `theme.color.accent`.
public struct HTimePicker: View {
    private let label: String?
    @Binding private var selection: Date
    private let range: ClosedRange<Date>?
    private let style: HDatePickerStyleOption
    private let description: String?
    private let error: String?
    private let required: Bool
    private let disabled: Bool

    public init(
        label: String? = nil,
        selection: Binding<Date>,
        in range: ClosedRange<Date>? = nil,
        style: HDatePickerStyleOption = .compact,
        description: String? = nil,
        error: String? = nil,
        required: Bool = false,
        disabled: Bool = false
    ) {
        self.label = label
        self._selection = selection
        self.range = range
        self.style = style
        self.description = description
        self.error = error
        self.required = required
        self.disabled = disabled
    }

    public var body: some View {
        HDatePicker(
            label: label,
            selection: $selection,
            in: range,
            displayedComponents: .hourAndMinute,
            style: style,
            description: description,
            error: error,
            required: required,
            disabled: disabled
        )
    }
}
