import SwiftUI
import HanaUITokens

public enum HSpinnerSize: String, CaseIterable, Sendable, Hashable {
    case xs
    case sm
    case md
    case lg

    public var diameter: CGFloat {
        switch self {
        case .xs: 12
        case .sm: 16
        case .md: 22
        case .lg: 32
        }
    }

    public var lineWidth: CGFloat {
        switch self {
        case .xs: 1.75
        case .sm: 2
        case .md: 2.5
        case .lg: 3
        }
    }
}

/// Indeterminate loading spinner respecting accessibilityReduceMotion.
public struct HSpinner: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let size: HSpinnerSize
    private let color: Color?
    private let label: String

    @State private var rotation: Double = 0

    public init(
        size: HSpinnerSize = .md,
        color: Color? = nil,
        label: String = "Loading"
    ) {
        self.size = size
        self.color = color
        self.label = label
    }

    public var body: some View {
        let strokeColor = color ?? theme.color.textSecondary
        ZStack {
            Circle()
                .stroke(strokeColor.opacity(0.22), lineWidth: size.lineWidth)
            Circle()
                .trim(from: 0, to: 0.72)
                .stroke(strokeColor, style: StrokeStyle(lineWidth: size.lineWidth, lineCap: .round))
                .rotationEffect(.degrees(reduceMotion ? -90 : rotation))
        }
        .frame(width: size.diameter, height: size.diameter)
        .onAppear {
            guard !reduceMotion else { return }
            withAnimation(.linear(duration: 0.85).repeatForever(autoreverses: false)) {
                rotation = 360
            }
        }
        .accessibilityLabel(label)
    }
}
