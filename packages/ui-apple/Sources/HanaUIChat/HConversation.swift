import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

/// Chat conversation scroll container with stick-to-bottom, scroll-to-bottom button, and empty state.
public struct HConversation<Content: View, EmptyContent: View>: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let isEmpty: Bool
    private let scrollTrigger: Int
    private let stickToBottom: Bool
    private let emptyContent: () -> EmptyContent
    private let content: () -> Content

    @State private var showScrollToBottom = false
    private let bottomAnchorId = "_hana_conversation_bottom_"

    public init(
        isEmpty: Bool = false,
        scrollTrigger: Int = 0,
        stickToBottom: Bool = true,
        @ViewBuilder empty: @escaping () -> EmptyContent,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.isEmpty = isEmpty
        self.scrollTrigger = scrollTrigger
        self.stickToBottom = stickToBottom
        self.emptyContent = empty
        self.content = content
    }

    public var body: some View {
        if isEmpty {
            emptyContent()
                .frame(maxWidth: .infinity, maxHeight: .infinity)
        } else {
            ScrollViewReader { proxy in
                ZStack(alignment: .bottom) {
                    ScrollView {
                        LazyVStack(alignment: .leading, spacing: theme.space.s5) {
                            content()
                            Color.clear
                                .frame(height: 1)
                                .id(bottomAnchorId)
                                .onAppear { showScrollToBottom = false }
                                .onDisappear { showScrollToBottom = true }
                        }
                        .padding(.horizontal, theme.space.s5)
                        .padding(.vertical, theme.space.s5)
                        .environment(\.hanaConversationItemSpacing, theme.space.s5)
                    }
                    .onChange(of: scrollTrigger) { _, _ in
                        if stickToBottom && !showScrollToBottom {
                            scrollToBottom(proxy)
                        }
                    }

                    if showScrollToBottom {
                        HIconButton(
                            icon: .arrowDown,
                            label: "Scroll to bottom",
                            variant: .filled,
                            size: .sm
                        ) {
                            scrollToBottom(proxy)
                        }
                        .padding(.bottom, theme.space.s4)
                        .transition(.opacity.combined(with: .scale(scale: 0.9)))
                    }
                }
            }
        }
    }

    private func scrollToBottom(_ proxy: ScrollViewProxy) {
        if reduceMotion {
            proxy.scrollTo(bottomAnchorId, anchor: .bottom)
        } else {
            withAnimation(theme.motion.easingOut.animation(duration: theme.motion.base)) {
                proxy.scrollTo(bottomAnchorId, anchor: .bottom)
            }
        }
    }
}

public extension HConversation where EmptyContent == HEmptyState {
    init(
        isEmpty: Bool = false,
        scrollTrigger: Int = 0,
        stickToBottom: Bool = true,
        emptyTitle: String = "Start a conversation",
        emptyDescription: String? = nil,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.init(
            isEmpty: isEmpty,
            scrollTrigger: scrollTrigger,
            stickToBottom: stickToBottom,
            empty: {
                HEmptyState(icon: .chat, title: emptyTitle, description: emptyDescription)
            },
            content: content
        )
    }
}
