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
    public let action: @MainActor @Sendable () -> Void

    public init(
        id: String? = nil,
        title: String,
        subtitle: String? = nil,
        group: String = "Actions",
        icon: HIconName? = nil,
        shortcut: String? = nil,
        keywords: [String] = [],
        action: @escaping @MainActor @Sendable () -> Void
    ) {
        self.id = id ?? title
        self.title = title
        self.subtitle = subtitle
        self.group = group
        self.icon = icon
        self.shortcut = shortcut
        self.keywords = keywords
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
    @State private var selectedIndex = 0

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

    private var filteredItems: [HCommandItem] {
        Self.filter(items: items, query: query)
    }

    private var groupedItems: [(group: String, items: [HCommandItem])] {
        var order: [String] = []
        var map: [String: [HCommandItem]] = [:]
        for item in filteredItems {
            if map[item.group] == nil { order.append(item.group) }
            map[item.group, default: []].append(item)
        }
        return order.map { ($0, map[$0] ?? []) }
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
                                .onSubmit { executeSelected() }
                            HKbd("ESC")
                        }
                        .padding(.horizontal, theme.space.s5)
                        .padding(.vertical, theme.space.s4)

                        HDivider()

                        ScrollView {
                            VStack(alignment: .leading, spacing: theme.space.s4) {
                                if filteredItems.isEmpty {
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
                                                let flatIndex = filteredItems.firstIndex(where: { $0.id == item.id }) ?? -1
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
                                                .buttonStyle(.plain)
                                            }
                                        }
                                    }
                                }
                            }
                            .padding(theme.space.s3)
                        }
                        .frame(maxHeight: 360)
                    }
                    .frame(maxWidth: 560)
                    .background(theme.color.surfaceOverlay, in: shape)
                    .overlay(shape.stroke(theme.color.border, lineWidth: theme.border.thin))
                    .hanaShadow(.lg)
                    .padding(theme.space.s6)
                    .onChange(of: query) { _, _ in
                        selectedIndex = 0
                    }
                    .onKeyPress(.escape) {
                        isOpen = false
                        return .handled
                    }
                    .onKeyPress(.downArrow) {
                        if !filteredItems.isEmpty {
                            selectedIndex = (selectedIndex + 1) % filteredItems.count
                        }
                        return .handled
                    }
                    .onKeyPress(.upArrow) {
                        if !filteredItems.isEmpty {
                            selectedIndex = (selectedIndex - 1 + filteredItems.count) % filteredItems.count
                        }
                        return .handled
                    }
                }
                .zIndex(theme.zIndex.modal)
                .hanaAnimation(theme.motion.easingOut.animation(duration: theme.motion.fast), value: isOpen, reduceMotion: reduceMotion)
            }
        }
    }

    private func executeSelected() {
        guard filteredItems.indices.contains(selectedIndex) else { return }
        run(filteredItems[selectedIndex])
    }

    private func run(_ item: HCommandItem) {
        HanaHaptics.selection()
        isOpen = false
        query = ""
        item.action()
    }
}
