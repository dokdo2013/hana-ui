import SwiftUI
import HanaUITokens

public enum HDescriptionListLayout: String, CaseIterable, Sendable, Hashable {
    case horizontal
    case vertical
}

public struct HDescriptionItem: Identifiable, Sendable {
    public let id: String
    public let term: String
    public let detail: String
    public let tabular: Bool

    public init(id: String? = nil, term: String, detail: String, tabular: Bool = false) {
        self.id = id ?? term
        self.term = term
        self.detail = detail
        self.tabular = tabular
    }
}

/// Key-value specification / metadata list.
public struct HDescriptionList: View {
    @Environment(\.hanaTheme) private var theme

    private let items: [HDescriptionItem]
    private let layout: HDescriptionListLayout
    private let dividers: Bool

    public init(
        items: [HDescriptionItem],
        layout: HDescriptionListLayout = .horizontal,
        dividers: Bool = true
    ) {
        self.items = items
        self.layout = layout
        self.dividers = dividers
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            ForEach(Array(items.enumerated()), id: \.element.id) { index, item in
                Group {
                    switch layout {
                    case .horizontal:
                        HStack(alignment: .firstTextBaseline, spacing: theme.space.s5) {
                            Text(item.term)
                                .hanaText(theme.typography.callout)
                                .foregroundStyle(theme.color.textSecondary)
                                .frame(minWidth: 100, alignment: .leading)
                            Spacer(minLength: theme.space.s4)
                            Text(item.detail)
                                .hanaText(theme.typography.body, tabular: item.tabular)
                                .foregroundStyle(theme.color.textPrimary)
                                .multilineTextAlignment(.trailing)
                        }
                    case .vertical:
                        VStack(alignment: .leading, spacing: theme.space.s1) {
                            Text(item.term)
                                .hanaText(theme.typography.caption)
                                .foregroundStyle(theme.color.textSecondary)
                            Text(item.detail)
                                .hanaText(theme.typography.body, tabular: item.tabular)
                                .foregroundStyle(theme.color.textPrimary)
                        }
                    }
                }
                .padding(.vertical, theme.space.s4)
                .accessibilityElement(children: .combine)

                if dividers && index < items.count - 1 {
                    HDivider()
                }
            }
        }
    }
}
