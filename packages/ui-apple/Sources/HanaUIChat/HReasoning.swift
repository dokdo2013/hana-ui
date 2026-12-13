import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

/// Collapsible reasoning / thinking disclosure supporting live streaming state and elapsed duration.
public struct HReasoning: View {
    @Environment(\.hanaTheme) private var theme

    private let content: String
    private let isStreaming: Bool
    private let durationSeconds: Int?
    private let defaultOpen: Bool

    public init(
        content: String,
        isStreaming: Bool = false,
        durationSeconds: Int? = nil,
        defaultOpen: Bool = false
    ) {
        self.content = content
        self.isStreaming = isStreaming
        self.durationSeconds = durationSeconds
        self.defaultOpen = defaultOpen
    }

    private var headerLabel: String {
        if isStreaming { return "Thinking…" }
        if let durationSeconds { return "Thought for \(durationSeconds)s" }
        return "Reasoning"
    }

    public var body: some View {
        HCollapsible(defaultOpen: defaultOpen || isStreaming) { isOpen in
            HStack(spacing: theme.space.s3) {
                if isStreaming {
                    HSpinner(size: .xs, color: theme.color.textSecondary)
                    HShimmer(headerLabel, active: true)
                } else {
                    HIcon(.lightbulb, size: .sm, color: theme.color.iconSecondary)
                    Text(headerLabel)
                        .hanaText(theme.typography.callout)
                        .fontWeight(.medium)
                        .foregroundStyle(theme.color.textSecondary)
                }
                HIcon(isOpen ? .chevronUp : .chevronDown, size: .custom(14), color: theme.color.textTertiary)
                Spacer()
            }
            .padding(.vertical, theme.space.s2)
        } content: {
            HStack(alignment: .top, spacing: theme.space.s4) {
                Rectangle()
                    .fill(theme.color.borderStrong)
                    .frame(width: 2)
                Text(content)
                    .hanaText(theme.typography.callout)
                    .foregroundStyle(theme.color.textSecondary)
                    .textSelection(.enabled)
                    .frame(maxWidth: .infinity, alignment: .leading)
            }
            .padding(.vertical, theme.space.s2)
            .padding(.leading, theme.space.s2)
        }
    }
}
