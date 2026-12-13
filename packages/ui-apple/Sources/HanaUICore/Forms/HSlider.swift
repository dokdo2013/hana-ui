import SwiftUI
import HanaUITokens

public enum HSliderActiveThumb: String, Sendable, Equatable {
    case lower
    case upper
}

/// Pure math helpers for HSlider coordinate mapping, step snapping, and range thumb resolution.
public enum HSliderMath {
    public static func span(for bounds: ClosedRange<Double>) -> Double {
        max(0.0001, bounds.upperBound - bounds.lowerBound)
    }

    public static func fraction(for value: Double, in bounds: ClosedRange<Double>) -> CGFloat {
        let s = span(for: bounds)
        return CGFloat(min(1, max(0, (value - bounds.lowerBound) / s)))
    }

    public static func value(
        forFraction f: CGFloat,
        in bounds: ClosedRange<Double>,
        step: Double?
    ) -> Double {
        let clamped = min(1, max(0, Double(f)))
        let s = span(for: bounds)
        let raw = bounds.lowerBound + clamped * s
        if let step, step > 0 {
            if clamped >= 0.999 {
                return bounds.upperBound
            }
            let snapped = bounds.lowerBound + ((raw - bounds.lowerBound) / step).rounded() * step
            let target = abs(raw - bounds.upperBound) < abs(raw - snapped) ? bounds.upperBound : snapped
            return min(bounds.upperBound, max(bounds.lowerBound, target))
        }
        return min(bounds.upperBound, max(bounds.lowerBound, raw))
    }

    public static func fractionFromLocation(
        _ locationX: CGFloat,
        trackWidth: CGFloat,
        thumbSize: CGFloat
    ) -> CGFloat {
        let usableWidth = max(1, trackWidth - thumbSize)
        return min(1, max(0, (locationX - thumbSize / 2) / usableWidth))
    }

    public static func nearestThumb(
        for targetValue: Double,
        in range: ClosedRange<Double>
    ) -> HSliderActiveThumb {
        let distToLow = abs(targetValue - range.lowerBound)
        let distToHigh = abs(targetValue - range.upperBound)
        if distToLow == distToHigh {
            return targetValue > range.upperBound ? .upper : .lower
        }
        return distToLow < distToHigh ? .lower : .upper
    }

    public static func updatedRange(
        _ current: ClosedRange<Double>,
        thumb: HSliderActiveThumb,
        targetValue: Double
    ) -> ClosedRange<Double> {
        switch thumb {
        case .lower:
            let nextLow = min(current.upperBound, targetValue)
            return nextLow...current.upperBound
        case .upper:
            let nextHigh = max(current.lowerBound, targetValue)
            return current.lowerBound...nextHigh
        }
    }

    public static func adjustedValue(
        _ current: Double,
        increment: Bool,
        in bounds: ClosedRange<Double>,
        step: Double?
    ) -> Double {
        let delta = step ?? max(0.0001, span(for: bounds) / 20)
        let candidate = current + (increment ? delta : -delta)
        let f = fraction(for: candidate, in: bounds)
        return value(forFraction: f, in: bounds, step: step)
    }

    public static func formatValue(_ value: Double) -> String {
        if value.rounded() == value {
            return String(format: "%.0f", value)
        }
        return String(format: "%.2f", value)
    }
}

/// Hana UI slider supporting both single-value and dual-thumb range selection.
public struct HSlider: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings
    @Environment(\.isEnabled) private var envEnabled

    private enum Mode {
        case single(Binding<Double>)
        case range(Binding<ClosedRange<Double>>)
    }

    private let mode: Mode
    private let bounds: ClosedRange<Double>
    private let step: Double?
    private let label: String?
    private let valueLabel: String?
    private let isDisabled: Bool

    @GestureState private var activeThumb: HSliderActiveThumb? = nil

    private let thumbSize: CGFloat = 20
    private let trackHeight: CGFloat = 6

    public init(
        value: Binding<Double>,
        in bounds: ClosedRange<Double> = 0...100,
        step: Double? = nil,
        label: String? = nil,
        valueLabel: String? = nil,
        disabled: Bool = false
    ) {
        self.mode = .single(value)
        self.bounds = bounds
        self.step = step
        self.label = label
        self.valueLabel = valueLabel
        self.isDisabled = disabled
    }

    public init(
        range: Binding<ClosedRange<Double>>,
        in bounds: ClosedRange<Double> = 0...100,
        step: Double? = nil,
        label: String? = nil,
        valueLabel: String? = nil,
        disabled: Bool = false
    ) {
        self.mode = .range(range)
        self.bounds = bounds
        self.step = step
        self.label = label
        self.valueLabel = valueLabel
        self.isDisabled = disabled
    }

    private var effectivelyDisabled: Bool {
        isDisabled || !envEnabled
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: theme.space.s3) {
            if label != nil || valueLabel != nil {
                HStack {
                    if let label {
                        Text(label)
                            .hanaText(theme.typography.label)
                            .foregroundStyle(theme.color.textPrimary)
                    }
                    Spacer()
                    if let valueLabel {
                        Text(valueLabel)
                            .hanaText(theme.typography.caption, tabular: true)
                            .foregroundStyle(theme.color.textSecondary)
                    }
                }
            }

            GeometryReader { geo in
                let trackWidth = geo.size.width
                let usableWidth = max(1, trackWidth - thumbSize)
                let trackHeightContainer = max(thumbSize, 28)

                switch mode {
                case .single(let binding):
                    let pos = HSliderMath.fraction(for: binding.wrappedValue, in: bounds) * usableWidth
                    ZStack(alignment: .leading) {
                        Capsule()
                            .fill(theme.color.surfaceTertiary)
                            .frame(height: trackHeight)
                            .padding(.horizontal, thumbSize / 2)

                        Capsule()
                            .fill(theme.color.accent)
                            .frame(width: max(0, pos), height: trackHeight)
                            .padding(.leading, thumbSize / 2)

                        thumbView
                            .offset(x: pos)
                    }
                    .frame(height: trackHeightContainer)
                    .contentShape(Rectangle())
                    .gesture(
                        DragGesture(minimumDistance: 0, coordinateSpace: .named("hanaSliderTrack"))
                            .onChanged { drag in
                                guard !effectivelyDisabled else { return }
                                let nextFrac = HSliderMath.fractionFromLocation(
                                    drag.location.x,
                                    trackWidth: trackWidth,
                                    thumbSize: thumbSize
                                )
                                binding.wrappedValue = HSliderMath.value(
                                    forFraction: nextFrac,
                                    in: bounds,
                                    step: step
                                )
                            }
                    )
                    .accessibilityElement(children: .ignore)
                    .accessibilityLabel(label ?? "")
                    .accessibilityValue(valueLabel ?? HSliderMath.formatValue(binding.wrappedValue))
                    .accessibilityAdjustableAction { direction in
                        guard !effectivelyDisabled else { return }
                        switch direction {
                        case .increment:
                            binding.wrappedValue = HSliderMath.adjustedValue(
                                binding.wrappedValue,
                                increment: true,
                                in: bounds,
                                step: step
                            )
                        case .decrement:
                            binding.wrappedValue = HSliderMath.adjustedValue(
                                binding.wrappedValue,
                                increment: false,
                                in: bounds,
                                step: step
                            )
                        @unknown default:
                            break
                        }
                    }

                case .range(let binding):
                    let lowPos = HSliderMath.fraction(for: binding.wrappedValue.lowerBound, in: bounds) * usableWidth
                    let highPos = HSliderMath.fraction(for: binding.wrappedValue.upperBound, in: bounds) * usableWidth
                    ZStack(alignment: .leading) {
                        Capsule()
                            .fill(theme.color.surfaceTertiary)
                            .frame(height: trackHeight)
                            .padding(.horizontal, thumbSize / 2)

                        Capsule()
                            .fill(theme.color.accent)
                            .frame(width: max(0, highPos - lowPos), height: trackHeight)
                            .offset(x: lowPos + thumbSize / 2)

                        thumbView
                            .offset(x: lowPos)
                            .accessibilityElement()
                            .accessibilityLabel(label.map { "\($0) \(strings.minimum)" } ?? strings.minimum)
                            .accessibilityValue(HSliderMath.formatValue(binding.wrappedValue.lowerBound))
                            .accessibilityAdjustableAction { direction in
                                guard !effectivelyDisabled else { return }
                                switch direction {
                                case .increment, .decrement:
                                    let next = HSliderMath.adjustedValue(
                                        binding.wrappedValue.lowerBound,
                                        increment: direction == .increment,
                                        in: bounds,
                                        step: step
                                    )
                                    binding.wrappedValue = HSliderMath.updatedRange(
                                        binding.wrappedValue,
                                        thumb: .lower,
                                        targetValue: next
                                    )
                                @unknown default:
                                    break
                                }
                            }

                        thumbView
                            .offset(x: highPos)
                            .accessibilityElement()
                            .accessibilityLabel(label.map { "\($0) \(strings.maximum)" } ?? strings.maximum)
                            .accessibilityValue(HSliderMath.formatValue(binding.wrappedValue.upperBound))
                            .accessibilityAdjustableAction { direction in
                                guard !effectivelyDisabled else { return }
                                switch direction {
                                case .increment, .decrement:
                                    let next = HSliderMath.adjustedValue(
                                        binding.wrappedValue.upperBound,
                                        increment: direction == .increment,
                                        in: bounds,
                                        step: step
                                    )
                                    binding.wrappedValue = HSliderMath.updatedRange(
                                        binding.wrappedValue,
                                        thumb: .upper,
                                        targetValue: next
                                    )
                                @unknown default:
                                    break
                                }
                            }
                    }
                    .frame(height: trackHeightContainer)
                    .contentShape(Rectangle())
                    .accessibilityElement(children: .contain)
                    .gesture(
                        DragGesture(minimumDistance: 0, coordinateSpace: .named("hanaSliderTrack"))
                            .updating($activeThumb) { drag, state, _ in
                                guard !effectivelyDisabled else { return }
                                if state == nil {
                                    state = resolvedRangeThumb(
                                        startLocationX: drag.startLocation.x,
                                        trackWidth: trackWidth,
                                        currentRange: binding.wrappedValue
                                    )
                                }
                            }
                            .onChanged { drag in
                                guard !effectivelyDisabled else { return }
                                let thumb = activeThumb ?? resolvedRangeThumb(
                                    startLocationX: drag.startLocation.x,
                                    trackWidth: trackWidth,
                                    currentRange: binding.wrappedValue
                                )
                                let nextFrac = HSliderMath.fractionFromLocation(
                                    drag.location.x,
                                    trackWidth: trackWidth,
                                    thumbSize: thumbSize
                                )
                                let nextValue = HSliderMath.value(
                                    forFraction: nextFrac,
                                    in: bounds,
                                    step: step
                                )
                                binding.wrappedValue = HSliderMath.updatedRange(
                                    binding.wrappedValue,
                                    thumb: thumb,
                                    targetValue: nextValue
                                )
                            }
                    )
                }
            }
            .coordinateSpace(name: "hanaSliderTrack")
            .frame(height: max(thumbSize, 28))
            .opacity(effectivelyDisabled ? 0.45 : 1)
        }
    }

    private func resolvedRangeThumb(
        startLocationX: CGFloat,
        trackWidth: CGFloat,
        currentRange: ClosedRange<Double>
    ) -> HSliderActiveThumb {
        let startFrac = HSliderMath.fractionFromLocation(
            startLocationX,
            trackWidth: trackWidth,
            thumbSize: thumbSize
        )
        let startValue = HSliderMath.value(
            forFraction: startFrac,
            in: bounds,
            step: step
        )
        return HSliderMath.nearestThumb(for: startValue, in: currentRange)
    }

    private var thumbView: some View {
        Circle()
            .fill(theme.color.surface)
            .frame(width: thumbSize, height: thumbSize)
            .overlay(Circle().stroke(theme.color.accent, lineWidth: 2))
            .hanaShadow(.sm)
    }
}
