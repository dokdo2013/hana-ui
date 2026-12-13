import SwiftUI
import HanaUITokens

public enum HProgressShape: String, CaseIterable, Sendable, Hashable {
    case linear
    case circular
}

public struct HProgressSegment: Identifiable, Sendable, Equatable {
    public let id: String
    public let label: String
    public let value: Double
    public let tone: HTone
    public let customColor: Color?

    public init(
        id: String? = nil,
        label: String,
        value: Double,
        tone: HTone = .accent,
        color: Color? = nil
    ) {
        self.id = id ?? label
        self.label = label
        self.value = max(0, value)
        self.tone = tone
        self.customColor = color
    }
}

/// Determinate, indeterminate, circular, and multi-segment progress indicator.
public struct HProgress: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let value: Double?
    private let maxVal: Double
    private let shape: HProgressShape
    private let tone: HTone
    private let label: String?
    private let valueLabel: String?
    private let segments: [HProgressSegment]?
    private let showLegend: Bool
    private let trackHeight: CGFloat
    private let ringSize: CGFloat

    @State private var indeterminatePhase: CGFloat = -0.4

    public init(
        value: Double? = nil,
        max: Double = 100,
        shape: HProgressShape = .linear,
        tone: HTone = .accent,
        label: String? = nil,
        valueLabel: String? = nil,
        segments: [HProgressSegment]? = nil,
        showLegend: Bool = false,
        trackHeight: CGFloat = 6,
        ringSize: CGFloat = 56
    ) {
        self.value = value
        self.maxVal = Swift.max(0.0001, max)
        self.shape = shape
        self.tone = tone
        self.label = label
        self.valueLabel = valueLabel
        self.segments = segments
        self.showLegend = showLegend
        self.trackHeight = trackHeight
        self.ringSize = ringSize
    }

    private var fraction: Double {
        if let segments {
            let sum = segments.reduce(0.0) { $0 + $1.value }
            return min(1, max(0, sum / maxVal))
        }
        guard let value else { return 0 }
        return min(1, max(0, value / maxVal))
    }

    private var isIndeterminate: Bool {
        value == nil && segments == nil
    }

    private var fillColor: Color {
        theme.color.toneSolid(tone)
    }

    public var body: some View {
        switch shape {
        case .linear:
            linearView
        case .circular:
            circularView
        }
    }

    private var linearView: some View {
        VStack(alignment: .leading, spacing: theme.space.s3) {
            if label != nil || valueLabel != nil {
                HStack {
                    if let label {
                        Text(label)
                            .hanaText(theme.typography.callout)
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
                ZStack(alignment: .leading) {
                    Capsule()
                        .fill(theme.color.surfaceTertiary)

                    if let segments, !segments.isEmpty {
                        HStack(spacing: 1) {
                            ForEach(segments) { seg in
                                let segFraction = min(1, max(0, seg.value / maxVal))
                                Rectangle()
                                    .fill(seg.customColor ?? theme.color.toneSolid(seg.tone))
                                    .frame(width: max(0, geo.size.width * segFraction))
                            }
                        }
                        .clipShape(Capsule())
                    } else if isIndeterminate {
                        Capsule()
                            .fill(fillColor)
                            .frame(width: geo.size.width * 0.36)
                            .offset(x: reduceMotion ? geo.size.width * 0.32 : geo.size.width * indeterminatePhase)
                            .onAppear {
                                guard !reduceMotion else { return }
                                withAnimation(.easeInOut(duration: 1.2).repeatForever(autoreverses: true)) {
                                    indeterminatePhase = 0.72
                                }
                            }
                    } else {
                        Capsule()
                            .fill(fillColor)
                            .frame(width: geo.size.width * fraction)
                            .hanaAnimation(theme.motion.easingOut.animation(duration: theme.motion.base), value: fraction, reduceMotion: reduceMotion)
                    }
                }
            }
            .frame(height: trackHeight)
            .clipShape(Capsule())

            if showLegend, let segments, !segments.isEmpty {
                legendView(segments)
            }
        }
        .accessibilityElement(children: .combine)
        .accessibilityLabel(label ?? "Progress")
        .accessibilityValue(isIndeterminate ? "In progress" : (valueLabel ?? "\(Int(round(fraction * 100)))%"))
    }

    private var circularView: some View {
        VStack(spacing: theme.space.s3) {
            ZStack {
                Circle()
                    .stroke(theme.color.surfaceTertiary, lineWidth: trackHeight)

                if let segments, !segments.isEmpty {
                    let cumulative = cumulativeSegments(segments)
                    ForEach(cumulative, id: \.segment.id) { entry in
                        Circle()
                            .trim(from: entry.start, to: entry.end)
                            .stroke(
                                entry.segment.customColor ?? theme.color.toneSolid(entry.segment.tone),
                                style: StrokeStyle(lineWidth: trackHeight, lineCap: .butt)
                            )
                            .rotationEffect(.degrees(-90))
                    }
                } else if isIndeterminate {
                    HSpinner(size: .lg, color: fillColor, label: label ?? "Loading")
                } else {
                    Circle()
                        .trim(from: 0, to: fraction)
                        .stroke(fillColor, style: StrokeStyle(lineWidth: trackHeight, lineCap: .round))
                        .rotationEffect(.degrees(-90))
                        .hanaAnimation(theme.motion.easingOut.animation(duration: theme.motion.base), value: fraction, reduceMotion: reduceMotion)
                }

                if let valueLabel {
                    Text(valueLabel)
                        .hanaText(theme.typography.caption, tabular: true)
                        .fontWeight(.semibold)
                        .foregroundStyle(theme.color.textPrimary)
                } else if !isIndeterminate {
                    Text("\(Int(round(fraction * 100)))%")
                        .hanaText(theme.typography.caption, tabular: true)
                        .fontWeight(.semibold)
                        .foregroundStyle(theme.color.textPrimary)
                }
            }
            .frame(width: ringSize, height: ringSize)

            if let label {
                Text(label)
                    .hanaText(theme.typography.caption)
                    .foregroundStyle(theme.color.textSecondary)
            }

            if showLegend, let segments, !segments.isEmpty {
                legendView(segments)
            }
        }
    }

    private func cumulativeSegments(_ segments: [HProgressSegment]) -> [(segment: HProgressSegment, start: Double, end: Double)] {
        var cursor = 0.0
        var out: [(HProgressSegment, Double, Double)] = []
        for seg in segments {
            let delta = min(1 - cursor, max(0, seg.value / maxVal))
            let end = cursor + delta
            out.append((seg, cursor, end))
            cursor = end
        }
        return out
    }

    private func legendView(_ segments: [HProgressSegment]) -> some View {
        HFlowLayout(spacing: theme.space.s4, lineSpacing: theme.space.s2) {
            ForEach(segments) { seg in
                HStack(spacing: theme.space.s2) {
                    Circle()
                        .fill(seg.customColor ?? theme.color.toneSolid(seg.tone))
                        .frame(width: 8, height: 8)
                    Text(seg.label)
                        .hanaText(theme.typography.caption)
                        .foregroundStyle(theme.color.textSecondary)
                }
            }
        }
    }
}
