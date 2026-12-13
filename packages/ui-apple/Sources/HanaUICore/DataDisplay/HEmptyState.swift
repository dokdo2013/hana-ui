import SwiftUI
import HanaUITokens
import HanaUIIcons

public enum HEmptyStateTone: String, CaseIterable, Sendable, Hashable {
    case neutral
    case danger
}

/// Empty or error state placeholder with icon, title, description, and optional primary/secondary actions.
public struct HEmptyState: View {
    @Environment(\.hanaTheme) private var theme

    private let icon: HIconName?
    private let title: String
    private let description: String?
    private let tone: HEmptyStateTone
    private let actionTitle: String?
    private let onAction: (() -> Void)?
    private let secondaryActionTitle: String?
    private let onSecondaryAction: (() -> Void)?

    public init(
        icon: HIconName? = nil,
        title: String,
        description: String? = nil,
        tone: HEmptyStateTone = .neutral,
        actionTitle: String? = nil,
        onAction: (() -> Void)? = nil,
        secondaryActionTitle: String? = nil,
        onSecondaryAction: (() -> Void)? = nil
    ) {
        self.icon = icon
        self.title = title
        self.description = description
        self.tone = tone
        self.actionTitle = actionTitle
        self.onAction = onAction
        self.secondaryActionTitle = secondaryActionTitle
        self.onSecondaryAction = onSecondaryAction
    }

    /// Error preset for failed loads or unreachable views.
    public static func error(
        title: String = "Something went wrong",
        description: String? = nil,
        retryTitle: String = "Retry",
        onRetry: @escaping () -> Void
    ) -> HEmptyState {
        HEmptyState(
            icon: .warningCircle,
            title: title,
            description: description,
            tone: .danger,
            actionTitle: retryTitle,
            onAction: onRetry
        )
    }

    public var body: some View {
        VStack(spacing: theme.space.s4) {
            if let icon {
                ZStack {
                    Circle()
                        .fill(tone == .danger ? theme.color.dangerSubtle : theme.color.surfaceSecondary)
                        .frame(width: 48, height: 48)
                    HIcon(
                        icon,
                        size: .lg,
                        color: tone == .danger ? theme.color.dangerText : theme.color.iconSecondary
                    )
                }
            }

            VStack(spacing: theme.space.s2) {
                Text(title)
                    .hanaText(theme.typography.headline)
                    .foregroundStyle(theme.color.textPrimary)
                    .multilineTextAlignment(.center)

                if let description {
                    Text(description)
                        .hanaText(theme.typography.callout)
                        .foregroundStyle(theme.color.textSecondary)
                        .multilineTextAlignment(.center)
                        .frame(maxWidth: 360)
                }
            }

            if actionTitle != nil || secondaryActionTitle != nil {
                HStack(spacing: theme.space.s4) {
                    if let secondaryActionTitle, let onSecondaryAction {
                        HButton(secondaryActionTitle, variant: .secondary, size: .sm, action: onSecondaryAction)
                    }
                    if let actionTitle, let onAction {
                        HButton(actionTitle, variant: tone == .danger ? .secondary : .primary, size: .sm, action: onAction)
                    }
                }
                .padding(.top, theme.space.s2)
            }
        }
        .padding(theme.space.s8)
        .frame(maxWidth: .infinity)
    }
}
