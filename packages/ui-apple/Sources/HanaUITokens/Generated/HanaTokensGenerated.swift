// Hana UI tokens. 생성 파일: packages/ui/scripts/build-tokens.mjs (원본 packages/ui/tokens/*.json). 손으로 고치지 않는다.
import SwiftUI
#if canImport(UIKit)
import UIKit
#elseif canImport(AppKit)
import AppKit
#endif

/// 원색(primitive). 제품 코드는 theme.color(semantic)만 사용한다.
public enum HanaPrimitives {
    public static let gray0 = Color(hanaRGB: 0xFFFFFF, alpha: 1)
    public static let gray1 = Color(hanaRGB: 0xFBFAF9, alpha: 1)
    public static let gray2 = Color(hanaRGB: 0xF5F4F2, alpha: 1)
    public static let gray3 = Color(hanaRGB: 0xF0EFED, alpha: 1)
    public static let gray4 = Color(hanaRGB: 0xE8E6E3, alpha: 1)
    public static let gray5 = Color(hanaRGB: 0xDEDBD8, alpha: 1)
    public static let gray6 = Color(hanaRGB: 0xD3CFCB, alpha: 1)
    public static let gray7 = Color(hanaRGB: 0xBDB8B3, alpha: 1)
    public static let gray8 = Color(hanaRGB: 0xA39D97, alpha: 1)
    public static let gray9 = Color(hanaRGB: 0x89827D, alpha: 1)
    public static let gray10 = Color(hanaRGB: 0x6C6661, alpha: 1)
    public static let gray11 = Color(hanaRGB: 0x57534E, alpha: 1)
    public static let gray12 = Color(hanaRGB: 0x1C1917, alpha: 1)
    public static let grayDark1 = Color(hanaRGB: 0x2E2B29, alpha: 1)
    public static let grayDark2 = Color(hanaRGB: 0x33302D, alpha: 1)
    public static let grayDark3 = Color(hanaRGB: 0x383633, alpha: 1)
    public static let grayDark4 = Color(hanaRGB: 0x3F3C39, alpha: 1)
    public static let grayDark5 = Color(hanaRGB: 0x46423F, alpha: 1)
    public static let grayDark6 = Color(hanaRGB: 0x4F4B47, alpha: 1)
    public static let grayDark7 = Color(hanaRGB: 0x5C5853, alpha: 1)
    public static let grayDark8 = Color(hanaRGB: 0x75706B, alpha: 1)
    public static let grayDark9 = Color(hanaRGB: 0x84817E, alpha: 1)
    public static let grayDark10 = Color(hanaRGB: 0x9A9895, alpha: 1)
    public static let grayDark11 = Color(hanaRGB: 0xBEBDBB, alpha: 1)
    public static let grayDark12 = Color(hanaRGB: 0xEBEBEA, alpha: 1)
    public static let yellow1 = Color(hanaRGB: 0xFFFBEB, alpha: 1)
    public static let yellow2 = Color(hanaRGB: 0xFEF6D4, alpha: 1)
    public static let yellow3 = Color(hanaRGB: 0xFCEFB5, alpha: 1)
    public static let yellow4 = Color(hanaRGB: 0xF9E491, alpha: 1)
    public static let yellow5 = Color(hanaRGB: 0xF6D76A, alpha: 1)
    public static let yellow6 = Color(hanaRGB: 0xF2C230, alpha: 1)
    public static let yellow7 = Color(hanaRGB: 0xDCAC1E, alpha: 1)
    public static let yellow8 = Color(hanaRGB: 0xB88C14, alpha: 1)
    public static let yellow9 = Color(hanaRGB: 0x8B6A10, alpha: 1)
    public static let yellow10 = Color(hanaRGB: 0x6B520E, alpha: 1)
    public static let red1 = Color(hanaRGB: 0xFEF2F2, alpha: 1)
    public static let red2 = Color(hanaRGB: 0xFEE2E2, alpha: 1)
    public static let red3 = Color(hanaRGB: 0xFECACA, alpha: 1)
    public static let red4 = Color(hanaRGB: 0xFCA5A5, alpha: 1)
    public static let red5 = Color(hanaRGB: 0xF87171, alpha: 1)
    public static let red6 = Color(hanaRGB: 0xEF4444, alpha: 1)
    public static let red7 = Color(hanaRGB: 0xDC2626, alpha: 1)
    public static let red8 = Color(hanaRGB: 0xB91C1C, alpha: 1)
    public static let red9 = Color(hanaRGB: 0x991B1B, alpha: 1)
    public static let red10 = Color(hanaRGB: 0x7F1D1D, alpha: 1)
    public static let green1 = Color(hanaRGB: 0xF0FDF4, alpha: 1)
    public static let green2 = Color(hanaRGB: 0xDCFCE7, alpha: 1)
    public static let green3 = Color(hanaRGB: 0xBBF7D0, alpha: 1)
    public static let green4 = Color(hanaRGB: 0x86EFAC, alpha: 1)
    public static let green5 = Color(hanaRGB: 0x4ADE80, alpha: 1)
    public static let green6 = Color(hanaRGB: 0x22C55E, alpha: 1)
    public static let green7 = Color(hanaRGB: 0x16A34A, alpha: 1)
    public static let green8 = Color(hanaRGB: 0x15803D, alpha: 1)
    public static let green9 = Color(hanaRGB: 0x166534, alpha: 1)
    public static let green10 = Color(hanaRGB: 0x14532D, alpha: 1)
    public static let orange1 = Color(hanaRGB: 0xFFF7ED, alpha: 1)
    public static let orange2 = Color(hanaRGB: 0xFFEDD5, alpha: 1)
    public static let orange3 = Color(hanaRGB: 0xFED7AA, alpha: 1)
    public static let orange4 = Color(hanaRGB: 0xFDBA74, alpha: 1)
    public static let orange5 = Color(hanaRGB: 0xFB923C, alpha: 1)
    public static let orange6 = Color(hanaRGB: 0xF97316, alpha: 1)
    public static let orange7 = Color(hanaRGB: 0xEA580C, alpha: 1)
    public static let orange8 = Color(hanaRGB: 0xC2410C, alpha: 1)
    public static let orange9 = Color(hanaRGB: 0x9A3412, alpha: 1)
    public static let orange10 = Color(hanaRGB: 0x7C2D12, alpha: 1)
    public static let blue1 = Color(hanaRGB: 0xEFF6FF, alpha: 1)
    public static let blue2 = Color(hanaRGB: 0xDBEAFE, alpha: 1)
    public static let blue3 = Color(hanaRGB: 0xBFDBFE, alpha: 1)
    public static let blue4 = Color(hanaRGB: 0x93C5FD, alpha: 1)
    public static let blue5 = Color(hanaRGB: 0x60A5FA, alpha: 1)
    public static let blue6 = Color(hanaRGB: 0x3B82F6, alpha: 1)
    public static let blue7 = Color(hanaRGB: 0x2563EB, alpha: 1)
    public static let blue8 = Color(hanaRGB: 0x1D4ED8, alpha: 1)
    public static let blue9 = Color(hanaRGB: 0x1E40AF, alpha: 1)
    public static let blue10 = Color(hanaRGB: 0x1E3A8A, alpha: 1)
    public static let violet1 = Color(hanaRGB: 0xF5F3FF, alpha: 1)
    public static let violet2 = Color(hanaRGB: 0xEDE9FE, alpha: 1)
    public static let violet3 = Color(hanaRGB: 0xDDD6FE, alpha: 1)
    public static let violet4 = Color(hanaRGB: 0xC4B5FD, alpha: 1)
    public static let violet5 = Color(hanaRGB: 0xA78BFA, alpha: 1)
    public static let violet6 = Color(hanaRGB: 0x8B5CF6, alpha: 1)
    public static let violet7 = Color(hanaRGB: 0x7C3AED, alpha: 1)
    public static let violet8 = Color(hanaRGB: 0x6D28D9, alpha: 1)
    public static let violet9 = Color(hanaRGB: 0x5B21B6, alpha: 1)
    public static let violet10 = Color(hanaRGB: 0x4C1D95, alpha: 1)
    public static let brandGold1 = Color(hanaRGB: 0xFAE09E, alpha: 1)
    public static let brandGold2 = Color(hanaRGB: 0xE3A53D, alpha: 1)
    public static let brandGold3 = Color(hanaRGB: 0xB56E18, alpha: 1)
    public static let chart1 = Color(hanaRGB: 0xF2C230, alpha: 1)
    public static let chart2 = Color(hanaRGB: 0x5B8DEF, alpha: 1)
    public static let chart3 = Color(hanaRGB: 0x3FB27F, alpha: 1)
    public static let chart4 = Color(hanaRGB: 0xE8743A, alpha: 1)
    public static let chart5 = Color(hanaRGB: 0xA67DE8, alpha: 1)
    public static let chart6 = Color(hanaRGB: 0x3AB4C8, alpha: 1)
    public static let chart7 = Color(hanaRGB: 0xD9628F, alpha: 1)
    public static let chart8 = Color(hanaRGB: 0x9A948E, alpha: 1)
}

/// 그림자 한 겹 (CSS box-shadow 한 겹과 동일).
public struct HanaShadowLayer: Sendable, Equatable {
    public let x: CGFloat
    public let y: CGFloat
    public let blur: CGFloat
    public let spread: CGFloat
    public let color: Color

    public init(x: CGFloat, y: CGFloat, blur: CGFloat, spread: CGFloat = 0, color: Color) {
        self.x = x
        self.y = y
        self.blur = blur
        self.spread = spread
        self.color = color
    }
}

public struct HanaShadowScheme: Sendable, Equatable {
    public let sm: [HanaShadowLayer]
    public let md: [HanaShadowLayer]
    public let lg: [HanaShadowLayer]

    public init(sm: [HanaShadowLayer], md: [HanaShadowLayer], lg: [HanaShadowLayer]) {
        self.sm = sm
        self.md = md
        self.lg = lg
    }

    public static let light = HanaShadowScheme(
        sm: [HanaShadowLayer(x: 0, y: 1, blur: 2, spread: 0, color: Color(hanaRGB: 0x1C1917, alpha: 0.06)), HanaShadowLayer(x: 0, y: 1, blur: 1, spread: 0, color: Color(hanaRGB: 0x1C1917, alpha: 0.04))],
        md: [HanaShadowLayer(x: 0, y: 4, blur: 12, spread: 0, color: Color(hanaRGB: 0x1C1917, alpha: 0.08)), HanaShadowLayer(x: 0, y: 1, blur: 3, spread: 0, color: Color(hanaRGB: 0x1C1917, alpha: 0.06))],
        lg: [HanaShadowLayer(x: 0, y: 12, blur: 32, spread: 0, color: Color(hanaRGB: 0x1C1917, alpha: 0.14)), HanaShadowLayer(x: 0, y: 2, blur: 6, spread: 0, color: Color(hanaRGB: 0x1C1917, alpha: 0.06))]
    )

    public static let dark = HanaShadowScheme(
        sm: [HanaShadowLayer(x: 0, y: 1, blur: 2, spread: 0, color: Color(hanaRGB: 0x000000, alpha: 0.18))],
        md: [HanaShadowLayer(x: 0, y: 4, blur: 14, spread: 0, color: Color(hanaRGB: 0x000000, alpha: 0.24))],
        lg: [HanaShadowLayer(x: 0, y: 12, blur: 32, spread: 0, color: Color(hanaRGB: 0x000000, alpha: 0.32))]
    )
}

/// Semantic 색상 집합. Light·Dark 및 커스텀 accent·부분 테마를 지원한다.
public struct HanaColorScheme: Sendable, Equatable {
    public var background: Color
    public var surface: Color
    public var surfaceSubtle: Color
    public var surfaceSecondary: Color
    public var surfaceTertiary: Color
    public var surfaceOverlay: Color
    public var borderOverlay: Color
    public var scrim: Color
    public var border: Color
    public var borderStrong: Color
    public var textPrimary: Color
    public var textSecondary: Color
    public var textTertiary: Color
    public var textDisabled: Color
    public var textInverse: Color
    public var surfaceInverse: Color
    public var accent: Color
    public var accentHover: Color
    public var accentPressed: Color
    public var textOnAccent: Color
    public var accentText: Color
    public var accentSubtle: Color
    public var accentSubtleText: Color
    public var focusRing: Color
    public var successText: Color
    public var successSubtle: Color
    public var success: Color
    public var warningText: Color
    public var warningSubtle: Color
    public var warning: Color
    public var dangerText: Color
    public var dangerSubtle: Color
    public var danger: Color
    public var infoText: Color
    public var infoSubtle: Color
    public var info: Color
    public var violetText: Color
    public var violetSubtle: Color
    public var violet: Color
    public var stateHover: Color
    public var statePressed: Color
    public var textOnDanger: Color
    public var iconSecondary: Color
    public var borderControl: Color
    public var borderSelection: Color
    public var textPlaceholder: Color
    public var skeleton: Color
    public var skeletonHighlight: Color
    public var mediaScrim: Color
    public var mediaScrimStrong: Color
    public var surfaceOnMedia: Color
    public var surfaceOnMediaHover: Color
    public var textOnMedia: Color
    public var textOnMediaSecondary: Color
    public var borderOnMedia: Color
    public var data1: Color
    public var data2: Color
    public var data3: Color
    public var data4: Color
    public var data5: Color
    public var data6: Color
    public var data7: Color
    public var data8: Color
    public var dataMuted: Color
    public var avatar1Bg: Color
    public var avatar1Fg: Color
    public var avatar2Bg: Color
    public var avatar2Fg: Color
    public var avatar3Bg: Color
    public var avatar3Fg: Color
    public var avatar4Bg: Color
    public var avatar4Fg: Color
    public var avatar5Bg: Color
    public var avatar5Fg: Color
    public var avatar6Bg: Color
    public var avatar6Fg: Color
    public var avatar7Bg: Color
    public var avatar7Fg: Color
    public var avatar8Bg: Color
    public var avatar8Fg: Color
    public var isDark: Bool

    public init(
        background: Color,
        surface: Color,
        surfaceSubtle: Color,
        surfaceSecondary: Color,
        surfaceTertiary: Color,
        surfaceOverlay: Color,
        borderOverlay: Color,
        scrim: Color,
        border: Color,
        borderStrong: Color,
        textPrimary: Color,
        textSecondary: Color,
        textTertiary: Color,
        textDisabled: Color,
        textInverse: Color,
        surfaceInverse: Color,
        accent: Color,
        accentHover: Color,
        accentPressed: Color,
        textOnAccent: Color,
        accentText: Color,
        accentSubtle: Color,
        accentSubtleText: Color,
        focusRing: Color,
        successText: Color,
        successSubtle: Color,
        success: Color,
        warningText: Color,
        warningSubtle: Color,
        warning: Color,
        dangerText: Color,
        dangerSubtle: Color,
        danger: Color,
        infoText: Color,
        infoSubtle: Color,
        info: Color,
        violetText: Color,
        violetSubtle: Color,
        violet: Color,
        stateHover: Color,
        statePressed: Color,
        textOnDanger: Color,
        iconSecondary: Color,
        borderControl: Color,
        borderSelection: Color,
        textPlaceholder: Color,
        skeleton: Color,
        skeletonHighlight: Color,
        mediaScrim: Color,
        mediaScrimStrong: Color,
        surfaceOnMedia: Color,
        surfaceOnMediaHover: Color,
        textOnMedia: Color,
        textOnMediaSecondary: Color,
        borderOnMedia: Color,
        data1: Color,
        data2: Color,
        data3: Color,
        data4: Color,
        data5: Color,
        data6: Color,
        data7: Color,
        data8: Color,
        dataMuted: Color,
        avatar1Bg: Color,
        avatar1Fg: Color,
        avatar2Bg: Color,
        avatar2Fg: Color,
        avatar3Bg: Color,
        avatar3Fg: Color,
        avatar4Bg: Color,
        avatar4Fg: Color,
        avatar5Bg: Color,
        avatar5Fg: Color,
        avatar6Bg: Color,
        avatar6Fg: Color,
        avatar7Bg: Color,
        avatar7Fg: Color,
        avatar8Bg: Color,
        avatar8Fg: Color,
        isDark: Bool
    ) {
        self.background = background
        self.surface = surface
        self.surfaceSubtle = surfaceSubtle
        self.surfaceSecondary = surfaceSecondary
        self.surfaceTertiary = surfaceTertiary
        self.surfaceOverlay = surfaceOverlay
        self.borderOverlay = borderOverlay
        self.scrim = scrim
        self.border = border
        self.borderStrong = borderStrong
        self.textPrimary = textPrimary
        self.textSecondary = textSecondary
        self.textTertiary = textTertiary
        self.textDisabled = textDisabled
        self.textInverse = textInverse
        self.surfaceInverse = surfaceInverse
        self.accent = accent
        self.accentHover = accentHover
        self.accentPressed = accentPressed
        self.textOnAccent = textOnAccent
        self.accentText = accentText
        self.accentSubtle = accentSubtle
        self.accentSubtleText = accentSubtleText
        self.focusRing = focusRing
        self.successText = successText
        self.successSubtle = successSubtle
        self.success = success
        self.warningText = warningText
        self.warningSubtle = warningSubtle
        self.warning = warning
        self.dangerText = dangerText
        self.dangerSubtle = dangerSubtle
        self.danger = danger
        self.infoText = infoText
        self.infoSubtle = infoSubtle
        self.info = info
        self.violetText = violetText
        self.violetSubtle = violetSubtle
        self.violet = violet
        self.stateHover = stateHover
        self.statePressed = statePressed
        self.textOnDanger = textOnDanger
        self.iconSecondary = iconSecondary
        self.borderControl = borderControl
        self.borderSelection = borderSelection
        self.textPlaceholder = textPlaceholder
        self.skeleton = skeleton
        self.skeletonHighlight = skeletonHighlight
        self.mediaScrim = mediaScrim
        self.mediaScrimStrong = mediaScrimStrong
        self.surfaceOnMedia = surfaceOnMedia
        self.surfaceOnMediaHover = surfaceOnMediaHover
        self.textOnMedia = textOnMedia
        self.textOnMediaSecondary = textOnMediaSecondary
        self.borderOnMedia = borderOnMedia
        self.data1 = data1
        self.data2 = data2
        self.data3 = data3
        self.data4 = data4
        self.data5 = data5
        self.data6 = data6
        self.data7 = data7
        self.data8 = data8
        self.dataMuted = dataMuted
        self.avatar1Bg = avatar1Bg
        self.avatar1Fg = avatar1Fg
        self.avatar2Bg = avatar2Bg
        self.avatar2Fg = avatar2Fg
        self.avatar3Bg = avatar3Bg
        self.avatar3Fg = avatar3Fg
        self.avatar4Bg = avatar4Bg
        self.avatar4Fg = avatar4Fg
        self.avatar5Bg = avatar5Bg
        self.avatar5Fg = avatar5Fg
        self.avatar6Bg = avatar6Bg
        self.avatar6Fg = avatar6Fg
        self.avatar7Bg = avatar7Bg
        self.avatar7Fg = avatar7Fg
        self.avatar8Bg = avatar8Bg
        self.avatar8Fg = avatar8Fg
        self.isDark = isDark
    }

    public static let light = HanaColorScheme(
        background: Color(hanaRGB: 0xF5F4F2, alpha: 1),
        surface: Color(hanaRGB: 0xFFFFFF, alpha: 1),
        surfaceSubtle: Color(hanaRGB: 0xFBFAF9, alpha: 1),
        surfaceSecondary: Color(hanaRGB: 0xF0EFED, alpha: 1),
        surfaceTertiary: Color(hanaRGB: 0xE8E6E3, alpha: 1),
        surfaceOverlay: Color(hanaRGB: 0xFFFFFF, alpha: 1),
        borderOverlay: Color(hanaRGB: 0x000000, alpha: 0),
        scrim: Color(hanaRGB: 0x1C1917, alpha: 0.32),
        border: Color(hanaRGB: 0xE8E6E3, alpha: 1),
        borderStrong: Color(hanaRGB: 0xD3CFCB, alpha: 1),
        textPrimary: Color(hanaRGB: 0x1C1917, alpha: 1),
        textSecondary: Color(hanaRGB: 0x6C6661, alpha: 1),
        textTertiary: Color(hanaRGB: 0x89827D, alpha: 1),
        textDisabled: Color(hanaRGB: 0xBDB8B3, alpha: 1),
        textInverse: Color(hanaRGB: 0xFFFFFF, alpha: 1),
        surfaceInverse: Color(hanaRGB: 0x1C1917, alpha: 1),
        accent: Color(hanaRGB: 0xF2C230, alpha: 1),
        accentHover: Color(hanaRGB: 0xDFB32B, alpha: 1),
        accentPressed: Color(hanaRGB: 0xDCAC1E, alpha: 1),
        textOnAccent: Color(hanaRGB: 0x1C1917, alpha: 1),
        accentText: Color(hanaRGB: 0x8B6A10, alpha: 1),
        accentSubtle: Color(hanaRGB: 0xFEF6D4, alpha: 1),
        accentSubtleText: Color(hanaRGB: 0x6B520E, alpha: 1),
        focusRing: Color(hanaRGB: 0x1C1917, alpha: 1),
        successText: Color(hanaRGB: 0x15803D, alpha: 1),
        successSubtle: Color(hanaRGB: 0xF0FDF4, alpha: 1),
        success: Color(hanaRGB: 0x16A34A, alpha: 1),
        warningText: Color(hanaRGB: 0xC2410C, alpha: 1),
        warningSubtle: Color(hanaRGB: 0xFFF7ED, alpha: 1),
        warning: Color(hanaRGB: 0xEA580C, alpha: 1),
        dangerText: Color(hanaRGB: 0xDC2626, alpha: 1),
        dangerSubtle: Color(hanaRGB: 0xFEF2F2, alpha: 1),
        danger: Color(hanaRGB: 0xDC2626, alpha: 1),
        infoText: Color(hanaRGB: 0x2563EB, alpha: 1),
        infoSubtle: Color(hanaRGB: 0xEFF6FF, alpha: 1),
        info: Color(hanaRGB: 0x2563EB, alpha: 1),
        violetText: Color(hanaRGB: 0x6D28D9, alpha: 1),
        violetSubtle: Color(hanaRGB: 0xF5F3FF, alpha: 1),
        violet: Color(hanaRGB: 0x7C3AED, alpha: 1),
        stateHover: Color(hanaRGB: 0x1C1917, alpha: 0.04),
        statePressed: Color(hanaRGB: 0x1C1917, alpha: 0.08),
        textOnDanger: Color(hanaRGB: 0xFFFFFF, alpha: 1),
        iconSecondary: Color(hanaRGB: 0x6C6661, alpha: 1),
        borderControl: Color(hanaRGB: 0xDEDBD8, alpha: 1),
        borderSelection: Color(hanaRGB: 0x89827D, alpha: 1),
        textPlaceholder: Color(hanaRGB: 0x6C6661, alpha: 1),
        skeleton: Color(hanaRGB: 0xDEDBD8, alpha: 1),
        skeletonHighlight: Color(hanaRGB: 0xFFFFFF, alpha: 0.6),
        mediaScrim: Color(hanaRGB: 0x141210, alpha: 0.4),
        mediaScrimStrong: Color(hanaRGB: 0x141210, alpha: 0.92),
        surfaceOnMedia: Color(hanaRGB: 0x141210, alpha: 0.64),
        surfaceOnMediaHover: Color(hanaRGB: 0x141210, alpha: 0.78),
        textOnMedia: Color(hanaRGB: 0xFFFFFF, alpha: 1),
        textOnMediaSecondary: Color(hanaRGB: 0xFFFFFF, alpha: 0.76),
        borderOnMedia: Color(hanaRGB: 0xFFFFFF, alpha: 0.44),
        data1: Color(hanaRGB: 0xF2C230, alpha: 1),
        data2: Color(hanaRGB: 0x5B8DEF, alpha: 1),
        data3: Color(hanaRGB: 0x3FB27F, alpha: 1),
        data4: Color(hanaRGB: 0xE8743A, alpha: 1),
        data5: Color(hanaRGB: 0xA67DE8, alpha: 1),
        data6: Color(hanaRGB: 0x3AB4C8, alpha: 1),
        data7: Color(hanaRGB: 0xD9628F, alpha: 1),
        data8: Color(hanaRGB: 0x9A948E, alpha: 1),
        dataMuted: Color(hanaRGB: 0xDEDBD8, alpha: 1),
        avatar1Bg: Color(hanaRGB: 0xFCEFB5, alpha: 1),
        avatar1Fg: Color(hanaRGB: 0x6B520E, alpha: 1),
        avatar2Bg: Color(hanaRGB: 0xFFEDD5, alpha: 1),
        avatar2Fg: Color(hanaRGB: 0x9A3412, alpha: 1),
        avatar3Bg: Color(hanaRGB: 0xFEE2E2, alpha: 1),
        avatar3Fg: Color(hanaRGB: 0x991B1B, alpha: 1),
        avatar4Bg: Color(hanaRGB: 0xFCE7F3, alpha: 1),
        avatar4Fg: Color(hanaRGB: 0x9D174D, alpha: 1),
        avatar5Bg: Color(hanaRGB: 0xEDE9FE, alpha: 1),
        avatar5Fg: Color(hanaRGB: 0x5B21B6, alpha: 1),
        avatar6Bg: Color(hanaRGB: 0xDBEAFE, alpha: 1),
        avatar6Fg: Color(hanaRGB: 0x1E40AF, alpha: 1),
        avatar7Bg: Color(hanaRGB: 0xCCFBF1, alpha: 1),
        avatar7Fg: Color(hanaRGB: 0x115E59, alpha: 1),
        avatar8Bg: Color(hanaRGB: 0xDCFCE7, alpha: 1),
        avatar8Fg: Color(hanaRGB: 0x166534, alpha: 1),
        isDark: false
    )

    public static let dark = HanaColorScheme(
        background: Color(hanaRGB: 0x2E2B29, alpha: 1),
        surface: Color(hanaRGB: 0x383633, alpha: 1),
        surfaceSubtle: Color(hanaRGB: 0x33302D, alpha: 1),
        surfaceSecondary: Color(hanaRGB: 0x46423F, alpha: 1),
        surfaceTertiary: Color(hanaRGB: 0x4F4B47, alpha: 1),
        surfaceOverlay: Color(hanaRGB: 0x484441, alpha: 1),
        borderOverlay: Color(hanaRGB: 0xFFFFFF, alpha: 0.08),
        scrim: Color(hanaRGB: 0x141210, alpha: 0.5),
        border: Color(hanaRGB: 0x4A4642, alpha: 1),
        borderStrong: Color(hanaRGB: 0x5C5853, alpha: 1),
        textPrimary: Color(hanaRGB: 0xEBEBEA, alpha: 1),
        textSecondary: Color(hanaRGB: 0xBEBDBB, alpha: 1),
        textTertiary: Color(hanaRGB: 0x9A9895, alpha: 1),
        textDisabled: Color(hanaRGB: 0x5C5853, alpha: 1),
        textInverse: Color(hanaRGB: 0x2E2B29, alpha: 1),
        surfaceInverse: Color(hanaRGB: 0xEBEBEA, alpha: 1),
        accent: Color(hanaRGB: 0xF2C230, alpha: 1),
        accentHover: Color(hanaRGB: 0xF4CA57, alpha: 1),
        accentPressed: Color(hanaRGB: 0xDCAC1E, alpha: 1),
        textOnAccent: Color(hanaRGB: 0x1C1917, alpha: 1),
        accentText: Color(hanaRGB: 0xF2C230, alpha: 1),
        accentSubtle: Color(hanaRGB: 0x60553B, alpha: 1),
        accentSubtleText: Color(hanaRGB: 0xF9E491, alpha: 1),
        focusRing: Color(hanaRGB: 0xF2C230, alpha: 1),
        successText: Color(hanaRGB: 0x5CCF86, alpha: 1),
        successSubtle: Color(hanaRGB: 0x5CCF86, alpha: 0.14),
        success: Color(hanaRGB: 0x3FB27F, alpha: 1),
        warningText: Color(hanaRGB: 0xFB9A50, alpha: 1),
        warningSubtle: Color(hanaRGB: 0xFB9A50, alpha: 0.14),
        warning: Color(hanaRGB: 0xE8743A, alpha: 1),
        dangerText: Color(hanaRGB: 0xF87777, alpha: 1),
        dangerSubtle: Color(hanaRGB: 0xF87777, alpha: 0.14),
        danger: Color(hanaRGB: 0xE05656, alpha: 1),
        infoText: Color(hanaRGB: 0x6AA8F7, alpha: 1),
        infoSubtle: Color(hanaRGB: 0x6AA8F7, alpha: 0.14),
        info: Color(hanaRGB: 0x5B8DEF, alpha: 1),
        violetText: Color(hanaRGB: 0xB39BF5, alpha: 1),
        violetSubtle: Color(hanaRGB: 0xB39BF5, alpha: 0.15),
        violet: Color(hanaRGB: 0x9B7CF0, alpha: 1),
        stateHover: Color(hanaRGB: 0xFFFFFF, alpha: 0.05),
        statePressed: Color(hanaRGB: 0xFFFFFF, alpha: 0.09),
        textOnDanger: Color(hanaRGB: 0xFFFFFF, alpha: 1),
        iconSecondary: Color(hanaRGB: 0xC2BFBC, alpha: 1),
        borderControl: Color(hanaRGB: 0x4F4B47, alpha: 1),
        borderSelection: Color(hanaRGB: 0x84817E, alpha: 1),
        textPlaceholder: Color(hanaRGB: 0xBEBDBB, alpha: 1),
        skeleton: Color(hanaRGB: 0x4F4B47, alpha: 1),
        skeletonHighlight: Color(hanaRGB: 0xFFFFFF, alpha: 0.06),
        mediaScrim: Color(hanaRGB: 0x141210, alpha: 0.4),
        mediaScrimStrong: Color(hanaRGB: 0x141210, alpha: 0.92),
        surfaceOnMedia: Color(hanaRGB: 0x141210, alpha: 0.64),
        surfaceOnMediaHover: Color(hanaRGB: 0x141210, alpha: 0.78),
        textOnMedia: Color(hanaRGB: 0xFFFFFF, alpha: 1),
        textOnMediaSecondary: Color(hanaRGB: 0xFFFFFF, alpha: 0.76),
        borderOnMedia: Color(hanaRGB: 0xFFFFFF, alpha: 0.44),
        data1: Color(hanaRGB: 0xD9B54A, alpha: 1),
        data2: Color(hanaRGB: 0x6C95E0, alpha: 1),
        data3: Color(hanaRGB: 0x4CAA80, alpha: 1),
        data4: Color(hanaRGB: 0xD9824F, alpha: 1),
        data5: Color(hanaRGB: 0xA088DD, alpha: 1),
        data6: Color(hanaRGB: 0x4DAAB8, alpha: 1),
        data7: Color(hanaRGB: 0xCC7598, alpha: 1),
        data8: Color(hanaRGB: 0x8F8A85, alpha: 1),
        dataMuted: Color(hanaRGB: 0x5C5853, alpha: 1),
        avatar1Bg: Color(hanaRGB: 0x4A3D12, alpha: 1),
        avatar1Fg: Color(hanaRGB: 0xF9E491, alpha: 1),
        avatar2Bg: Color(hanaRGB: 0x4D2A14, alpha: 1),
        avatar2Fg: Color(hanaRGB: 0xFDBA74, alpha: 1),
        avatar3Bg: Color(hanaRGB: 0x4C1F1F, alpha: 1),
        avatar3Fg: Color(hanaRGB: 0xFCA5A5, alpha: 1),
        avatar4Bg: Color(hanaRGB: 0x4A1D33, alpha: 1),
        avatar4Fg: Color(hanaRGB: 0xF9A8D4, alpha: 1),
        avatar5Bg: Color(hanaRGB: 0x34275A, alpha: 1),
        avatar5Fg: Color(hanaRGB: 0xC4B5FD, alpha: 1),
        avatar6Bg: Color(hanaRGB: 0x1E3050, alpha: 1),
        avatar6Fg: Color(hanaRGB: 0x93C5FD, alpha: 1),
        avatar7Bg: Color(hanaRGB: 0x133F3C, alpha: 1),
        avatar7Fg: Color(hanaRGB: 0x5EEAD4, alpha: 1),
        avatar8Bg: Color(hanaRGB: 0x173D25, alpha: 1),
        avatar8Fg: Color(hanaRGB: 0x86EFAC, alpha: 1),
        isDark: true
    )
}

public struct HanaSpace: Sendable, Equatable {
    public var unit: CGFloat = 4
    public var s0: CGFloat = 0
    public var s1: CGFloat = 2
    public var s2: CGFloat = 4
    public var s3: CGFloat = 6
    public var s4: CGFloat = 8
    public var s5: CGFloat = 12
    public var s6: CGFloat = 16
    public var s7: CGFloat = 20
    public var s8: CGFloat = 24
    public var s9: CGFloat = 32
    public var s10: CGFloat = 40
    public var s11: CGFloat = 48
    public var s12: CGFloat = 64
    public static let standard = HanaSpace()
    public init() {}
}

public struct HanaRadius: Sendable, Equatable {
    public var xs: CGFloat = 6
    public var sm: CGFloat = 10
    public var md: CGFloat = 14
    public var lg: CGFloat = 18
    public var xl: CGFloat = 22
    public var xxl: CGFloat = 28
    public var full: CGFloat = 999
    public static let standard = HanaRadius()
    public init() {}

    public func scaled(_ scale: CGFloat) -> HanaRadius {
        var copy = self
        copy.xs *= scale
        copy.sm *= scale
        copy.md *= scale
        copy.lg *= scale
        copy.xl *= scale
        copy.xxl *= scale
        return copy
    }
}

public struct HanaBorder: Sendable, Equatable {
    public var thin: CGFloat = 1
    public var thick: CGFloat = 1.5
    public var focusRing: CGFloat = 2
    public static let standard = HanaBorder()
    public init() {}
}

public struct HanaSize: Sendable, Equatable {
    public var controlXs: CGFloat = 28
    public var controlSm: CGFloat = 32
    public var controlMd: CGFloat = 40
    public var controlLg: CGFloat = 52
    public var brandMark: CGFloat = 26
    public var touchTarget: CGFloat = 44
    public var iconSm: CGFloat = 16
    public var iconMd: CGFloat = 20
    public var iconLg: CGFloat = 24
    public static let standard = HanaSize()
    public init() {}
}

public struct HanaTextStyle: Sendable, Equatable {
    public let size: CGFloat
    public let lineHeight: CGFloat
    public let tracking: CGFloat
    public let weight: Font.Weight
    public let numericWeight: Double
    public let relativeTo: Font.TextStyle
    public let isMonospace: Bool

    public init(
        size: CGFloat,
        lineHeight: CGFloat,
        tracking: CGFloat,
        weight: Font.Weight,
        numericWeight: Double,
        relativeTo: Font.TextStyle,
        isMonospace: Bool = false
    ) {
        self.size = size
        self.lineHeight = lineHeight
        self.tracking = tracking
        self.weight = weight
        self.numericWeight = numericWeight
        self.relativeTo = relativeTo
        self.isMonospace = isMonospace
    }

    public var lineSpacing: CGFloat { max(0, lineHeight - size) }
}

public struct HanaTypography: Sendable, Equatable {
    public let display: HanaTextStyle
    public let title1: HanaTextStyle
    public let title2: HanaTextStyle
    public let title3: HanaTextStyle
    public let headline: HanaTextStyle
    public let bodyLg: HanaTextStyle
    public let body: HanaTextStyle
    public let label: HanaTextStyle
    public let callout: HanaTextStyle
    public let caption: HanaTextStyle
    public let caption2: HanaTextStyle
    public let code: HanaTextStyle

    public static let standard = HanaTypography(
        display: HanaTextStyle(size: 34, lineHeight: 40.8, tracking: -0.85, weight: .semibold, numericWeight: 600, relativeTo: .largeTitle),
        title1: HanaTextStyle(size: 28, lineHeight: 35, tracking: -0.56, weight: .semibold, numericWeight: 600, relativeTo: .title),
        title2: HanaTextStyle(size: 24, lineHeight: 31.2, tracking: -0.48, weight: .semibold, numericWeight: 600, relativeTo: .title2),
        title3: HanaTextStyle(size: 20, lineHeight: 27, tracking: -0.2, weight: .semibold, numericWeight: 600, relativeTo: .title3),
        headline: HanaTextStyle(size: 17, lineHeight: 23.8, tracking: -0.17, weight: .semibold, numericWeight: 600, relativeTo: .headline),
        bodyLg: HanaTextStyle(size: 15, lineHeight: 24, tracking: -0.075, weight: .regular, numericWeight: 400, relativeTo: .body),
        body: HanaTextStyle(size: 14, lineHeight: 21.7, tracking: -0.07, weight: .regular, numericWeight: 400, relativeTo: .callout),
        label: HanaTextStyle(size: 14, lineHeight: 19.6, tracking: -0.07, weight: .medium, numericWeight: 500, relativeTo: .subheadline),
        callout: HanaTextStyle(size: 13, lineHeight: 19.5, tracking: 0, weight: .regular, numericWeight: 400, relativeTo: .footnote),
        caption: HanaTextStyle(size: 12, lineHeight: 17.4, tracking: 0, weight: .regular, numericWeight: 400, relativeTo: .caption),
        caption2: HanaTextStyle(size: 11, lineHeight: 15.4, tracking: 0.11, weight: .medium, numericWeight: 500, relativeTo: .caption2),
        code: HanaTextStyle(size: 13, lineHeight: 20, tracking: 0, weight: .regular, numericWeight: 400, relativeTo: .footnote, isMonospace: true)
    )
}

public struct HanaCubicBezier: Sendable, Equatable {
    public let x1: Double, y1: Double, x2: Double, y2: Double
    public init(x1: Double, y1: Double, x2: Double, y2: Double) {
        self.x1 = x1; self.y1 = y1; self.x2 = x2; self.y2 = y2
    }
    public func animation(duration: TimeInterval) -> Animation {
        .timingCurve(x1, y1, x2, y2, duration: duration)
    }
}

public struct HanaMotion: Sendable, Equatable {
    public var instant: TimeInterval = 0.08
    public var fast: TimeInterval = 0.14
    public var base: TimeInterval = 0.22
    public var slow: TimeInterval = 0.36
    public var easingStandard = HanaCubicBezier(x1: 0.2, y1: 0, x2: 0, y2: 1)
    public var easingOut = HanaCubicBezier(x1: 0.16, y1: 1, x2: 0.3, y2: 1)
    public var easingIn = HanaCubicBezier(x1: 0.4, y1: 0, x2: 1, y2: 1)
    public var easingSheet = HanaCubicBezier(x1: 0.32, y1: 0.72, x2: 0, y2: 1)
    public var scalePressed: CGFloat = 0.97
    public static let standard = HanaMotion()
    public init() {}
}

public struct HanaZIndex: Sendable, Equatable {
    public var base: Double = 0
    public var sticky: Double = 10
    public var nav: Double = 20
    public var overlay: Double = 40
    public var modal: Double = 50
    public var popover: Double = 60
    public var toast: Double = 70
    public var tooltip: Double = 80
    public static let standard = HanaZIndex()
    public init() {}
}

public struct HanaLayout: Sendable, Equatable {
    public var compact: CGFloat = 600
    public var medium: CGFloat = 840
    public var expanded: CGFloat = 1200
    public var containerNarrow: CGFloat = 720
    public var containerWide: CGFloat = 1120
    public var panelSm: CGFloat = 360
    public var panelMd: CGFloat = 420
    public var sidebarWidth: CGFloat = 240
    public var sidebarRailWidth: CGFloat = 64
    public var pageGutter: CGFloat = 24
    public var pageGutterCompact: CGFloat = 16
    public var shellBarHeight: CGFloat = 52
    public static let standard = HanaLayout()
    public init() {}
}

/// 편의: 시스템 모양을 따르는 동적 Semantic Color (Scoped Theme가 필요하면 @Environment(\.hanaTheme)을 사용한다).
public extension Color {
    static let hanaBackground = Color.hanaDynamic(light: 0xF5F4F2, lightAlpha: 1, dark: 0x2E2B29, darkAlpha: 1)
    static let hanaSurface = Color.hanaDynamic(light: 0xFFFFFF, lightAlpha: 1, dark: 0x383633, darkAlpha: 1)
    static let hanaSurfaceSubtle = Color.hanaDynamic(light: 0xFBFAF9, lightAlpha: 1, dark: 0x33302D, darkAlpha: 1)
    static let hanaSurfaceSecondary = Color.hanaDynamic(light: 0xF0EFED, lightAlpha: 1, dark: 0x46423F, darkAlpha: 1)
    static let hanaSurfaceTertiary = Color.hanaDynamic(light: 0xE8E6E3, lightAlpha: 1, dark: 0x4F4B47, darkAlpha: 1)
    static let hanaSurfaceOverlay = Color.hanaDynamic(light: 0xFFFFFF, lightAlpha: 1, dark: 0x484441, darkAlpha: 1)
    static let hanaBorderOverlay = Color.hanaDynamic(light: 0x000000, lightAlpha: 0, dark: 0xFFFFFF, darkAlpha: 0.08)
    static let hanaScrim = Color.hanaDynamic(light: 0x1C1917, lightAlpha: 0.32, dark: 0x141210, darkAlpha: 0.5)
    static let hanaBorder = Color.hanaDynamic(light: 0xE8E6E3, lightAlpha: 1, dark: 0x4A4642, darkAlpha: 1)
    static let hanaBorderStrong = Color.hanaDynamic(light: 0xD3CFCB, lightAlpha: 1, dark: 0x5C5853, darkAlpha: 1)
    static let hanaTextPrimary = Color.hanaDynamic(light: 0x1C1917, lightAlpha: 1, dark: 0xEBEBEA, darkAlpha: 1)
    static let hanaTextSecondary = Color.hanaDynamic(light: 0x6C6661, lightAlpha: 1, dark: 0xBEBDBB, darkAlpha: 1)
    static let hanaTextTertiary = Color.hanaDynamic(light: 0x89827D, lightAlpha: 1, dark: 0x9A9895, darkAlpha: 1)
    static let hanaTextDisabled = Color.hanaDynamic(light: 0xBDB8B3, lightAlpha: 1, dark: 0x5C5853, darkAlpha: 1)
    static let hanaTextInverse = Color.hanaDynamic(light: 0xFFFFFF, lightAlpha: 1, dark: 0x2E2B29, darkAlpha: 1)
    static let hanaSurfaceInverse = Color.hanaDynamic(light: 0x1C1917, lightAlpha: 1, dark: 0xEBEBEA, darkAlpha: 1)
    static let hanaAccent = Color.hanaDynamic(light: 0xF2C230, lightAlpha: 1, dark: 0xF2C230, darkAlpha: 1)
    static let hanaAccentHover = Color.hanaDynamic(light: 0xDFB32B, lightAlpha: 1, dark: 0xF4CA57, darkAlpha: 1)
    static let hanaAccentPressed = Color.hanaDynamic(light: 0xDCAC1E, lightAlpha: 1, dark: 0xDCAC1E, darkAlpha: 1)
    static let hanaTextOnAccent = Color.hanaDynamic(light: 0x1C1917, lightAlpha: 1, dark: 0x1C1917, darkAlpha: 1)
    static let hanaAccentText = Color.hanaDynamic(light: 0x8B6A10, lightAlpha: 1, dark: 0xF2C230, darkAlpha: 1)
    static let hanaAccentSubtle = Color.hanaDynamic(light: 0xFEF6D4, lightAlpha: 1, dark: 0x60553B, darkAlpha: 1)
    static let hanaAccentSubtleText = Color.hanaDynamic(light: 0x6B520E, lightAlpha: 1, dark: 0xF9E491, darkAlpha: 1)
    static let hanaFocusRing = Color.hanaDynamic(light: 0x1C1917, lightAlpha: 1, dark: 0xF2C230, darkAlpha: 1)
    static let hanaSuccessText = Color.hanaDynamic(light: 0x15803D, lightAlpha: 1, dark: 0x5CCF86, darkAlpha: 1)
    static let hanaSuccessSubtle = Color.hanaDynamic(light: 0xF0FDF4, lightAlpha: 1, dark: 0x5CCF86, darkAlpha: 0.14)
    static let hanaSuccess = Color.hanaDynamic(light: 0x16A34A, lightAlpha: 1, dark: 0x3FB27F, darkAlpha: 1)
    static let hanaWarningText = Color.hanaDynamic(light: 0xC2410C, lightAlpha: 1, dark: 0xFB9A50, darkAlpha: 1)
    static let hanaWarningSubtle = Color.hanaDynamic(light: 0xFFF7ED, lightAlpha: 1, dark: 0xFB9A50, darkAlpha: 0.14)
    static let hanaWarning = Color.hanaDynamic(light: 0xEA580C, lightAlpha: 1, dark: 0xE8743A, darkAlpha: 1)
    static let hanaDangerText = Color.hanaDynamic(light: 0xDC2626, lightAlpha: 1, dark: 0xF87777, darkAlpha: 1)
    static let hanaDangerSubtle = Color.hanaDynamic(light: 0xFEF2F2, lightAlpha: 1, dark: 0xF87777, darkAlpha: 0.14)
    static let hanaDanger = Color.hanaDynamic(light: 0xDC2626, lightAlpha: 1, dark: 0xE05656, darkAlpha: 1)
    static let hanaInfoText = Color.hanaDynamic(light: 0x2563EB, lightAlpha: 1, dark: 0x6AA8F7, darkAlpha: 1)
    static let hanaInfoSubtle = Color.hanaDynamic(light: 0xEFF6FF, lightAlpha: 1, dark: 0x6AA8F7, darkAlpha: 0.14)
    static let hanaInfo = Color.hanaDynamic(light: 0x2563EB, lightAlpha: 1, dark: 0x5B8DEF, darkAlpha: 1)
    static let hanaVioletText = Color.hanaDynamic(light: 0x6D28D9, lightAlpha: 1, dark: 0xB39BF5, darkAlpha: 1)
    static let hanaVioletSubtle = Color.hanaDynamic(light: 0xF5F3FF, lightAlpha: 1, dark: 0xB39BF5, darkAlpha: 0.15)
    static let hanaViolet = Color.hanaDynamic(light: 0x7C3AED, lightAlpha: 1, dark: 0x9B7CF0, darkAlpha: 1)
    static let hanaStateHover = Color.hanaDynamic(light: 0x1C1917, lightAlpha: 0.04, dark: 0xFFFFFF, darkAlpha: 0.05)
    static let hanaStatePressed = Color.hanaDynamic(light: 0x1C1917, lightAlpha: 0.08, dark: 0xFFFFFF, darkAlpha: 0.09)
    static let hanaTextOnDanger = Color.hanaDynamic(light: 0xFFFFFF, lightAlpha: 1, dark: 0xFFFFFF, darkAlpha: 1)
    static let hanaIconSecondary = Color.hanaDynamic(light: 0x6C6661, lightAlpha: 1, dark: 0xC2BFBC, darkAlpha: 1)
    static let hanaBorderControl = Color.hanaDynamic(light: 0xDEDBD8, lightAlpha: 1, dark: 0x4F4B47, darkAlpha: 1)
    static let hanaBorderSelection = Color.hanaDynamic(light: 0x89827D, lightAlpha: 1, dark: 0x84817E, darkAlpha: 1)
    static let hanaTextPlaceholder = Color.hanaDynamic(light: 0x6C6661, lightAlpha: 1, dark: 0xBEBDBB, darkAlpha: 1)
    static let hanaSkeleton = Color.hanaDynamic(light: 0xDEDBD8, lightAlpha: 1, dark: 0x4F4B47, darkAlpha: 1)
    static let hanaSkeletonHighlight = Color.hanaDynamic(light: 0xFFFFFF, lightAlpha: 0.6, dark: 0xFFFFFF, darkAlpha: 0.06)
    static let hanaMediaScrim = Color.hanaDynamic(light: 0x141210, lightAlpha: 0.4, dark: 0x141210, darkAlpha: 0.4)
    static let hanaMediaScrimStrong = Color.hanaDynamic(light: 0x141210, lightAlpha: 0.92, dark: 0x141210, darkAlpha: 0.92)
    static let hanaSurfaceOnMedia = Color.hanaDynamic(light: 0x141210, lightAlpha: 0.64, dark: 0x141210, darkAlpha: 0.64)
    static let hanaSurfaceOnMediaHover = Color.hanaDynamic(light: 0x141210, lightAlpha: 0.78, dark: 0x141210, darkAlpha: 0.78)
    static let hanaTextOnMedia = Color.hanaDynamic(light: 0xFFFFFF, lightAlpha: 1, dark: 0xFFFFFF, darkAlpha: 1)
    static let hanaTextOnMediaSecondary = Color.hanaDynamic(light: 0xFFFFFF, lightAlpha: 0.76, dark: 0xFFFFFF, darkAlpha: 0.76)
    static let hanaBorderOnMedia = Color.hanaDynamic(light: 0xFFFFFF, lightAlpha: 0.44, dark: 0xFFFFFF, darkAlpha: 0.44)
    static let hanaData1 = Color.hanaDynamic(light: 0xF2C230, lightAlpha: 1, dark: 0xD9B54A, darkAlpha: 1)
    static let hanaData2 = Color.hanaDynamic(light: 0x5B8DEF, lightAlpha: 1, dark: 0x6C95E0, darkAlpha: 1)
    static let hanaData3 = Color.hanaDynamic(light: 0x3FB27F, lightAlpha: 1, dark: 0x4CAA80, darkAlpha: 1)
    static let hanaData4 = Color.hanaDynamic(light: 0xE8743A, lightAlpha: 1, dark: 0xD9824F, darkAlpha: 1)
    static let hanaData5 = Color.hanaDynamic(light: 0xA67DE8, lightAlpha: 1, dark: 0xA088DD, darkAlpha: 1)
    static let hanaData6 = Color.hanaDynamic(light: 0x3AB4C8, lightAlpha: 1, dark: 0x4DAAB8, darkAlpha: 1)
    static let hanaData7 = Color.hanaDynamic(light: 0xD9628F, lightAlpha: 1, dark: 0xCC7598, darkAlpha: 1)
    static let hanaData8 = Color.hanaDynamic(light: 0x9A948E, lightAlpha: 1, dark: 0x8F8A85, darkAlpha: 1)
    static let hanaDataMuted = Color.hanaDynamic(light: 0xDEDBD8, lightAlpha: 1, dark: 0x5C5853, darkAlpha: 1)
    static let hanaAvatar1Bg = Color.hanaDynamic(light: 0xFCEFB5, lightAlpha: 1, dark: 0x4A3D12, darkAlpha: 1)
    static let hanaAvatar1Fg = Color.hanaDynamic(light: 0x6B520E, lightAlpha: 1, dark: 0xF9E491, darkAlpha: 1)
    static let hanaAvatar2Bg = Color.hanaDynamic(light: 0xFFEDD5, lightAlpha: 1, dark: 0x4D2A14, darkAlpha: 1)
    static let hanaAvatar2Fg = Color.hanaDynamic(light: 0x9A3412, lightAlpha: 1, dark: 0xFDBA74, darkAlpha: 1)
    static let hanaAvatar3Bg = Color.hanaDynamic(light: 0xFEE2E2, lightAlpha: 1, dark: 0x4C1F1F, darkAlpha: 1)
    static let hanaAvatar3Fg = Color.hanaDynamic(light: 0x991B1B, lightAlpha: 1, dark: 0xFCA5A5, darkAlpha: 1)
    static let hanaAvatar4Bg = Color.hanaDynamic(light: 0xFCE7F3, lightAlpha: 1, dark: 0x4A1D33, darkAlpha: 1)
    static let hanaAvatar4Fg = Color.hanaDynamic(light: 0x9D174D, lightAlpha: 1, dark: 0xF9A8D4, darkAlpha: 1)
    static let hanaAvatar5Bg = Color.hanaDynamic(light: 0xEDE9FE, lightAlpha: 1, dark: 0x34275A, darkAlpha: 1)
    static let hanaAvatar5Fg = Color.hanaDynamic(light: 0x5B21B6, lightAlpha: 1, dark: 0xC4B5FD, darkAlpha: 1)
    static let hanaAvatar6Bg = Color.hanaDynamic(light: 0xDBEAFE, lightAlpha: 1, dark: 0x1E3050, darkAlpha: 1)
    static let hanaAvatar6Fg = Color.hanaDynamic(light: 0x1E40AF, lightAlpha: 1, dark: 0x93C5FD, darkAlpha: 1)
    static let hanaAvatar7Bg = Color.hanaDynamic(light: 0xCCFBF1, lightAlpha: 1, dark: 0x133F3C, darkAlpha: 1)
    static let hanaAvatar7Fg = Color.hanaDynamic(light: 0x115E59, lightAlpha: 1, dark: 0x5EEAD4, darkAlpha: 1)
    static let hanaAvatar8Bg = Color.hanaDynamic(light: 0xDCFCE7, lightAlpha: 1, dark: 0x173D25, darkAlpha: 1)
    static let hanaAvatar8Fg = Color.hanaDynamic(light: 0x166534, lightAlpha: 1, dark: 0x86EFAC, darkAlpha: 1)
}

public extension Color {
    init(hanaRGB rgb: UInt32, alpha: Double = 1) {
        self.init(.sRGB, red: Double((rgb >> 16) & 0xFF) / 255, green: Double((rgb >> 8) & 0xFF) / 255, blue: Double(rgb & 0xFF) / 255, opacity: alpha)
    }

    static func hanaDynamic(light: UInt32, lightAlpha: Double, dark: UInt32, darkAlpha: Double) -> Color {
        func comps(_ rgb: UInt32) -> (CGFloat, CGFloat, CGFloat) {
            (CGFloat((rgb >> 16) & 0xFF) / 255, CGFloat((rgb >> 8) & 0xFF) / 255, CGFloat(rgb & 0xFF) / 255)
        }
        let (lr, lg, lb) = comps(light)
        let (dr, dg, db) = comps(dark)
        #if canImport(UIKit)
        return Color(uiColor: UIColor { traits in
            traits.userInterfaceStyle == .dark
                ? UIColor(red: dr, green: dg, blue: db, alpha: CGFloat(darkAlpha))
                : UIColor(red: lr, green: lg, blue: lb, alpha: CGFloat(lightAlpha))
        })
        #elseif canImport(AppKit)
        return Color(nsColor: NSColor(name: nil) { appearance in
            appearance.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua
                ? NSColor(srgbRed: dr, green: dg, blue: db, alpha: CGFloat(darkAlpha))
                : NSColor(srgbRed: lr, green: lg, blue: lb, alpha: CGFloat(lightAlpha))
        })
        #else
        return Color(hanaRGB: light, alpha: lightAlpha)
        #endif
    }
}
