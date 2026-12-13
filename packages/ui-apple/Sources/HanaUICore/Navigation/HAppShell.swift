import SwiftUI
import HanaUITokens
import HanaUIIcons

public struct HAppShellDestination<Value: Hashable & Sendable>: Identifiable, Sendable {
    public let id: Value
    public let value: Value
    public let label: String
    public let icon: HIconName
    public let badgeCount: Int?
    public let group: String?

    public init(
        value: Value,
        label: String,
        icon: HIconName,
        badgeCount: Int? = nil,
        group: String? = nil
    ) {
        self.id = value
        self.value = value
        self.label = label
        self.icon = icon
        self.badgeCount = badgeCount
        self.group = group
    }
}

/// Responsive application shell: renders HTabBar on Compact width (< 600pt) and HSidebar on Medium/Expanded/macOS.
public struct HAppShell<Value: Hashable & Sendable, Content: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let destinations: [HAppShellDestination<Value>]
    @Binding private var selection: Value
    private let sidebarWidth: CGFloat
    private let sidebarHeader: AnyView?
    private let sidebarFooter: AnyView?
    private let content: () -> Content

    public init(
        destinations: [HAppShellDestination<Value>],
        selection: Binding<Value>,
        sidebarWidth: CGFloat = 240,
        sidebarHeader: AnyView? = nil,
        sidebarFooter: AnyView? = nil,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.destinations = destinations
        self._selection = selection
        self.sidebarWidth = sidebarWidth
        self.sidebarHeader = sidebarHeader
        self.sidebarFooter = sidebarFooter
        self.content = content
    }

    private var sidebarGroups: [HSidebarGroup<Value>] {
        var order: [String] = []
        var grouped: [String: [HSidebarItem<Value>]] = [:]
        for dest in destinations {
            let key = dest.group ?? ""
            if grouped[key] == nil { order.append(key) }
            grouped[key, default: []].append(
                HSidebarItem(value: dest.value, label: dest.label, icon: dest.icon, badgeCount: dest.badgeCount)
            )
        }
        return order.map { key in
            HSidebarGroup(id: key.isEmpty ? "_default" : key, title: key.isEmpty ? nil : key, items: grouped[key] ?? [])
        }
    }

    private var tabItems: [HTabBarItem<Value>] {
        destinations.prefix(5).map {
            HTabBarItem(value: $0.value, label: $0.label, icon: $0.icon, badgeCount: $0.badgeCount)
        }
    }

    public var body: some View {
        GeometryReader { geo in
            let isCompact = geo.size.width < theme.layout.compact && !HanaPlatform.isMac
            if isCompact {
                VStack(spacing: 0) {
                    content()
                        .frame(maxWidth: .infinity, maxHeight: .infinity)
                        .background(theme.color.background)
                    HTabBar(items: tabItems, selection: $selection)
                }
            } else {
                HStack(spacing: 0) {
                    HSidebar(
                        groups: sidebarGroups,
                        selection: $selection,
                        width: sidebarWidth
                    ) {
                        if let sidebarHeader { sidebarHeader }
                    } footer: {
                        if let sidebarFooter { sidebarFooter }
                    }
                    HDivider(orientation: .vertical)
                    content()
                        .frame(maxWidth: .infinity, maxHeight: .infinity)
                        .background(theme.color.background)
                }
            }
        }
    }
}
