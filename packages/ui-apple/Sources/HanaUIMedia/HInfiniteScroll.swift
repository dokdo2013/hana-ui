import SwiftUI
import HanaUITokens
import HanaUICore

/// Explicit load-more pagination footer with loading, error+retry, and end states.
public struct HLoadMore: View {
    @Environment(\.hanaTheme) private var theme

    private let hasMore: Bool
    private let loading: Bool
    private let errorMessage: String?
    private let moreLabel: String
    private let loadingLabel: String
    private let retryLabel: String
    private let endLabel: String?
    private let onLoadMore: () -> Void
    private let onRetry: (() -> Void)?

    public init(
        hasMore: Bool,
        loading: Bool = false,
        errorMessage: String? = nil,
        moreLabel: String = "Load more",
        loadingLabel: String = "Loading…",
        retryLabel: String = "Retry",
        endLabel: String? = nil,
        onLoadMore: @escaping () -> Void,
        onRetry: (() -> Void)? = nil
    ) {
        self.hasMore = hasMore
        self.loading = loading
        self.errorMessage = errorMessage
        self.moreLabel = moreLabel
        self.loadingLabel = loadingLabel
        self.retryLabel = retryLabel
        self.endLabel = endLabel
        self.onLoadMore = onLoadMore
        self.onRetry = onRetry
    }

    public var body: some View {
        HStack {
            Spacer()
            if let errorMessage {
                HStack(spacing: theme.space.s4) {
                    Text(errorMessage)
                        .hanaText(theme.typography.callout)
                        .foregroundStyle(theme.color.dangerText)
                    HButton(retryLabel, variant: .secondary, size: .sm) {
                        (onRetry ?? onLoadMore)()
                    }
                }
            } else if loading {
                HStack(spacing: theme.space.s3) {
                    HSpinner(size: .sm)
                    Text(loadingLabel)
                        .hanaText(theme.typography.callout)
                        .foregroundStyle(theme.color.textSecondary)
                }
            } else if hasMore {
                HButton(moreLabel, variant: .secondary, size: .sm, action: onLoadMore)
            } else if let endLabel {
                Text(endLabel)
                    .hanaText(theme.typography.caption)
                    .foregroundStyle(theme.color.textTertiary)
            }
            Spacer()
        }
        .padding(.vertical, theme.space.s5)
    }
}

/// Sentinel-triggered infinite scroll footer that automatically requests the next page on appear.
public struct HInfiniteScroll: View {
    @Environment(\.hanaTheme) private var theme

    private let hasMore: Bool
    private let loading: Bool
    private let errorMessage: String?
    private let loadingLabel: String
    private let retryLabel: String
    private let endLabel: String?
    private let onLoadMore: () -> Void
    private let onRetry: (() -> Void)?

    public init(
        hasMore: Bool,
        loading: Bool = false,
        errorMessage: String? = nil,
        loadingLabel: String = "Loading…",
        retryLabel: String = "Retry",
        endLabel: String? = nil,
        onLoadMore: @escaping () -> Void,
        onRetry: (() -> Void)? = nil
    ) {
        self.hasMore = hasMore
        self.loading = loading
        self.errorMessage = errorMessage
        self.loadingLabel = loadingLabel
        self.retryLabel = retryLabel
        self.endLabel = endLabel
        self.onLoadMore = onLoadMore
        self.onRetry = onRetry
    }

    public var body: some View {
        VStack(spacing: 0) {
            if hasMore && !loading && errorMessage == nil {
                Color.clear
                    .frame(height: 1)
                    .onAppear {
                        onLoadMore()
                    }
            }

            HLoadMore(
                hasMore: false,
                loading: loading,
                errorMessage: errorMessage,
                loadingLabel: loadingLabel,
                retryLabel: retryLabel,
                endLabel: hasMore ? nil : endLabel,
                onLoadMore: onLoadMore,
                onRetry: onRetry
            )
        }
    }
}
