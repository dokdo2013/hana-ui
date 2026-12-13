import SwiftUI
import HanaUITokens

public enum HSkeletonShape: String, CaseIterable, Sendable, Hashable {
    case text
    case circle
    case rect
}

/// Content placeholder skeleton with reduced-motion-safe shimmer.
public struct HSkeleton: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let shape: HSkeletonShape
    private let width: CGFloat?
    private let height: CGFloat?
    private let lines: Int
    private let cornerRadius: CGFloat?

    @State private var shimmerPhase: CGFloat = -1

    public init(
        shape: HSkeletonShape = .rect,
        width: CGFloat? = nil,
        height: CGFloat? = nil,
        lines: Int = 1,
        cornerRadius: CGFloat? = nil
    ) {
        self.shape = shape
        self.width = width
        self.height = height
        self.lines = max(1, lines)
        self.cornerRadius = cornerRadius
    }

    public var body: some View {
        Group {
            switch shape {
            case .text:
                VStack(alignment: .leading, spacing: theme.space.s3) {
                    ForEach(0..<lines, id: \.self) { idx in
                        shimmerBlock(
                            cornerRadius: cornerRadius ?? theme.radius.xs
                        )
                        .frame(maxWidth: idx == lines - 1 && lines > 1 ? 180 : (width ?? .infinity), alignment: .leading)
                        .frame(height: height ?? 14)
                    }
                }
            case .circle:
                let dim = width ?? height ?? 40
                Circle()
                    .fill(theme.color.skeleton)
                    .overlay(shimmerOverlay.clipShape(Circle()))
                    .frame(width: dim, height: dim)
            case .rect:
                shimmerBlock(cornerRadius: cornerRadius ?? theme.radius.sm)
                    .frame(width: width, height: height ?? 80)
                    .frame(maxWidth: width == nil ? .infinity : nil)
            }
        }
        .onAppear {
            guard !reduceMotion else { return }
            withAnimation(.linear(duration: 1.4).repeatForever(autoreverses: false)) {
                shimmerPhase = 2
            }
        }
        .accessibilityHidden(true)
    }

    private func shimmerBlock(cornerRadius: CGFloat) -> some View {
        let rect = RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
        return rect
            .fill(theme.color.skeleton)
            .overlay(shimmerOverlay.clipShape(rect))
    }

    @ViewBuilder
    private var shimmerOverlay: some View {
        if !reduceMotion {
            GeometryReader { geo in
                LinearGradient(
                    colors: [.clear, theme.color.skeletonHighlight, .clear],
                    startPoint: .leading,
                    endPoint: .trailing
                )
                .frame(width: geo.size.width * 0.6)
                .offset(x: geo.size.width * shimmerPhase)
            }
        }
    }
}
