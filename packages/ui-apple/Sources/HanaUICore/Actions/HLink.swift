import SwiftUI
import HanaUITokens
import HanaUIIcons

public enum HLinkVariant: String, CaseIterable, Sendable, Hashable {
    case underline
    case quiet
}

/// Inline or standalone semantic link supporting URL opening or custom action.
public struct HLink: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.openURL) private var openURL

    private let title: String
    private let destination: URL?
    private let variant: HLinkVariant
    private let external: Bool
    private let action: (() -> Void)?

    @State private var isHovered = false

    public init(
        _ title: String,
        destination: URL,
        variant: HLinkVariant = .underline,
        external: Bool = false
    ) {
        self.title = title
        self.destination = destination
        self.variant = variant
        self.external = external
        self.action = nil
    }

    public init(
        _ title: String,
        variant: HLinkVariant = .underline,
        external: Bool = false,
        action: @escaping () -> Void
    ) {
        self.title = title
        self.destination = nil
        self.variant = variant
        self.external = external
        self.action = action
    }

    public var body: some View {
        Button {
            if let action {
                action()
            } else if let destination {
                openURL(destination)
            }
        } label: {
            HStack(spacing: theme.space.s2) {
                Text(title)
                    .hanaText(theme.typography.body)
                    .underline(variant == .underline || isHovered, color: theme.color.accentText)
                if external {
                    HIcon(.externalLink, size: .custom(13), color: theme.color.accentText)
                }
            }
            .foregroundStyle(isHovered ? theme.color.textPrimary : theme.color.accentText)
        }
        .buttonStyle(.plain)
        .onHover { isHovered = $0 }
        .accessibilityAddTraits(.isLink)
    }
}
