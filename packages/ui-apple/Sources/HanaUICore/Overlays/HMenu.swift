import SwiftUI
import HanaUITokens
import HanaUIIcons

public struct HMenuItem: Identifiable, Sendable {
    public let id: String
    public let title: String
    public let icon: HIconName?
    public let shortcut: String?
    public let destructive: Bool
    public let disabled: Bool
    public let checked: Bool
    public let dividerAfter: Bool
    public let action: @MainActor @Sendable () -> Void

    public init(
        id: String? = nil,
        title: String,
        icon: HIconName? = nil,
        shortcut: String? = nil,
        destructive: Bool = false,
        disabled: Bool = false,
        checked: Bool = false,
        dividerAfter: Bool = false,
        action: @escaping @MainActor @Sendable () -> Void
    ) {
        self.id = id ?? title
        self.title = title
        self.icon = icon
        self.shortcut = shortcut
        self.destructive = destructive
        self.disabled = disabled
        self.checked = checked
        self.dividerAfter = dividerAfter
        self.action = action
    }
}

/// Popover-backed action menu supporting icons, shortcuts, checkmarks, dividers, and destructive items.
public struct HMenu<Trigger: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let items: [HMenuItem]
    private let externalOpen: Binding<Bool>?
    @State private var internalOpen = false
    private let trigger: () -> Trigger

    public init(
        items: [HMenuItem],
        isOpen: Binding<Bool>? = nil,
        @ViewBuilder trigger: @escaping () -> Trigger
    ) {
        self.items = items
        self.externalOpen = isOpen
        self.trigger = trigger
    }

    private var openBinding: Binding<Bool> {
        externalOpen ?? $internalOpen
    }

    public var body: some View {
        Button {
            HanaHaptics.selection()
            openBinding.wrappedValue.toggle()
        } label: {
            trigger()
        }
        .buttonStyle(.plain)
        .popover(isPresented: openBinding) {
            VStack(alignment: .leading, spacing: theme.space.s1) {
                ForEach(items) { item in
                    Button {
                        guard !item.disabled else { return }
                        HanaHaptics.light()
                        openBinding.wrappedValue = false
                        item.action()
                    } label: {
                        HStack(spacing: theme.space.s3) {
                            if item.checked {
                                HIcon(.check, size: .sm, weight: .bold, color: theme.color.accentText)
                            } else if let icon = item.icon {
                                HIcon(icon, size: .sm, color: item.destructive ? theme.color.dangerText : theme.color.iconSecondary)
                            }
                            Text(item.title)
                                .hanaText(theme.typography.callout)
                                .foregroundStyle(item.destructive ? theme.color.dangerText : theme.color.textPrimary)
                            Spacer(minLength: theme.space.s5)
                            if let shortcut = item.shortcut {
                                HKbd(shortcut)
                            }
                        }
                        .padding(.horizontal, theme.space.s4)
                        .padding(.vertical, theme.space.s3)
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .disabled(item.disabled)
                    .opacity(item.disabled ? 0.45 : 1)

                    if item.dividerAfter {
                        HDivider()
                            .padding(.vertical, theme.space.s1)
                    }
                }
            }
            .padding(theme.space.s3)
            .frame(minWidth: 200)
            .background(theme.color.surfaceOverlay)
        }
    }
}

/// Native multiplatform context menu (right-click on macOS, long-press on iOS).
public struct HContextMenu<Content: View>: View {
    private let items: [HMenuItem]
    private let content: () -> Content

    public init(
        items: [HMenuItem],
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.items = items
        self.content = content
    }

    public var body: some View {
        content()
            .contextMenu {
                ForEach(items) { item in
                    Button(role: item.destructive ? .destructive : nil) {
                        item.action()
                    } label: {
                        Text(item.title)
                    }
                    .disabled(item.disabled)

                    if item.dividerAfter {
                        Divider()
                    }
                }
            }
    }
}
