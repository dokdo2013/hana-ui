import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Numeric stepper input replacing SwiftUI Stepper with clamping, formatting, and direct keyboard input.
public struct HNumberField: View {
    @Environment(\.hanaTheme) private var theme

    @Binding private var value: Double
    private let label: String?
    private let description: String?
    private let error: String?
    private let range: ClosedRange<Double>?
    private let step: Double
    private let fractionDigits: Int
    private let unit: String?
    private let size: HanaControlSize?
    private let isDisabled: Bool

    @State private var draftText: String = ""
    @FocusState private var isFocused: Bool

    public init(
        value: Binding<Double>,
        label: String? = nil,
        description: String? = nil,
        error: String? = nil,
        in range: ClosedRange<Double>? = nil,
        step: Double = 1,
        fractionDigits: Int = 0,
        unit: String? = nil,
        size: HanaControlSize? = nil,
        disabled: Bool = false
    ) {
        self._value = value
        self.label = label
        self.description = description
        self.error = error
        self.range = range
        self.step = max(0.0001, step)
        self.fractionDigits = max(0, fractionDigits)
        self.unit = unit
        self.size = size
        self.isDisabled = disabled
    }

    private var effectiveSize: HanaControlSize {
        size ?? theme.defaultControlSize
    }

    private func clamp(_ v: Double) -> Double {
        guard let range else { return v }
        return min(range.upperBound, max(range.lowerBound, v))
    }

    private func formatted(_ v: Double) -> String {
        String(format: "%.\(fractionDigits)f", v)
    }

    private var canDecrement: Bool {
        guard !isDisabled else { return false }
        if let range { return value > range.lowerBound }
        return true
    }

    private var canIncrement: Bool {
        guard !isDisabled else { return false }
        if let range { return value < range.upperBound }
        return true
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: effectiveSize.cornerRadius, style: .continuous)
        HField(label: label, description: description, error: error) {
            HStack(spacing: 0) {
                Button {
                    HanaHaptics.selection()
                    value = clamp(value - step)
                    draftText = formatted(value)
                } label: {
                    HIcon(.remove, size: .sm, color: canDecrement ? theme.color.textPrimary : theme.color.textDisabled)
                        .frame(width: effectiveSize.height, height: effectiveSize.height)
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .disabled(!canDecrement)
                .accessibilityLabel("Decrease")

                HDivider(orientation: .vertical)
                    .frame(height: effectiveSize.height * 0.6)

                HStack(spacing: theme.space.s2) {
                    TextField("", text: $draftText)
                        .textFieldStyle(.plain)
                        .multilineTextAlignment(.center)
                        .hanaText(effectiveSize.textStyle, tabular: true)
                        .foregroundStyle(theme.color.textPrimary)
                        .focused($isFocused)
                        .onAppear { draftText = formatted(value) }
                        .onChange(of: value) { _, newValue in
                            if !isFocused { draftText = formatted(newValue) }
                        }
                        .onChange(of: isFocused) { _, focused in
                            if !focused { commitDraft() }
                        }
                        .onSubmit { commitDraft() }

                    if let unit {
                        Text(unit)
                            .hanaText(theme.typography.caption)
                            .foregroundStyle(theme.color.textSecondary)
                    }
                }
                .padding(.horizontal, theme.space.s3)
                .frame(minWidth: 56)

                HDivider(orientation: .vertical)
                    .frame(height: effectiveSize.height * 0.6)

                Button {
                    HanaHaptics.selection()
                    value = clamp(value + step)
                    draftText = formatted(value)
                } label: {
                    HIcon(.add, size: .sm, color: canIncrement ? theme.color.textPrimary : theme.color.textDisabled)
                        .frame(width: effectiveSize.height, height: effectiveSize.height)
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .disabled(!canIncrement)
                .accessibilityLabel("Increase")
            }
            .frame(height: effectiveSize.height)
            .background(theme.color.surface, in: shape)
            .overlay(shape.stroke(isFocused ? theme.color.focusRing : theme.color.borderControl, lineWidth: isFocused ? theme.border.thick : theme.border.thin))
            .opacity(isDisabled ? 0.5 : 1)
        }
    }

    private func commitDraft() {
        if let parsed = Double(draftText.trimmingCharacters(in: .whitespacesAndNewlines)) {
            value = clamp(parsed)
        }
        draftText = formatted(value)
    }
}
