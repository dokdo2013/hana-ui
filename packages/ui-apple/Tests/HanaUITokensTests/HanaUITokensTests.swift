import XCTest
import SwiftUI
import CoreText
@testable import HanaUITokens
@testable import HanaUIIcons
@testable import HanaUIBrandIcons

final class HanaUITokensTests: XCTestCase {
    func testThemeSchemesExist() {
        XCTAssertFalse(HanaColorScheme.light.isDark)
        XCTAssertTrue(HanaColorScheme.dark.isDark)
        XCTAssertEqual(HanaSpace.standard.s6, 16)
        XCTAssertEqual(HanaRadius.standard.md, 14)
        XCTAssertEqual(HanaSize.standard.controlMd, 40)
        XCTAssertEqual(HanaLayout.standard.compact, 600)
    }

    func testRadiusScaling() {
        let scaled = HanaRadius.standard.scaled(1.5)
        XCTAssertEqual(scaled.md, 21)
        XCTAssertEqual(scaled.full, 999)
    }

    func testCustomAccentOverridesScheme() {
        let accessible = HanaAccent(hex: 0x2563EB)
        let theme = HanaTheme.resolved(colorScheme: .light, appearance: .light, accent: accessible)
        XCTAssertEqual(theme.color.accent, Color(hanaRGB: 0x2563EB))
        XCTAssertEqual(theme.color.textOnAccent, HanaPrimitives.gray0)

        let explicit = HanaAccent(hex: 0x3182F6, textOnAccentHex: 0xFFFFFF)
        let explicitTheme = HanaTheme.resolved(colorScheme: .light, appearance: .light, accent: explicit)
        XCTAssertEqual(explicitTheme.color.accent, Color(hanaRGB: 0x3182F6))
        XCTAssertEqual(explicitTheme.color.textOnAccent, HanaPrimitives.gray0)

        let autoAdjusted = HanaAccent(hex: 0x3182F6)
        let autoTheme = HanaTheme.resolved(colorScheme: .light, appearance: .light, accent: autoAdjusted)
        XCTAssertEqual(autoTheme.color.textOnAccent, HanaPrimitives.gray0)
        let env = EnvironmentValues()
        let resolvedBg = autoTheme.color.accent.resolve(in: env)
        let resolvedFg = autoTheme.color.textOnAccent.resolve(in: env)
        let ratio = HanaAccent.contrastRatio(
            (Double(resolvedBg.red), Double(resolvedBg.green), Double(resolvedBg.blue)),
            (Double(resolvedFg.red), Double(resolvedFg.green), Double(resolvedFg.blue))
        )
        XCTAssertGreaterThanOrEqual(ratio, 4.5)
    }

    func testAccentWCAGContrastSelection() {
        let cases: [(hex: UInt32, expectedText: Color, expectedFgHex: UInt32)] = [
            (0x777777, HanaPrimitives.gray0, 0xFFFFFF),
            (0x999999, HanaPrimitives.gray12, 0x1C1917),
            (0x18181B, HanaPrimitives.gray0, 0xFFFFFF),
            (0xF4F4F5, HanaPrimitives.gray12, 0x1C1917),
            (0x2563EB, HanaPrimitives.gray0, 0xFFFFFF),
            (0xFACC15, HanaPrimitives.gray12, 0x1C1917),
        ]

        for entry in cases {
            let accent = HanaAccent(hex: entry.hex)
            for isDark in [false, true] {
                let modeName = isDark ? "Dark" : "Light"
                let hexStr = String(entry.hex, radix: 16)
                let theme = HanaTheme.resolved(
                    colorScheme: isDark ? .dark : .light,
                    appearance: isDark ? .dark : .light,
                    accent: accent
                )
                XCTAssertEqual(theme.color.textOnAccent, entry.expectedText, "\(modeName) mode mismatch for \(hexStr)")
                XCTAssertEqual(HanaAccent.accessibleForegroundHex(for: entry.hex, isDark: isDark), entry.expectedFgHex)

                let stateRGBs = HanaAccent.resolvedStateRGBs(for: entry.hex, isDark: isDark)
                let fgRGB: (Double, Double, Double) = entry.expectedFgHex == 0x1C1917
                    ? (Double(0x1C) / 255, Double(0x19) / 255, Double(0x17) / 255)
                    : (1, 1, 1)
                XCTAssertGreaterThanOrEqual(HanaAccent.contrastRatio(stateRGBs.accent, fgRGB), 4.5, "\(modeName) base state failed WCAG AA for \(hexStr)")
                XCTAssertGreaterThanOrEqual(HanaAccent.contrastRatio(stateRGBs.hover, fgRGB), 4.5, "\(modeName) hover state failed WCAG AA for \(hexStr)")
                XCTAssertGreaterThanOrEqual(HanaAccent.contrastRatio(stateRGBs.pressed, fgRGB), 4.5, "\(modeName) pressed state failed WCAG AA for \(hexStr)")

                var env = EnvironmentValues()
                env.colorScheme = isDark ? .dark : .light
                let fgResolved = theme.color.textOnAccent.resolve(in: env)
                let fgResolvedTuple = (Double(fgResolved.red), Double(fgResolved.green), Double(fgResolved.blue))
                for (stateName, color) in [
                    ("accent", theme.color.accent),
                    ("accentHover", theme.color.accentHover),
                    ("accentPressed", theme.color.accentPressed),
                ] {
                    let resolved = color.resolve(in: env)
                    let ratio = HanaAccent.contrastRatio(
                        (Double(resolved.red), Double(resolved.green), Double(resolved.blue)),
                        fgResolvedTuple
                    )
                    XCTAssertGreaterThanOrEqual(ratio, 4.5, "\(modeName) \(stateName) Color failed WCAG AA for \(hexStr)")
                }
            }
        }

        // Verify #777777 fails both raw white (~4.48:1) and #1C1917 (~3.90:1) yet resolves >= 4.5:1 across all states
        XCTAssertLessThan(HanaAccent.contrastRatio(0x777777, 0xFFFFFF), 4.5)
        XCTAssertLessThan(HanaAccent.contrastRatio(0x777777, 0x1C1917), 4.5)
        // Verify #999999 specifically rejects white (~2.85:1) in favor of dark text (>= 4.5:1)
        XCTAssertLessThan(HanaAccent.contrastRatio(0x999999, 0xFFFFFF), 3.0)
        XCTAssertGreaterThanOrEqual(HanaAccent.contrastRatio(0x999999, 0x1C1917), 4.5)
    }

    func testFontsRegisterAllFamiliesAndResolveCascade() {
        HanaFonts.registerIfNeeded()
        XCTAssertTrue(HanaFonts.register())
        XCTAssertTrue(HanaFonts.isRegistered)

        let families = HanaFonts.registeredFamilies
        XCTAssertTrue(families.contains(HanaFonts.geistFamily), "Missing Geist in \(families)")
        XCTAssertTrue(families.contains(HanaFonts.geistMonoFamily), "Missing Geist Mono in \(families)")
        XCTAssertTrue(families.contains(HanaFonts.pretendardFamily), "Missing Pretendard Variable in \(families)")

        let ctFont = HanaFonts.makeCascadedCTFont(
            primaryFamily: HanaFonts.geistFamily,
            fallbackFamily: HanaFonts.pretendardFamily,
            size: 15,
            numericWeight: 600
        )
        XCTAssertEqual(CTFontCopyFamilyName(ctFont) as String, HanaFonts.geistFamily)

        let wghtTag = NSNumber(value: 0x77676874 as UInt32)
        let variation = CTFontCopyVariation(ctFont) as? [NSNumber: NSNumber]
        XCTAssertEqual(variation?[wghtTag]?.doubleValue ?? 0, 600, accuracy: 0.5)

        let cascade = CTFontCopyAttribute(ctFont, kCTFontCascadeListAttribute) as? [CTFontDescriptor]
        let firstFallbackFamily = cascade?.first.flatMap {
            CTFontDescriptorCopyAttribute($0, kCTFontFamilyNameAttribute) as? String
        }
        XCTAssertEqual(firstFallbackFamily, HanaFonts.pretendardFamily)

        XCTAssertNotNil(HanaFonts.font(for: HanaTypography.standard.body))
        XCTAssertNotNil(HanaFonts.font(for: HanaTypography.standard.code))
    }

    func testHanaStringsLocalization() {
        XCTAssertEqual(HanaStrings.english.close, "Close")
        XCTAssertEqual(HanaStrings.korean.close, "닫기")
        XCTAssertEqual(HanaStrings.korean.noData, "데이터 없음")
        XCTAssertEqual(HanaStrings.english.minimum, "Minimum")
        XCTAssertEqual(HanaStrings.korean.minimum, "최솟값")
        XCTAssertEqual(HanaStrings.english.maximum, "Maximum")
        XCTAssertEqual(HanaStrings.korean.maximum, "최댓값")
        XCTAssertEqual(HanaStrings.forLocale(Locale(identifier: "ko_KR")), .korean)
        XCTAssertEqual(HanaStrings.forLocale(Locale(identifier: "en_US")), .english)

        var env = EnvironmentValues()
        env.locale = Locale(identifier: "ko_KR")
        XCTAssertEqual(env.hanaStrings, .korean)
        env.hanaStrings = .english
        XCTAssertEqual(env.hanaStrings, .english)
    }

    func testUIIconsCountAndResolve() {
        XCTAssertEqual(HIconName.allCases.count, 206)
        XCTAssertEqual(HIconName.resolve("search"), .search)
        XCTAssertEqual(HIconName.search.assetName(weight: .regular), "ui/search")
        XCTAssertEqual(HIconName.search.assetName(weight: .bold), "ui/search-bold")
        XCTAssertEqual(HIconName.repeat.rawValue, "repeat")
    }

    func testBrandIconsCountAndResolve() {
        XCTAssertEqual(HBrandIconName.allCases.count, 600)
        XCTAssertEqual(HBrandIconName.resolve("github"), .github)
        XCTAssertEqual(HBrandIconName.resolve("1password"), .onePassword)
        XCTAssertEqual(HBrandIconName.antigravity.hasColorAsset, false)
        XCTAssertEqual(HBrandIconName.antigravity.assetName(color: true), "brand/antigravity")
        XCTAssertEqual(HBrandIconName.github.assetName(color: true), "brand/github-color")
    }

    func testGlassPolicyResolutionAndEnvironment() {
        // Reduce Transparency always forces solid regardless of style or role
        for style in HanaSurfaceStyle.allCases {
            for role in [HanaChromeRole.bar, .floating, .overlay, .card] {
                XCTAssertEqual(
                    HanaGlassPolicy.resolve(style: style, role: role, reduceTransparency: true),
                    .solid
                )
            }
        }

        // Solid style always resolves to solid
        for role in [HanaChromeRole.bar, .floating, .overlay, .card] {
            XCTAssertEqual(
                HanaGlassPolicy.resolve(style: .solid, role: role, reduceTransparency: false),
                .solid
            )
        }

        // Adaptive resolves card to solid, chrome roles to liquidGlass
        XCTAssertEqual(HanaGlassPolicy.resolve(style: .adaptive, role: .card, reduceTransparency: false), .solid)
        XCTAssertEqual(HanaGlassPolicy.resolve(style: .adaptive, role: .bar, reduceTransparency: false), .liquidGlass)
        XCTAssertEqual(HanaGlassPolicy.resolve(style: .adaptive, role: .floating, reduceTransparency: false), .liquidGlass)
        XCTAssertEqual(HanaGlassPolicy.resolve(style: .adaptive, role: .overlay, reduceTransparency: false), .liquidGlass)

        // Material resolves to material
        XCTAssertEqual(HanaGlassPolicy.resolve(style: .material, role: .floating, reduceTransparency: false), .material)
        XCTAssertEqual(HanaGlassPolicy.resolve(style: .material, role: .card, reduceTransparency: false), .material)

        // LiquidGlass resolves to liquidGlass
        XCTAssertEqual(HanaGlassPolicy.resolve(style: .liquidGlass, role: .card, reduceTransparency: false), .liquidGlass)
        XCTAssertEqual(HanaGlassPolicy.resolve(style: .liquidGlass, role: .bar, reduceTransparency: false), .liquidGlass)

        var env = EnvironmentValues()
        XCTAssertEqual(env.hanaSurfaceStyle, .adaptive)
        env.hanaSurfaceStyle = .material
        XCTAssertEqual(env.hanaSurfaceStyle, .material)
    }
}
