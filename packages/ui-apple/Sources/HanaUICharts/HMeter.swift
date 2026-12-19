import SwiftUI
import HanaUITokens
import HanaUICore

public struct HMeterSegment: Identifiable, Sendable, Equatable {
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

public struct HMeterMarker: Sendable, Equatable {
    public let value: Double
    public let label: String?

    public init(value: Double, label: String? = nil) {
        self.value = value
        self.label = label
    }
}

public enum HMeterShape: String, CaseIterable, Sendable, Hashable {
    case bar
    case ring
}

/// Bounded quantity meter (usage, quota, storage) supporting linear bar, stacked segments, ring, marker, and legend.
public struct HMeter: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let value: Double?
    private let minVal: Double
    private let maxVal: Double
    private let shape: HMeterShape
    private let tone: HTone
    private let label: String?
    private let valueLabel: String?
    private let segments: [HMeterSegment]?
    private let marker: HMeterMarker?
    private let showLegend: Bool
    private let trackHeight: CGFloat
    private let ringSize: CGFloat

    public init(
        value: Double? = nil,
        min: Double = 0,
        max: Double = 100,
        shape: HMeterShape = .bar,
        tone: HTone = .accent,
        label: String? = nil,
        valueLabel: String? = nil,
        segments: [HMeterSegment]? = nil,
        marker: HMeterMarker? = nil,
        showLegend: Bool = false,
        trackHeight: CGFloat = 8,
        ringSize: CGFloat = 68
    ) {
        self.value = value
        self.minVal = min
        self.maxVal = Swift.max(min + 0.0001, max)
        self.shape = shape
        self.tone = tone
        self.label = label
        self.valueLabel = valueLabel
        self.segments = segments
        self.marker = marker
        self.showLegend = showLegend
        self.trackHeight = trackHeight
        self.ringSize = ringSize
    }

    private var span: Double {
        maxVal - minVal
    }

    private var currentValue: Double {
        if let segments {
            return segments.reduce(0.0) { $0 + $1.value }
        }
        return value ?? minVal
    }

    private var fraction: Double {
        min(1, max(0, (currentValue - minVal) / span))
    }

    public var body: some View {
        switch shape {
        case .bar:
            barView
        case .ring:
            ringView
        }
    }

    private var barView: some View {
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
                        .fill(theme.color.dataMuted)
                        .frame(height: trackHeight)

                    if let segments, !segments.isEmpty {
                        HStack(spacing: 1) {
                            ForEach(segments) { seg in
                                let segFrac = min(1, max(0, seg.value / span))
                                Rectangle()
                                    .fill(seg.customColor ?? theme.color.toneSolid(seg.tone))
                                    .frame(width: max(0, geo.size.width * segFrac))
                            }
                        }
                        .frame(height: trackHeight)
                        .clipShape(Capsule())
                    } else {
                        Capsule()
                            .fill(theme.color.toneSolid(tone))
                            .frame(width: geo.size.width * fraction, height: trackHeight)
                            .hanaAnimation(theme.motion.easingOut.animation(duration: theme.motion.base), value: fraction, reduceMotion: reduceMotion)
                    }

                    if let marker {
                        let mFrac = min(1, max(0, (marker.value - minVal) / span))
                        Rectangle()
                            .fill(theme.color.textPrimary)
                            .frame(width: 2, height: trackHeight + 6)
                            .offset(x: geo.size.width * mFrac - 1)
                    }
                }
                .frame(height: trackHeight + 6)
            }
            .frame(height: trackHeight + 6)

            if showLegend, let segments, !segments.isEmpty {
                legend(segments)
            }
        }
        .accessibilityElement(children: .combine)
        .accessibilityLabel(label ?? "Meter")
        .accessibilityValue(valueLabel ?? "\(Int(round(fraction * 100)))%")
    }

    private var ringView: some View {
        VStack(spacing: theme.space.s3) {
            ZStack {
                Circle()
                    .stroke(theme.color.dataMuted, lineWidth: trackHeight)

                Circle()
                    .trim(from: 0, to: fraction)
                    .stroke(theme.color.toneSolid(tone), style: StrokeStyle(lineWidth: trackHeight, lineCap: .round))
                    .rotationEffect(.degrees(-90))
                    .hanaAnimation(theme.motion.easingOut.animation(duration: theme.motion.base), value: fraction, reduceMotion: reduceMotion)

                if let marker {
                    let mFrac = min(1, max(0, (marker.value - minVal) / span))
                    Capsule()
                        .fill(theme.color.textPrimary)
                        .frame(width: 2, height: trackHeight + 4)
                        .offset(y: -ringSize / 2)
                        .rotationEffect(.degrees(mFrac * 360))
                }

                Text(valueLabel ?? "\(Int(round(fraction * 100)))%")
                    .hanaText(theme.typography.caption, tabular: true)
                    .fontWeight(.semibold)
                    .foregroundStyle(theme.color.textPrimary)
            }
            .frame(width: ringSize, height: ringSize)

            if let label {
                Text(label)
                    .hanaText(theme.typography.caption)
                    .foregroundStyle(theme.color.textSecondary)
            }
        }
    }

    private func legend(_ segments: [HMeterSegment]) -> some View {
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

public struct HMeterRingItem: Identifiable, Sendable, Equatable {
    public let id: String
    public let label: String
    public let value: Double
    public let max: Double
    public let tone: HTone
    public let customColor: Color?
    public let marker: Double?

    public init(
        id: String? = nil,
        label: String,
        value: Double,
        max: Double = 100,
        tone: HTone = .accent,
        color: Color? = nil,
        marker: Double? = nil
    ) {
        self.id = id ?? label
        self.label = label
        self.value = value
        self.max = Swift.max(0.0001, max)
        self.tone = tone
        self.customColor = color
        self.marker = marker
    }
}

/// Concentric multi-ring activity/quota meter with optional legend.
public struct HMeterRings: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let rings: [HMeterRingItem]
    private let size: CGFloat
    private let ringWidth: CGFloat
    private let ringGap: CGFloat
    private let showLegend: Bool

    public init(
        rings: [HMeterRingItem],
        size: CGFloat = 120,
        ringWidth: CGFloat = 8,
        ringGap: CGFloat = 4,
        showLegend: Bool = true
    ) {
        self.rings = rings
        self.size = size
        self.ringWidth = ringWidth
        self.ringGap = ringGap
        self.showLegend = showLegend
    }

    public var body: some View {
        VStack(spacing: theme.space.s4) {
            ZStack {
                ForEach(Array(rings.enumerated()), id: \.element.id) { index, ring in
                    let inset = CGFloat(index) * (ringWidth + ringGap) * 2
                    let diameter = max(16, size - inset)
                    let frac = min(1, max(0, ring.value / ring.max))
                    let strokeColor = ring.customColor ?? theme.color.dataColor(at: index)

                    Circle()
                        .stroke(theme.color.dataMuted, lineWidth: ringWidth)
                        .frame(width: diameter, height: diameter)

                    Circle()
                        .trim(from: 0, to: frac)
                        .stroke(strokeColor, style: StrokeStyle(lineWidth: ringWidth, lineCap: .round))
                        .rotationEffect(.degrees(-90))
                        .frame(width: diameter, height: diameter)
                        .hanaAnimation(theme.motion.easingOut.animation(duration: theme.motion.base), value: frac, reduceMotion: reduceMotion)

                    if let marker = ring.marker {
                        let mFrac = min(1, max(0, marker / ring.max))
                        Capsule()
                            .fill(theme.color.textPrimary)
                            .frame(width: 2, height: ringWidth + 1)
                            .offset(y: -diameter / 2)
                            .rotationEffect(.degrees(mFrac * 360))
                    }
                }
            }
            .frame(width: size, height: size)

            if showLegend {
                HFlowLayout(spacing: theme.space.s4, lineSpacing: theme.space.s2) {
                    ForEach(Array(rings.enumerated()), id: \.element.id) { index, ring in
                        HStack(spacing: theme.space.s2) {
                            Circle()
                                .fill(ring.customColor ?? theme.color.dataColor(at: index))
                                .frame(width: 8, height: 8)
                            Text("\(ring.label) (\(Int(round(min(1, max(0, ring.value / ring.max)) * 100)))%)")
                                .hanaText(theme.typography.caption, tabular: true)
                                .foregroundStyle(theme.color.textSecondary)
                        }
                    }
                }
            }
        }
    }
}
