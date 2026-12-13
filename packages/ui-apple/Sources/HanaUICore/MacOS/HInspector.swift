import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Native right-side inspector panel wrapper with configurable column widths, optional Hana header, and theme surface.
public struct HInspector<InspectorContent: View>: ViewModifier {
    @Environment(\.hanaTheme) private var theme

    @Binding private var isPresented: Bool
    private let title: String?
    private let minWidth: CGFloat
    private let idealWidth: CGFloat
    private let maxWidth: CGFloat
    private let inspectorContent: () -> InspectorContent

    public init(
        isPresented: Binding<Bool>,
        title: String? = nil,
        minWidth: CGFloat = 240,
        idealWidth: CGFloat = 300,
        maxWidth: CGFloat = 420,
        @ViewBuilder content: @escaping () -> InspectorContent
    ) {
        self._isPresented = isPresented
        self.title = title
        self.minWidth = minWidth
        self.idealWidth = idealWidth
        self.maxWidth = maxWidth
        self.inspectorContent = content
    }

    public func body(content: Content) -> some View {
        content
            .inspector(isPresented: $isPresented) {
                VStack(alignment: .leading, spacing: 0) {
                    if let title {
                        HStack(spacing: theme.space.s3) {
                            Text(title)
                                .hanaText(theme.typography.headline)
                                .foregroundStyle(theme.color.textPrimary)
                                .lineLimit(1)
                            Spacer(minLength: theme.space.s2)
                            HIconButton(icon: .close, label: "Close inspector", variant: .plain, size: .sm) {
                                HanaHaptics.selection()
                                isPresented = false
                            }
                        }
                        .padding(.horizontal, theme.space.s4)
                        .padding(.vertical, theme.space.s3)

                        HDivider()
                    }

                    inspectorContent()
                        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
                }
                .background(theme.color.surfaceSecondary)
                .inspectorColumnWidth(min: minWidth, ideal: idealWidth, max: maxWidth)
            }
    }
}

public extension View {
    /// Presents a native SwiftUI inspector column styled with `HanaTheme`.
    func hanaInspector<InspectorContent: View>(
        isPresented: Binding<Bool>,
        title: String? = nil,
        minWidth: CGFloat = 240,
        idealWidth: CGFloat = 300,
        maxWidth: CGFloat = 420,
        @ViewBuilder content: @escaping () -> InspectorContent
    ) -> some View {
        modifier(
            HInspector(
                isPresented: isPresented,
                title: title,
                minWidth: minWidth,
                idealWidth: idealWidth,
                maxWidth: maxWidth,
                content: content
            )
        )
    }
}
