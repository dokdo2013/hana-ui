import SwiftUI
import HanaUITokens

/// Anchored popover surface with Hana styling.
public struct HPopover<Trigger: View, PopoverContent: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let externalOpen: Binding<Bool>?
    @State private var internalOpen = false
    private let arrowEdge: Edge
    private let trigger: () -> Trigger
    private let content: () -> PopoverContent

    public init(
        isOpen: Binding<Bool>? = nil,
        arrowEdge: Edge = .bottom,
        @ViewBuilder trigger: @escaping () -> Trigger,
        @ViewBuilder content: @escaping () -> PopoverContent
    ) {
        self.externalOpen = isOpen
        self.arrowEdge = arrowEdge
        self.trigger = trigger
        self.content = content
    }

    private var openBinding: Binding<Bool> {
        externalOpen ?? $internalOpen
    }

    public var body: some View {
        Button {
            HanaHaptics.light()
            openBinding.wrappedValue.toggle()
        } label: {
            trigger()
        }
        .buttonStyle(.plain)
        .popover(isPresented: openBinding, arrowEdge: arrowEdge) {
            content()
                .padding(theme.space.s5)
                .background(theme.color.surfaceOverlay)
                .environment(\.hanaTheme, theme)
        }
    }
}
