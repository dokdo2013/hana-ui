import SwiftUI

/// Surface rendering preference for Hana chrome, overlays, and bars.
public enum HanaSurfaceStyle: String, CaseIterable, Sendable, Hashable {
    case solid
    case material
    case liquidGlass
    case adaptive
}

/// Semantic chrome role used by `HanaGlassPolicy` to resolve the concrete surface treatment.
public enum HanaChromeRole: String, Sendable {
    case bar
    case floating
    case overlay
    case card
}

/// Concrete resolved surface treatment after applying policy and accessibility preferences.
public enum HanaResolvedSurface: String, Sendable, Equatable {
    case solid
    case material
    case liquidGlass
}

/// Pure policy resolver mapping surface style, chrome role, and accessibility settings to a concrete surface.
public enum HanaGlassPolicy {
    public static func resolve(
        style: HanaSurfaceStyle,
        role: HanaChromeRole,
        reduceTransparency: Bool
    ) -> HanaResolvedSurface {
        if reduceTransparency {
            return .solid
        }
        if style == .solid {
            return .solid
        }
        if style == .adaptive && role == .card {
            return .solid
        }
        if style == .material {
            return .material
        }
        return .liquidGlass
    }
}

private struct HanaSurfaceStyleKey: EnvironmentKey {
    static let defaultValue: HanaSurfaceStyle = .adaptive
}

public extension EnvironmentValues {
    var hanaSurfaceStyle: HanaSurfaceStyle {
        get { self[HanaSurfaceStyleKey.self] }
        set { self[HanaSurfaceStyleKey.self] = newValue }
    }
}

#if compiler(>=6.2)
@available(iOS 26.0, macOS 26.0, *)
private func hanaResolvedGlass(tint: Color?, interactive: Bool) -> Glass {
    var glass: Glass = .regular
    if let tint {
        glass = glass.tint(tint)
    }
    if interactive {
        glass = glass.interactive()
    }
    return glass
}
#endif

private struct HanaChromeSurfaceModifier<S: InsettableShape>: ViewModifier {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaSurfaceStyle) private var surfaceStyle
    @Environment(\.accessibilityReduceTransparency) private var reduceTransparency

    let shape: S
    let role: HanaChromeRole
    let tint: Color?
    let interactive: Bool

    @ViewBuilder
    func body(content: Content) -> some View {
        let resolved = HanaGlassPolicy.resolve(
            style: surfaceStyle,
            role: role,
            reduceTransparency: reduceTransparency
        )

        switch resolved {
        case .solid:
            content
                .background(theme.color.surfaceOverlay, in: shape)
                .overlay(shape.stroke(theme.color.border.opacity(0.6), lineWidth: theme.border.thin))

        case .material:
            content
                .background(.ultraThinMaterial, in: shape)
                .overlay(shape.stroke(theme.color.border.opacity(0.6), lineWidth: theme.border.thin))

        case .liquidGlass:
            #if compiler(>=6.2)
            if #available(iOS 26.0, macOS 26.0, *) {
                content.glassEffect(hanaResolvedGlass(tint: tint, interactive: interactive), in: shape)
            } else {
                content
                    .background(.ultraThinMaterial, in: shape)
                    .overlay(shape.stroke(theme.color.border.opacity(0.6), lineWidth: theme.border.thin))
            }
            #else
            content
                .background(.ultraThinMaterial, in: shape)
                .overlay(shape.stroke(theme.color.border.opacity(0.6), lineWidth: theme.border.thin))
            #endif
        }
    }
}

public extension View {
    /// Sets the preferred `HanaSurfaceStyle` for descendant Hana chrome and overlays.
    func hanaSurfaceStyle(_ style: HanaSurfaceStyle) -> some View {
        environment(\.hanaSurfaceStyle, style)
    }

    /// Applies Hana's adaptive chrome surface (Liquid Glass on iOS/macOS 26+, Material/Solid fallback on older OS or Reduce Transparency).
    func hanaChromeSurface<S: InsettableShape>(
        in shape: S,
        role: HanaChromeRole = .floating,
        tint: Color? = nil,
        interactive: Bool = false
    ) -> some View {
        modifier(HanaChromeSurfaceModifier(shape: shape, role: role, tint: tint, interactive: interactive))
    }

    /// Convenience alias for `hanaChromeSurface(in:role:tint:interactive:)`.
    func hanaGlassSurface<S: InsettableShape>(
        in shape: S,
        role: HanaChromeRole = .floating,
        tint: Color? = nil,
        interactive: Bool = false
    ) -> some View {
        hanaChromeSurface(in: shape, role: role, tint: tint, interactive: interactive)
    }
}

/// Groups sibling glass elements into a shared `GlassEffectContainer` on iOS/macOS 26+, passing through on earlier OSes.
public struct HanaGlassContainer<Content: View>: View {
    private let spacing: CGFloat?
    private let content: () -> Content

    public init(spacing: CGFloat? = nil, @ViewBuilder content: @escaping () -> Content) {
        self.spacing = spacing
        self.content = content
    }

    public var body: some View {
        #if compiler(>=6.2)
        if #available(iOS 26.0, macOS 26.0, *) {
            GlassEffectContainer(spacing: spacing) {
                content()
            }
        } else {
            content()
        }
        #else
        content()
        #endif
    }
}
