import SwiftUI
import HanaUITokens

public enum HCardVariant: String, CaseIterable, Sendable, Hashable {
    case `default`
    case subtle
    case outlined
}

public enum HCardPadding: String, CaseIterable, Sendable, Hashable {
    case none
    case sm
    case md
}

/// Container card with default/subtle/outlined variants, optional header/trailing/footer, pressable and long-press actions.
public struct HCard<Trailing: View, Footer: View, Content: View>: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let variant: HCardVariant
    private let paddingMode: HCardPadding
    private let title: String?
    private let subtitle: String?
    private let hasTrailing: Bool
    private let hasFooter: Bool
    private let trailing: Trailing
    private let footer: Footer
    private let onTap: (() -> Void)?
    private let onLongPress: (() -> Void)?
    private let content: () -> Content

    @State private var isHovered = false

    fileprivate init(
        variant: HCardVariant = .default,
        padding: HCardPadding = .md,
        title: String? = nil,
        subtitle: String? = nil,
        hasTrailing: Bool,
        hasFooter: Bool,
        trailing: Trailing,
        footer: Footer,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.variant = variant
        self.paddingMode = padding
        self.title = title
        self.subtitle = subtitle
        self.hasTrailing = hasTrailing
        self.hasFooter = hasFooter
        self.trailing = trailing
        self.footer = footer
        self.onTap = onTap
        self.onLongPress = onLongPress
        self.content = content
    }

    public init(
        variant: HCardVariant = .default,
        padding: HCardPadding = .md,
        title: String? = nil,
        subtitle: String? = nil,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil,
        @ViewBuilder trailing: () -> Trailing,
        @ViewBuilder footer: () -> Footer,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.init(
            variant: variant,
            padding: padding,
            title: title,
            subtitle: subtitle,
            hasTrailing: Trailing.self != EmptyView.self,
            hasFooter: Footer.self != EmptyView.self,
            trailing: trailing(),
            footer: footer(),
            onTap: onTap,
            onLongPress: onLongPress,
            content: content
        )
    }

    private var paddingAmount: CGFloat {
        switch paddingMode {
        case .none: 0
        case .sm: theme.space.s4
        case .md: theme.space.s6
        }
    }

    private var backgroundColor: Color {
        switch variant {
        case .default: theme.color.surface
        case .subtle: theme.color.surfaceSecondary
        case .outlined: .clear
        }
    }

    private var borderColor: Color {
        switch variant {
        case .default: isHovered && onTap != nil ? theme.color.borderStrong : theme.color.border
        case .subtle: isHovered && onTap != nil ? theme.color.borderStrong : .clear
        case .outlined: isHovered && onTap != nil ? theme.color.borderStrong : theme.color.borderStrong
        }
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: theme.radius.lg, style: .continuous)
        let hasHeader = title != nil || subtitle != nil || hasTrailing
        let cardBody = VStack(alignment: .leading, spacing: 0) {
            if hasHeader {
                HStack(alignment: .top, spacing: theme.space.s4) {
                    VStack(alignment: .leading, spacing: theme.space.s1) {
                        if let title {
                            Text(title)
                                .hanaText(theme.typography.headline)
                                .foregroundStyle(theme.color.textPrimary)
                        }
                        if let subtitle {
                            Text(subtitle)
                                .hanaText(theme.typography.callout)
                                .foregroundStyle(theme.color.textSecondary)
                        }
                    }
                    Spacer(minLength: 0)
                    if hasTrailing {
                        trailing
                    }
                }
                .padding(.horizontal, paddingMode == .none ? theme.space.s5 : paddingAmount)
                .padding(.top, paddingMode == .none ? theme.space.s5 : paddingAmount)
                .padding(.bottom, theme.space.s4)
            }

            content()
                .padding(.horizontal, paddingAmount)
                .padding(.top, hasHeader ? 0 : paddingAmount)
                .padding(.bottom, hasFooter ? theme.space.s4 : paddingAmount)

            if hasFooter {
                HDivider()
                footer
                    .padding(.horizontal, paddingMode == .none ? theme.space.s5 : paddingAmount)
                    .padding(.vertical, theme.space.s4)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(backgroundColor, in: shape)
        .overlay(
            shape.stroke(borderColor, lineWidth: (variant == .outlined || variant == .default || (isHovered && onTap != nil)) ? theme.border.thin : 0)
        )
        .clipShape(shape)

        Group {
            if let onTap {
                Button {
                    HanaHaptics.light()
                    onTap()
                } label: {
                    cardBody
                }
                .buttonStyle(HCardPressStyle(scalePressed: theme.motion.scalePressed, duration: theme.motion.instant, reduceMotion: reduceMotion))
            } else {
                cardBody
            }
        }
        .onHover { isHovered = $0 }
        .hanaLongPress(onLongPress)
    }
}

public extension HCard where Trailing == EmptyView, Footer == EmptyView {
    init(
        variant: HCardVariant = .default,
        padding: HCardPadding = .md,
        title: String? = nil,
        subtitle: String? = nil,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.init(
            variant: variant,
            padding: padding,
            title: title,
            subtitle: subtitle,
            hasTrailing: false,
            hasFooter: false,
            trailing: EmptyView(),
            footer: EmptyView(),
            onTap: onTap,
            onLongPress: onLongPress,
            content: content
        )
    }
}

public extension HCard where Footer == EmptyView {
    init(
        variant: HCardVariant = .default,
        padding: HCardPadding = .md,
        title: String? = nil,
        subtitle: String? = nil,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil,
        @ViewBuilder trailing: () -> Trailing,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.init(
            variant: variant,
            padding: padding,
            title: title,
            subtitle: subtitle,
            hasTrailing: Trailing.self != EmptyView.self,
            hasFooter: false,
            trailing: trailing(),
            footer: EmptyView(),
            onTap: onTap,
            onLongPress: onLongPress,
            content: content
        )
    }
}

public extension HCard where Trailing == EmptyView {
    init(
        variant: HCardVariant = .default,
        padding: HCardPadding = .md,
        title: String? = nil,
        subtitle: String? = nil,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil,
        @ViewBuilder footer: () -> Footer,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.init(
            variant: variant,
            padding: padding,
            title: title,
            subtitle: subtitle,
            hasTrailing: false,
            hasFooter: Footer.self != EmptyView.self,
            trailing: EmptyView(),
            footer: footer(),
            onTap: onTap,
            onLongPress: onLongPress,
            content: content
        )
    }
}

public extension HCard where Trailing == AnyView, Footer == AnyView {
    init(
        variant: HCardVariant = .default,
        padding: HCardPadding = .md,
        title: String? = nil,
        subtitle: String? = nil,
        trailing: AnyView?,
        footer: AnyView? = nil,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.init(
            variant: variant,
            padding: padding,
            title: title,
            subtitle: subtitle,
            hasTrailing: trailing != nil,
            hasFooter: footer != nil,
            trailing: trailing ?? AnyView(EmptyView()),
            footer: footer ?? AnyView(EmptyView()),
            onTap: onTap,
            onLongPress: onLongPress,
            content: content
        )
    }
}

public extension HCard where Trailing == EmptyView, Footer == AnyView {
    init(
        variant: HCardVariant = .default,
        padding: HCardPadding = .md,
        title: String? = nil,
        subtitle: String? = nil,
        footer: AnyView?,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.init(
            variant: variant,
            padding: padding,
            title: title,
            subtitle: subtitle,
            hasTrailing: false,
            hasFooter: footer != nil,
            trailing: EmptyView(),
            footer: footer ?? AnyView(EmptyView()),
            onTap: onTap,
            onLongPress: onLongPress,
            content: content
        )
    }
}

private struct HCardPressStyle: ButtonStyle {
    let scalePressed: CGFloat
    let duration: TimeInterval
    let reduceMotion: Bool

    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed && !reduceMotion ? scalePressed : 1)
            .animation(reduceMotion ? nil : .easeOut(duration: duration), value: configuration.isPressed)
    }
}
