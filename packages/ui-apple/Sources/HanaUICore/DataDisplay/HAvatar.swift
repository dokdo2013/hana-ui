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

/// Picks one of the 8 avatar tones (1...8) for an initials avatar.
/// Same hash as the web Avatar: for each UTF-16 code unit of the trimmed name,
/// h = (h * 31 + c) mod 2^32 starting at 0, then tone = h % 8 + 1.
public func hanaAvatarTone(_ name: String) -> Int {
    var h: UInt32 = 0
    for unit in name.trimmingCharacters(in: .whitespacesAndNewlines).utf16 {
        h = h &* 31 &+ UInt32(unit)
    }
    return Int(h % 8) + 1
}

public extension HanaColorScheme {
    /// Background color of avatar tone `tone` (1...8, wraps around).
    func avatarToneBackground(_ tone: Int) -> Color {
        switch ((tone - 1) % 8 + 8) % 8 + 1 {
        case 1: avatar1Bg
        case 2: avatar2Bg
        case 3: avatar3Bg
        case 4: avatar4Bg
        case 5: avatar5Bg
        case 6: avatar6Bg
        case 7: avatar7Bg
        default: avatar8Bg
        }
    }

    /// Initials (foreground) color of avatar tone `tone` (1...8, wraps around).
    func avatarToneForeground(_ tone: Int) -> Color {
        switch ((tone - 1) % 8 + 8) % 8 + 1 {
        case 1: avatar1Fg
        case 2: avatar2Fg
        case 3: avatar3Fg
        case 4: avatar4Fg
        case 5: avatar5Fg
        case 6: avatar6Fg
        case 7: avatar7Fg
        default: avatar8Fg
        }
    }
}

/// User or entity avatar with remote image, initials fallback, and optional status indicator.
/// Without an image, initials are painted with a name-hashed avatar tone unless `tone` is set
/// to a non-neutral value or `colorful` is false.
public struct HAvatar: View {
    @Environment(\.hanaTheme) private var theme

    private let url: URL?
    private let name: String?
    private let fallbackIcon: HIconName
    private let size: HAvatarSize
    private let status: HAvatarStatus?
    private let tone: HTone
    private let colorful: Bool

    public init(
        url: URL? = nil,
        name: String? = nil,
        fallbackIcon: HIconName = .user,
        size: HAvatarSize = .md,
        status: HAvatarStatus? = nil,
        tone: HTone = .neutral,
        colorful: Bool = true
    ) {
        self.url = url
        self.name = name
        self.fallbackIcon = fallbackIcon
        self.size = size
        self.status = status
        self.tone = tone
        self.colorful = colorful
    }

    /// Name-hashed tone for the initials fallback, or nil when the semantic tone applies.
    private var initialsTone: Int? {
        guard colorful, tone == .neutral, initials != nil, let name else { return nil }
        return hanaAvatarTone(name)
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
            Circle().fill(initialsTone.map { theme.color.avatarToneBackground($0) } ?? theme.color.toneSubtleBackground(tone))
            if let initials {
                Text(initials)
                    .hanaText(textStyle)
                    .fontWeight(.semibold)
                    .foregroundStyle(initialsTone.map { theme.color.avatarToneForeground($0) } ?? theme.color.toneForeground(tone))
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
