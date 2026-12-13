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
        let accent = HanaAccent(hex: 0x3182F6)
        let theme = HanaTheme.resolved(colorScheme: .light, appearance: .light, accent: accent)
        XCTAssertEqual(theme.color.accent, Color(hanaRGB: 0x3182F6))
        XCTAssertEqual(theme.color.textOnAccent, HanaPrimitives.gray0)
    }

    func testAccentWCAGContrastSelection() {
        let cases: [(hex: UInt32, expectedText: Color, expectedFgHex: UInt32, minBaseContrast: Double)] = [
            (0x999999, HanaPrimitives.gray12, 0x1C1917, 4.5),
            (0x18181B, HanaPrimitives.gray0, 0xFFFFFF, 4.5),
            (0xF4F4F5, HanaPrimitives.gray12, 0x1C1917, 4.5),
            (0x2563EB, HanaPrimitives.gray0, 0xFFFFFF, 4.5),
            (0xFACC15, HanaPrimitives.gray12, 0x1C1917, 4.5),
        ]

        for entry in cases {
            let accent = HanaAccent(hex: entry.hex)
            let lightTheme = HanaTheme.resolved(colorScheme: .light, appearance: .light, accent: accent)
            let darkTheme = HanaTheme.resolved(colorScheme: .dark, appearance: .dark, accent: accent)
            XCTAssertEqual(lightTheme.color.textOnAccent, entry.expectedText, "Light mode mismatch for \(String(entry.hex, radix: 16))")
            XCTAssertEqual(darkTheme.color.textOnAccent, entry.expectedText, "Dark mode mismatch for \(String(entry.hex, radix: 16))")
            XCTAssertEqual(HanaAccent.accessibleForegroundHex(for: entry.hex, isDark: false), entry.expectedFgHex)
            XCTAssertEqual(HanaAccent.accessibleForegroundHex(for: entry.hex, isDark: true), entry.expectedFgHex)
            XCTAssertGreaterThanOrEqual(
                HanaAccent.contrastRatio(entry.hex, entry.expectedFgHex),
                entry.minBaseContrast,
                "Expected >= 4.5:1 base contrast for \(String(entry.hex, radix: 16))"
            )
        }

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
        XCTAssertEqual(HIconName.allCases.count, 204)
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
}
