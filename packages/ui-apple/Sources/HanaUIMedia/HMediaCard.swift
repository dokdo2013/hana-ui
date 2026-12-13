import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

/// Media item card combining HMediaThumbnail with title, description, meta, optional action, and press/long-press handlers.
public struct HMediaCard<ActionView: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let thumbnailURL: URL?
    private let aspectRatio: HMediaAspectRatio
    private let duration: String?
    private let badge: String?
    private let progress: Double?
    private let title: String
    private let description: String?
    private let meta: String?
    private let onTap: (() -> Void)?
    private let onLongPress: (() -> Void)?
    private let actionView: () -> ActionView

    public init(
        thumbnailURL: URL? = nil,
        aspectRatio: HMediaAspectRatio = .landscape16x9,
        duration: String? = nil,
        badge: String? = nil,
        progress: Double? = nil,
        title: String,
        description: String? = nil,
        meta: String? = nil,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil,
        @ViewBuilder action: @escaping () -> ActionView
    ) {
        self.thumbnailURL = thumbnailURL
        self.aspectRatio = aspectRatio
        self.duration = duration
        self.badge = badge
        self.progress = progress
        self.title = title
        self.description = description
        self.meta = meta
        self.onTap = onTap
        self.onLongPress = onLongPress
        self.actionView = action
    }

    public var body: some View {
        HCard(variant: .default, padding: .none, onTap: onTap, onLongPress: onLongPress) {
            VStack(alignment: .leading, spacing: 0) {
                HMediaThumbnail(
                    url: thumbnailURL,
                    aspectRatio: aspectRatio,
                    cornerRadius: 0,
                    duration: duration,
                    badge: badge,
                    progress: progress,
                    accessibilityLabel: title
                )

                HStack(alignment: .top, spacing: theme.space.s3) {
                    VStack(alignment: .leading, spacing: theme.space.s1) {
                        Text(title)
                            .hanaText(theme.typography.label)
                            .fontWeight(.semibold)
                            .foregroundStyle(theme.color.textPrimary)
                            .lineLimit(2)

                        if let description {
                            Text(description)
                                .hanaText(theme.typography.caption)
                                .foregroundStyle(theme.color.textSecondary)
                                .lineLimit(2)
                        }

                        if let meta {
                            Text(meta)
                                .hanaText(theme.typography.caption2)
                                .foregroundStyle(theme.color.textTertiary)
                                .lineLimit(1)
                        }
                    }
                    .frame(maxWidth: .infinity, alignment: .leading)

                    actionView()
                }
                .padding(theme.space.s4)
            }
        }
    }
}

public extension HMediaCard where ActionView == EmptyView {
    init(
        thumbnailURL: URL? = nil,
        aspectRatio: HMediaAspectRatio = .landscape16x9,
        duration: String? = nil,
        badge: String? = nil,
        progress: Double? = nil,
        title: String,
        description: String? = nil,
        meta: String? = nil,
        onTap: (() -> Void)? = nil,
        onLongPress: (() -> Void)? = nil
    ) {
        self.init(
            thumbnailURL: thumbnailURL,
            aspectRatio: aspectRatio,
            duration: duration,
            badge: badge,
            progress: progress,
            title: title,
            description: description,
            meta: meta,
            onTap: onTap,
            onLongPress: onLongPress,
            action: { EmptyView() }
        )
    }
}
