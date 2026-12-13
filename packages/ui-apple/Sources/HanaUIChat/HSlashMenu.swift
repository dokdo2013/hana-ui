import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

public struct HSlashCommand: Identifiable, Sendable, Hashable {
    public let id: String
    public let name: String
    public let description: String?
    public let icon: HIconName?
    public let shortcut: String?
    public let group: String?

    public init(
        id: String? = nil,
        name: String,
        description: String? = nil,
        icon: HIconName? = nil,
        shortcut: String? = nil,
        group: String? = nil
    ) {
        self.id = id ?? name
        self.name = name
        self.description = description
        self.icon = icon
        self.shortcut = shortcut
        self.group = group
    }
}

/// Slash command completion popup with filtering and selection callback.
public struct HSlashMenu: View {
    @Environment(\.hanaTheme) private var theme

    private let commands: [HSlashCommand]
    private let query: String
    private let onSelect: (HSlashCommand) -> Void

    @State private var hoveredId: String?

    public init(
        commands: [HSlashCommand],
        query: String = "",
        onSelect: @escaping (HSlashCommand) -> Void
    ) {
        self.commands = commands
        self.query = query
        self.onSelect = onSelect
    }

    public static func filter(commands: [HSlashCommand], query: String) -> [HSlashCommand] {
        let normalized = query.trimmingCharacters(in: .whitespacesAndNewlines)
            .drop(while: { $0 == "/" })
        guard !normalized.isEmpty else { return commands }
        let q = String(normalized)
        return commands.filter {
            $0.name.localizedCaseInsensitiveContains(q)
                || ($0.description?.localizedCaseInsensitiveContains(q) ?? false)
        }
    }

    private var filtered: [HSlashCommand] {
        Self.filter(commands: commands, query: query)
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: theme.radius.lg, style: .continuous)
        if !filtered.isEmpty {
            ScrollView {
                VStack(alignment: .leading, spacing: theme.space.s1) {
                    ForEach(filtered) { command in
                        Button {
                            HanaHaptics.selection()
                            onSelect(command)
                        } label: {
                            HStack(spacing: theme.space.s3) {
                                if let icon = command.icon {
                                    HIcon(icon, size: .sm, color: theme.color.iconSecondary)
                                }
                                VStack(alignment: .leading, spacing: 2) {
                                    Text("/\(command.name)")
                                        .hanaText(theme.typography.label)
                                        .foregroundStyle(theme.color.textPrimary)
                                    if let description = command.description {
                                        Text(description)
                                            .hanaText(theme.typography.caption)
                                            .foregroundStyle(theme.color.textSecondary)
                                            .lineLimit(1)
                                    }
                                }
                                Spacer()
                                if let shortcut = command.shortcut {
                                    HKbd(shortcut)
                                }
                            }
                            .padding(.horizontal, theme.space.s4)
                            .padding(.vertical, theme.space.s3)
                            .background(
                                hoveredId == command.id ? theme.color.stateHover : .clear,
                                in: RoundedRectangle(cornerRadius: theme.radius.sm, style: .continuous)
                            )
                            .contentShape(Rectangle())
                        }
                        .buttonStyle(.plain)
                        .onHover { hovering in
                            hoveredId = hovering ? command.id : (hoveredId == command.id ? nil : hoveredId)
                        }
                    }
                }
                .padding(theme.space.s2)
            }
            .frame(maxHeight: 260)
            .background(theme.color.surfaceOverlay, in: shape)
            .overlay(shape.stroke(theme.color.border, lineWidth: theme.border.thin))
            .hanaShadow(.md)
        }
    }
}
