import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Keyboard accessory toolbar content with optional previous/next chevrons and localized Done action.
public struct HKeyboardAccessoryBar: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings

    private let doneLabel: String?
    private let onPrevious: (() -> Void)?
    private let onNext: (() -> Void)?
    private let onDone: () -> Void

    public init(
        doneLabel: String? = nil,
        onPrevious: (() -> Void)? = nil,
        onNext: (() -> Void)? = nil,
        onDone: @escaping () -> Void
    ) {
        self.doneLabel = doneLabel
        self.onPrevious = onPrevious
        self.onNext = onNext
        self.onDone = onDone
    }

    public var body: some View {
        HStack(spacing: theme.space.s2) {
            if let onPrevious {
                HIconButton(icon: .chevronUp, label: strings.previous, variant: .plain, size: .sm, action: onPrevious)
            }
            if let onNext {
                HIconButton(icon: .chevronDown, label: strings.next, variant: .plain, size: .sm, action: onNext)
            }

            Spacer()

            Button(doneLabel ?? strings.confirm) {
                HanaHaptics.light()
                onDone()
            }
            .hanaText(theme.typography.label)
            .foregroundStyle(theme.color.accentText)
        }
        .padding(.horizontal, theme.space.s3)
    }
}

private struct HanaKeyboardAccessoryModifier: ViewModifier {
    let doneLabel: String?
    let onPrevious: (() -> Void)?
    let onNext: (() -> Void)?
    let onDone: () -> Void

    @ViewBuilder
    func body(content: Content) -> some View {
        #if os(iOS)
        content.toolbar {
            ToolbarItemGroup(placement: .keyboard) {
                HKeyboardAccessoryBar(
                    doneLabel: doneLabel,
                    onPrevious: onPrevious,
                    onNext: onNext,
                    onDone: onDone
                )
            }
        }
        #else
        content
        #endif
    }
}

public extension View {
    /// Attaches an iOS keyboard accessory bar with previous/next navigation and a Done button (no-op on macOS).
    func hanaKeyboardAccessory(
        doneLabel: String? = nil,
        onPrevious: (() -> Void)? = nil,
        onNext: (() -> Void)? = nil,
        onDone: @escaping () -> Void
    ) -> some View {
        modifier(
            HanaKeyboardAccessoryModifier(
                doneLabel: doneLabel,
                onPrevious: onPrevious,
                onNext: onNext,
                onDone: onDone
            )
        )
    }
}
