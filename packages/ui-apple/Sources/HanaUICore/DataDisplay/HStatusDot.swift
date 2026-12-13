import SwiftUI
import HanaUITokens

public enum HStatusDotSize: String, CaseIterable, Sendable, Hashable {
    case sm
    case md
    case lg

    public var diameter: CGFloat {
        switch self {
        case .sm: 6
        case .md: 8
        case .lg: 10
        }
    }
}

/// Live status dot with reduced-motion-aware pulse ring and optional inline label.
public struct HStatusDot: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let tone: HTone
    private let size: HStatusDotSize
    private let pulse: Bool
    private let label: String?

    @State private var isPulsing = false

    public init(
        tone: HTone = .success,
        size: HStatusDotSize = .md,
        pulse: Bool = false,
        label: String? = nil
    ) {
        self.tone = tone
        self.size = size
        self.pulse = pulse
        self.label = label
    }

    private var dotColor: Color {
        tone == .neutral ? theme.color.textTertiary : theme.color.toneSolid(tone)
    }

    public var body: some View {
        HStack(spacing: theme.space.s3) {
            ZStack {
                if pulse && !reduceMotion {
                    Circle()
                        .fill(dotColor.opacity(isPulsing ? 0 : 0.45))
                        .frame(width: size.diameter, height: size.diameter)
                        .scaleEffect(isPulsing ? 2.2 : 1)
                        .onAppear {
                            withAnimation(.easeOut(duration: 1.5).repeatForever(autoreverses: false)) {
                                isPulsing = true
                            }
                        }
                }
                Circle()
                    .fill(dotColor)
                    .frame(width: size.diameter, height: size.diameter)
            }
            .frame(width: size.diameter * 2, height: size.diameter * 2)

            if let label {
                Text(label)
                    .hanaText(theme.typography.callout)
                    .foregroundStyle(theme.color.textPrimary)
            }
        }
        .accessibilityElement(children: .combine)
        .accessibilityLabel(label ?? tone.rawValue)
    }
}
