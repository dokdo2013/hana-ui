import SwiftUI
import HanaUITokens

/// Native multiplatform window toolbar modifier supporting unified macOS titlebar/subtitle and Liquid Glass chrome.
public struct HWindowToolbar<Leading: View, Principal: View, Trailing: View>: ViewModifier {
    private let title: String?
    private let subtitle: String?
    private let leading: () -> Leading
    private let principal: () -> Principal
    private let trailing: () -> Trailing

    public init(
        title: String? = nil,
        subtitle: String? = nil,
        @ViewBuilder leading: @escaping () -> Leading,
        @ViewBuilder principal: @escaping () -> Principal,
        @ViewBuilder trailing: @escaping () -> Trailing
    ) {
        self.title = title
        self.subtitle = subtitle
        self.leading = leading
        self.principal = principal
        self.trailing = trailing
    }

    @ViewBuilder
    public func body(content: Content) -> some View {
        let withToolbar = content.toolbar {
            if Leading.self != EmptyView.self {
                ToolbarItem(placement: .navigation) {
                    leading()
                }
            }
            if Principal.self != EmptyView.self {
                ToolbarItem(placement: .principal) {
                    principal()
                }
            }
            if Trailing.self != EmptyView.self {
                ToolbarItem(placement: .primaryAction) {
                    trailing()
                }
            }
        }

        #if os(macOS)
        if let title, let subtitle {
            withToolbar
                .navigationTitle(title)
                .navigationSubtitle(subtitle)
        } else if let title {
            withToolbar.navigationTitle(title)
        } else if let subtitle {
            withToolbar.navigationSubtitle(subtitle)
        } else {
            withToolbar
        }
        #else
        if let title {
            withToolbar.navigationTitle(title)
        } else {
            withToolbar
        }
        #endif
    }
}

public extension HWindowToolbar where Leading == EmptyView, Principal == EmptyView {
    init(
        title: String? = nil,
        subtitle: String? = nil,
        @ViewBuilder trailing: @escaping () -> Trailing
    ) {
        self.init(
            title: title,
            subtitle: subtitle,
            leading: { EmptyView() },
            principal: { EmptyView() },
            trailing: trailing
        )
    }
}

public extension HWindowToolbar where Principal == EmptyView {
    init(
        title: String? = nil,
        subtitle: String? = nil,
        @ViewBuilder leading: @escaping () -> Leading,
        @ViewBuilder trailing: @escaping () -> Trailing
    ) {
        self.init(
            title: title,
            subtitle: subtitle,
            leading: leading,
            principal: { EmptyView() },
            trailing: trailing
        )
    }
}

public extension HWindowToolbar where Leading == EmptyView, Principal == EmptyView, Trailing == EmptyView {
    init(title: String? = nil, subtitle: String? = nil) {
        self.init(
            title: title,
            subtitle: subtitle,
            leading: { EmptyView() },
            principal: { EmptyView() },
            trailing: { EmptyView() }
        )
    }
}

public extension View {
    /// Attaches a native SwiftUI window toolbar with optional title, macOS subtitle, and leading/principal/trailing slots.
    func hanaWindowToolbar<Leading: View, Principal: View, Trailing: View>(
        title: String? = nil,
        subtitle: String? = nil,
        @ViewBuilder leading: @escaping () -> Leading,
        @ViewBuilder principal: @escaping () -> Principal,
        @ViewBuilder trailing: @escaping () -> Trailing
    ) -> some View {
        modifier(HWindowToolbar(title: title, subtitle: subtitle, leading: leading, principal: principal, trailing: trailing))
    }

    /// Attaches a native SwiftUI window toolbar with leading and trailing slots.
    func hanaWindowToolbar<Leading: View, Trailing: View>(
        title: String? = nil,
        subtitle: String? = nil,
        @ViewBuilder leading: @escaping () -> Leading,
        @ViewBuilder trailing: @escaping () -> Trailing
    ) -> some View {
        modifier(HWindowToolbar(title: title, subtitle: subtitle, leading: leading, trailing: trailing))
    }

    /// Attaches a native SwiftUI window toolbar with a trailing primary-action slot.
    func hanaWindowToolbar<Trailing: View>(
        title: String? = nil,
        subtitle: String? = nil,
        @ViewBuilder trailing: @escaping () -> Trailing
    ) -> some View {
        modifier(HWindowToolbar(title: title, subtitle: subtitle, trailing: trailing))
    }

    /// Attaches a native SwiftUI window toolbar with title and optional macOS subtitle only.
    func hanaWindowToolbar(
        title: String? = nil,
        subtitle: String? = nil
    ) -> some View {
        modifier(HWindowToolbar<EmptyView, EmptyView, EmptyView>(title: title, subtitle: subtitle))
    }
}
