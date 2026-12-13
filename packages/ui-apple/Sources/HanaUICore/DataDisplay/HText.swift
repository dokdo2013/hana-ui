import SwiftUI
import HanaUITokens

public enum HTextStyle: String, CaseIterable, Sendable, Hashable {
    case display
    case title1
    case title2
    case title3
    case headline
    case bodyLg
    case body
    case label
    case callout
    case caption
    case caption2
    case code

    public func resolve(in typography: HanaTypography) -> HanaTextStyle {
        switch self {
        case .display: typography.display
        case .title1: typography.title1
        case .title2: typography.title2
        case .title3: typography.title3
        case .headline: typography.headline
        case .bodyLg: typography.bodyLg
        case .body: typography.body
        case .label: typography.label
        case .callout: typography.callout
        case .caption: typography.caption
        case .caption2: typography.caption2
        case .code: typography.code
        }
    }
}

public enum HTextTone: String, CaseIterable, Sendable, Hashable {
    case primary
    case secondary
    case tertiary
    case disabled
    case inverse
    case accent
    case success
    case warning
    case danger
    case info
    case violet
    case onMedia
    case onMediaSecondary

    public func resolve(in color: HanaColorScheme) -> Color {
        switch self {
        case .primary: color.textPrimary
        case .secondary: color.textSecondary
        case .tertiary: color.textTertiary
        case .disabled: color.textDisabled
        case .inverse: color.textInverse
        case .accent: color.accentText
        case .success: color.successText
        case .warning: color.warningText
        case .danger: color.dangerText
        case .info: color.infoText
        case .violet: color.violetText
        case .onMedia: color.textOnMedia
        case .onMediaSecondary: color.textOnMediaSecondary
        }
    }
}

/// Hana UI semantic typography component supporting all 12 styles, tones, and tabular digits.
public struct HText: View {
    @Environment(\.hanaTheme) private var theme

    private let content: String
    private let style: HTextStyle
    private let tone: HTextTone
    private let tabular: Bool
    private let lineLimit: Int?
    private let alignment: TextAlignment

    public init(
        _ content: String,
        style: HTextStyle = .body,
        tone: HTextTone = .primary,
        tabular: Bool = false,
        lineLimit: Int? = nil,
        alignment: TextAlignment = .leading
    ) {
        self.content = content
        self.style = style
        self.tone = tone
        self.tabular = tabular
        self.lineLimit = lineLimit
        self.alignment = alignment
    }

    public var body: some View {
        Text(content)
            .hanaText(style.resolve(in: theme.typography), tabular: tabular)
            .foregroundStyle(tone.resolve(in: theme.color))
            .lineLimit(lineLimit)
            .multilineTextAlignment(alignment)
    }
}
