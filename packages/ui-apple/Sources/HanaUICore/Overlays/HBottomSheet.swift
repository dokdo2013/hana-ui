import SwiftUI
import HanaUITokens
import HanaUIIcons

public enum HBottomSheetDetent: Sendable, Hashable {
    case medium
    case large
    case fraction(CGFloat)
    case height(CGFloat)

    var presentationDetent: PresentationDetent {
        switch self {
        case .medium: .medium
        case .large: .large
        case .fraction(let f): .fraction(f)
        case .height(let h): .height(h)
        }
    }
}

/// Multiplatform bottom sheet using native presentation detents on iOS/iPadOS and clean modal sheet on macOS.
public struct HBottomSheet<Content: View>: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings

    @Binding private var isOpen: Bool
    private let title: String?
    private let detents: Set<HBottomSheetDetent>
    private let showDragIndicator: Bool
    private let content: () -> Content

    public init(
        isOpen: Binding<Bool>,
        title: String? = nil,
        detents: Set<HBottomSheetDetent> = [.medium, .large],
        showDragIndicator: Bool = true,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self._isOpen = isOpen
        self.title = title
        self.detents = detents
        self.showDragIndicator = showDragIndicator
        self.content = content
    }

    public var body: some View {
        Color.clear
            .frame(width: 0, height: 0)
            .sheet(isPresented: $isOpen) {
                VStack(alignment: .leading, spacing: 0) {
                    if let title {
                        HStack {
                            Text(title)
                                .hanaText(theme.typography.headline)
                                .foregroundStyle(theme.color.textPrimary)
                            Spacer()
                            HIconButton(icon: .close, label: strings.close, variant: .plain, size: .sm) {
                                isOpen = false
                            }
                        }
                        .padding(.horizontal, theme.space.s6)
                        .padding(.vertical, theme.space.s4)
                        HDivider()
                    }
                    content()
                        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
                }
                .background(theme.color.surfaceOverlay)
                .presentationDetents(Set(detents.map(\.presentationDetent)))
                .presentationDragIndicator(showDragIndicator ? .visible : .hidden)
                .environment(\.hanaTheme, theme)
                .environment(\.hanaStrings, strings)
            }
    }
}

public struct HActionSheetItem: Identifiable, Sendable {
    public let id: String
    public let title: String
    public let icon: HIconName?
    public let destructive: Bool
    public let disabled: Bool
    public let action: @MainActor @Sendable () -> Void

    public init(
        id: String? = nil,
        title: String,
        icon: HIconName? = nil,
        destructive: Bool = false,
        disabled: Bool = false,
        action: @escaping @MainActor @Sendable () -> Void
    ) {
        self.id = id ?? title
        self.title = title
        self.icon = icon
        self.destructive = destructive
        self.disabled = disabled
        self.action = action
    }
}

/// Action list preset rendered inside an HBottomSheet.
public struct HActionSheet: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings

    @Binding private var isOpen: Bool
    private let title: String?
    private let message: String?
    private let items: [HActionSheetItem]
    private let cancelLabel: String?

    public init(
        isOpen: Binding<Bool>,
        title: String? = nil,
        message: String? = nil,
        items: [HActionSheetItem],
        cancelLabel: String? = nil
    ) {
        self._isOpen = isOpen
        self.title = title
        self.message = message
        self.items = items
        self.cancelLabel = cancelLabel
    }

    public var body: some View {
        HBottomSheet(isOpen: $isOpen, title: title, detents: [.medium]) {
            VStack(alignment: .leading, spacing: theme.space.s4) {
                if let message {
                    Text(message)
                        .hanaText(theme.typography.callout)
                        .foregroundStyle(theme.color.textSecondary)
                        .padding(.horizontal, theme.space.s6)
                        .padding(.top, theme.space.s4)
                }

                VStack(spacing: 0) {
                    ForEach(Array(items.enumerated()), id: \.element.id) { index, item in
                        HListRow(
                            title: item.title,
                            leading: item.icon.map {
                                AnyView(HIcon($0, size: .md, color: item.destructive ? theme.color.dangerText : theme.color.iconSecondary))
                            },
                            destructive: item.destructive,
                            disabled: item.disabled
                        ) {
                            isOpen = false
                            item.action()
                        }
                        if index < items.count - 1 {
                            HDivider()
                        }
                    }
                }

                HButton(cancelLabel ?? strings.cancel, variant: .secondary, block: true) {
                    isOpen = false
                }
                .padding(.horizontal, theme.space.s6)
                .padding(.bottom, theme.space.s5)
            }
        }
    }
}
