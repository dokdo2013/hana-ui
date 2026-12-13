import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Expandable/collapsible disclosure container supporting controlled or uncontrolled open state.
public struct HCollapsible<Header: View, Content: View>: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let externalOpen: Binding<Bool>?
    @State private var internalOpen: Bool
    private let header: (Bool) -> Header
    private let content: () -> Content

    public init(
        isOpen: Binding<Bool>,
        @ViewBuilder header: @escaping (Bool) -> Header,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.externalOpen = isOpen
        self._internalOpen = State(initialValue: isOpen.wrappedValue)
        self.header = header
        self.content = content
    }

    public init(
        defaultOpen: Bool = false,
        @ViewBuilder header: @escaping (Bool) -> Header,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.externalOpen = nil
        self._internalOpen = State(initialValue: defaultOpen)
        self.header = header
        self.content = content
    }

    private var open: Bool {
        externalOpen?.wrappedValue ?? internalOpen
    }

    private func toggle() {
        HanaHaptics.selection()
        withAnimation(reduceMotion ? nil : theme.motion.easingOut.animation(duration: theme.motion.fast)) {
            if let externalOpen {
                externalOpen.wrappedValue.toggle()
            } else {
                internalOpen.toggle()
            }
        }
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Button(action: toggle) {
                header(open)
                    .contentShape(Rectangle())
            }
            .buttonStyle(.plain)

            if open {
                content()
                    .transition(.opacity.combined(with: .move(edge: .top)))
            }
        }
    }
}

public struct HAccordionItem: Identifiable {
    public let id: String
    public let title: String
    public let subtitle: String?
    public let disabled: Bool
    public let content: () -> AnyView

    public init<Content: View>(
        id: String,
        title: String,
        subtitle: String? = nil,
        disabled: Bool = false,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.id = id
        self.title = title
        self.subtitle = subtitle
        self.disabled = disabled
        self.content = { AnyView(content()) }
    }
}

/// Accordion supporting single-open or multiple-open expansion modes.
public struct HAccordion: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let items: [HAccordionItem]
    private let allowsMultiple: Bool
    private let externalOpenIds: Binding<Set<String>>?
    @State private var internalOpenIds: Set<String>

    public init(
        items: [HAccordionItem],
        allowsMultiple: Bool = false,
        defaultOpenIds: Set<String> = []
    ) {
        self.items = items
        self.allowsMultiple = allowsMultiple
        self.externalOpenIds = nil
        self._internalOpenIds = State(initialValue: defaultOpenIds)
    }

    public init(
        items: [HAccordionItem],
        openIds: Binding<Set<String>>,
        allowsMultiple: Bool = true
    ) {
        self.items = items
        self.allowsMultiple = allowsMultiple
        self.externalOpenIds = openIds
        self._internalOpenIds = State(initialValue: openIds.wrappedValue)
    }

    private var activeIds: Set<String> {
        externalOpenIds?.wrappedValue ?? internalOpenIds
    }

    private func toggle(id: String) {
        HanaHaptics.selection()
        withAnimation(reduceMotion ? nil : theme.motion.easingOut.animation(duration: theme.motion.fast)) {
            var next = activeIds
            if next.contains(id) {
                next.remove(id)
            } else {
                if !allowsMultiple { next.removeAll() }
                next.insert(id)
            }
            if let externalOpenIds {
                externalOpenIds.wrappedValue = next
            } else {
                internalOpenIds = next
            }
        }
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: theme.radius.lg, style: .continuous)
        VStack(spacing: 0) {
            ForEach(Array(items.enumerated()), id: \.element.id) { index, item in
                let isOpen = activeIds.contains(item.id)
                VStack(alignment: .leading, spacing: 0) {
                    Button {
                        guard !item.disabled else { return }
                        toggle(id: item.id)
                    } label: {
                        HStack(spacing: theme.space.s4) {
                            VStack(alignment: .leading, spacing: theme.space.s1) {
                                Text(item.title)
                                    .hanaText(theme.typography.label)
                                    .foregroundStyle(theme.color.textPrimary)
                                if let subtitle = item.subtitle {
                                    Text(subtitle)
                                        .hanaText(theme.typography.caption)
                                        .foregroundStyle(theme.color.textSecondary)
                                }
                            }
                            Spacer()
                            HIcon(
                                .chevronDown,
                                size: .sm,
                                color: theme.color.iconSecondary
                            )
                            .rotationEffect(.degrees(isOpen ? 180 : 0))
                        }
                        .padding(.horizontal, theme.space.s5)
                        .padding(.vertical, theme.space.s4)
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .disabled(item.disabled)
                    .opacity(item.disabled ? 0.45 : 1)

                    if isOpen {
                        item.content()
                            .padding(.horizontal, theme.space.s5)
                            .padding(.bottom, theme.space.s5)
                            .transition(.opacity)
                    }
                }

                if index < items.count - 1 {
                    HDivider()
                }
            }
        }
        .background(theme.color.surface, in: shape)
        .overlay(shape.stroke(theme.color.border, lineWidth: theme.border.thin))
        .clipShape(shape)
    }
}
