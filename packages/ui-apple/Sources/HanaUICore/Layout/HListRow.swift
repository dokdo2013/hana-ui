import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Standard interactive or static list row with leading slot, title, description, trailing slot, chevron, and long-press.
public struct HListRow<Leading: View, Trailing: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let title: String
    private let description: String?
    private let hasLeading: Bool
    private let hasTrailing: Bool
    private let leading: Leading
    private let trailing: Trailing
    private let showChevron: Bool
    private let destructive: Bool
    private let disabled: Bool
    private let selected: Bool
    private let onTap: (() -> Void)?
    private let onLongPress: (() -> Void)?

    @State private var isHovered = false

    fileprivate init(
        title: String,
        description: String? = nil,
        hasLeading: Bool,
        hasTrailing: Bool,
        leading: Leading,
        trailing: Trailing,
        showChevron: Bool = false,
        destructive: Bool = false,
        disabled: Bool = false,
        selected: Bool = false,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil
    ) {
        self.title = title
        self.description = description
        self.hasLeading = hasLeading
        self.hasTrailing = hasTrailing
        self.leading = leading
        self.trailing = trailing
        self.showChevron = showChevron
        self.destructive = destructive
        self.disabled = disabled
        self.selected = selected
        self.onTap = onTap
        self.onLongPress = onLongPress
    }

    public init(
        title: String,
        description: String? = nil,
        showChevron: Bool = false,
        destructive: Bool = false,
        disabled: Bool = false,
        selected: Bool = false,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil,
        @ViewBuilder leading: () -> Leading,
        @ViewBuilder trailing: () -> Trailing
    ) {
        self.init(
            title: title,
            description: description,
            hasLeading: Leading.self != EmptyView.self,
            hasTrailing: Trailing.self != EmptyView.self,
            leading: leading(),
            trailing: trailing(),
            showChevron: showChevron,
            destructive: destructive,
            disabled: disabled,
            selected: selected,
            onTap: onTap,
            onLongPress: onLongPress
        )
    }

    public var body: some View {
        let rowContent = HStack(spacing: theme.space.s4) {
            if hasLeading {
                leading
            }

            VStack(alignment: .leading, spacing: theme.space.s1) {
                Text(title)
                    .hanaText(theme.typography.body)
                    .fontWeight(.medium)
                    .foregroundStyle(destructive ? theme.color.dangerText : theme.color.textPrimary)
                    .lineLimit(2)

                if let description {
                    Text(description)
                        .hanaText(theme.typography.caption)
                        .foregroundStyle(theme.color.textSecondary)
                        .lineLimit(2)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)

            if hasTrailing {
                trailing
            }

            if showChevron {
                HIcon(.chevronRight, size: .sm, color: theme.color.textTertiary)
            }
        }
        .padding(.horizontal, theme.space.s5)
        .padding(.vertical, theme.space.s4)
        .frame(minHeight: theme.size.touchTarget)
        .background(
            selected
                ? theme.color.accentSubtle.opacity(0.6)
                : (isHovered && onTap != nil ? theme.color.stateHover : .clear)
        )
        .contentShape(Rectangle())

        Group {
            if let onTap {
                Button {
                    guard !disabled else { return }
                    HanaHaptics.light()
                    onTap()
                } label: {
                    rowContent
                }
                .buttonStyle(.plain)
            } else {
                rowContent
            }
        }
        .disabled(disabled)
        .opacity(disabled ? 0.45 : 1)
        .onHover { isHovered = $0 }
        .hanaLongPress(onLongPress)
    }
}

public extension HListRow where Leading == EmptyView, Trailing == EmptyView {
    init(
        title: String,
        description: String? = nil,
        showChevron: Bool = false,
        destructive: Bool = false,
        disabled: Bool = false,
        selected: Bool = false,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil
    ) {
        self.init(
            title: title,
            description: description,
            hasLeading: false,
            hasTrailing: false,
            leading: EmptyView(),
            trailing: EmptyView(),
            showChevron: showChevron,
            destructive: destructive,
            disabled: disabled,
            selected: selected,
            onTap: onTap,
            onLongPress: onLongPress
        )
    }
}

public extension HListRow where Trailing == EmptyView {
    init(
        title: String,
        description: String? = nil,
        showChevron: Bool = false,
        destructive: Bool = false,
        disabled: Bool = false,
        selected: Bool = false,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil,
        @ViewBuilder leading: () -> Leading
    ) {
        self.init(
            title: title,
            description: description,
            hasLeading: Leading.self != EmptyView.self,
            hasTrailing: false,
            leading: leading(),
            trailing: EmptyView(),
            showChevron: showChevron,
            destructive: destructive,
            disabled: disabled,
            selected: selected,
            onTap: onTap,
            onLongPress: onLongPress
        )
    }
}

public extension HListRow where Leading == EmptyView {
    init(
        title: String,
        description: String? = nil,
        showChevron: Bool = false,
        destructive: Bool = false,
        disabled: Bool = false,
        selected: Bool = false,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil,
        @ViewBuilder trailing: () -> Trailing
    ) {
        self.init(
            title: title,
            description: description,
            hasLeading: false,
            hasTrailing: Trailing.self != EmptyView.self,
            leading: EmptyView(),
            trailing: trailing(),
            showChevron: showChevron,
            destructive: destructive,
            disabled: disabled,
            selected: selected,
            onTap: onTap,
            onLongPress: onLongPress
        )
    }
}

public extension HListRow where Leading == AnyView, Trailing == AnyView {
    init(
        title: String,
        description: String? = nil,
        leading: AnyView?,
        trailing: AnyView? = nil,
        showChevron: Bool = false,
        destructive: Bool = false,
        disabled: Bool = false,
        selected: Bool = false,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil
    ) {
        self.init(
            title: title,
            description: description,
            hasLeading: leading != nil,
            hasTrailing: trailing != nil,
            leading: leading ?? AnyView(EmptyView()),
            trailing: trailing ?? AnyView(EmptyView()),
            showChevron: showChevron,
            destructive: destructive,
            disabled: disabled,
            selected: selected,
            onTap: onTap,
            onLongPress: onLongPress
        )
    }

    init(
        title: String,
        description: String? = nil,
        icon: HIconName,
        trailingText: String? = nil,
        showChevron: Bool = false,
        destructive: Bool = false,
        disabled: Bool = false,
        selected: Bool = false,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil
    ) {
        self.init(
            title: title,
            description: description,
            leading: AnyView(HListRowLeadingIcon(icon: icon, destructive: destructive)),
            trailing: trailingText.map { AnyView(HText($0, style: .callout, tone: .secondary)) },
            showChevron: showChevron,
            destructive: destructive,
            disabled: disabled,
            selected: selected,
            onTap: onTap,
            onLongPress: onLongPress
        )
    }
}

public extension HListRow where Leading == EmptyView, Trailing == AnyView {
    init(
        title: String,
        description: String? = nil,
        trailing: AnyView?,
        showChevron: Bool = false,
        destructive: Bool = false,
        disabled: Bool = false,
        selected: Bool = false,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil
    ) {
        self.init(
            title: title,
            description: description,
            hasLeading: false,
            hasTrailing: trailing != nil,
            leading: EmptyView(),
            trailing: trailing ?? AnyView(EmptyView()),
            showChevron: showChevron,
            destructive: destructive,
            disabled: disabled,
            selected: selected,
            onTap: onTap,
            onLongPress: onLongPress
        )
    }
}

/// Grouped surface container for HListRow items.
public struct HList<Content: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let inset: Bool
    private let content: () -> Content

    public init(inset: Bool = true, @ViewBuilder content: @escaping () -> Content) {
        self.inset = inset
        self.content = content
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: inset ? theme.radius.lg : 0, style: .continuous)
        VStack(spacing: 0) {
            content()
        }
        .background(theme.color.surface, in: shape)
        .overlay {
            if inset {
                shape.stroke(theme.color.border, lineWidth: theme.border.thin)
            }
        }
        .clipShape(shape)
    }
}

private struct HListRowLeadingIcon: View {
    @Environment(\.hanaTheme) private var theme
    let icon: HIconName
    let destructive: Bool

    var body: some View {
        HIcon(icon, size: .md, color: destructive ? theme.color.dangerText : theme.color.iconSecondary)
    }
}
