import SwiftUI
import HanaUITokens
import HanaUIIcons

public struct HTabBarItem<Value: Hashable & Sendable>: Identifiable, Sendable {
    public let id: Value
    public let value: Value
    public let label: String
    public let icon: HIconName
    public let badgeCount: Int?
    public let badgeDot: Bool

    public init(
        value: Value,
        label: String,
        icon: HIconName,
        badgeCount: Int? = nil,
        badgeDot: Bool = false
    ) {
        self.id = value
        self.value = value
        self.label = label
        self.icon = icon
        self.badgeCount = badgeCount
        self.badgeDot = badgeDot
    }
}

/// Bottom navigation tab bar for compact viewports with badges and fill-weight active icon state.
public struct HTabBar<Value: Hashable & Sendable>: View {
    @Environment(\.hanaTheme) private var theme

    private let items: [HTabBarItem<Value>]
    @Binding private var selection: Value

    public init(
        items: [HTabBarItem<Value>],
        selection: Binding<Value>
    ) {
        self.items = items
        self._selection = selection
    }

    public var body: some View {
        VStack(spacing: 0) {
            HDivider()
            HStack(spacing: 0) {
                ForEach(items) { item in
                    let isSelected = selection == item.value
                    Button {
                        HanaHaptics.selection()
                        selection = item.value
                    } label: {
                        VStack(spacing: theme.space.s1) {
                            ZStack(alignment: .topTrailing) {
                                HIcon(
                                    item.icon,
                                    size: .md,
                                    weight: isSelected ? .fill : .regular,
                                    color: isSelected ? theme.color.textPrimary : theme.color.textSecondary
                                )
                                if item.badgeCount != nil || item.badgeDot {
                                    HBadge(count: item.badgeCount, dot: item.badgeDot, tone: .danger, size: .sm)
                                        .offset(x: 8, y: -4)
                                }
                            }
                            Text(item.label)
                                .hanaText(theme.typography.caption2)
                                .fontWeight(isSelected ? .semibold : .medium)
                                .foregroundStyle(isSelected ? theme.color.textPrimary : theme.color.textSecondary)
                                .lineLimit(1)
                        }
                        .frame(maxWidth: .infinity)
                        .frame(minHeight: 52)
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel(item.label)
                    .accessibilityAddTraits(isSelected ? [.isButton, .isSelected] : .isButton)
                }
            }
            .padding(.horizontal, theme.space.s3)
            .padding(.vertical, theme.space.s2)
            .background(theme.color.surface)
        }
    }
}
