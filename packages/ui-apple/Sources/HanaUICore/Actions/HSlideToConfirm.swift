import SwiftUI
import HanaUITokens
import HanaUIIcons

/// High-friction drag-to-confirm control for destructive or irreversible actions.
public struct HSlideToConfirm: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    private let label: String
    private let doneLabel: String
    private let tone: HTone
    private let disabled: Bool
    private let onConfirm: () -> Void

    @State private var dragOffset: CGFloat = 0
    @State private var isConfirmed = false

    private let trackHeight: CGFloat = 52
    private let thumbSize: CGFloat = 44
    private let inset: CGFloat = 4

    public init(
        label: String,
        doneLabel: String = "Confirmed",
        tone: HTone = .accent,
        disabled: Bool = false,
        onConfirm: @escaping () -> Void
    ) {
        self.label = label
        self.doneLabel = doneLabel
        self.tone = tone
        self.disabled = disabled
        self.onConfirm = onConfirm
    }

    public var body: some View {
        GeometryReader { geo in
            let maxOffset = max(0, geo.size.width - thumbSize - inset * 2)
            let progress = maxOffset > 0 ? min(1, max(0, dragOffset / maxOffset)) : 0
            let trackShape = Capsule(style: .continuous)

            ZStack(alignment: .leading) {
                trackShape
                    .fill(isConfirmed ? theme.color.toneSubtleBackground(tone) : theme.color.surfaceSecondary)
                    .overlay(trackShape.stroke(isConfirmed ? theme.color.toneBorder(tone) : theme.color.borderStrong, lineWidth: theme.border.thin))

                // Progress fill
                Capsule(style: .continuous)
                    .fill(theme.color.toneSubtleBackground(tone))
                    .frame(width: min(geo.size.width, (isConfirmed ? maxOffset : dragOffset) + thumbSize + inset * 2))
                    .opacity(isConfirmed ? 1 : 0.7)

                // Label
                Text(isConfirmed ? doneLabel : label)
                    .hanaText(theme.typography.label)
                    .foregroundStyle(isConfirmed ? theme.color.toneForeground(tone) : theme.color.textSecondary)
                    .opacity(isConfirmed ? 1 : max(0.15, 1 - progress * 1.4))
                    .frame(maxWidth: .infinity)
                    .padding(.horizontal, thumbSize + theme.space.s4)

                // Draggable thumb
                Circle()
                    .fill(theme.color.toneSolid(tone))
                    .frame(width: thumbSize, height: thumbSize)
                    .overlay {
                        HIcon(
                            isConfirmed ? .check : .arrowRight,
                            size: .md,
                            weight: .bold,
                            color: theme.color.toneOnSolid(tone)
                        )
                    }
                    .hanaShadow(.sm)
                    .offset(x: inset + (isConfirmed ? maxOffset : dragOffset))
                    .gesture(
                        DragGesture(minimumDistance: 0)
                            .onChanged { value in
                                guard !disabled, !isConfirmed else { return }
                                dragOffset = min(maxOffset, max(0, value.translation.width))
                            }
                            .onEnded { _ in
                                guard !disabled, !isConfirmed else { return }
                                if maxOffset > 0 && dragOffset >= maxOffset * 0.86 {
                                    withAnimation(reduceMotion ? nil : theme.motion.easingOut.animation(duration: theme.motion.fast)) {
                                        dragOffset = maxOffset
                                        isConfirmed = true
                                    }
                                    HanaHaptics.success()
                                    onConfirm()
                                } else {
                                    withAnimation(reduceMotion ? nil : theme.motion.easingStandard.animation(duration: theme.motion.base)) {
                                        dragOffset = 0
                                    }
                                }
                            }
                    )
            }
        }
        .frame(height: trackHeight)
        .opacity(disabled ? 0.45 : 1)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(isConfirmed ? doneLabel : label)
        .accessibilityAddTraits(.isButton)
        .accessibilityAction {
            guard !disabled, !isConfirmed else { return }
            isConfirmed = true
            HanaHaptics.success()
            onConfirm()
        }
    }
}
