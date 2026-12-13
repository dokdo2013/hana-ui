import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

public struct HMessageActionItem: Identifiable, Sendable {
    public let id: String
    public let icon: HIconName
    public let label: String
    public let pressed: Bool
    public let action: @MainActor @Sendable () -> Void

    public init(
        id: String? = nil,
        icon: HIconName,
        label: String,
        pressed: Bool = false,
        action: @escaping @MainActor @Sendable () -> Void
    ) {
        self.id = id ?? label
        self.icon = icon
        self.label = label
        self.pressed = pressed
        self.action = action
    }
}

/// Action toolbar beneath a chat message with built-in copy feedback, custom actions, and trailing metadata.
public struct HMessageActions: View {
    @Environment(\.hanaTheme) private var theme

    private let copyText: String?
    private let actions: [HMessageActionItem]
    private let meta: String?

    @State private var copied = false

    public init(
        copyText: String? = nil,
        actions: [HMessageActionItem] = [],
        meta: String? = nil
    ) {
        self.copyText = copyText
        self.actions = actions
        self.meta = meta
    }

    public var body: some View {
        HStack(spacing: theme.space.s2) {
            if let copyText {
                HIconButton(
                    icon: copied ? .check : .copy,
                    label: copied ? "Copied" : "Copy",
                    variant: .plain,
                    size: .xs
                ) {
                    _ = HanaPlatform.copyToClipboard(copyText)
                    HanaHaptics.success()
                    copied = true
                    Task { @MainActor in
                        try? await Task.sleep(for: .milliseconds(1600))
                        copied = false
                    }
                }
            }

            ForEach(actions) { item in
                HIconButton(
                    icon: item.icon,
                    label: item.label,
                    variant: item.pressed ? .soft : .plain,
                    size: .xs,
                    weight: item.pressed ? .fill : .regular
                ) {
                    item.action()
                }
            }

            if let meta {
                Text(meta)
                    .hanaText(theme.typography.caption2)
                    .foregroundStyle(theme.color.textTertiary)
                    .padding(.leading, theme.space.s2)
            }
        }
    }
}
