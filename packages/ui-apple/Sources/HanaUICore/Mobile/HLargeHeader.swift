import SwiftUI
import HanaUITokens

/// Standalone large header view with title, optional subtitle, and trailing toolbar slot.
/// For `NavigationStack` collapsing large titles, prefer `.hanaLargeHeader(_:subtitle:trailing:)`.
public struct HLargeHeader<Trailing: View>: View {
    @Environment(\.hanaTheme) private var theme

    private let title: String
    private let subtitle: String?
    private let trailing: () -> Trailing

    public init(
        _ title: String,
        subtitle: String? = nil,
        @ViewBuilder trailing: @escaping () -> Trailing
    ) {
        self.title = title
        self.subtitle = subtitle
        self.trailing = trailing
    }

    public var body: some View {
        HStack(alignment: .center, spacing: theme.space.s4) {
            VStack(alignment: .leading, spacing: theme.space.s1) {
                Text(title)
                    .hanaText(theme.typography.title1)
                    .foregroundStyle(theme.color.textPrimary)
                if let subtitle, !subtitle.isEmpty {
                    Text(subtitle)
                        .hanaText(theme.typography.callout)
                        .foregroundStyle(theme.color.textSecondary)
                }
            }
            Spacer(minLength: theme.space.s3)
            trailing()
        }
        .padding(.horizontal, theme.space.s5)
        .padding(.vertical, theme.space.s4)
    }
}

public extension HLargeHeader where Trailing == EmptyView {
    init(_ title: String, subtitle: String? = nil) {
        self.init(title, subtitle: subtitle) {
            EmptyView()
        }
    }
}

private struct HanaLargeHeaderModifier<Trailing: View>: ViewModifier {
    let title: String
    let subtitle: String?
    let trailing: () -> Trailing

    @ViewBuilder
    func body(content: Content) -> some View {
        let base = content
            .navigationTitle(title)
            #if os(iOS)
            .navigationBarTitleDisplayMode(.large)
            #endif
            .toolbar {
                ToolbarItem(placement: .automatic) {
                    trailing()
                }
            }

        #if os(macOS)
        if let subtitle, !subtitle.isEmpty {
            base.navigationSubtitle(subtitle)
        } else {
            base
        }
        #else
        base
        #endif
    }
}

public extension View {
    /// Applies native collapsing large navigation title and toolbar trailing actions (Liquid Glass nav bar on iOS 26+).
    func hanaLargeHeader<Trailing: View>(
        _ title: String,
        subtitle: String? = nil,
        @ViewBuilder trailing: @escaping () -> Trailing
    ) -> some View {
        modifier(HanaLargeHeaderModifier(title: title, subtitle: subtitle, trailing: trailing))
    }

    /// Applies native collapsing large navigation title without trailing toolbar items.
    func hanaLargeHeader(_ title: String, subtitle: String? = nil) -> some View {
        hanaLargeHeader(title, subtitle: subtitle) {
            EmptyView()
        }
    }
}
