import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Single-line text input with label, description, error state, leading/trailing icons, clear button, and secure mode.
public struct HTextField: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.isEnabled) private var envEnabled

    @Binding private var value: String
    private let label: String?
    private let placeholder: String
    private let description: String?
    private let error: String?
    private let size: HanaControlSize?
    private let shape: HShape
    private let leadingIcon: HIconName?
    private let trailingIcon: HIconName?
    private let secure: Bool
    private let clearable: Bool
    private let isDisabled: Bool
    private let required: Bool
    private let onSubmit: (() -> Void)?

    @FocusState private var isFocused: Bool
    @State private var revealPassword = false

    public init(
        value: Binding<String>,
        label: String? = nil,
        placeholder: String = "",
        description: String? = nil,
        error: String? = nil,
        size: HanaControlSize? = nil,
        shape: HShape = .default,
        leadingIcon: HIconName? = nil,
        trailingIcon: HIconName? = nil,
        secure: Bool = false,
        clearable: Bool = false,
        disabled: Bool = false,
        required: Bool = false,
        onSubmit: (() -> Void)? = nil
    ) {
        self._value = value
        self.label = label
        self.placeholder = placeholder
        self.description = description
        self.error = error
        self.size = size
        self.shape = shape
        self.leadingIcon = leadingIcon
        self.trailingIcon = trailingIcon
        self.secure = secure
        self.clearable = clearable
        self.isDisabled = disabled
        self.required = required
        self.onSubmit = onSubmit
    }

    private var effectiveSize: HanaControlSize {
        size ?? theme.defaultControlSize
    }

    private var cornerRadius: CGFloat {
        shape == .pill ? theme.radius.full : effectiveSize.cornerRadius
    }

    private var borderColor: Color {
        if let error, !error.isEmpty { return theme.color.danger }
        if isFocused { return theme.color.focusRing }
        return theme.color.borderControl
    }

    public var body: some View {
        let rect = RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
        HField(label: label, description: description, error: error, required: required) {
            HStack(spacing: theme.space.s3) {
                if let leadingIcon {
                    HIcon(leadingIcon, size: .custom(effectiveSize.iconSize), color: theme.color.iconSecondary)
                }

                Group {
                    if secure && !revealPassword {
                        SecureField(placeholder, text: $value)
                            .onSubmit { onSubmit?() }
                    } else {
                        TextField(placeholder, text: $value)
                            .onSubmit { onSubmit?() }
                    }
                }
                .textFieldStyle(.plain)
                .hanaText(effectiveSize.textStyle)
                .foregroundStyle(theme.color.textPrimary)
                .focused($isFocused)

                if clearable && !value.isEmpty && !isDisabled {
                    Button {
                        value = ""
                    } label: {
                        HIcon(.xCircle, size: .sm, weight: .fill, color: theme.color.textTertiary)
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("Clear")
                }

                if secure {
                    Button {
                        revealPassword.toggle()
                    } label: {
                        HIcon(revealPassword ? .eyeOff : .eye, size: .sm, color: theme.color.iconSecondary)
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel(revealPassword ? "Hide password" : "Show password")
                } else if let trailingIcon {
                    HIcon(trailingIcon, size: .custom(effectiveSize.iconSize), color: theme.color.iconSecondary)
                }
            }
            .padding(.horizontal, effectiveSize.horizontalPadding)
            .frame(minHeight: effectiveSize.height)
            .background(theme.color.surface, in: rect)
            .overlay(rect.stroke(borderColor, lineWidth: isFocused ? theme.border.thick : theme.border.thin))
            .disabled(isDisabled || !envEnabled)
            .opacity((isDisabled || !envEnabled) ? 0.5 : 1)
        }
    }
}

/// Multi-line text input with placeholder, character counter, and Hana field framing.
public struct HTextarea: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.isEnabled) private var envEnabled

    @Binding private var value: String
    private let label: String?
    private let placeholder: String
    private let description: String?
    private let error: String?
    private let minHeight: CGFloat
    private let maxLength: Int?
    private let isDisabled: Bool
    private let required: Bool

    @FocusState private var isFocused: Bool

    public init(
        value: Binding<String>,
        label: String? = nil,
        placeholder: String = "",
        description: String? = nil,
        error: String? = nil,
        minHeight: CGFloat = 96,
        maxLength: Int? = nil,
        disabled: Bool = false,
        required: Bool = false
    ) {
        self._value = value
        self.label = label
        self.placeholder = placeholder
        self.description = description
        self.error = error
        self.minHeight = minHeight
        self.maxLength = maxLength
        self.isDisabled = disabled
        self.required = required
    }

    private var borderColor: Color {
        if let error, !error.isEmpty { return theme.color.danger }
        if isFocused { return theme.color.focusRing }
        return theme.color.borderControl
    }

    public var body: some View {
        let rect = RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
        HField(label: label, description: description, error: error, required: required) {
            VStack(alignment: .trailing, spacing: theme.space.s2) {
                ZStack(alignment: .topLeading) {
                    if value.isEmpty && !placeholder.isEmpty {
                        Text(placeholder)
                            .hanaText(theme.typography.body)
                            .foregroundStyle(theme.color.textPlaceholder)
                            .padding(.horizontal, theme.space.s5)
                            .padding(.vertical, theme.space.s4)
                            .allowsHitTesting(false)
                    }
                    TextEditor(text: $value)
                        .scrollContentBackground(.hidden)
                        .hanaText(theme.typography.body)
                        .foregroundStyle(theme.color.textPrimary)
                        .padding(.horizontal, theme.space.s4)
                        .padding(.vertical, theme.space.s3)
                        .frame(minHeight: minHeight)
                        .focused($isFocused)
                        .onChange(of: value) { _, next in
                            if let maxLength, next.count > maxLength {
                                value = String(next.prefix(maxLength))
                            }
                        }
                }
                .background(theme.color.surface, in: rect)
                .overlay(rect.stroke(borderColor, lineWidth: isFocused ? theme.border.thick : theme.border.thin))

                if let maxLength {
                    Text("\(value.count)/\(maxLength)")
                        .hanaText(theme.typography.caption2, tabular: true)
                        .foregroundStyle(value.count >= maxLength ? theme.color.warningText : theme.color.textTertiary)
                }
            }
            .disabled(isDisabled || !envEnabled)
            .opacity((isDisabled || !envEnabled) ? 0.5 : 1)
        }
    }
}

/// Dedicated search input with magnifying glass icon, clear button, optional shortcut hint, and submit action.
public struct HSearchField: View {
    @Environment(\.hanaTheme) private var theme

    @Binding private var value: String
    private let placeholder: String
    private let size: HanaControlSize?
    private let shape: HShape
    private let shortcut: String?
    private let isLoading: Bool
    private let isDisabled: Bool
    private let onSubmit: (() -> Void)?

    @FocusState private var isFocused: Bool

    public init(
        value: Binding<String>,
        placeholder: String = "Search",
        size: HanaControlSize? = nil,
        shape: HShape = .pill,
        shortcut: String? = nil,
        loading: Bool = false,
        disabled: Bool = false,
        onSubmit: (() -> Void)? = nil
    ) {
        self._value = value
        self.placeholder = placeholder
        self.size = size
        self.shape = shape
        self.shortcut = shortcut
        self.isLoading = loading
        self.isDisabled = disabled
        self.onSubmit = onSubmit
    }

    private var effectiveSize: HanaControlSize {
        size ?? theme.defaultControlSize
    }

    private var cornerRadius: CGFloat {
        shape == .pill ? theme.radius.full : effectiveSize.cornerRadius
    }

    public var body: some View {
        let rect = RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
        HStack(spacing: theme.space.s3) {
            if isLoading {
                HSpinner(size: .sm, color: theme.color.iconSecondary)
            } else {
                HIcon(.search, size: .custom(effectiveSize.iconSize), color: theme.color.iconSecondary)
            }

            TextField(placeholder, text: $value)
                .textFieldStyle(.plain)
                .hanaText(effectiveSize.textStyle)
                .foregroundStyle(theme.color.textPrimary)
                .focused($isFocused)
                .onSubmit { onSubmit?() }

            if !value.isEmpty {
                Button {
                    value = ""
                } label: {
                    HIcon(.xCircle, size: .sm, weight: .fill, color: theme.color.textTertiary)
                }
                .buttonStyle(.plain)
                .accessibilityLabel("Clear search")
            } else if let shortcut {
                HKbd(shortcut)
            }
        }
        .padding(.horizontal, effectiveSize.horizontalPadding)
        .frame(minHeight: effectiveSize.height)
        .background(theme.color.surfaceSecondary, in: rect)
        .overlay(rect.stroke(isFocused ? theme.color.focusRing : theme.color.border, lineWidth: isFocused ? theme.border.thick : theme.border.thin))
        .disabled(isDisabled)
        .opacity(isDisabled ? 0.5 : 1)
    }
}
