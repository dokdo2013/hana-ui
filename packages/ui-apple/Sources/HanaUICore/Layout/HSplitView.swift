import SwiftUI
import HanaUITokens

/// Resizable two-pane split container adapting cleanly across macOS and iPadOS/iOS.
public struct HSplitView<Leading: View, Trailing: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let minLeadingWidth: CGFloat
    private let maxLeadingWidth: CGFloat
    private let resizable: Bool
    private let leading: () -> Leading
    private let trailing: () -> Trailing

    @State private var leadingWidth: CGFloat
    @State private var dragStartWidth: CGFloat?

    public init(
        initialLeadingWidth: CGFloat = 280,
        minLeadingWidth: CGFloat = 200,
        maxLeadingWidth: CGFloat = 480,
        resizable: Bool = true,
        @ViewBuilder leading: @escaping () -> Leading,
        @ViewBuilder trailing: @escaping () -> Trailing
    ) {
        self._leadingWidth = State(initialValue: initialLeadingWidth)
        self.minLeadingWidth = minLeadingWidth
        self.maxLeadingWidth = maxLeadingWidth
        self.resizable = resizable
        self.leading = leading
        self.trailing = trailing
    }

    public var body: some View {
        GeometryReader { geo in
            if geo.size.width < theme.layout.compact {
                VStack(spacing: 0) {
                    leading()
                        .frame(maxWidth: .infinity)
                    HDivider()
                    trailing()
                        .frame(maxWidth: .infinity, maxHeight: .infinity)
                }
            } else {
                HStack(spacing: 0) {
                    leading()
                        .frame(width: min(maxLeadingWidth, max(minLeadingWidth, leadingWidth)))
                        .frame(maxHeight: .infinity)

                    ZStack {
                        HDivider(orientation: .vertical)
                        if resizable {
                            Color.clear
                                .frame(width: 10)
                                .contentShape(Rectangle())
                                .gesture(
                                    DragGesture(minimumDistance: 1)
                                        .onChanged { value in
                                            let base = dragStartWidth ?? leadingWidth
                                            if dragStartWidth == nil { dragStartWidth = leadingWidth }
                                            leadingWidth = min(maxLeadingWidth, max(minLeadingWidth, base + value.translation.width))
                                        }
                                        .onEnded { _ in
                                            dragStartWidth = nil
                                        }
                                )
                        }
                    }
                    .frame(width: resizable ? 10 : theme.border.thin)

                    trailing()
                        .frame(maxWidth: .infinity, maxHeight: .infinity)
                }
            }
        }
    }
}
