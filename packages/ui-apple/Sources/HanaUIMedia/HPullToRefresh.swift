import SwiftUI
import HanaUITokens
import HanaUICore

/// Pull-to-refresh container combining SwiftUI native .refreshable with a Hana indicator header.
public struct HPullToRefresh<Content: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let isRefreshing: Bool
    private let refreshingLabel: String
    private let onRefresh: @MainActor @Sendable () async -> Void
    private let content: () -> Content

    public init(
        isRefreshing: Bool = false,
        refreshingLabel: String = "Refreshing…",
        onRefresh: @escaping @MainActor @Sendable () async -> Void,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.isRefreshing = isRefreshing
        self.refreshingLabel = refreshingLabel
        self.onRefresh = onRefresh
        self.content = content
    }

    public var body: some View {
        ScrollView {
            VStack(spacing: 0) {
                if isRefreshing {
                    HStack(spacing: theme.space.s3) {
                        HSpinner(size: .sm, color: theme.color.textSecondary)
                        Text(refreshingLabel)
                            .hanaText(theme.typography.caption)
                            .foregroundStyle(theme.color.textSecondary)
                    }
                    .padding(.vertical, theme.space.s4)
                }
                content()
            }
        }
        .refreshable {
            HanaHaptics.light()
            await onRefresh()
        }
    }
}
