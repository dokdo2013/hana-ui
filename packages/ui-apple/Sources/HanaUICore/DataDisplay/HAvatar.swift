import SwiftUI
import HanaUITokens
import HanaUIIcons

public enum HAvatarSize: String, CaseIterable, Sendable, Hashable {
    case xs
    case sm
    case md
    case lg
    case xl

    public var diameter: CGFloat {
        switch self {
        case .xs: 24
        case .sm: 32
        case .md: 40
        case .lg: 52
        case .xl: 64
        }
    }

    public var statusDotSize: CGFloat {
        switch self {
        case .xs: 7
        case .sm: 8
        case .md: 10
        case .lg: 12
        case .xl: 14
        }
    }
}

public enum HAvatarStatus: String, CaseIterable, Sendable, Hashable {
    case online
    case busy
    case away
    case offline

    public var tone: HTone {
        switch self {
        case .online: .success
        case .busy: .danger
        case .away: .warning
        case .offline: .neutral
        }
    }
}

/// User or entity avatar with remote image, initials fallback, and optional status indicator.
public struct HAvatar: View {
    @Environment(\.hanaTheme) private var theme

    private let url: URL?
    private let name: String?
    private let fallbackIcon: HIconName
    private let size: HAvatarSize
    private let status: HAvatarStatus?
    private let tone: HTone

    public init(
        url: URL? = nil,
        name: String? = nil,
        fallbackIcon: HIconName = .user,
        size: HAvatarSize = .md,
        status: HAvatarStatus? = nil,
        tone: HTone = .neutral
    ) {
        self.url = url
        self.name = name
        self.fallbackIcon = fallbackIcon
        self.size = size
        self.status = status
        self.tone = tone
    }

    private var initials: String? {
        guard let name else { return nil }
        let parts = name.split(whereSeparator: { $0.isWhitespace })
        if parts.isEmpty { return nil }
        if parts.count == 1 {
            return String(parts[0].prefix(2)).uppercased()
        }
        let firstChar = parts.first?.first.map { String($0) } ?? ""
        let lastChar = parts.last?.first.map { String($0) } ?? ""
        return (firstChar + lastChar).uppercased()
    }

    private var textStyle: HanaTextStyle {
        switch size {
        case .xs: theme.typography.caption2
        case .sm: theme.typography.caption
        case .md: theme.typography.label
        case .lg: theme.typography.headline
        case .xl: theme.typography.title3
        }
    }

    public var body: some View {
        ZStack(alignment: .bottomTrailing) {
            Group {
                if let url {
                    AsyncImage(url: url) { phase in
                        switch phase {
                        case .success(let image):
                            image
                                .resizable()
                                .scaledToFill()
                        default:
                            fallbackView
                        }
                    }
                } else {
                    fallbackView
                }
            }
            .frame(width: size.diameter, height: size.diameter)
            .clipShape(Circle())
            .overlay(Circle().stroke(theme.color.border, lineWidth: theme.border.thin))

            if let status {
                Circle()
                    .fill(status == .offline ? theme.color.textTertiary : theme.color.toneSolid(status.tone))
                    .frame(width: size.statusDotSize, height: size.statusDotSize)
                    .overlay(Circle().stroke(theme.color.surface, lineWidth: 2))
            }
        }
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(name ?? "Avatar")
    }

    @ViewBuilder
    private var fallbackView: some View {
        ZStack {
            Circle().fill(theme.color.toneSubtleBackground(tone))
            if let initials {
                Text(initials)
                    .hanaText(textStyle)
                    .fontWeight(.semibold)
                    .foregroundStyle(theme.color.toneForeground(tone))
            } else {
                HIcon(
                    fallbackIcon,
                    size: .custom(size.diameter * 0.48),
                    color: theme.color.iconSecondary
                )
            }
        }
    }
}
