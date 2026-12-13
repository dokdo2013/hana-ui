import SwiftUI
import HanaUITokens

/// Pure helper for normalizing OTP / verification code input.
public enum HOTPMath {
    /// Extracts ASCII digits only (`0`–`9`), capped at `max(0, length)`.
    public static func normalize(_ raw: String, length: Int) -> String {
        guard length > 0 else { return "" }
        let digits = raw.unicodeScalars.filter { $0.value >= 48 && $0.value <= 57 }
        return String(String.UnicodeScalarView(digits.prefix(length)))
    }
}

/// One-time-passcode input backed by a single real `TextField` for seamless SMS AutoFill, paste, Backspace, and VoiceOver.
public struct HOTPInput: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.isEnabled) private var envEnabled

    @Binding private var code: String
    private let length: Int
    private let label: String?
    private let description: String?
    private let error: String?
    private let required: Bool
    private let masked: Bool
    private let disabled: Bool
    private let onComplete: ((String) -> Void)?

    @FocusState private var isFocused: Bool

    public init(
        code: Binding<String>,
        length: Int = 6,
        label: String? = nil,
        description: String? = nil,
        error: String? = nil,
        required: Bool = false,
        masked: Bool = false,
        disabled: Bool = false,
        onComplete: ((String) -> Void)? = nil
    ) {
        self._code = code
        self.length = max(1, length)
        self.label = label
        self.description = description
        self.error = error
        self.required = required
        self.masked = masked
        self.disabled = disabled
        self.onComplete = onComplete
    }

    private var normalizedCode: String {
        HOTPMath.normalize(code, length: length)
    }

    private var hasError: Bool {
        if let error, !error.isEmpty { return true }
        return false
    }

    private var effectivelyDisabled: Bool {
        disabled || !envEnabled
    }

    public var body: some View {
        HField(label: label, description: description, error: error, required: required) {
            ZStack {
                slotRow
                    .accessibilityHidden(true)

                hiddenInputField
                    .accessibilityLabel(label ?? "Verification code")
                    .accessibilityValue(
                        masked
                            ? "\(normalizedCode.count) of \(length) digits entered"
                            : normalizedCode
                    )
            }
            .contentShape(Rectangle())
            .onTapGesture {
                guard !effectivelyDisabled else { return }
                isFocused = true
            }
            .onChange(of: code) { oldValue, newValue in
                let cleaned = HOTPMath.normalize(newValue, length: length)
                if cleaned != code {
                    code = cleaned
                }
                let prevCleaned = HOTPMath.normalize(oldValue, length: length)
                if cleaned.count == length && cleaned != prevCleaned {
                    HanaHaptics.success()
                    onComplete?(cleaned)
                }
            }
        }
    }

    private var slotRow: some View {
        let chars = Array(normalizedCode)
        let activeIndex = min(chars.count, length - 1)

        return HStack(spacing: theme.space.s3) {
            ForEach(0..<length, id: \.self) { index in
                let isFilled = index < chars.count
                let isActive = isFocused && !effectivelyDisabled && index == activeIndex
                let displayChar: String = if isFilled {
                    masked ? "•" : String(chars[index])
                } else {
                    ""
                }

                let strokeColor: Color = if hasError {
                    theme.color.danger
                } else if isActive {
                    theme.color.focusRing
                } else {
                    theme.color.borderControl
                }

                let strokeWidth: CGFloat = (hasError || isActive) ? theme.border.focusRing : theme.border.thin

                RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
                    .fill(effectivelyDisabled ? theme.color.surfaceSecondary : theme.color.surface)
                    .overlay(
                        RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
                            .stroke(strokeColor, lineWidth: strokeWidth)
                    )
                    .overlay(
                        Text(displayChar)
                            .hanaText(theme.typography.title3)
                            .foregroundStyle(effectivelyDisabled ? theme.color.textDisabled : theme.color.textPrimary)
                            .monospacedDigit()
                    )
                    .frame(minWidth: 40, maxWidth: 48, minHeight: 48, maxHeight: 52)
            }
        }
    }

    private var hiddenInputField: some View {
        let field = TextField("", text: $code)
            .focused($isFocused)
            .disabled(effectivelyDisabled)
            .autocorrectionDisabled()
            .foregroundStyle(.clear)
            .tint(.clear)
            .opacity(0.015)

        #if os(iOS)
        return field
            .keyboardType(.numberPad)
            .textContentType(.oneTimeCode)
        #else
        return field
        #endif
    }
}
