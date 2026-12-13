import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Shared semantic tone across Hana UI components (matches Web Tone).
public enum HTone: String, CaseIterable, Sendable, Hashable {
    case neutral
    case accent
    case success
    case warning
    case danger
    case info
    case violet
}

/// Shared shape option for buttons, toggles, tags, and inputs.
public enum HShape: String, CaseIterable, Sendable, Hashable {
    case `default`
    case pill
}

/// Shared density option for tables, banners, and lists.
public enum HDensity: String, CaseIterable, Sendable, Hashable {
    case sm
    case md
}

public extension HanaColorScheme {
    func toneForeground(_ tone: HTone) -> Color {
        switch tone {
        case .neutral: textPrimary
        case .accent: accentSubtleText
        case .success: successText
        case .warning: warningText
        case .danger: dangerText
        case .info: infoText
        case .violet: violetText
        }
    }

    func toneSubtleBackground(_ tone: HTone) -> Color {
        switch tone {
        case .neutral: surfaceSecondary
        case .accent: accentSubtle
        case .success: successSubtle
        case .warning: warningSubtle
        case .danger: dangerSubtle
        case .info: infoSubtle
        case .violet: violetSubtle
        }
    }

    func toneSolid(_ tone: HTone) -> Color {
        switch tone {
        case .neutral: surfaceInverse
        case .accent: accent
        case .success: success
        case .warning: warning
        case .danger: danger
        case .info: info
        case .violet: violet
        }
    }

    func toneOnSolid(_ tone: HTone) -> Color {
        switch tone {
        case .neutral: textInverse
        case .accent: textOnAccent
        case .danger: textOnDanger
        case .success, .warning, .info, .violet: textOnMedia
        }
    }

    func toneBorder(_ tone: HTone) -> Color {
        switch tone {
        case .neutral: borderStrong
        case .accent: accent
        case .success: success
        case .warning: warning
        case .danger: danger
        case .info: info
        case .violet: violet
        }
    }
}

/// Wrapping horizontal flow layout for chips, tags, toggle groups, and suggestions.
public struct HFlowLayout: Layout, Sendable {
    public var spacing: CGFloat
    public var lineSpacing: CGFloat

    public init(spacing: CGFloat = HanaSpace.standard.s3, lineSpacing: CGFloat = HanaSpace.standard.s3) {
        self.spacing = spacing
        self.lineSpacing = lineSpacing
    }

    public func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        let maxWidth = proposal.width ?? .infinity
        var currentX: CGFloat = 0
        var currentY: CGFloat = 0
        var rowHeight: CGFloat = 0
        var totalWidth: CGFloat = 0

        for subview in subviews {
            let size = subview.sizeThatFits(.unspecified)
            if currentX > 0 && currentX + size.width > maxWidth {
                currentX = 0
                currentY += rowHeight + lineSpacing
                rowHeight = 0
            }
            currentX += size.width
            totalWidth = max(totalWidth, currentX)
            currentX += spacing
            rowHeight = max(rowHeight, size.height)
        }
        return CGSize(width: totalWidth, height: currentY + rowHeight)
    }

    public func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        var currentX = bounds.minX
        var currentY = bounds.minY
        var rowHeight: CGFloat = 0

        for subview in subviews {
            let size = subview.sizeThatFits(.unspecified)
            if currentX > bounds.minX && currentX + size.width > bounds.maxX {
                currentX = bounds.minX
                currentY += rowHeight + lineSpacing
                rowHeight = 0
            }
            subview.place(
                at: CGPoint(x: currentX, y: currentY),
                proposal: ProposedViewSize(width: size.width, height: size.height)
            )
            currentX += size.width + spacing
            rowHeight = max(rowHeight, size.height)
        }
    }
}

/// Long-press helper with haptic feedback (matches CONVENTIONS.md §5).
public struct HanaLongPressModifier: ViewModifier {
    private let action: (() -> Void)?

    public init(action: (() -> Void)?) {
        self.action = action
    }

    public func body(content: Content) -> some View {
        if let action {
            content.simultaneousGesture(
                LongPressGesture(minimumDuration: 0.5)
                    .onEnded { _ in
                        HanaHaptics.medium()
                        action()
                    }
            )
        } else {
            content
        }
    }
}

public extension View {
    func hanaLongPress(_ action: (() -> Void)?) -> some View {
        modifier(HanaLongPressModifier(action: action))
    }
}
