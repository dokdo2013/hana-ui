import SwiftUI
import HanaUITokens

/// Section heading with optional count/meta text and trailing action.
public struct HSectionTitle<Trailing: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let title: String
    private let meta: String?
    private let trailing: () -> Trailing

    public init(
        _ title: String,
        meta: String? = nil,
        @ViewBuilder trailing: @escaping () -> Trailing
    ) {
        self.title = title
        self.meta = meta
        self.trailing = trailing
    }

    public var body: some View {
        HStack(alignment: .firstTextBaseline, spacing: theme.space.s3) {
            Text(title)
                .hanaText(theme.typography.label)
                .fontWeight(.semibold)
                .foregroundStyle(theme.color.textPrimary)

            if let meta {
                Text(meta)
                    .hanaText(theme.typography.caption, tabular: true)
                    .foregroundStyle(theme.color.textTertiary)
            }

            Spacer(minLength: 0)
            trailing()
        }
        .accessibilityAddTraits(.isHeader)
    }
}

public extension HSectionTitle where Trailing == EmptyView {
    init(_ title: String, meta: String? = nil) {
        self.init(title, meta: meta, trailing: { EmptyView() })
    }
}
