import SwiftUI
import HanaUITokens
import HanaUICore

public struct HChartSeries: Identifiable, Sendable, Equatable {
    public let id: String
    public let name: String
    public let values: [Double]
    public let colorIndex: Int?
    public let customColor: Color?

    public init(
        id: String? = nil,
        name: String,
        values: [Double],
        colorIndex: Int? = nil,
        color: Color? = nil
    ) {
        self.id = id ?? name
        self.name = name
        self.values = values
        self.colorIndex = colorIndex
        self.customColor = color
    }
}

public struct HChartReferenceLine: Sendable, Equatable {
    public let value: Double
    public let label: String?
    public let tone: HTone

    public init(value: Double, label: String? = nil, tone: HTone = .neutral) {
        self.value = value
        self.label = label
        self.tone = tone
    }
}

public extension HanaColorScheme {
    /// Resolves data palette color 1..8 cycling deterministically.
    func dataColor(at index: Int) -> Color {
        let palette = [data1, data2, data3, data4, data5, data6, data7, data8]
        return palette[abs(index) % palette.count]
    }
}

public enum HChartKind: String, CaseIterable, Sendable, Hashable {
    case bar
    case line
}

/// Unified entry point for Hana charts (delegates to HBarChart or HLineChart).
public struct HChart: View {
    private let kind: HChartKind
    private let labels: [String]
    private let series: [HChartSeries]
    private let stacked: Bool
    private let referenceLine: HChartReferenceLine?
    private let showLegend: Bool
    private let showGrid: Bool
    private let height: CGFloat

    public init(
        kind: HChartKind = .bar,
        labels: [String],
        series: [HChartSeries],
        stacked: Bool = false,
        referenceLine: HChartReferenceLine? = nil,
        showLegend: Bool = true,
        showGrid: Bool = true,
        height: CGFloat = 200
    ) {
        self.kind = kind
        self.labels = labels
        self.series = series
        self.stacked = stacked
        self.referenceLine = referenceLine
        self.showLegend = showLegend
        self.showGrid = showGrid
        self.height = height
    }

    public var body: some View {
        switch kind {
        case .bar:
            HBarChart(
                labels: labels,
                series: series,
                stacked: stacked,
                referenceLine: referenceLine,
                showLegend: showLegend,
                showGrid: showGrid,
                height: height
            )
        case .line:
            HLineChart(
                labels: labels,
                series: series,
                referenceLine: referenceLine,
                showLegend: showLegend,
                showGrid: showGrid,
                height: height
            )
        }
    }
}

/// Native multiplatform bar chart using Hana data1..data8 tokens, reference line, legend, and tap/hover tooltip.
public struct HBarChart: View {
    @Environment(\.hanaTheme) private var theme

    private let labels: [String]
    private let series: [HChartSeries]
    private let stacked: Bool
    private let referenceLine: HChartReferenceLine?
    private let showLegend: Bool
    private let showGrid: Bool
    private let height: CGFloat

    @State private var activeIndex: Int?

    public init(
        labels: [String],
        series: [HChartSeries],
        stacked: Bool = false,
        referenceLine: HChartReferenceLine? = nil,
        showLegend: Bool = true,
        showGrid: Bool = true,
        height: CGFloat = 200
    ) {
        self.labels = labels
        self.series = series
        self.stacked = stacked
        self.referenceLine = referenceLine
        self.showLegend = showLegend
        self.showGrid = showGrid
        self.height = height
    }

    public init(
        labels: [String],
        values: [Double],
        seriesName: String = "Value",
        referenceLine: HChartReferenceLine? = nil,
        showGrid: Bool = true,
        height: CGFloat = 200
    ) {
        self.init(
            labels: labels,
            series: [HChartSeries(name: seriesName, values: values)],
            stacked: false,
            referenceLine: referenceLine,
            showLegend: false,
            showGrid: showGrid,
            height: height
        )
    }

    private var maxValue: Double {
        let refVal = referenceLine?.value ?? 0
        if stacked {
            var peak = refVal
            for i in labels.indices {
                let sum = series.reduce(0.0) { $0 + (i < $1.values.count ? max(0, $1.values[i]) : 0) }
                peak = max(peak, sum)
            }
            return max(1, peak)
        } else {
            let all = series.flatMap(\.values)
            return max(1, max(refVal, all.max() ?? 0))
        }
    }

    private func color(for item: HChartSeries, index: Int) -> Color {
        item.customColor ?? theme.color.dataColor(at: item.colorIndex ?? index)
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: theme.space.s4) {
            if let idx = activeIndex, labels.indices.contains(idx) {
                tooltipBanner(for: idx)
            }

            GeometryReader { geo in
                let plotHeight = max(40, geo.size.height - 24)
                ZStack(alignment: .topLeading) {
                    if showGrid {
                        VStack(spacing: 0) {
                            ForEach(0..<4, id: \.self) { step in
                                Rectangle()
                                    .fill(theme.color.border.opacity(0.6))
                                    .frame(height: theme.border.thin)
                                if step < 3 { Spacer() }
                            }
                        }
                        .frame(height: plotHeight)
                    }

                    if let ref = referenceLine {
                        let y = plotHeight * (1 - min(1, max(0, ref.value / maxValue)))
                        ZStack(alignment: .topTrailing) {
                            Path { path in
                                path.move(to: CGPoint(x: 0, y: y))
                                path.addLine(to: CGPoint(x: geo.size.width, y: y))
                            }
                            .stroke(theme.color.toneBorder(ref.tone), style: StrokeStyle(lineWidth: 1, dash: [4, 4]))

                            if let refLabel = ref.label {
                                Text(refLabel)
                                    .hanaText(theme.typography.caption2)
                                    .foregroundStyle(theme.color.toneForeground(ref.tone))
                                    .padding(.horizontal, theme.space.s2)
                                    .background(theme.color.surface, in: Capsule())
                                    .offset(y: max(0, y - 16))
                            }
                        }
                    }

                    HStack(alignment: .bottom, spacing: theme.space.s3) {
                        ForEach(Array(labels.enumerated()), id: \.offset) { idx, label in
                            let isHighlighted = activeIndex == nil || activeIndex == idx
                            VStack(spacing: theme.space.s2) {
                                Spacer(minLength: 0)
                                barCluster(index: idx, plotHeight: plotHeight)
                                    .opacity(isHighlighted ? 1 : 0.45)

                                Text(label)
                                    .hanaText(theme.typography.caption2)
                                    .foregroundStyle(activeIndex == idx ? theme.color.textPrimary : theme.color.textTertiary)
                                    .lineLimit(1)
                            }
                            .frame(maxWidth: .infinity)
                            .contentShape(Rectangle())
                            .onHover { hovering in
                                activeIndex = hovering ? idx : (activeIndex == idx ? nil : activeIndex)
                            }
                            .onTapGesture {
                                HanaHaptics.selection()
                                activeIndex = activeIndex == idx ? nil : idx
                            }
                        }
                    }
                    .frame(height: geo.size.height)
                }
            }
            .frame(height: height)

            if showLegend && series.count > 1 {
                HChartLegend(series: series)
            }
        }
    }

    @ViewBuilder
    private func barCluster(index: Int, plotHeight: CGFloat) -> some View {
        if stacked {
            VStack(spacing: 1) {
                ForEach(Array(series.enumerated().reversed()), id: \.element.id) { sIdx, s in
                    let val = index < s.values.count ? max(0, s.values[index]) : 0
                    let h = max(0, plotHeight * (val / maxValue))
                    if h > 0 {
                        RoundedRectangle(cornerRadius: 3, style: .continuous)
                            .fill(color(for: s, index: sIdx))
                            .frame(height: h)
                    }
                }
            }
            .frame(maxWidth: 36)
        } else {
            HStack(alignment: .bottom, spacing: 2) {
                ForEach(Array(series.enumerated()), id: \.element.id) { sIdx, s in
                    let val = index < s.values.count ? max(0, s.values[index]) : 0
                    let h = max(2, plotHeight * (val / maxValue))
                    RoundedRectangle(cornerRadius: 4, style: .continuous)
                        .fill(color(for: s, index: sIdx))
                        .frame(maxWidth: 28)
                        .frame(height: h)
                }
            }
        }
    }

    private func tooltipBanner(for index: Int) -> some View {
        HStack(spacing: theme.space.s4) {
            Text(labels[index])
                .hanaText(theme.typography.caption)
                .fontWeight(.semibold)
                .foregroundStyle(theme.color.textPrimary)
            ForEach(Array(series.enumerated()), id: \.element.id) { sIdx, s in
                let val = index < s.values.count ? s.values[index] : 0
                HStack(spacing: theme.space.s2) {
                    Circle().fill(color(for: s, index: sIdx)).frame(width: 7, height: 7)
                    Text("\(s.name): \(formatChartValue(val))")
                        .hanaText(theme.typography.caption2, tabular: true)
                        .foregroundStyle(theme.color.textSecondary)
                }
            }
            Spacer()
        }
        .padding(.horizontal, theme.space.s4)
        .padding(.vertical, theme.space.s2)
        .background(theme.color.surfaceSecondary, in: RoundedRectangle(cornerRadius: theme.radius.sm, style: .continuous))
    }
}

/// Native multiplatform line chart using SwiftUI Path/Canvas, Hana data palette, reference line, legend, and interactive hover/tap scrub.
public struct HLineChart: View {
    @Environment(\.hanaTheme) private var theme

    private let labels: [String]
    private let series: [HChartSeries]
    private let referenceLine: HChartReferenceLine?
    private let showDots: Bool
    private let showArea: Bool
    private let showLegend: Bool
    private let showGrid: Bool
    private let height: CGFloat

    @State private var activeIndex: Int?

    public init(
        labels: [String],
        series: [HChartSeries],
        referenceLine: HChartReferenceLine? = nil,
        showDots: Bool = true,
        showArea: Bool = false,
        showLegend: Bool = true,
        showGrid: Bool = true,
        height: CGFloat = 200
    ) {
        self.labels = labels
        self.series = series
        self.referenceLine = referenceLine
        self.showDots = showDots
        self.showArea = showArea
        self.showLegend = showLegend
        self.showGrid = showGrid
        self.height = height
    }

    private var valueBounds: (min: Double, max: Double) {
        var all = series.flatMap(\.values)
        if let ref = referenceLine { all.append(ref.value) }
        let lo = min(0, all.min() ?? 0)
        let hi = max(1, all.max() ?? 1)
        return (lo, hi == lo ? lo + 1 : hi)
    }

    private func color(for item: HChartSeries, index: Int) -> Color {
        item.customColor ?? theme.color.dataColor(at: item.colorIndex ?? index)
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: theme.space.s4) {
            if let idx = activeIndex, labels.indices.contains(idx) {
                HStack(spacing: theme.space.s4) {
                    Text(labels[idx])
                        .hanaText(theme.typography.caption)
                        .fontWeight(.semibold)
                        .foregroundStyle(theme.color.textPrimary)
                    ForEach(Array(series.enumerated()), id: \.element.id) { sIdx, s in
                        let val = idx < s.values.count ? s.values[idx] : 0
                        HStack(spacing: theme.space.s2) {
                            Circle().fill(color(for: s, index: sIdx)).frame(width: 7, height: 7)
                            Text("\(s.name): \(formatChartValue(val))")
                                .hanaText(theme.typography.caption2, tabular: true)
                                .foregroundStyle(theme.color.textSecondary)
                        }
                    }
                    Spacer()
                }
                .padding(.horizontal, theme.space.s4)
                .padding(.vertical, theme.space.s2)
                .background(theme.color.surfaceSecondary, in: RoundedRectangle(cornerRadius: theme.radius.sm, style: .continuous))
            }

            GeometryReader { geo in
                let plotHeight = max(40, geo.size.height - 24)
                let plotWidth = max(1, geo.size.width)
                let bounds = valueBounds
                let span = max(0.0001, bounds.max - bounds.min)
                let count = max(1, labels.count)

                let xFor: (Int) -> CGFloat = { idx in
                    count == 1 ? plotWidth / 2 : (CGFloat(idx) / CGFloat(count - 1)) * plotWidth
                }
                let yFor: (Double) -> CGFloat = { val in
                    plotHeight * (1 - CGFloat((val - bounds.min) / span))
                }

                VStack(spacing: theme.space.s2) {
                    ZStack(alignment: .topLeading) {
                        if showGrid {
                            VStack(spacing: 0) {
                                ForEach(0..<4, id: \.self) { step in
                                    Rectangle()
                                        .fill(theme.color.border.opacity(0.6))
                                        .frame(height: theme.border.thin)
                                    if step < 3 { Spacer() }
                                }
                            }
                            .frame(height: plotHeight)
                        }

                        if let ref = referenceLine {
                            let y = yFor(ref.value)
                            Path { path in
                                path.move(to: CGPoint(x: 0, y: y))
                                path.addLine(to: CGPoint(x: plotWidth, y: y))
                            }
                            .stroke(theme.color.toneBorder(ref.tone), style: StrokeStyle(lineWidth: 1, dash: [4, 4]))
                        }

                        ForEach(Array(series.enumerated()), id: \.element.id) { sIdx, s in
                            let strokeColor = color(for: s, index: sIdx)
                            let points: [CGPoint] = s.values.enumerated().map { idx, val in
                                CGPoint(x: xFor(idx), y: yFor(val))
                            }

                            if showArea && points.count > 1 {
                                Path { path in
                                    path.move(to: CGPoint(x: points[0].x, y: plotHeight))
                                    for p in points { path.addLine(to: p) }
                                    path.addLine(to: CGPoint(x: points[points.count - 1].x, y: plotHeight))
                                    path.closeSubpath()
                                }
                                .fill(strokeColor.opacity(0.14))
                            }

                            Path { path in
                                for (i, p) in points.enumerated() {
                                    if i == 0 { path.move(to: p) } else { path.addLine(to: p) }
                                }
                            }
                            .stroke(strokeColor, style: StrokeStyle(lineWidth: 2, lineCap: .round, lineJoin: .round))

                            if showDots {
                                ForEach(Array(points.enumerated()), id: \.offset) { pIdx, p in
                                    Circle()
                                        .fill(activeIndex == pIdx ? theme.color.surface : strokeColor)
                                        .overlay(Circle().stroke(strokeColor, lineWidth: 2))
                                        .frame(width: activeIndex == pIdx ? 8 : 5, height: activeIndex == pIdx ? 8 : 5)
                                        .position(p)
                                }
                            }
                        }

                        if let idx = activeIndex, labels.indices.contains(idx) {
                            let x = xFor(idx)
                            Path { path in
                                path.move(to: CGPoint(x: x, y: 0))
                                path.addLine(to: CGPoint(x: x, y: plotHeight))
                            }
                            .stroke(theme.color.borderStrong, lineWidth: 1)
                        }
                    }
                    .frame(height: plotHeight)
                    .contentShape(Rectangle())
                    .gesture(
                        DragGesture(minimumDistance: 0)
                            .onChanged { value in
                                guard count > 0 else { return }
                                let ratio = min(1, max(0, value.location.x / plotWidth))
                                activeIndex = Int(round(ratio * CGFloat(max(0, count - 1))))
                            }
                    )

                    HStack {
                        ForEach(Array(labels.enumerated()), id: \.offset) { idx, label in
                            Text(label)
                                .hanaText(theme.typography.caption2)
                                .foregroundStyle(activeIndex == idx ? theme.color.textPrimary : theme.color.textTertiary)
                                .lineLimit(1)
                            if idx < labels.count - 1 { Spacer(minLength: 2) }
                        }
                    }
                }
            }
            .frame(height: height)

            if showLegend && series.count > 1 {
                HChartLegend(series: series)
            }
        }
    }
}

public struct HChartLegend: View {
    @Environment(\.hanaTheme) private var theme
    private let series: [HChartSeries]

    public init(series: [HChartSeries]) {
        self.series = series
    }

    public var body: some View {
        HFlowLayout(spacing: theme.space.s4, lineSpacing: theme.space.s2) {
            ForEach(Array(series.enumerated()), id: \.element.id) { idx, item in
                HStack(spacing: theme.space.s2) {
                    Circle()
                        .fill(item.customColor ?? theme.color.dataColor(at: item.colorIndex ?? idx))
                        .frame(width: 8, height: 8)
                    Text(item.name)
                        .hanaText(theme.typography.caption)
                        .foregroundStyle(theme.color.textSecondary)
                }
            }
        }
    }
}

private func formatChartValue(_ value: Double) -> String {
    if value.rounded() == value {
        return String(format: "%.0f", value)
    }
    return String(format: "%.1f", value)
}
