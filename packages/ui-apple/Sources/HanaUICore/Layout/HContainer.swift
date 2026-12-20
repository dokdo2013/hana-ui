import SwiftUI
import HanaUITokens

/// Width step of HContainer: narrow 720 (lists, documents, chat, settings), wide 1120 (dashboards), full (maps, tables, workspaces).
public enum HContainerSize: String, CaseIterable, Sendable, Hashable {
    case narrow
    case wide
    case full
}

/// Padding of HContainer: page (gutter + top 16 / bottom 32), inline (gutter only), none.
public enum HContainerInset: String, CaseIterable, Sendable, Hashable {
    case page
    case inline
    case none
}

/// Page content frame. Centers content at one of three width steps and applies the shared page gutter
/// (pageGutterCompact in a compact horizontal size class, pageGutter in regular and on macOS), matching the web Container.
/// The width includes the gutters. Safe inside ScrollView: it does not read geometry.
public struct HContainer<Content: View>: View {
    @Environment(\.hanaTheme) private var theme
    #if os(iOS)
    @Environment(\.horizontalSizeClass) private var horizontalSizeClass
    #endif

    private let size: HContainerSize
    private let inset: HContainerInset
    private let content: Content

    public init(
        size: HContainerSize = .wide,
        inset: HContainerInset = .page,
        @ViewBuilder content: () -> Content
    ) {
        self.size = size
        self.inset = inset
        self.content = content()
    }

    private var maxWidth: CGFloat {
        switch size {
        case .narrow: return theme.layout.containerNarrow
        case .wide: return theme.layout.containerWide
        case .full: return .infinity
        }
    }

    private var gutter: CGFloat {
        if inset == .none { return 0 }
        #if os(iOS)
        return horizontalSizeClass == .regular ? theme.layout.pageGutter : theme.layout.pageGutterCompact
        #else
        return theme.layout.pageGutter
        #endif
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            content
        }
        .padding(.horizontal, gutter)
        .padding(.top, inset == .page ? theme.space.s6 : 0)
        .padding(.bottom, inset == .page ? theme.space.s9 : 0)
        .frame(maxWidth: maxWidth, alignment: .leading)
        .frame(maxWidth: .infinity, alignment: .top)
    }
}
