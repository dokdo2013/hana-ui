import XCTest
import SwiftUI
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

    func testFontsRegisterInBundle() {
        XCTAssertTrue(HanaFonts.register())
        XCTAssertTrue(HanaFonts.isRegistered)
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
