import Foundation
import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Pure math, clamping, formatting, and locale-aware parsing helpers for HNumberField.
public enum HNumberFieldMath {
    public static func clamp(_ value: Double, in range: ClosedRange<Double>?) -> Double {
        guard value.isFinite else {
            return range?.lowerBound ?? 0
        }
        guard let range else { return value }
        return min(range.upperBound, max(range.lowerBound, value))
    }

    public static func stepValue(_ value: Double, delta: Double, in range: ClosedRange<Double>?) -> Double {
        let base = value.isFinite ? value : (range?.lowerBound ?? 0)
        return clamp(base + delta, in: range)
    }

    public static func parse(_ text: String, locale: Locale = .current) -> Double? {
        let trimmed = text.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return nil }

        let lower = trimmed.lowercased()
        if lower == "nan" || lower == "inf" || lower == "-inf" || lower == "+inf"
            || lower == "infinity" || lower == "-infinity" || lower == "+infinity" {
            return nil
        }

        let formatter = NumberFormatter()
        formatter.locale = locale
        formatter.numberStyle = .decimal
        formatter.isLenient = false
        if let number = formatter.number(from: trimmed) {
            let parsed = number.doubleValue
            if parsed.isFinite { return parsed }
        }

        let sep = locale.decimalSeparator ?? "."
        if sep != ".", trimmed.contains(sep) {
            let normalized = trimmed.replacingOccurrences(of: sep, with: ".")
            if let parsed = Double(normalized), parsed.isFinite {
                return parsed
            }
        }

        if let parsed = Double(trimmed), parsed.isFinite {
            return parsed
        }

        if !trimmed.contains("."), trimmed.filter({ $0 == "," }).count == 1 {
            let commaNormalized = trimmed.replacingOccurrences(of: ",", with: ".")
            if let parsed = Double(commaNormalized), parsed.isFinite {
                return parsed
            }
        }

        return nil
    }

    public static func format(_ value: Double, fractionDigits: Int, locale: Locale = .current) -> String {
        let digits = max(0, fractionDigits)
        let safe = value.isFinite ? value : 0
        let formatter = NumberFormatter()
        formatter.locale = locale
        formatter.numberStyle = .decimal
        formatter.usesGroupingSeparator = false
        formatter.minimumFractionDigits = digits
        formatter.maximumFractionDigits = digits
        return formatter.string(from: NSNumber(value: safe)) ?? String(format: "%.\(digits)f", safe)
    }

    public static func shouldMarkEdited(
        draftText: String,
        currentValue: Double,
        fractionDigits: Int,
        isFocused: Bool,
        locale: Locale = .current
    ) -> Bool {
        isFocused && draftText != format(currentValue, fractionDigits: fractionDigits, locale: locale)
    }

    public static func committedValue(
        draftText: String,
        didEdit: Bool,
        in range: ClosedRange<Double>?,
        locale: Locale = .current
    ) -> Double? {
        guard didEdit else { return nil }
        guard let parsed = parse(draftText, locale: locale), parsed.isFinite else {
            return nil
        }
        return clamp(parsed, in: range)
    }
}

/// Numeric stepper input replacing SwiftUI Stepper with clamping, formatting, and direct keyboard input.
public struct HNumberField: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings
    @Environment(\.isEnabled) private var envEnabled
    @Environment(\.locale) private var locale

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
    private let onValueCommitted: ((Double) -> Void)?

    @State private var draftText: String = ""
    @State private var didEdit = false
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
        disabled: Bool = false,
        onValueCommitted: ((Double) -> Void)? = nil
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
        self.onValueCommitted = onValueCommitted
    }

    private var effectiveSize: HanaControlSize {
        size ?? theme.defaultControlSize
    }

    private var effectivelyDisabled: Bool {
        isDisabled || !envEnabled
    }

    private func formatted(_ v: Double) -> String {
        HNumberFieldMath.format(v, fractionDigits: fractionDigits, locale: locale)
    }

    private var accessibilityValueText: String {
        let numText = formatted(value)
        if let unit, !unit.isEmpty {
            return "\(numText) \(unit)"
        }
        return numText
    }

    private var canDecrement: Bool {
        guard !effectivelyDisabled else { return false }
        if let range { return value > range.lowerBound }
        return true
    }

    private var canIncrement: Bool {
        guard !effectivelyDisabled else { return false }
        if let range { return value < range.upperBound }
        return true
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: effectiveSize.cornerRadius, style: .continuous)
        HField(label: label, description: description, error: error) {
            HStack(spacing: 0) {
                Button {
                    applyStep(-step)
                } label: {
                    HIcon(.remove, size: .sm, color: canDecrement ? theme.color.textPrimary : theme.color.textDisabled)
                        .frame(width: effectiveSize.height, height: effectiveSize.height)
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .disabled(!canDecrement)
                .accessibilityLabel(strings.decrease)

                HDivider(orientation: .vertical)
                    .frame(height: effectiveSize.height * 0.6)

                HStack(spacing: theme.space.s2) {
                    TextField("", text: $draftText)
                        .textFieldStyle(.plain)
                        .multilineTextAlignment(.center)
                        .hanaText(effectiveSize.textStyle, tabular: true)
                        .foregroundStyle(theme.color.textPrimary)
                        .disabled(effectivelyDisabled)
                        .focused($isFocused)
                        .onAppear {
                            draftText = formatted(value)
                            didEdit = false
                        }
                        .onChange(of: draftText) { _, newValue in
                            if HNumberFieldMath.shouldMarkEdited(
                                draftText: newValue,
                                currentValue: value,
                                fractionDigits: fractionDigits,
                                isFocused: isFocused,
                                locale: locale
                            ) {
                                didEdit = true
                            }
                        }
                        .onChange(of: value) { _, newValue in
                            if !isFocused {
                                draftText = formatted(newValue)
                                didEdit = false
                            }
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
                    applyStep(step)
                } label: {
                    HIcon(.add, size: .sm, color: canIncrement ? theme.color.textPrimary : theme.color.textDisabled)
                        .frame(width: effectiveSize.height, height: effectiveSize.height)
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .disabled(!canIncrement)
                .accessibilityLabel(strings.increase)
            }
            .frame(height: effectiveSize.height)
            .background(theme.color.surface, in: shape)
            .overlay(shape.stroke(isFocused ? theme.color.focusRing : theme.color.borderControl, lineWidth: isFocused ? theme.border.thick : theme.border.thin))
            .opacity(effectivelyDisabled ? 0.5 : 1)
        }
        .accessibilityElement(children: .combine)
        .accessibilityValue(accessibilityValueText)
        .accessibilityAdjustableAction { direction in
            guard !effectivelyDisabled else { return }
            switch direction {
            case .increment:
                applyStep(step)
            case .decrement:
                applyStep(-step)
            @unknown default:
                break
            }
        }
    }

    private func applyStep(_ delta: Double) {
        guard !effectivelyDisabled else { return }
        HanaHaptics.selection()
        let next = HNumberFieldMath.stepValue(value, delta: delta, in: range)
        value = next
        draftText = formatted(next)
        didEdit = false
        onValueCommitted?(next)
    }

    private func commitDraft() {
        guard !effectivelyDisabled else {
            didEdit = false
            return
        }
        let wasEdited = didEdit
        didEdit = false
        if let committed = HNumberFieldMath.committedValue(
            draftText: draftText,
            didEdit: wasEdited,
            in: range,
            locale: locale
        ) {
            value = committed
            draftText = formatted(committed)
            onValueCommitted?(committed)
        } else {
            draftText = formatted(value)
        }
    }
}
