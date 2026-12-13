import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

public struct HSuggestionItem: Identifiable, Sendable, Hashable {
    public let id: String
    public let label: String
    public let prompt: String
    public let icon: HIconName?

    public init(id: String? = nil, label: String, prompt: String? = nil, icon: HIconName? = nil) {
        self.id = id ?? label
        self.label = label
        self.prompt = prompt ?? label
        self.icon = icon
    }
}

/// Flow or horizontally scrolling prompt suggestion chips.
public struct HSuggestions: View {
    @Environment(\.hanaTheme) private var theme

    private let items: [HSuggestionItem]
    private let wrap: Bool
    private let onSelect: (HSuggestionItem) -> Void

    public init(
        items: [HSuggestionItem],
        wrap: Bool = true,
        onSelect: @escaping (HSuggestionItem) -> Void
    ) {
        self.items = items
        self.wrap = wrap
        self.onSelect = onSelect
    }

    public var body: some View {
        Group {
            if wrap {
                HFlowLayout(spacing: theme.space.s3, lineSpacing: theme.space.s3) {
                    chips
                }
            } else {
                ScrollView(.horizontal, showsIndicators: false) {
                    HStack(spacing: theme.space.s3) {
                        chips
                    }
                }
            }
        }
    }

    @ViewBuilder
    private var chips: some View {
        ForEach(items) { item in
            HChip(item.label, icon: item.icon, size: .sm) {
                onSelect(item)
            }
        }
    }
}
