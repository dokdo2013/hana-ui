import SwiftUI
import HanaUITokens
import HanaUIIcons

public struct HCommandItem: Identifiable, Sendable {
    public let id: String
    public let title: String
    public let subtitle: String?
    public let group: String
    public let icon: HIconName?
    public let shortcut: String?
    public let keywords: [String]
    public let disabled: Bool
    public let action: @MainActor @Sendable () -> Void

    public init(
        id: String? = nil,
        title: String,
        subtitle: String? = nil,
        group: String = "Actions",
        icon: HIconName? = nil,
        shortcut: String? = nil,
        keywords: [String] = [],
        disabled: Bool = false,
        action: @escaping @MainActor @Sendable () -> Void
    ) {
        self.id = id ?? title
        self.title = title
        self.subtitle = subtitle
        self.group = group
        self.icon = icon
        self.shortcut = shortcut
        self.keywords = keywords
        self.disabled = disabled
        self.action = action
    }
}

/// Spotlight / ⌘K command palette with grouped filtering, query highlighting, and keyboard shortcut binding.
public struct HCommandPalette: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    @Binding private var isOpen: Bool
    private let items: [HCommandItem]
    private let placeholder: String
    private let emptyText: String

    @State private var query = ""
    @State private var selectedIndex: Int? = nil
    @FocusState private var isSearchFocused: Bool

    public init(
        isOpen: Binding<Bool>,
        items: [HCommandItem],
        placeholder: String = "Type a command or search…",
        emptyText: String = "No matching commands"
    ) {
        self._isOpen = isOpen
        self.items = items
        self.placeholder = placeholder
        self.emptyText = emptyText
    }

    public init(
        isOpen: Binding<Bool>,
        registry: HCommandRegistry,
        placeholder: String = "Type a command or search…",
        emptyText: String = "No matching commands"
    ) {
        self.init(
            isOpen: isOpen,
            items: registry.commands.map { $0.toCommandItem() },
            placeholder: placeholder,
            emptyText: emptyText
        )
    }

    public static func filter(items: [HCommandItem], query: String) -> [HCommandItem] {
        let q = query.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !q.isEmpty else { return items }
        return items.filter { item in
            item.title.localizedCaseInsensitiveContains(q)
                || (item.subtitle?.localizedCaseInsensitiveContains(q) ?? false)
                || item.group.localizedCaseInsensitiveContains(q)
                || item.keywords.contains(where: { $0.localizedCaseInsensitiveContains(q) })
        }
    }

    public static func orderedDisplayedItems(items: [HCommandItem], query: String) -> [(group: String, items: [HCommandItem])] {
        let filtered = filter(items: items, query: query)
        var order: [String] = []
        var map: [String: [HCommandItem]] = [:]
        for item in filtered {
            if map[item.group] == nil { order.append(item.group) }
            map[item.group, default: []].append(item)
        }
        return order.map { ($0, map[$0] ?? []) }
    }

    public static func flattenedDisplayedItems(items: [HCommandItem], query: String) -> [HCommandItem] {
        orderedDisplayedItems(items: items, query: query).flatMap(\.items)
    }

    public static func firstSelectableIndex(in items: [HCommandItem]) -> Int? {
        items.firstIndex(where: { !$0.disabled })
    }

    public static func nextSelectableIndex(in items: [HCommandItem], from current: Int, delta: Int) -> Int? {
        guard !items.isEmpty else { return nil }
        let count = items.count
        if delta == 0 {
            if items.indices.contains(current) && !items[current].disabled {
                return current
            }
            return firstSelectableIndex(in: items)
        }
        guard items.indices.contains(current) else {
            return delta > 0 ? firstSelectableIndex(in: items) : items.lastIndex(where: { !$0.disabled })
        }
        let step = delta > 0 ? 1 : -1
        for offset in 0..<count {
            let candidate = ((current + delta + offset * step) % count + count) % count
            if !items[candidate].disabled {
                return candidate
            }
        }
        return nil
    }

    private var groupedItems: [(group: String, items: [HCommandItem])] {
        Self.orderedDisplayedItems(items: items, query: query)
    }

    private var displayedItems: [HCommandItem] {
        Self.flattenedDisplayedItems(items: items, query: query)
    }

    public var body: some View {
        ZStack {
            // Hidden Cmd+K trigger button
            Button("") {
                isOpen.toggle()
            }
            .keyboardShortcut("k", modifiers: .command)
            .opacity(0)
            .frame(width: 0, height: 0)
            .accessibilityHidden(true)

            if isOpen {
                ZStack {
                    // Hidden Escape / cancelAction trigger button
                    Button("") {
                        isOpen = false
                    }
                    .keyboardShortcut(.cancelAction)
                    .opacity(0)
                    .frame(width: 0, height: 0)
                    .accessibilityHidden(true)

                    theme.color.scrim
                        .ignoresSafeArea()
                        .onTapGesture { isOpen = false }

                    let shape = RoundedRectangle(cornerRadius: theme.radius.xl, style: .continuous)
                    VStack(spacing: 0) {
                        HStack(spacing: theme.space.s3) {
                            HIcon(.search, size: .md, color: theme.color.iconSecondary)
                            TextField(placeholder, text: $query)
                                .textFieldStyle(.plain)
                                .hanaText(theme.typography.bodyLg)
                                .foregroundStyle(theme.color.textPrimary)
                                .focused($isSearchFocused)
                                .onSubmit { executeSelected() }
                            HKbd("ESC")
                        }
                        .padding(.horizontal, theme.space.s5)
                        .padding(.vertical, theme.space.s4)

                        HDivider()

                        ScrollViewReader { proxy in
                            ScrollView {
                                VStack(alignment: .leading, spacing: theme.space.s4) {
                                    if displayedItems.isEmpty {
                                        Text(emptyText)
                                            .hanaText(theme.typography.callout)
                                            .foregroundStyle(theme.color.textTertiary)
                                            .frame(maxWidth: .infinity)
                                            .padding(theme.space.s8)
                                    } else {
                                        ForEach(groupedItems, id: \.group) { section in
                                            VStack(alignment: .leading, spacing: theme.space.s1) {
                                                Text(section.group)
                                                    .hanaText(theme.typography.caption2)
                                                    .fontWeight(.semibold)
                                                    .foregroundStyle(theme.color.textTertiary)
                                                    .padding(.horizontal, theme.space.s4)
                                                    .padding(.top, theme.space.s2)

                                                ForEach(section.items) { item in
                                                    let flatIndex = displayedItems.firstIndex(where: { $0.id == item.id }) ?? -1
                                                    let isSelected = flatIndex == selectedIndex
                                                    Button {
                                                        run(item)
                                                    } label: {
                                                        HStack(spacing: theme.space.s3) {
                                                            if let icon = item.icon {
                                                                HIcon(icon, size: .sm, color: isSelected ? theme.color.accentSubtleText : theme.color.iconSecondary)
                                                            }
                                                            VStack(alignment: .leading, spacing: 2) {
                                                                HHighlight(text: item.title, query: query)
                                                                if let sub = item.subtitle {
                                                                    Text(sub)
                                                                        .hanaText(theme.typography.caption)
                                                                        .foregroundStyle(theme.color.textSecondary)
                                                                }
                                                            }
                                                            Spacer()
                                                            if let shortcut = item.shortcut {
                                                                HKbd(shortcut)
                                                            }
                                                        }
                                                        .padding(.horizontal, theme.space.s4)
                                                        .padding(.vertical, theme.space.s3)
                                                        .background(
                                                            isSelected ? theme.color.accentSubtle : .clear,
                                                            in: RoundedRectangle(cornerRadius: theme.radius.sm, style: .continuous)
                                                        )
                                                        .contentShape(Rectangle())
                                                    }
                                                    .id(item.id)
                                                    .buttonStyle(.plain)
                                                    .disabled(item.disabled)
                                                    .opacity(item.disabled ? 0.45 : 1)
                                                }
                                            }
                                        }
                                    }
                                }
                                .padding(theme.space.s3)
                            }
                            .frame(maxHeight: 360)
                            .onChange(of: selectedIndex) { _, newIndex in
                                let items = displayedItems
                                guard let newIndex, items.indices.contains(newIndex) else { return }
                                proxy.scrollTo(items[newIndex].id, anchor: .center)
                            }
                        }
                    }
                    .frame(maxWidth: 560)
                    .background(theme.color.surfaceOverlay, in: shape)
                    .overlay(shape.stroke(theme.color.border, lineWidth: theme.border.thin))
                    .hanaShadow(.lg)
                    .padding(theme.space.s6)
                    .onAppear {
                        selectedIndex = Self.firstSelectableIndex(in: displayedItems)
                        isSearchFocused = true
                    }
                    .onChange(of: query) { _, _ in
                        selectedIndex = Self.firstSelectableIndex(in: displayedItems)
                    }
                    .onKeyPress(.escape) {
                        isOpen = false
                        return .handled
                    }
                    .onKeyPress(.downArrow) {
                        let items = displayedItems
                        if let current = selectedIndex {
                            selectedIndex = Self.nextSelectableIndex(in: items, from: current, delta: 1)
                        } else {
                            selectedIndex = Self.firstSelectableIndex(in: items)
                        }
                        return .handled
                    }
                    .onKeyPress(.upArrow) {
                        let items = displayedItems
                        if let current = selectedIndex {
                            selectedIndex = Self.nextSelectableIndex(in: items, from: current, delta: -1)
                        } else {
                            selectedIndex = items.lastIndex(where: { !$0.disabled })
                        }
                        return .handled
                    }
                }
                .zIndex(theme.zIndex.modal)
                .hanaAnimation(theme.motion.easingOut.animation(duration: theme.motion.fast), value: isOpen, reduceMotion: reduceMotion)
            }
        }
        .onChange(of: isOpen) { _, open in
            if open {
                selectedIndex = Self.firstSelectableIndex(in: displayedItems)
                isSearchFocused = true
            } else {
                isSearchFocused = false
                query = ""
                selectedIndex = nil
            }
        }
    }

    private func executeSelected() {
        let items = displayedItems
        let targetIndex: Int?
        if let selectedIndex, items.indices.contains(selectedIndex), !items[selectedIndex].disabled {
            targetIndex = selectedIndex
        } else {
            targetIndex = Self.firstSelectableIndex(in: items)
        }
        guard let targetIndex, items.indices.contains(targetIndex) else { return }
        run(items[targetIndex])
    }

    private func run(_ item: HCommandItem) {
        guard !item.disabled else { return }
        HanaHaptics.selection()
        isOpen = false
        query = ""
        selectedIndex = nil
        item.action()
    }
}
