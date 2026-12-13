import SwiftUI
import HanaUITokens
import HanaUICore

/// Adaptive responsive media grid with built-in skeleton loading state.
public struct HMediaGrid<Item: Identifiable, Content: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let items: [Item]
    private let minItemWidth: CGFloat
    private let spacing: CGFloat?
    private let loading: Bool
    private let skeletonCount: Int
    private let content: (Item) -> Content

    public init(
        items: [Item],
        minItemWidth: CGFloat = 220,
        spacing: CGFloat? = nil,
        loading: Bool = false,
        skeletonCount: Int = 6,
        @ViewBuilder content: @escaping (Item) -> Content
    ) {
        self.items = items
        self.minItemWidth = minItemWidth
        self.spacing = spacing
        self.loading = loading
        self.skeletonCount = skeletonCount
        self.content = content
    }

    public var body: some View {
        let gap = spacing ?? theme.space.s5
        let columns = [GridItem(.adaptive(minimum: minItemWidth), spacing: gap, alignment: .top)]

        LazyVGrid(columns: columns, spacing: gap) {
            if loading && items.isEmpty {
                ForEach(0..<skeletonCount, id: \.self) { _ in
                    VStack(alignment: .leading, spacing: theme.space.s3) {
                        HSkeleton(shape: .rect, height: 140, cornerRadius: theme.radius.md)
                        HSkeleton(shape: .text, lines: 2)
                    }
                }
            } else {
                ForEach(items) { item in
                    content(item)
                }
            }
        }
    }
}
