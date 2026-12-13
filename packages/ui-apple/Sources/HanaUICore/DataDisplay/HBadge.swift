import SwiftUI
import HanaUITokens

public enum HBadgeTone: String, CaseIterable, Sendable, Hashable {
    case accent
    case neutral
    case danger
}

public enum HBadgeSize: String, CaseIterable, Sendable, Hashable {
    case sm
    case md

    public var height: CGFloat {
        switch self {
        case .sm: 16
        case .md: 20
        }
    }

    public var dotSize: CGFloat {
        switch self {
        case .sm: 7
        case .md: 9
        }
    }
}

/// Count or dot badge (standalone or overlaid on a target view).
public struct HBadge: View {
    @Environment(\.hanaTheme) private var theme

    private let count: Int?
    private let maxCount: Int
    private let dot: Bool
    private let showZero: Bool
    private let tone: HBadgeTone
    private let size: HBadgeSize
    private let accessibilityLabelText: String?

    public init(
        count: Int? = nil,
        max: Int = 99,
        dot: Bool = false,
        showZero: Bool = false,
        tone: HBadgeTone = .danger,
        size: HBadgeSize = .md,
        label: String? = nil
    ) {
        self.count = count
        self.maxCount = max
        self.dot = dot
        self.showZero = showZero
        self.tone = tone
        self.size = size
        self.accessibilityLabelText = label
    }

    private var backgroundColor: Color {
        switch tone {
        case .accent: theme.color.accent
        case .neutral: theme.color.surfaceInverse
        case .danger: theme.color.danger
        }
    }

    private var foregroundColor: Color {
        switch tone {
        case .accent: theme.color.textOnAccent
        case .neutral: theme.color.textInverse
        case .danger: theme.color.textOnDanger
        }
    }

    private var displayText: String? {
        if dot { return nil }
        guard let count else { return nil }
        if count <= 0 && !showZero { return nil }
        return count > maxCount ? "\(maxCount)+" : "\(count)"
    }

    private var isVisible: Bool {
        dot || displayText != nil
    }

    public var body: some View {
        if isVisible {
            Group {
                if dot {
                    Circle()
                        .fill(backgroundColor)
                        .frame(width: size.dotSize, height: size.dotSize)
                } else if let text = displayText {
                    Text(text)
                        .hanaText(size == .sm ? theme.typography.caption2 : theme.typography.caption, tabular: true)
                        .fontWeight(.semibold)
                        .foregroundStyle(foregroundColor)
                        .padding(.horizontal, theme.space.s2)
                        .frame(minWidth: size.height, minHeight: size.height)
                        .background(backgroundColor, in: Capsule())
                }
            }
            .accessibilityLabel(accessibilityLabelText ?? displayText ?? "")
            .accessibilityHidden(accessibilityLabelText == nil && dot)
        }
    }
}

public extension View {
    /// Overlays an HBadge at the top-trailing corner of any view.
    func hanaBadge(
        count: Int? = nil,
        max: Int = 99,
        dot: Bool = false,
        showZero: Bool = false,
        tone: HBadgeTone = .danger,
        size: HBadgeSize = .sm
    ) -> some View {
        overlay(alignment: .topTrailing) {
            HBadge(count: count, max: max, dot: dot, showZero: showZero, tone: tone, size: size)
                .offset(x: 4, y: -4)
        }
    }
}
