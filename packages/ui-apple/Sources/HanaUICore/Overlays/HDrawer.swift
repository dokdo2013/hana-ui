import SwiftUI
import HanaUITokens
import HanaUIIcons

public enum HDrawerSide: String, CaseIterable, Sendable, Hashable {
    case leading
    case trailing
}

/// Slide-over drawer panel anchored to the leading or trailing viewport edge.
public struct HDrawer<Content: View>: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    @Binding private var isOpen: Bool
    private let side: HDrawerSide
    private let title: String?
    private let width: CGFloat
    private let dismissOnScrimTap: Bool
    private let content: () -> Content

    @AccessibilityFocusState private var isDrawerFocused: Bool

    public init(
        isOpen: Binding<Bool>,
        side: HDrawerSide = .trailing,
        title: String? = nil,
        width: CGFloat = 340,
        dismissOnScrimTap: Bool = true,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self._isOpen = isOpen
        self.side = side
        self.title = title
        self.width = width
        self.dismissOnScrimTap = dismissOnScrimTap
        self.content = content
    }

    public var body: some View {
        if isOpen {
            ZStack(alignment: side == .leading ? .leading : .trailing) {
                theme.color.scrim
                    .ignoresSafeArea()
                    .onTapGesture {
                        if dismissOnScrimTap { isOpen = false }
                    }
                    .accessibilityHidden(true)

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
                .frame(maxWidth: width, maxHeight: .infinity)
                .background(theme.color.surfaceOverlay)
                .hanaShadow(.lg)
                .transition(.move(edge: side == .leading ? .leading : .trailing))
                .accessibilityElement(children: .contain)
                .accessibilityAddTraits(.isModal)
                .accessibilityFocused($isDrawerFocused)
                .onAppear { isDrawerFocused = true }
            }
            .zIndex(theme.zIndex.modal)
            .hanaAnimation(theme.motion.easingSheet.animation(duration: theme.motion.base), value: isOpen, reduceMotion: reduceMotion)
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
}
