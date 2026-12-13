import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Action descriptor for `View.hanaSwipeActions(edge:allowsFullSwipe:actions:)`.
public struct HSwipeActionItem: Identifiable, Sendable {
    public let id: String
    public let title: String
    public let icon: HIconName?
    public let tone: HTone
    public let destructive: Bool
    public let action: @MainActor @Sendable () -> Void

    public init(
        id: String? = nil,
        title: String,
        icon: HIconName? = nil,
        tone: HTone = .neutral,
        destructive: Bool = false,
        action: @escaping @MainActor @Sendable () -> Void
    ) {
        self.id = id ?? title
        self.title = title
        self.icon = icon
        self.tone = tone
        self.destructive = destructive
        self.action = action
    }
}

private struct HanaSwipeActionsModifier: ViewModifier {
    @Environment(\.hanaTheme) private var theme

    let edge: HorizontalEdge
    let allowsFullSwipe: Bool
    let actions: [HSwipeActionItem]

    func body(content: Content) -> some View {
        content.swipeActions(edge: edge, allowsFullSwipe: allowsFullSwipe) {
            ForEach(actions) { item in
                let effectiveTone: HTone = (item.destructive && item.tone == .neutral) ? .danger : item.tone
                Button(role: item.destructive ? .destructive : nil) {
                    HanaHaptics.medium()
                    item.action()
                } label: {
                    if let icon = item.icon {
                        Label {
                            Text(item.title)
                        } icon: {
                            HIcon(icon, size: .md)
                        }
                    } else {
                        Text(item.title)
                    }
                }
                .tint(theme.color.toneSolid(effectiveTone))
            }
        }
    }
}

public extension View {
    /// Attaches Hana-styled SwiftUI swipe actions with haptic feedback.
    func hanaSwipeActions(
        edge: HorizontalEdge = .trailing,
        allowsFullSwipe: Bool = true,
        actions: [HSwipeActionItem]
    ) -> some View {
        modifier(HanaSwipeActionsModifier(edge: edge, allowsFullSwipe: allowsFullSwipe, actions: actions))
    }
}
