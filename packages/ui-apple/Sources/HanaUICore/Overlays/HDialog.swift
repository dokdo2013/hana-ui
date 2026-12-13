import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Modal dialog overlay with scrim, title, description, body content, and footer actions.
public struct HDialog<Content: View, Footer: View>: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    @Binding private var isOpen: Bool
    private let title: String?
    private let description: String?
    private let dismissOnScrimTap: Bool
    private let showCloseButton: Bool
    private let maxWidth: CGFloat
    private let scrollable: Bool
    private let content: () -> Content
    private let footer: () -> Footer

    @AccessibilityFocusState private var isModalFocused: Bool

    public init(
        isOpen: Binding<Bool>,
        title: String? = nil,
        description: String? = nil,
        dismissOnScrimTap: Bool = true,
        showCloseButton: Bool = true,
        maxWidth: CGFloat = 440,
        scrollable: Bool = true,
        @ViewBuilder content: @escaping () -> Content,
        @ViewBuilder footer: @escaping () -> Footer
    ) {
        self._isOpen = isOpen
        self.title = title
        self.description = description
        self.dismissOnScrimTap = dismissOnScrimTap
        self.showCloseButton = showCloseButton
        self.maxWidth = maxWidth
        self.scrollable = scrollable
        self.content = content
        self.footer = footer
    }

    public var body: some View {
        if isOpen {
            ZStack {
                if dismissOnScrimTap {
                    Button("") {
                        isOpen = false
                    }
                    .keyboardShortcut(.cancelAction)
                    .frame(width: 0, height: 0)
                    .opacity(0)
                    .accessibilityHidden(true)
                }

                theme.color.scrim
                    .ignoresSafeArea()
                    .onTapGesture {
                        if dismissOnScrimTap { isOpen = false }
                    }
                    .accessibilityHidden(true)

                let shape = RoundedRectangle(cornerRadius: theme.radius.xl, style: .continuous)
                VStack(alignment: .leading, spacing: theme.space.s5) {
                    if title != nil || description != nil || showCloseButton {
                        HStack(alignment: .top, spacing: theme.space.s4) {
                            VStack(alignment: .leading, spacing: theme.space.s2) {
                                if let title {
                                    Text(title)
                                        .hanaText(theme.typography.title3)
                                        .foregroundStyle(theme.color.textPrimary)
                                }
                                if let description {
                                    Text(description)
                                        .hanaText(theme.typography.callout)
                                        .foregroundStyle(theme.color.textSecondary)
                                }
                            }
                            Spacer(minLength: 0)
                            if showCloseButton {
                                HIconButton(icon: .close, label: strings.close, variant: .plain, size: .sm) {
                                    isOpen = false
                                }
                            }
                        }
                    }

                    dialogBodyContent

                    footer()
                }
                .padding(theme.space.s6)
                .frame(maxWidth: maxWidth)
                .background(theme.color.surfaceOverlay, in: shape)
                .overlay(shape.stroke(theme.color.border, lineWidth: theme.border.thin))
                .hanaShadow(.lg)
                .padding(theme.space.s6)
                .transition(.scale(scale: 0.96).combined(with: .opacity))
                .accessibilityElement(children: .contain)
                .accessibilityAddTraits(.isModal)
                .accessibilityFocused($isModalFocused)
                .onAppear { isModalFocused = true }
            }
            .zIndex(theme.zIndex.modal)
            .hanaAnimation(theme.motion.easingOut.animation(duration: theme.motion.fast), value: isOpen, reduceMotion: reduceMotion)
            #if os(macOS)
            .onExitCommand {
                if dismissOnScrimTap { isOpen = false }
            }
            #endif
            .onKeyPress(.escape) {
                guard dismissOnScrimTap else { return .ignored }
                isOpen = false
                return .handled
            }
        }
    }

    @ViewBuilder
    private var dialogBodyContent: some View {
        if scrollable {
            ViewThatFits(in: .vertical) {
                content()
                ScrollView {
                    content()
                        .frame(maxWidth: .infinity, alignment: .leading)
                }
            }
            .frame(maxHeight: 420)
        } else {
            content()
        }
    }
}

public extension HDialog where Footer == EmptyView {
    init(
        isOpen: Binding<Bool>,
        title: String? = nil,
        description: String? = nil,
        dismissOnScrimTap: Bool = true,
        showCloseButton: Bool = true,
        maxWidth: CGFloat = 440,
        scrollable: Bool = true,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.init(
            isOpen: isOpen,
            title: title,
            description: description,
            dismissOnScrimTap: dismissOnScrimTap,
            showCloseButton: showCloseButton,
            maxWidth: maxWidth,
            scrollable: scrollable,
            content: content,
            footer: { EmptyView() }
        )
    }
}

/// Preset confirmation dialog with cancel and confirm (primary or danger) buttons.
public struct HConfirmDialog: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings

    @Binding private var isOpen: Bool
    private let title: String
    private let description: String?
    private let confirmLabel: String?
    private let cancelLabel: String?
    private let destructive: Bool
    private let loading: Bool
    private let onConfirm: () -> Void

    public init(
        isOpen: Binding<Bool>,
        title: String,
        description: String? = nil,
        confirmLabel: String? = nil,
        cancelLabel: String? = nil,
        destructive: Bool = false,
        loading: Bool = false,
        onConfirm: @escaping () -> Void
    ) {
        self._isOpen = isOpen
        self.title = title
        self.description = description
        self.confirmLabel = confirmLabel
        self.cancelLabel = cancelLabel
        self.destructive = destructive
        self.loading = loading
        self.onConfirm = onConfirm
    }

    public var body: some View {
        HDialog(
            isOpen: $isOpen,
            title: title,
            description: description,
            dismissOnScrimTap: !loading,
            showCloseButton: false
        ) {
            EmptyView()
        } footer: {
            HStack(spacing: theme.space.s3) {
                Spacer()
                HButton(cancelLabel ?? strings.cancel, variant: .secondary, size: .sm, disabled: loading) {
                    isOpen = false
                }
                HButton(
                    confirmLabel ?? strings.confirm,
                    variant: destructive ? .danger : .primary,
                    size: .sm,
                    loading: loading
                ) {
                    onConfirm()
                }
            }
        }
    }
}
