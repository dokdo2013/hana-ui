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

private struct HanaBottomSheetModifier<SheetContent: View>: ViewModifier {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings
    @Environment(\.hanaSurfaceStyle) private var surfaceStyle
    @Environment(\.accessibilityReduceTransparency) private var reduceTransparency

    @Binding var isOpen: Bool
    let title: String?
    let detents: Set<HBottomSheetDetent>
    let showDragIndicator: Bool
    let interactiveDismissDisabled: Bool
    let nonModalUpThrough: HBottomSheetDetent?
    let sheetContent: () -> SheetContent

    func body(content: Content) -> some View {
        content
            .sheet(isPresented: $isOpen) {
                sheetBody
                    .presentationDetents(Set(detents.map(\.presentationDetent)))
                    .presentationDragIndicator(showDragIndicator ? .visible : .hidden)
                    .interactiveDismissDisabled(interactiveDismissDisabled)
                    .modifier(HanaSheetBackgroundInteractionModifier(nonModalUpThrough: nonModalUpThrough))
                    .modifier(HanaSheetPresentationBackgroundModifier(
                        resolvedSurface: HanaGlassPolicy.resolve(
                            style: surfaceStyle,
                            role: .overlay,
                            reduceTransparency: reduceTransparency
                        ),
                        solidColor: theme.color.surfaceOverlay
                    ))
                    .environment(\.hanaTheme, theme)
                    .environment(\.hanaStrings, strings)
                    .environment(\.hanaSurfaceStyle, surfaceStyle)
            }
    }

    private var sheetBody: some View {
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
            sheetContent()
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        }
    }
}

private struct HanaSheetBackgroundInteractionModifier: ViewModifier {
    let nonModalUpThrough: HBottomSheetDetent?

    @ViewBuilder
    func body(content: Content) -> some View {
        #if os(iOS)
        if let nonModalUpThrough {
            content.presentationBackgroundInteraction(.enabled(upThrough: nonModalUpThrough.presentationDetent))
        } else {
            content
        }
        #else
        content
        #endif
    }
}

private struct HanaSheetPresentationBackgroundModifier: ViewModifier {
    let resolvedSurface: HanaResolvedSurface
    let solidColor: Color

    @ViewBuilder
    func body(content: Content) -> some View {
        switch resolvedSurface {
        case .solid:
            content.presentationBackground(solidColor)
        case .material:
            content.presentationBackground(.ultraThinMaterial)
        case .liquidGlass:
            #if compiler(>=6.2)
            if #available(iOS 26.0, macOS 26.0, *) {
                content
            } else {
                content.presentationBackground(.ultraThinMaterial)
            }
            #else
            content.presentationBackground(.ultraThinMaterial)
            #endif
        }
    }
}

public extension View {
    /// Presents a Hana bottom sheet with native detents, drag indicator, dismiss control, non-modal interaction, and surface-aware background.
    func hanaBottomSheet<SheetContent: View>(
        isOpen: Binding<Bool>,
        title: String? = nil,
        detents: Set<HBottomSheetDetent> = [.medium, .large],
        showDragIndicator: Bool = true,
        interactiveDismissDisabled: Bool = false,
        nonModalUpThrough: HBottomSheetDetent? = nil,
        @ViewBuilder content: @escaping () -> SheetContent
    ) -> some View {
        modifier(
            HanaBottomSheetModifier(
                isOpen: isOpen,
                title: title,
                detents: detents,
                showDragIndicator: showDragIndicator,
                interactiveDismissDisabled: interactiveDismissDisabled,
                nonModalUpThrough: nonModalUpThrough,
                sheetContent: content
            )
        )
    }
}

/// Multiplatform bottom sheet using native presentation detents on iOS/iPadOS and clean modal sheet on macOS.
public struct HBottomSheet<Content: View>: View {
    @Binding private var isOpen: Bool
    private let title: String?
    private let detents: Set<HBottomSheetDetent>
    private let showDragIndicator: Bool
    private let interactiveDismissDisabled: Bool
    private let nonModalUpThrough: HBottomSheetDetent?
    private let content: () -> Content

    public init(
        isOpen: Binding<Bool>,
        title: String? = nil,
        detents: Set<HBottomSheetDetent> = [.medium, .large],
        showDragIndicator: Bool = true,
        interactiveDismissDisabled: Bool = false,
        nonModalUpThrough: HBottomSheetDetent? = nil,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self._isOpen = isOpen
        self.title = title
        self.detents = detents
        self.showDragIndicator = showDragIndicator
        self.interactiveDismissDisabled = interactiveDismissDisabled
        self.nonModalUpThrough = nonModalUpThrough
        self.content = content
    }

    public var body: some View {
        Color.clear
            .frame(width: 0, height: 0)
            .hanaBottomSheet(
                isOpen: $isOpen,
                title: title,
                detents: detents,
                showDragIndicator: showDragIndicator,
                interactiveDismissDisabled: interactiveDismissDisabled,
                nonModalUpThrough: nonModalUpThrough,
                content: content
            )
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

/// Presentation style for `HActionSheet`.
public enum HActionSheetPresentationStyle: String, CaseIterable, Sendable, Hashable {
    case sheet
    case nativeConfirmationDialog
}

private struct HanaActionSheetModifier: ViewModifier {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings

    @Binding var isOpen: Bool
    let title: String?
    let message: String?
    let items: [HActionSheetItem]
    let cancelLabel: String?
    let style: HActionSheetPresentationStyle

    @ViewBuilder
    func body(content: Content) -> some View {
        switch style {
        case .sheet:
            content.hanaBottomSheet(isOpen: $isOpen, title: title, detents: [.medium]) {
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

        case .nativeConfirmationDialog:
            content.confirmationDialog(
                title ?? "",
                isPresented: $isOpen,
                titleVisibility: title == nil ? .hidden : .visible
            ) {
                ForEach(items) { item in
                    Button(item.title, role: item.destructive ? .destructive : nil) {
                        isOpen = false
                        item.action()
                    }
                    .disabled(item.disabled)
                }
                Button(cancelLabel ?? strings.cancel, role: .cancel) {
                    isOpen = false
                }
            } message: {
                if let message {
                    Text(message)
                }
            }
        }
    }
}

public extension View {
    /// Presents a Hana action sheet either as a bottom sheet or a native confirmation dialog anchored to this view.
    func hanaActionSheet(
        isOpen: Binding<Bool>,
        title: String? = nil,
        message: String? = nil,
        items: [HActionSheetItem],
        cancelLabel: String? = nil,
        style: HActionSheetPresentationStyle = .nativeConfirmationDialog
    ) -> some View {
        modifier(
            HanaActionSheetModifier(
                isOpen: isOpen,
                title: title,
                message: message,
                items: items,
                cancelLabel: cancelLabel,
                style: style
            )
        )
    }
}

/// Action list preset rendered inside an `HBottomSheet` or native SwiftUI `confirmationDialog`.
public struct HActionSheet: View {
    @Binding private var isOpen: Bool
    private let title: String?
    private let message: String?
    private let items: [HActionSheetItem]
    private let cancelLabel: String?
    private let style: HActionSheetPresentationStyle

    public init(
        isOpen: Binding<Bool>,
        title: String? = nil,
        message: String? = nil,
        items: [HActionSheetItem],
        cancelLabel: String? = nil,
        style: HActionSheetPresentationStyle = .sheet
    ) {
        self._isOpen = isOpen
        self.title = title
        self.message = message
        self.items = items
        self.cancelLabel = cancelLabel
        self.style = style
    }

    public var body: some View {
        Color.clear
            .frame(width: 0, height: 0)
            .hanaActionSheet(
                isOpen: $isOpen,
                title: title,
                message: message,
                items: items,
                cancelLabel: cancelLabel,
                style: style
            )
    }
}
