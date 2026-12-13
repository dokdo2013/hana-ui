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

    private static func rgbTuple(_ hex: UInt32) -> (Double, Double, Double) {
        (
            Double((hex >> 16) & 0xFF) / 255,
            Double((hex >> 8) & 0xFF) / 255,
            Double(hex & 0xFF) / 255
        )
    }

    private static func mixTuple(
        _ c1: (Double, Double, Double),
        _ c2: (Double, Double, Double),
        _ t: Double
    ) -> (Double, Double, Double) {
        (
            c1.0 + (c2.0 - c1.0) * t,
            c1.1 + (c2.1 - c1.1) * t,
            c1.2 + (c2.2 - c1.2) * t
        )
    }

    private static func color(from rgb: (Double, Double, Double)) -> Color {
        Color(.sRGB, red: rgb.0, green: rgb.1, blue: rgb.2, opacity: 1)
    }

    /// WCAG 2.1 relative luminance for normalized sRGB channels in [0, 1].
    public static func relativeLuminance(r: Double, g: Double, b: Double) -> Double {
        func lin(_ c: Double) -> Double {
            c <= 0.04045 ? c / 12.92 : pow((c + 0.055) / 1.055, 2.4)
        }
        return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
    }

    /// WCAG 2.1 relative luminance for a 24-bit RGB hex value.
    public static func relativeLuminance(rgb hex: UInt32) -> Double {
        let (r, g, b) = rgbTuple(hex)
        return relativeLuminance(r: r, g: g, b: b)
    }

    /// WCAG 2.1 contrast ratio between two normalized sRGB colors (range 1...21).
    public static func contrastRatio(
        _ c1: (Double, Double, Double),
        _ c2: (Double, Double, Double)
    ) -> Double {
        let l1 = relativeLuminance(r: c1.0, g: c1.1, b: c1.2)
        let l2 = relativeLuminance(r: c2.0, g: c2.1, b: c2.2)
        let lighter = max(l1, l2)
        let darker = min(l1, l2)
        return (lighter + 0.05) / (darker + 0.05)
    }

    /// WCAG 2.1 contrast ratio between two 24-bit RGB hex values (range 1...21).
    public static func contrastRatio(_ hex1: UInt32, _ hex2: UInt32) -> Double {
        contrastRatio(rgbTuple(hex1), rgbTuple(hex2))
    }

    /// Selects the accessible foreground hex (gray12 0x1C1917 vs gray0 0xFFFFFF) maximizing
    /// the worst-case WCAG 2.1 contrast ratio across base, hover, and pressed accent states.
    public static func accessibleForegroundHex(for hex: UInt32, isDark: Bool) -> UInt32 {
        let base = rgbTuple(hex)
        let hover = isDark ? mixTuple(base, (1, 1, 1), 0.12) : mixTuple(base, (0, 0, 0), 0.08)
        let pressed = isDark ? mixTuple(base, (0, 0, 0), 0.12) : mixTuple(base, (0, 0, 0), 0.16)

        let lightFgHex: UInt32 = 0xFFFFFF
        let darkFgHex: UInt32 = 0x1C1917
        let lightFg = rgbTuple(lightFgHex)
        let darkFg = rgbTuple(darkFgHex)

        let minLight = min(
            contrastRatio(base, lightFg),
            min(contrastRatio(hover, lightFg), contrastRatio(pressed, lightFg))
        )
        let minDark = min(
            contrastRatio(base, darkFg),
            min(contrastRatio(hover, darkFg), contrastRatio(pressed, darkFg))
        )
        return minDark >= minLight ? darkFgHex : lightFgHex
    }

    private static func ensureContrast(
        _ color: (Double, Double, Double),
        against fg: (Double, Double, Double),
        isLightText: Bool,
        minContrast: Double = 4.505
    ) -> (Double, Double, Double) {
        if contrastRatio(color, fg) >= minContrast {
            return color
        }
        let target: (Double, Double, Double) = isLightText ? (0, 0, 0) : (1, 1, 1)
        var lo = 0.0
        var hi = 1.0
        for _ in 0..<24 {
            let mid = (lo + hi) * 0.5
            let candidate = mixTuple(color, target, mid)
            if contrastRatio(candidate, fg) >= minContrast {
                hi = mid
            } else {
                lo = mid
            }
        }
        return mixTuple(color, target, hi)
    }

    static func resolvedStateRGBs(
        for hex: UInt32,
        isDark: Bool,
        textOnAccentHex: UInt32? = nil
    ) -> (
        accent: (Double, Double, Double),
        hover: (Double, Double, Double),
        pressed: (Double, Double, Double),
        textOnAccentHex: UInt32
    ) {
        let base = rgbTuple(hex)
        let rawHover = isDark ? mixTuple(base, (1, 1, 1), 0.12) : mixTuple(base, (0, 0, 0), 0.08)
        let rawPressed = isDark ? mixTuple(base, (0, 0, 0), 0.12) : mixTuple(base, (0, 0, 0), 0.16)

        if let customFg = textOnAccentHex {
            return (base, rawHover, rawPressed, customFg)
        }

        let fgHex = accessibleForegroundHex(for: hex, isDark: isDark)
        let fgRGB = rgbTuple(fgHex)
        let isLightText = fgHex == 0xFFFFFF
        return (
            ensureContrast(base, against: fgRGB, isLightText: isLightText),
            ensureContrast(rawHover, against: fgRGB, isLightText: isLightText),
            ensureContrast(rawPressed, against: fgRGB, isLightText: isLightText),
            fgHex
        )
    }

    func apply(to base: HanaColorScheme) -> HanaColorScheme {
        let rgb = Self.rgbTuple(hex)
        let resolved = Self.resolvedStateRGBs(for: hex, isDark: base.isDark, textOnAccentHex: textOnAccentHex)

        let fg: Color = if textOnAccentHex != nil {
            Color(hanaRGB: resolved.textOnAccentHex)
        } else {
            resolved.textOnAccentHex == 0x1C1917 ? HanaPrimitives.gray12 : HanaPrimitives.gray0
        }

        var scheme = base
        let accentColor = Self.color(from: resolved.accent)
        scheme.accent = accentColor
        scheme.accentHover = Self.color(from: resolved.hover)
        scheme.accentPressed = Self.color(from: resolved.pressed)
        scheme.textOnAccent = fg
        if base.isDark {
            let darkBg = Self.rgbTuple(0x2E2B29)
            var accentTextRGB = Self.mixTuple(rgb, (1, 1, 1), 0.15)
            for t in [0.15, 0.30, 0.45, 0.60, 0.75, 0.90] {
                let candidate = Self.mixTuple(rgb, (1, 1, 1), t)
                accentTextRGB = candidate
                if Self.contrastRatio(candidate, darkBg) >= 4.5 { break }
            }
            scheme.accentText = Self.color(from: accentTextRGB)
            scheme.accentSubtle = Color(.sRGB, red: rgb.0, green: rgb.1, blue: rgb.2, opacity: 0.22)
            scheme.accentSubtleText = Self.color(from: Self.mixTuple(rgb, (1, 1, 1), 0.45))
            scheme.focusRing = accentColor
        } else {
            let lightBg = Self.rgbTuple(0xF5F4F2)
            if Self.contrastRatio(rgb, lightBg) >= 4.5 {
                scheme.accentText = accentColor
            } else {
                var darkened = Self.mixTuple(rgb, (0, 0, 0), 0.42)
                for t in [0.42, 0.52, 0.62, 0.72, 0.85, 1.0] {
                    let candidate = Self.mixTuple(rgb, (0, 0, 0), t)
                    darkened = candidate
                    if Self.contrastRatio(candidate, lightBg) >= 4.5 { break }
                }
                scheme.accentText = Self.color(from: darkened)
            }
            scheme.accentSubtle = Color(.sRGB, red: rgb.0, green: rgb.1, blue: rgb.2, opacity: 0.14)
            scheme.accentSubtleText = Self.color(from: Self.mixTuple(rgb, (0, 0, 0), 0.48))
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
