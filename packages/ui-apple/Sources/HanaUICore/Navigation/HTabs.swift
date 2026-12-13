import SwiftUI
import HanaUITokens
import HanaUIIcons

public enum HTabsVariant: String, CaseIterable, Sendable, Hashable {
    case underline
    case pill
}

public struct HTabItem<Value: Hashable & Sendable>: Identifiable, Sendable {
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

/// Horizontal tab strip supporting underline and pill variants with animated active indicator.
public struct HTabs<Value: Hashable & Sendable>: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Namespace private var namespace

    private let items: [HTabItem<Value>]
    @Binding private var selection: Value
    private let variant: HTabsVariant
    private let scrollable: Bool

    public init(
        items: [HTabItem<Value>],
        selection: Binding<Value>,
        variant: HTabsVariant = .underline,
        scrollable: Bool = false
    ) {
        self.items = items
        self._selection = selection
        self.variant = variant
        self.scrollable = scrollable
    }

    public var body: some View {
        Group {
            if scrollable {
                ScrollView(.horizontal, showsIndicators: false) {
                    tabRow
                }
            } else {
                tabRow
            }
        }
        .overlay(alignment: .bottom) {
            if variant == .underline {
                HDivider()
            }
        }
    }

    private var tabRow: some View {
        HStack(spacing: variant == .pill ? theme.space.s2 : theme.space.s5) {
            ForEach(items) { item in
                let isSelected = selection == item.value
                Button {
                    guard !item.disabled else { return }
                    HanaHaptics.selection()
                    withAnimation(reduceMotion ? nil : theme.motion.easingOut.animation(duration: theme.motion.fast)) {
                        selection = item.value
                    }
                } label: {
                    VStack(spacing: 0) {
                        HStack(spacing: theme.space.s2) {
                            if let icon = item.icon {
                                HIcon(
                                    icon,
                                    size: .sm,
                                    weight: isSelected ? .bold : .regular,
                                    color: isSelected ? theme.color.textPrimary : theme.color.textSecondary
                                )
                            }
                            Text(item.label)
                                .hanaText(theme.typography.label)
                                .fontWeight(isSelected ? .semibold : .medium)
                                .foregroundStyle(isSelected ? theme.color.textPrimary : theme.color.textSecondary)
                                .lineLimit(1)
                            if let count = item.badgeCount, count > 0 {
                                HBadge(count: count, tone: isSelected ? .accent : .neutral, size: .sm)
                            }
                        }
                        .padding(.horizontal, variant == .pill ? theme.space.s4 : theme.space.s2)
                        .padding(.vertical, variant == .pill ? theme.space.s3 : theme.space.s4)
                        .background {
                            if variant == .pill && isSelected {
                                Capsule()
                                    .fill(theme.color.surfaceSecondary)
                                    .matchedGeometryEffect(id: "tabPill", in: namespace)
                            }
                        }

                        if variant == .underline {
                            ZStack {
                                Color.clear.frame(height: 2)
                                if isSelected {
                                    Capsule()
                                        .fill(theme.color.accent)
                                        .frame(height: 2)
                                        .matchedGeometryEffect(id: "tabUnderline", in: namespace)
                                }
                            }
                        }
                    }
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .disabled(item.disabled)
                .opacity(item.disabled ? 0.45 : 1)
                .accessibilityAddTraits(isSelected ? [.isButton, .isSelected] : .isButton)
            }
        }
    }
}
