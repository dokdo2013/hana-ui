import SwiftUI
import HanaUITokens

public enum HTooltipPlacement: String, CaseIterable, Sendable, Hashable {
    case top
    case bottom
}

/// Tooltip wrapper displaying a styled floating hint on hover (macOS/iPadOS pointer) and accessible help text on iOS.
public struct HTooltip<Content: View>: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let text: String
    private let shortcut: String?
    private let placement: HTooltipPlacement
    private let content: () -> Content

    @State private var isHovered = false

    public init(
        _ text: String,
        shortcut: String? = nil,
        placement: HTooltipPlacement = .top,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.text = text
        self.shortcut = shortcut
        self.placement = placement
        self.content = content
    }

    public var body: some View {
        content()
            .onHover { hovering in
                withAnimation(reduceMotion ? nil : .easeOut(duration: theme.motion.instant)) {
                    isHovered = hovering
                }
            }
            .overlay(alignment: placement == .top ? .top : .bottom) {
                if isHovered {
                    HStack(spacing: theme.space.s3) {
                        Text(text)
                            .hanaText(theme.typography.caption)
                            .foregroundStyle(theme.color.textInverse)
                            .fixedSize()
                        if let shortcut {
                            Text(shortcut)
                                .hanaText(theme.typography.caption2)
                                .foregroundStyle(theme.color.textInverse.opacity(0.75))
                        }
                    }
                    .padding(.horizontal, theme.space.s4)
                    .padding(.vertical, theme.space.s2)
                    .background(theme.color.surfaceInverse, in: RoundedRectangle(cornerRadius: theme.radius.xs, style: .continuous))
                    .hanaShadow(.sm)
                    .offset(y: placement == .top ? -32 : 32)
                    .allowsHitTesting(false)
                    .zIndex(theme.zIndex.tooltip)
                }
            }
            .help(text)
            .accessibilityHint(text)
    }
}

public extension View {
    func hanaTooltip(_ text: String, shortcut: String? = nil, placement: HTooltipPlacement = .top) -> some View {
        HTooltip(text, shortcut: shortcut, placement: placement) {
            self
        }
    }
}
