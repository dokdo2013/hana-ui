import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

public enum HMediaAspectRatio: Sendable, Hashable {
    case landscape16x9
    case standard4x3
    case square
    case portrait3x4
    case custom(CGFloat)

    public var ratio: CGFloat {
        switch self {
        case .landscape16x9: 16.0 / 9.0
        case .standard4x3: 4.0 / 3.0
        case .square: 1.0
        case .portrait3x4: 3.0 / 4.0
        case .custom(let value): max(0.1, value)
        }
    }
}

/// Media thumbnail with aspect ratio, loading skeleton, fallback, duration pill, badge, and progress bar using onMedia tokens.
public struct HMediaThumbnail: View {
    @Environment(\.hanaTheme) private var theme

    private let url: URL?
    private let aspectRatio: HMediaAspectRatio
    private let cornerRadius: CGFloat?
    private let duration: String?
    private let badge: String?
    private let progress: Double?
    private let fallbackIcon: HIconName
    private let accessibilityLabelText: String?

    public init(
        url: URL? = nil,
        aspectRatio: HMediaAspectRatio = .landscape16x9,
        cornerRadius: CGFloat? = nil,
        duration: String? = nil,
        badge: String? = nil,
        progress: Double? = nil,
        fallbackIcon: HIconName = .image,
        accessibilityLabel: String? = nil
    ) {
        self.url = url
        self.aspectRatio = aspectRatio
        self.cornerRadius = cornerRadius
        self.duration = duration
        self.badge = badge
        self.progress = progress
        self.fallbackIcon = fallbackIcon
        self.accessibilityLabelText = accessibilityLabel
    }

    public var body: some View {
        let radius = cornerRadius ?? theme.radius.md
        let shape = RoundedRectangle(cornerRadius: radius, style: .continuous)

        ZStack {
            theme.color.surfaceSecondary

            if let url {
                AsyncImage(url: url) { phase in
                    switch phase {
                    case .empty:
                        HSkeleton(shape: .rect, cornerRadius: 0)
                    case .success(let image):
                        image
                            .resizable()
                            .scaledToFill()
                    case .failure:
                        fallbackView
                    @unknown default:
                        fallbackView
                    }
                }
            } else {
                fallbackView
            }
        }
        .aspectRatio(aspectRatio.ratio, contentMode: .fit)
        .clipped()
        .overlay(alignment: .topLeading) {
            if let badge {
                HTag(badge, variant: .overlay, size: .sm)
                    .padding(theme.space.s3)
            }
        }
        .overlay(alignment: .bottomTrailing) {
            if let duration {
                Text(duration)
                    .hanaText(theme.typography.caption2, tabular: true)
                    .fontWeight(.semibold)
                    .foregroundStyle(theme.color.textOnMedia)
                    .padding(.horizontal, theme.space.s3)
                    .padding(.vertical, theme.space.s1)
                    .background(theme.color.surfaceOnMedia, in: RoundedRectangle(cornerRadius: theme.radius.xs, style: .continuous))
                    .padding(theme.space.s3)
            }
        }
        .overlay(alignment: .bottom) {
            if let progress {
                let clamped = min(1, max(0, progress))
                GeometryReader { geo in
                    ZStack(alignment: .leading) {
                        Rectangle().fill(theme.color.mediaScrim)
                        Rectangle()
                            .fill(theme.color.accent)
                            .frame(width: geo.size.width * clamped)
                    }
                }
                .frame(height: 3)
            }
        }
        .clipShape(shape)
        .overlay(shape.stroke(theme.color.border, lineWidth: theme.border.thin))
        .accessibilityLabel(accessibilityLabelText ?? "Media thumbnail")
    }

    private var fallbackView: some View {
        ZStack {
            theme.color.surfaceSecondary
            HIcon(fallbackIcon, size: .lg, color: theme.color.textTertiary)
        }
    }
}
