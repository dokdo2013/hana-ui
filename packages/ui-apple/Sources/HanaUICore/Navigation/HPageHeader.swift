import SwiftUI
import HanaUITokens
import HanaUIIcons

/// Top page header with optional back button, title, subtitle, and trailing actions.
public struct HPageHeader<Actions: View>: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings

    private let title: String
    private let subtitle: String?
    private let onBack: (() -> Void)?
    private let showDivider: Bool
    private let actions: () -> Actions

    public init(
        title: String,
        subtitle: String? = nil,
        onBack: (() -> Void)? = nil,
        showDivider: Bool = true,
        @ViewBuilder actions: @escaping () -> Actions
    ) {
        self.title = title
        self.subtitle = subtitle
        self.onBack = onBack
        self.showDivider = showDivider
        self.actions = actions
    }

    public var body: some View {
        VStack(spacing: 0) {
            HStack(spacing: theme.space.s4) {
                if let onBack {
                    HIconButton(icon: .arrowLeft, label: strings.back, variant: .plain, size: .sm, action: onBack)
                }

                VStack(alignment: .leading, spacing: theme.space.s1) {
                    Text(title)
                        .hanaText(theme.typography.title3)
                        .foregroundStyle(theme.color.textPrimary)
                        .lineLimit(1)
                    if let subtitle {
                        Text(subtitle)
                            .hanaText(theme.typography.caption)
                            .foregroundStyle(theme.color.textSecondary)
                            .lineLimit(1)
                    }
                }

                Spacer(minLength: theme.space.s4)

                HStack(spacing: theme.space.s3) {
                    actions()
                }
            }
            .padding(.horizontal, theme.space.s6)
            .padding(.vertical, theme.space.s4)
            .background(theme.color.surface)

            if showDivider {
                HDivider()
            }
        }
    }
}

public extension HPageHeader where Actions == EmptyView {
    init(
        title: String,
        subtitle: String? = nil,
        onBack: (() -> Void)? = nil,
        showDivider: Bool = true
    ) {
        self.init(title: title, subtitle: subtitle, onBack: onBack, showDivider: showDivider) {
            EmptyView()
        }
    }
}
