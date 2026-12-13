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

/// Responsive application shell built on native `TabView` (iOS Compact) and `NavigationSplitView` + `HSidebar` (iPadOS Regular & macOS).
public struct HAppShell<Value: Hashable & Sendable, Header: View, Footer: View, Content: View>: View {
    @Environment(\.hanaTheme) private var theme
    #if os(iOS)
    @Environment(\.horizontalSizeClass) private var horizontalSizeClass
    #endif

    private let destinations: [HAppShellDestination<Value>]
    @Binding private var selection: Value
    private let sidebarWidth: CGFloat
    private let sidebarHeader: () -> Header
    private let sidebarFooter: () -> Footer
    private let content: (Value) -> Content

    @State private var columnVisibility: NavigationSplitViewVisibility = .automatic

    public init(
        destinations: [HAppShellDestination<Value>],
        selection: Binding<Value>,
        sidebarWidth: CGFloat = 240,
        @ViewBuilder sidebarHeader: @escaping () -> Header,
        @ViewBuilder sidebarFooter: @escaping () -> Footer,
        @ViewBuilder content: @escaping (Value) -> Content
    ) {
        self.destinations = destinations
        self._selection = selection
        self.sidebarWidth = sidebarWidth
        self.sidebarHeader = sidebarHeader
        self.sidebarFooter = sidebarFooter
        self.content = content
    }

    public init(
        destinations: [HAppShellDestination<Value>],
        selection: Binding<Value>,
        sidebarWidth: CGFloat = 240,
        @ViewBuilder sidebarHeader: @escaping () -> Header,
        @ViewBuilder sidebarFooter: @escaping () -> Footer,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.init(
            destinations: destinations,
            selection: selection,
            sidebarWidth: sidebarWidth,
            sidebarHeader: sidebarHeader,
            sidebarFooter: sidebarFooter,
            content: { _ in content() }
        )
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

    public var body: some View {
        #if os(iOS)
        if horizontalSizeClass == .compact {
            compactTabView
        } else {
            splitView
        }
        #else
        splitView
        #endif
    }

    private var compactTabView: some View {
        TabView(selection: $selection) {
            ForEach(destinations) { dest in
                content(dest.value)
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                    .background(theme.color.background)
                    .tabItem {
                        Label {
                            Text(dest.label)
                        } icon: {
                            HIcon(dest.icon, size: .sm)
                        }
                    }
                    .tag(dest.value)
                    .badge((dest.badgeCount ?? 0) > 0 ? (dest.badgeCount ?? 0) : 0)
            }
        }
        .tint(theme.color.accent)
    }

    private var splitView: some View {
        NavigationSplitView(columnVisibility: $columnVisibility) {
            HSidebar(
                groups: sidebarGroups,
                selection: $selection,
                width: sidebarWidth,
                header: sidebarHeader,
                footer: sidebarFooter
            )
            .navigationSplitViewColumnWidth(min: 200, ideal: sidebarWidth, max: 320)
        } detail: {
            content(selection)
                .frame(maxWidth: .infinity, maxHeight: .infinity)
                .background(theme.color.background)
        }
    }
}

public extension HAppShell where Header == EmptyView, Footer == EmptyView {
    init(
        destinations: [HAppShellDestination<Value>],
        selection: Binding<Value>,
        sidebarWidth: CGFloat = 240,
        @ViewBuilder content: @escaping (Value) -> Content
    ) {
        self.init(
            destinations: destinations,
            selection: selection,
            sidebarWidth: sidebarWidth,
            sidebarHeader: { EmptyView() },
            sidebarFooter: { EmptyView() },
            content: content
        )
    }

    init(
        destinations: [HAppShellDestination<Value>],
        selection: Binding<Value>,
        sidebarWidth: CGFloat = 240,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.init(
            destinations: destinations,
            selection: selection,
            sidebarWidth: sidebarWidth,
            sidebarHeader: { EmptyView() },
            sidebarFooter: { EmptyView() },
            content: { _ in content() }
        )
    }
}

public extension HAppShell where Footer == EmptyView {
    init(
        destinations: [HAppShellDestination<Value>],
        selection: Binding<Value>,
        sidebarWidth: CGFloat = 240,
        @ViewBuilder sidebarHeader: @escaping () -> Header,
        @ViewBuilder content: @escaping (Value) -> Content
    ) {
        self.init(
            destinations: destinations,
            selection: selection,
            sidebarWidth: sidebarWidth,
            sidebarHeader: sidebarHeader,
            sidebarFooter: { EmptyView() },
            content: content
        )
    }

    init(
        destinations: [HAppShellDestination<Value>],
        selection: Binding<Value>,
        sidebarWidth: CGFloat = 240,
        @ViewBuilder sidebarHeader: @escaping () -> Header,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.init(
            destinations: destinations,
            selection: selection,
            sidebarWidth: sidebarWidth,
            sidebarHeader: sidebarHeader,
            sidebarFooter: { EmptyView() },
            content: { _ in content() }
        )
    }
}

public extension HAppShell where Header == EmptyView {
    init(
        destinations: [HAppShellDestination<Value>],
        selection: Binding<Value>,
        sidebarWidth: CGFloat = 240,
        @ViewBuilder sidebarFooter: @escaping () -> Footer,
        @ViewBuilder content: @escaping (Value) -> Content
    ) {
        self.init(
            destinations: destinations,
            selection: selection,
            sidebarWidth: sidebarWidth,
            sidebarHeader: { EmptyView() },
            sidebarFooter: sidebarFooter,
            content: content
        )
    }

    init(
        destinations: [HAppShellDestination<Value>],
        selection: Binding<Value>,
        sidebarWidth: CGFloat = 240,
        @ViewBuilder sidebarFooter: @escaping () -> Footer,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.init(
            destinations: destinations,
            selection: selection,
            sidebarWidth: sidebarWidth,
            sidebarHeader: { EmptyView() },
            sidebarFooter: sidebarFooter,
            content: { _ in content() }
        )
    }
}

public extension HAppShell where Header == AnyView, Footer == AnyView {
    init(
        destinations: [HAppShellDestination<Value>],
        selection: Binding<Value>,
        sidebarWidth: CGFloat = 240,
        sidebarHeader: AnyView?,
        sidebarFooter: AnyView? = nil,
        @ViewBuilder content: @escaping (Value) -> Content
    ) {
        self.init(
            destinations: destinations,
            selection: selection,
            sidebarWidth: sidebarWidth,
            sidebarHeader: { sidebarHeader ?? AnyView(EmptyView()) },
            sidebarFooter: { sidebarFooter ?? AnyView(EmptyView()) },
            content: content
        )
    }

    init(
        destinations: [HAppShellDestination<Value>],
        selection: Binding<Value>,
        sidebarWidth: CGFloat = 240,
        sidebarHeader: AnyView?,
        sidebarFooter: AnyView? = nil,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.init(
            destinations: destinations,
            selection: selection,
            sidebarWidth: sidebarWidth,
            sidebarHeader: { sidebarHeader ?? AnyView(EmptyView()) },
            sidebarFooter: { sidebarFooter ?? AnyView(EmptyView()) },
            content: { _ in content() }
        )
    }
}
