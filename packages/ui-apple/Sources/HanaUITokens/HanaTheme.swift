import SwiftUI
#if canImport(UIKit)
import UIKit
#elseif canImport(AppKit)
import AppKit
#endif

/// Appearance mode for HanaThemeProvider.
public enum HanaAppearance: String, CaseIterable, Sendable, Hashable {
    case system
    case light
    case dark
}

/// Shared control size scale across Web, Android (Compose), and Apple (iOS/macOS).
public enum HanaControlSize: String, CaseIterable, Sendable, Hashable {
    case xs
    case sm
    case md
    case lg

    public var height: CGFloat {
        switch self {
        case .xs: 28
        case .sm: HanaSize.standard.controlSm
        case .md: HanaSize.standard.controlMd
        case .lg: HanaSize.standard.controlLg
        }
    }

    public var horizontalPadding: CGFloat {
        switch self {
        case .xs: 10
        case .sm: 12
        case .md: 16
        case .lg: 20
        }
    }

    public var cornerRadius: CGFloat {
        switch self {
        case .xs: HanaRadius.standard.xs
        case .sm: HanaRadius.standard.sm
        case .md: HanaRadius.standard.md
        case .lg: HanaRadius.standard.lg
        }
    }

    public var iconSize: CGFloat {
        switch self {
        case .xs: 14
        case .sm: HanaSize.standard.iconSm
        case .md: 18
        case .lg: HanaSize.standard.iconMd
        }
    }

    public var textStyle: HanaTextStyle {
        switch self {
        case .xs: HanaTypography.standard.caption
        case .sm: HanaTypography.standard.callout
        case .md: HanaTypography.standard.label
        case .lg: HanaTypography.standard.bodyLg
        }
    }

    /// Platform-adapted default control size:
    /// macOS uses sm (32pt) for desktop density; iOS/iPadOS uses md (40pt).
    public static var platformDefault: HanaControlSize {
        #if os(macOS)
        return .sm
        #else
        return .md
        #endif
    }
}

/// Custom product accent override. Computes hover, pressed, subtle, and accessible foreground automatically.
public struct HanaAccent: Sendable, Equatable {
    public let hex: UInt32
    public let textOnAccentHex: UInt32?

    public init(hex: UInt32, textOnAccentHex: UInt32? = nil) {
        self.hex = hex
        self.textOnAccentHex = textOnAccentHex
    }

    func apply(to base: HanaColorScheme) -> HanaColorScheme {
        let r = Double((hex >> 16) & 0xFF) / 255
        let g = Double((hex >> 8) & 0xFF) / 255
        let b = Double(hex & 0xFF) / 255
        func lin(_ c: Double) -> Double { c <= 0.03928 ? c / 12.92 : pow((c + 0.055) / 1.055, 2.4) }
        let lum = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)

        func mix(_ c1: (Double, Double, Double), _ c2: (Double, Double, Double), _ t: Double) -> Color {
            Color(.sRGB, red: c1.0 + (c2.0 - c1.0) * t, green: c1.1 + (c2.1 - c1.1) * t, blue: c1.2 + (c2.2 - c1.2) * t, opacity: 1)
        }

        let fg: Color
        if let customFg = textOnAccentHex {
            fg = Color(hanaRGB: customFg)
        } else {
            fg = lum > 0.36 ? HanaPrimitives.gray12 : HanaPrimitives.gray0
        }

        var scheme = base
        let accentColor = Color(hanaRGB: hex)
        scheme.accent = accentColor
        scheme.textOnAccent = fg
        if base.isDark {
            scheme.accentHover = mix((r, g, b), (1, 1, 1), 0.12)
            scheme.accentPressed = mix((r, g, b), (0, 0, 0), 0.12)
            scheme.accentText = mix((r, g, b), (1, 1, 1), 0.15)
            scheme.accentSubtle = Color(.sRGB, red: r, green: g, blue: b, opacity: 0.22)
            scheme.accentSubtleText = mix((r, g, b), (1, 1, 1), 0.45)
            scheme.focusRing = accentColor
        } else {
            scheme.accentHover = mix((r, g, b), (0, 0, 0), 0.08)
            scheme.accentPressed = mix((r, g, b), (0, 0, 0), 0.16)
            scheme.accentText = lum > 0.36 ? mix((r, g, b), (0, 0, 0), 0.42) : accentColor
            scheme.accentSubtle = Color(.sRGB, red: r, green: g, blue: b, opacity: 0.14)
            scheme.accentSubtleText = mix((r, g, b), (0, 0, 0), 0.48)
        }
        return scheme
    }
}

/// Complete Hana UI theme container propagated through SwiftUI Environment.
public struct HanaTheme: Sendable, Equatable {
    public let color: HanaColorScheme
    public let shadow: HanaShadowScheme
    public let space: HanaSpace
    public let radius: HanaRadius
    public let border: HanaBorder
    public let size: HanaSize
    public let typography: HanaTypography
    public let motion: HanaMotion
    public let zIndex: HanaZIndex
    public let layout: HanaLayout
    public let defaultControlSize: HanaControlSize

    public var isDark: Bool { color.isDark }

    public init(
        color: HanaColorScheme = .light,
        shadow: HanaShadowScheme? = nil,
        space: HanaSpace = .standard,
        radius: HanaRadius = .standard,
        border: HanaBorder = .standard,
        size: HanaSize = .standard,
        typography: HanaTypography = .standard,
        motion: HanaMotion = .standard,
        zIndex: HanaZIndex = .standard,
        layout: HanaLayout = .standard,
        defaultControlSize: HanaControlSize = .platformDefault
    ) {
        self.color = color
        self.shadow = shadow ?? (color.isDark ? .dark : .light)
        self.space = space
        self.radius = radius
        self.border = border
        self.size = size
        self.typography = typography
        self.motion = motion
        self.zIndex = zIndex
        self.layout = layout
        self.defaultControlSize = defaultControlSize
    }

    public static let light = HanaTheme(color: .light, shadow: .light)
    public static let dark = HanaTheme(color: .dark, shadow: .dark)

    public static func resolved(
        colorScheme: ColorScheme,
        appearance: HanaAppearance = .system,
        accent: HanaAccent? = nil,
        radiusScale: CGFloat = 1,
        defaultControlSize: HanaControlSize = .platformDefault
    ) -> HanaTheme {
        let dark: Bool = switch appearance {
        case .system: colorScheme == .dark
        case .light: false
        case .dark: true
        }
        let baseColors = dark ? HanaColorScheme.dark : HanaColorScheme.light
        let finalColors = accent?.apply(to: baseColors) ?? baseColors
        return HanaTheme(
            color: finalColors,
            shadow: dark ? .dark : .light,
            radius: radiusScale == 1 ? .standard : HanaRadius.standard.scaled(radiusScale),
            defaultControlSize: defaultControlSize
        )
    }

    // Static shorthands matching multi-platform.md conventions for non-theme-dependent scales
    public static let space = HanaSpace.standard
    public static let radius = HanaRadius.standard
    public static let border = HanaBorder.standard
    public static let size = HanaSize.standard
    public static let typography = HanaTypography.standard
    public static let motion = HanaMotion.standard
    public static let zIndex = HanaZIndex.standard
    public static let layout = HanaLayout.standard
}

private struct HanaThemeKey: EnvironmentKey {
    static let defaultValue: HanaTheme = .light
}

public extension EnvironmentValues {
    var hanaTheme: HanaTheme {
        get { self[HanaThemeKey.self] }
        set { self[HanaThemeKey.self] = newValue }
    }
}

/// Root or scoped theme provider that resolves Light/Dark, registers bundled fonts, and propagates HanaTheme.
public struct HanaThemeProvider<Content: View>: View {
    @Environment(\.colorScheme) private var systemColorScheme
    private let appearance: HanaAppearance
    private let accent: HanaAccent?
    private let radiusScale: CGFloat
    private let defaultControlSize: HanaControlSize
    private let content: () -> Content

    public init(
        appearance: HanaAppearance = .system,
        accent: HanaAccent? = nil,
        radiusScale: CGFloat = 1,
        defaultControlSize: HanaControlSize = .platformDefault,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.appearance = appearance
        self.accent = accent
        self.radiusScale = radiusScale
        self.defaultControlSize = defaultControlSize
        self.content = content
        HanaFonts.registerIfNeeded()
    }

    private var resolvedTheme: HanaTheme {
        HanaTheme.resolved(
            colorScheme: systemColorScheme,
            appearance: appearance,
            accent: accent,
            radiusScale: radiusScale,
            defaultControlSize: defaultControlSize
        )
    }

    public var body: some View {
        let theme = resolvedTheme
        content()
            .environment(\.hanaTheme, theme)
            .preferredColorScheme(appearance == .system ? nil : (appearance == .dark ? .dark : .light))
            .tint(theme.color.accent)
            .foregroundStyle(theme.color.textPrimary)
    }
}

public extension View {
    /// Applies a scoped HanaTheme (e.g. a dark preview panel inside a light screen).
    func hanaTheme(
        appearance: HanaAppearance = .system,
        accent: HanaAccent? = nil,
        radiusScale: CGFloat = 1,
        defaultControlSize: HanaControlSize = .platformDefault
    ) -> some View {
        HanaThemeProvider(
            appearance: appearance,
            accent: accent,
            radiusScale: radiusScale,
            defaultControlSize: defaultControlSize
        ) {
            self
        }
    }
}
