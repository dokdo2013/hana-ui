import SwiftUI
import HanaUITokens

/// Horizontal paging carousel backed by iOS 17+ / macOS 14+ `scrollTargetBehavior` (`.paging` when `spacing == 0`, `.viewAligned` when `spacing > 0`) and Hana page indicator dots.
public struct HCarousel<Data: RandomAccessCollection, ItemContent: View>: View where Data.Element: Identifiable, Data.Index == Int {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let data: Data
    private let spacing: CGFloat
    private let showIndicators: Bool
    private let content: (Data.Element) -> ItemContent

    @State private var activeId: Data.Element.ID?

    public init(
        _ data: Data,
        spacing: CGFloat = 0,
        showIndicators: Bool = true,
        @ViewBuilder content: @escaping (Data.Element) -> ItemContent
    ) {
        self.data = data
        self.spacing = spacing
        self.showIndicators = showIndicators
        self.content = content
    }

    public var body: some View {
        VStack(spacing: theme.space.s4) {
            ScrollView(.horizontal, showsIndicators: false) {
                LazyHStack(spacing: spacing) {
                    ForEach(data) { item in
                        content(item)
                            .containerRelativeFrame(.horizontal)
                            .id(item.id)
                    }
                }
                .scrollTargetLayout()
            }
            .modifier(HCarouselScrollTargetBehaviorModifier(spacing: spacing))
            .scrollPosition(id: $activeId)
            .onAppear {
                if activeId == nil {
                    activeId = data.first?.id
                }
            }
            .onChange(of: activeId) { _, _ in
                HanaHaptics.selection()
            }

            if showIndicators && data.count > 1 {
                HStack(spacing: theme.space.s2) {
                    ForEach(Array(data.enumerated()), id: \.element.id) { index, item in
                        let isActive = (activeId ?? data.first?.id) == item.id
                        Button {
                            HanaHaptics.selection()
                            withAnimation(reduceMotion ? nil : .snappy) {
                                activeId = item.id
                            }
                        } label: {
                            Capsule(style: .continuous)
                                .fill(isActive ? theme.color.accent : theme.color.borderStrong)
                                .frame(width: isActive ? 16 : 6, height: 6)
                                .animation(reduceMotion ? nil : .snappy, value: isActive)
                        }
                        .buttonStyle(.plain)
                        .accessibilityLabel("Page \(index + 1) of \(data.count)")
                        .accessibilityAddTraits(isActive ? [.isSelected] : [])
                    }
                }
                .padding(.vertical, theme.space.s1)
            }
        }
        .accessibilityElement(children: .contain)
    }
}

private struct HCarouselScrollTargetBehaviorModifier: ViewModifier {
    let spacing: CGFloat

    @ViewBuilder
    func body(content: Content) -> some View {
        if spacing == 0 {
            content.scrollTargetBehavior(.paging)
        } else {
            content.scrollTargetBehavior(.viewAligned)
        }
    }
}
