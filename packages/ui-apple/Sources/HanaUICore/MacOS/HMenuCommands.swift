import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Keyboard shortcut descriptor shared by macOS Menu Bar commands and `HCommandPalette`.
public struct HMenuShortcut: Sendable, Hashable {
    public let key: Character
    public let modifiers: EventModifiers

    public init(_ key: Character, modifiers: EventModifiers = .command) {
        self.key = key
        self.modifiers = modifiers
    }

    public init(key: Character, modifiers: EventModifiers = .command) {
        self.key = key
        self.modifiers = modifiers
    }

    /// Human-readable shortcut badge string such as `"⌘N"` or `"⇧⌘P"`.
    public var display: String {
        var result = ""
        if modifiers.contains(.control) { result += "⌃" }
        if modifiers.contains(.option) { result += "⌥" }
        if modifiers.contains(.shift) { result += "⇧" }
        if modifiers.contains(.command) { result += "⌘" }
        result += String(key).uppercased()
        return result
    }

    public static func == (lhs: HMenuShortcut, rhs: HMenuShortcut) -> Bool {
        lhs.key == rhs.key && lhs.modifiers.rawValue == rhs.modifiers.rawValue
    }

    public func hash(into hasher: inout Hasher) {
        hasher.combine(key)
        hasher.combine(modifiers.rawValue)
    }
}

/// Unified command definition driving both macOS Menu Bar items and `HCommandPalette`.
public struct HMenuCommand: Identifiable, Sendable {
    public let id: String
    public let title: String
    public let subtitle: String?
    public let group: String
    public let icon: HIconName?
    public let keywords: [String]
    public let shortcut: HMenuShortcut?
    public let disabled: Bool
    public let action: @MainActor @Sendable () -> Void

    public init(
        id: String? = nil,
        title: String,
        subtitle: String? = nil,
        group: String = "Actions",
        icon: HIconName? = nil,
        keywords: [String] = [],
        shortcut: HMenuShortcut? = nil,
        disabled: Bool = false,
        action: @escaping @MainActor @Sendable () -> Void
    ) {
        self.id = id ?? title
        self.title = title
        self.subtitle = subtitle
        self.group = group
        self.icon = icon
        self.keywords = keywords
        self.shortcut = shortcut
        self.disabled = disabled
        self.action = action
    }

    /// Converts this command into an `HCommandItem` for `HCommandPalette`.
    public func toCommandItem() -> HCommandItem {
        HCommandItem(
            id: id,
            title: title,
            subtitle: subtitle,
            group: group,
            icon: icon,
            shortcut: shortcut?.display,
            keywords: keywords,
            disabled: disabled,
            action: action
        )
    }
}

/// Registry of grouped `HMenuCommand` entries published via `FocusedValues` to `HanaMenuCommands`.
public struct HCommandRegistry: Sendable {
    public let commands: [HMenuCommand]

    public init(commands: [HMenuCommand] = []) {
        self.commands = commands
    }

    /// Commands partitioned by `group` in first-seen group order.
    public var groupedCommands: [(group: String, commands: [HMenuCommand])] {
        var order: [String] = []
        var map: [String: [HMenuCommand]] = [:]
        for command in commands {
            if map[command.group] == nil { order.append(command.group) }
            map[command.group, default: []].append(command)
        }
        return order.map { ($0, map[$0] ?? []) }
    }

    /// Converts all registered commands to `HCommandItem` values for `HCommandPalette`.
    public func toCommandItems() -> [HCommandItem] {
        commands.map { $0.toCommandItem() }
    }
}

private struct HanaCommandRegistryFocusedKey: FocusedValueKey {
    typealias Value = HCommandRegistry
}

public extension FocusedValues {
    var hanaCommandRegistry: HCommandRegistry? {
        get { self[HanaCommandRegistryFocusedKey.self] }
        set { self[HanaCommandRegistryFocusedKey.self] = newValue }
    }
}

/// Native SwiftUI `Commands` scene menu driven by the focused scene's `HCommandRegistry`.
public struct HanaMenuCommands: Commands {
    @FocusedValue(\.hanaCommandRegistry) private var registry
    private let menuTitle: String

    public init(title: String = "Commands") {
        self.menuTitle = title
    }

    public var body: some Commands {
        CommandMenu(menuTitle) {
            if let registry {
                ForEach(registry.groupedCommands, id: \.group) { section in
                    Section(section.group) {
                        ForEach(section.commands) { cmd in
                            menuButton(for: cmd)
                        }
                    }
                }
            }
        }
    }

    @ViewBuilder
    private func menuButton(for cmd: HMenuCommand) -> some View {
        let button = Button {
            Task { @MainActor in
                cmd.action()
            }
        } label: {
            Text(cmd.title)
        }
        .disabled(cmd.disabled)

        if let shortcut = cmd.shortcut {
            button.keyboardShortcut(KeyEquivalent(shortcut.key), modifiers: shortcut.modifiers)
        } else {
            button
        }
    }
}

public extension View {
    /// Publishes an `HCommandRegistry` to the focused scene for `HanaMenuCommands`.
    func hanaCommandRegistry(_ registry: HCommandRegistry) -> some View {
        focusedSceneValue(\.hanaCommandRegistry, registry)
    }
}
