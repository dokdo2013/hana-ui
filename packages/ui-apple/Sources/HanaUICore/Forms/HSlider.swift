import SwiftUI
import HanaUITokens

/// Hana UI slider supporting both single-value and dual-thumb range selection.
public struct HSlider: View {
    @Environment(\.hanaTheme) private var theme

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

    private var span: Double {
        max(0.0001, bounds.upperBound - bounds.lowerBound)
    }

    private func fraction(for value: Double) -> CGFloat {
        CGFloat(min(1, max(0, (value - bounds.lowerBound) / span)))
    }

    private func value(forFraction f: CGFloat) -> Double {
        let clamped = min(1, max(0, Double(f)))
        var raw = bounds.lowerBound + clamped * span
        if let step, step > 0 {
            raw = (raw / step).rounded() * step
        }
        return min(bounds.upperBound, max(bounds.lowerBound, raw))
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
                let usableWidth = max(1, geo.size.width - thumbSize)
                switch mode {
                case .single(let binding):
                    let pos = fraction(for: binding.wrappedValue) * usableWidth
                    ZStack(alignment: .leading) {
                        Capsule()
                            .fill(theme.color.surfaceTertiary)
                            .frame(height: trackHeight)
                            .padding(.horizontal, thumbSize / 2)

                        Capsule()
                            .fill(theme.color.accent)
                            .frame(width: pos + thumbSize / 2, height: trackHeight)
                            .padding(.leading, thumbSize / 2)

                        thumbView
                            .offset(x: pos)
                            .gesture(
                                DragGesture(minimumDistance: 0)
                                    .onChanged { drag in
                                        guard !isDisabled else { return }
                                        let nextFrac = (drag.location.x - thumbSize / 2) / usableWidth
                                        binding.wrappedValue = value(forFraction: nextFrac)
                                    }
                            )
                    }
                    .frame(height: thumbSize)

                case .range(let binding):
                    let lowPos = fraction(for: binding.wrappedValue.lowerBound) * usableWidth
                    let highPos = fraction(for: binding.wrappedValue.upperBound) * usableWidth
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
                            .gesture(
                                DragGesture(minimumDistance: 0)
                                    .onChanged { drag in
                                        guard !isDisabled else { return }
                                        let nextFrac = (drag.location.x - thumbSize / 2) / usableWidth
                                        let nextLow = min(binding.wrappedValue.upperBound, value(forFraction: nextFrac))
                                        binding.wrappedValue = nextLow...binding.wrappedValue.upperBound
                                    }
                            )

                        thumbView
                            .offset(x: highPos)
                            .gesture(
                                DragGesture(minimumDistance: 0)
                                    .onChanged { drag in
                                        guard !isDisabled else { return }
                                        let nextFrac = (drag.location.x - thumbSize / 2) / usableWidth
                                        let nextHigh = max(binding.wrappedValue.lowerBound, value(forFraction: nextFrac))
                                        binding.wrappedValue = binding.wrappedValue.lowerBound...nextHigh
                                    }
                            )
                    }
                    .frame(height: thumbSize)
                }
            }
            .frame(height: max(thumbSize, 28))
            .opacity(isDisabled ? 0.45 : 1)
        }
    }

    private var thumbView: some View {
        Circle()
            .fill(theme.color.surface)
            .frame(width: thumbSize, height: thumbSize)
            .overlay(Circle().stroke(theme.color.accent, lineWidth: 2))
            .hanaShadow(.sm)
    }
}
