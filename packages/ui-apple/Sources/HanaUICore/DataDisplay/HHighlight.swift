import SwiftUI
import HanaUITokens

/// Highlights matching query substrings inside a text string using Hana accent subtle tokens.
public struct HHighlight: View {
    @Environment(\.hanaTheme) private var theme

    private let text: String
    private let query: String
    private let style: HTextStyle
    private let caseSensitive: Bool

    public init(
        text: String,
        query: String,
        style: HTextStyle = .body,
        caseSensitive: Bool = false
    ) {
        self.text = text
        self.query = query
        self.style = style
        self.caseSensitive = caseSensitive
    }

    private var attributed: AttributedString {
        var result = AttributedString(text)
        let trimmed = query.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return result }

        let options: String.CompareOptions = caseSensitive ? [] : [.caseInsensitive, .diacriticInsensitive]
        var searchStart = text.startIndex
        while searchStart < text.endIndex,
              let range = text.range(of: trimmed, options: options, range: searchStart..<text.endIndex) {
            if let attrRange = Range(range, in: result) {
                result[attrRange].backgroundColor = theme.color.accentSubtle
                result[attrRange].foregroundColor = theme.color.accentSubtleText
            }
            searchStart = range.upperBound
        }
        return result
    }

    public var body: some View {
        Text(attributed)
            .hanaText(style.resolve(in: theme.typography))
            .foregroundStyle(theme.color.textPrimary)
    }
}
