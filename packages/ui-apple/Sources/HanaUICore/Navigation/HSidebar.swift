import SwiftUI
import HanaUITokens
import HanaUIIcons

public struct HSidebarItem<Value: Hashable & Sendable>: Identifiable, Sendable {
    public let id: Value
    public let value: Value
    public let label: String
    public let icon: HIconName?
    public let badgeCount: Int?
    public let disabled: Bool

    public init(
        value: Value,
        label: String,
        icon: HIconName? = nil,
        badgeCount: Int? = nil,
        disabled: Bool = false
    ) {
        self.id = value
        self.value = value
        self.label = label
        self.icon = icon
        self.badgeCount = badgeCount
        self.disabled = disabled
    }
}

public struct HSidebarGroup<Value: Hashable & Sendable>: Identifiable, Sendable {
    public let id: String
    public let title: String?
    public let collapsible: Bool
    public let items: [HSidebarItem<Value>]

    public init(
        id: String? = nil,
        title: String? = nil,
        collapsible: Bool = false,
        items: [HSidebarItem<Value>]
    ) {
        self.id = id ?? title ?? UUID().uuidString
        self.title = title
        self.collapsible = collapsible
        self.items = items
    }
}

/// Desktop / tablet sidebar navigation supporting collapsible groups, badges, header, and footer.
public struct HSidebar<Value: Hashable & Sendable, Header: View, Footer: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let groups: [HSidebarGroup<Value>]
    @Binding private var selection: Value
    private let width: CGFloat
    private let header: () -> Header
    private let footer: () -> Footer

    @State private var collapsedGroupIds: Set<String> = []
    @State private var hoveredValue: Value?

    public init(
        groups: [HSidebarGroup<Value>],
        selection: Binding<Value>,
        width: CGFloat = 240,
        @ViewBuilder header: @escaping () -> Header,
        @ViewBuilder footer: @escaping () -> Footer
    ) {
        self.groups = groups
        self._selection = selection
        self.width = width
        self.header = header
        self.footer = footer
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            header()

            ScrollView {
                VStack(alignment: .leading, spacing: theme.space.s5) {
                    ForEach(groups) { group in
                        let isCollapsed = collapsedGroupIds.contains(group.id)
                        VStack(alignment: .leading, spacing: theme.space.s1) {
                            if let title = group.title {
                                if group.collapsible {
                                    Button {
                                        if isCollapsed { collapsedGroupIds.remove(group.id) } else { collapsedGroupIds.insert(group.id) }
                                    } label: {
                                        HStack(spacing: theme.space.s2) {
                                            Text(title)
                                                .hanaText(theme.typography.caption2)
                                                .fontWeight(.semibold)
                                                .foregroundStyle(theme.color.textTertiary)
                                            Spacer()
                                            HIcon(
                                                isCollapsed ? .chevronRight : .chevronDown,
                                                size: .custom(12),
                                                color: theme.color.textTertiary
                                            )
                                        }
                                        .padding(.horizontal, theme.space.s4)
                                        .padding(.vertical, theme.space.s2)
                                        .contentShape(Rectangle())
                                    }
                                    .buttonStyle(.plain)
                                } else {
                                    Text(title)
                                        .hanaText(theme.typography.caption2)
                                        .fontWeight(.semibold)
                                        .foregroundStyle(theme.color.textTertiary)
                                        .padding(.horizontal, theme.space.s4)
                                        .padding(.vertical, theme.space.s2)
                                }
                            }

                            if !isCollapsed {
                                ForEach(group.items) { item in
                                    sidebarRow(item)
                                }
                            }
                        }
                    }
                }
                .padding(theme.space.s4)
            }

            footer()
        }
        .frame(width: width)
        .frame(maxHeight: .infinity)
        .background(theme.color.surface)
    }

    private func sidebarRow(_ item: HSidebarItem<Value>) -> some View {
        let isSelected = selection == item.value
        let isHovered = hoveredValue == item.value
        let shape = RoundedRectangle(cornerRadius: theme.radius.sm, style: .continuous)

        return Button {
            guard !item.disabled else { return }
            HanaHaptics.selection()
            selection = item.value
        } label: {
            HStack(spacing: theme.space.s3) {
                if let icon = item.icon {
                    HIcon(
                        icon,
                        size: .sm,
                        weight: isSelected ? .fill : .regular,
                        color: isSelected ? theme.color.textPrimary : theme.color.iconSecondary
                    )
                }
                Text(item.label)
                    .hanaText(theme.typography.label)
                    .fontWeight(isSelected ? .semibold : .medium)
                    .foregroundStyle(isSelected ? theme.color.textPrimary : theme.color.textSecondary)
                    .lineLimit(1)
                Spacer()
                if let count = item.badgeCount, count > 0 {
                    HBadge(count: count, tone: isSelected ? .accent : .neutral, size: .sm)
                }
            }
            .padding(.horizontal, theme.space.s4)
            .padding(.vertical, theme.space.s3)
            .background(
                isSelected ? theme.color.surfaceSecondary : (isHovered ? theme.color.stateHover : .clear),
                in: shape
            )
            .contentShape(shape)
        }
        .buttonStyle(.plain)
        .disabled(item.disabled)
        .opacity(item.disabled ? 0.45 : 1)
        .onHover { hovering in
            hoveredValue = hovering ? item.value : (hoveredValue == item.value ? nil : hoveredValue)
        }
        .accessibilityAddTraits(isSelected ? [.isButton, .isSelected] : .isButton)
    }
}

public extension HSidebar where Header == EmptyView, Footer == EmptyView {
    init(
        groups: [HSidebarGroup<Value>],
        selection: Binding<Value>,
        width: CGFloat = 240
    ) {
        self.init(groups: groups, selection: selection, width: width, header: { EmptyView() }, footer: { EmptyView() })
    }
}
