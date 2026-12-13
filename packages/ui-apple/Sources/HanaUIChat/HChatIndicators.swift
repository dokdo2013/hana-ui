import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

/// Shimmering animated text indicator respecting accessibilityReduceMotion.
public struct HShimmer: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let text: String
    private let active: Bool
    private let style: HTextStyle

    @State private var phase: CGFloat = -1

    public init(
        _ text: String,
        active: Bool = true,
        style: HTextStyle = .callout
    ) {
        self.text = text
        self.active = active
        self.style = style
    }

    public var body: some View {
        let baseText = Text(text)
            .hanaText(style.resolve(in: theme.typography))

        if !active || reduceMotion {
            baseText
                .foregroundStyle(theme.color.textSecondary)
        } else {
            baseText
                .foregroundStyle(theme.color.textSecondary)
                .overlay {
                    GeometryReader { geo in
                        LinearGradient(
                            colors: [.clear, theme.color.textPrimary.opacity(0.85), .clear],
                            startPoint: .leading,
                            endPoint: .trailing
                        )
                        .frame(width: max(40, geo.size.width * 0.45))
                        .offset(x: geo.size.width * phase)
                    }
                    .mask(baseText)
                }
                .onAppear {
                    withAnimation(.linear(duration: 1.5).repeatForever(autoreverses: false)) {
                        phase = 1.6
                    }
                }
        }
    }
}

/// Live agent working status line showing shimmered active label and optional elapsed timer.
public struct HWorkingLine: View {
    @Environment(\.hanaTheme) private var theme

    private let label: String
    private let elapsedText: String?
    private let active: Bool

    public init(
        label: String,
        elapsedText: String? = nil,
        active: Bool = true
    ) {
        self.label = label
        self.elapsedText = elapsedText
        self.active = active
    }

    public var body: some View {
        HStack(spacing: theme.space.s3) {
            if active {
                HStatusDot(tone: .accent, size: .sm, pulse: true)
            } else {
                HIcon(.checkCircle, size: .sm, weight: .fill, color: theme.color.successText)
            }

            HShimmer(label, active: active, style: .callout)

            if let elapsedText {
                Text(elapsedText)
                    .hanaText(theme.typography.caption, tabular: true)
                    .foregroundStyle(theme.color.textTertiary)
            }
        }
        .accessibilityElement(children: .combine)
        .accessibilityLabel(elapsedText.map { "\(label), \($0)" } ?? label)
    }
}

/// Animated 3-dot typing indicator respecting accessibilityReduceMotion.
public struct HTypingIndicator: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let label: String
    @State private var activeDot = 0

    public init(label: String = "Assistant is typing") {
        self.label = label
    }

    public var body: some View {
        HStack(spacing: theme.space.s2) {
            ForEach(0..<3, id: \.self) { index in
                Circle()
                    .fill(theme.color.textSecondary)
                    .frame(width: 6, height: 6)
                    .scaleEffect(!reduceMotion && activeDot == index ? 1.25 : 0.85)
                    .opacity(!reduceMotion && activeDot == index ? 1 : 0.45)
            }
        }
        .padding(.horizontal, theme.space.s4)
        .padding(.vertical, theme.space.s3)
        .background(theme.color.surfaceSecondary, in: Capsule())
        .task {
            guard !reduceMotion else { return }
            while !Task.isCancelled {
                try? await Task.sleep(for: .milliseconds(320))
                guard !Task.isCancelled else { break }
                withAnimation(.easeInOut(duration: 0.25)) {
                    activeDot = (activeDot + 1) % 3
                }
            }
        }
        .accessibilityLabel(label)
    }
}
