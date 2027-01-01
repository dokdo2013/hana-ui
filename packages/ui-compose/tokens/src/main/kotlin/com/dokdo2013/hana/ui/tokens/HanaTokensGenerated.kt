// Hana UI tokens. 생성 파일: packages/ui/scripts/build-tokens.mjs (원본 packages/ui/tokens/*.json). 손으로 고치지 않는다.
@file:Suppress("unused", "MemberVisibilityCanBePrivate")

package com.dokdo2013.hana.ui.tokens

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

/** 원색(primitive). 제품 코드는 HanaTheme.color(semantic)만 사용한다. */
object HanaPrimitives {
    val gray0 = Color(0xFFFFFFFF)
    val gray1 = Color(0xFFFBFAF9)
    val gray2 = Color(0xFFF5F4F2)
    val gray3 = Color(0xFFF0EFED)
    val gray4 = Color(0xFFE8E6E3)
    val gray5 = Color(0xFFDEDBD8)
    val gray6 = Color(0xFFD3CFCB)
    val gray7 = Color(0xFFBDB8B3)
    val gray8 = Color(0xFFA39D97)
    val gray9 = Color(0xFF89827D)
    val gray10 = Color(0xFF6C6661)
    val gray11 = Color(0xFF57534E)
    val gray12 = Color(0xFF1C1917)
    val grayDark1 = Color(0xFF2E2B29)
    val grayDark2 = Color(0xFF33302D)
    val grayDark3 = Color(0xFF383633)
    val grayDark4 = Color(0xFF3F3C39)
    val grayDark5 = Color(0xFF46423F)
    val grayDark6 = Color(0xFF4F4B47)
    val grayDark7 = Color(0xFF5C5853)
    val grayDark8 = Color(0xFF75706B)
    val grayDark9 = Color(0xFF84817E)
    val grayDark10 = Color(0xFF9A9895)
    val grayDark11 = Color(0xFFBEBDBB)
    val grayDark12 = Color(0xFFEBEBEA)
    val yellow1 = Color(0xFFFFFBEB)
    val yellow2 = Color(0xFFFEF6D4)
    val yellow3 = Color(0xFFFCEFB5)
    val yellow4 = Color(0xFFF9E491)
    val yellow5 = Color(0xFFF6D76A)
    val yellow6 = Color(0xFFF2C230)
    val yellow7 = Color(0xFFDCAC1E)
    val yellow8 = Color(0xFFB88C14)
    val yellow9 = Color(0xFF8B6A10)
    val yellow10 = Color(0xFF6B520E)
    val red1 = Color(0xFFFEF2F2)
    val red2 = Color(0xFFFEE2E2)
    val red3 = Color(0xFFFECACA)
    val red4 = Color(0xFFFCA5A5)
    val red5 = Color(0xFFF87171)
    val red6 = Color(0xFFEF4444)
    val red7 = Color(0xFFDC2626)
    val red8 = Color(0xFFB91C1C)
    val red9 = Color(0xFF991B1B)
    val red10 = Color(0xFF7F1D1D)
    val green1 = Color(0xFFF0FDF4)
    val green2 = Color(0xFFDCFCE7)
    val green3 = Color(0xFFBBF7D0)
    val green4 = Color(0xFF86EFAC)
    val green5 = Color(0xFF4ADE80)
    val green6 = Color(0xFF22C55E)
    val green7 = Color(0xFF16A34A)
    val green8 = Color(0xFF15803D)
    val green9 = Color(0xFF166534)
    val green10 = Color(0xFF14532D)
    val orange1 = Color(0xFFFFF7ED)
    val orange2 = Color(0xFFFFEDD5)
    val orange3 = Color(0xFFFED7AA)
    val orange4 = Color(0xFFFDBA74)
    val orange5 = Color(0xFFFB923C)
    val orange6 = Color(0xFFF97316)
    val orange7 = Color(0xFFEA580C)
    val orange8 = Color(0xFFC2410C)
    val orange9 = Color(0xFF9A3412)
    val orange10 = Color(0xFF7C2D12)
    val blue1 = Color(0xFFEFF6FF)
    val blue2 = Color(0xFFDBEAFE)
    val blue3 = Color(0xFFBFDBFE)
    val blue4 = Color(0xFF93C5FD)
    val blue5 = Color(0xFF60A5FA)
    val blue6 = Color(0xFF3B82F6)
    val blue7 = Color(0xFF2563EB)
    val blue8 = Color(0xFF1D4ED8)
    val blue9 = Color(0xFF1E40AF)
    val blue10 = Color(0xFF1E3A8A)
    val violet1 = Color(0xFFF5F3FF)
    val violet2 = Color(0xFFEDE9FE)
    val violet3 = Color(0xFFDDD6FE)
    val violet4 = Color(0xFFC4B5FD)
    val violet5 = Color(0xFFA78BFA)
    val violet6 = Color(0xFF8B5CF6)
    val violet7 = Color(0xFF7C3AED)
    val violet8 = Color(0xFF6D28D9)
    val violet9 = Color(0xFF5B21B6)
    val violet10 = Color(0xFF4C1D95)
    val brandGold1 = Color(0xFFFAE09E)
    val brandGold2 = Color(0xFFE3A53D)
    val brandGold3 = Color(0xFFB56E18)
    val chart1 = Color(0xFFF2C230)
    val chart2 = Color(0xFF5B8DEF)
    val chart3 = Color(0xFF3FB27F)
    val chart4 = Color(0xFFE8743A)
    val chart5 = Color(0xFFA67DE8)
    val chart6 = Color(0xFF3AB4C8)
    val chart7 = Color(0xFFD9628F)
    val chart8 = Color(0xFF9A948E)
}

/** 그림자 한 겹 (CSS box-shadow 한 겹과 동일). */
@Immutable
data class HanaShadowLayer(
    val offsetX: Dp,
    val offsetY: Dp,
    val blur: Dp,
    val spread: Dp,
    val color: Color,
)

@Immutable
data class HanaShadowScheme(
    val sm: List<HanaShadowLayer>,
    val md: List<HanaShadowLayer>,
    val lg: List<HanaShadowLayer>,
)

/** Semantic 색상 집합. data class이므로 copy()로 accent·부분 테마를 재정의할 수 있다. */
@Immutable
data class HanaColorScheme(
    val background: Color,
    val surface: Color,
    val surfaceSubtle: Color,
    val surfaceSecondary: Color,
    val surfaceTertiary: Color,
    val surfaceOverlay: Color,
    val borderOverlay: Color,
    val scrim: Color,
    val border: Color,
    val borderStrong: Color,
    val textPrimary: Color,
    val textSecondary: Color,
    val textTertiary: Color,
    val textDisabled: Color,
    val textInverse: Color,
    val surfaceInverse: Color,
    val accent: Color,
    val accentHover: Color,
    val accentPressed: Color,
    val textOnAccent: Color,
    val accentText: Color,
    val accentSubtle: Color,
    val accentSubtleText: Color,
    val focusRing: Color,
    val successText: Color,
    val successSubtle: Color,
    val success: Color,
    val warningText: Color,
    val warningSubtle: Color,
    val warning: Color,
    val dangerText: Color,
    val dangerSubtle: Color,
    val danger: Color,
    val infoText: Color,
    val infoSubtle: Color,
    val info: Color,
    val violetText: Color,
    val violetSubtle: Color,
    val violet: Color,
    val stateHover: Color,
    val statePressed: Color,
    val textOnDanger: Color,
    val iconSecondary: Color,
    val borderControl: Color,
    val borderSelection: Color,
    val textPlaceholder: Color,
    val skeleton: Color,
    val skeletonHighlight: Color,
    val mediaScrim: Color,
    val mediaScrimStrong: Color,
    val surfaceOnMedia: Color,
    val surfaceOnMediaHover: Color,
    val textOnMedia: Color,
    val textOnMediaSecondary: Color,
    val borderOnMedia: Color,
    val data1: Color,
    val data2: Color,
    val data3: Color,
    val data4: Color,
    val data5: Color,
    val data6: Color,
    val data7: Color,
    val data8: Color,
    val dataMuted: Color,
    val avatar1Bg: Color,
    val avatar1Fg: Color,
    val avatar2Bg: Color,
    val avatar2Fg: Color,
    val avatar3Bg: Color,
    val avatar3Fg: Color,
    val avatar4Bg: Color,
    val avatar4Fg: Color,
    val avatar5Bg: Color,
    val avatar5Fg: Color,
    val avatar6Bg: Color,
    val avatar6Fg: Color,
    val avatar7Bg: Color,
    val avatar7Fg: Color,
    val avatar8Bg: Color,
    val avatar8Fg: Color,
    val isDark: Boolean,
)

val HanaLightColorScheme = HanaColorScheme(
    background = Color(0xFFF5F4F2),
    surface = Color(0xFFFFFFFF),
    surfaceSubtle = Color(0xFFFBFAF9),
    surfaceSecondary = Color(0xFFF0EFED),
    surfaceTertiary = Color(0xFFE8E6E3),
    surfaceOverlay = Color(0xFFFFFFFF),
    borderOverlay = Color(0x00000000),
    scrim = Color(0x521C1917),
    border = Color(0xFFE8E6E3),
    borderStrong = Color(0xFFD3CFCB),
    textPrimary = Color(0xFF1C1917),
    textSecondary = Color(0xFF6C6661),
    textTertiary = Color(0xFF89827D),
    textDisabled = Color(0xFFBDB8B3),
    textInverse = Color(0xFFFFFFFF),
    surfaceInverse = Color(0xFF1C1917),
    accent = Color(0xFFF2C230),
    accentHover = Color(0xFFDFB32B),
    accentPressed = Color(0xFFDCAC1E),
    textOnAccent = Color(0xFF1C1917),
    accentText = Color(0xFF8B6A10),
    accentSubtle = Color(0xFFFEF6D4),
    accentSubtleText = Color(0xFF6B520E),
    focusRing = Color(0xFF1C1917),
    successText = Color(0xFF15803D),
    successSubtle = Color(0xFFF0FDF4),
    success = Color(0xFF16A34A),
    warningText = Color(0xFFC2410C),
    warningSubtle = Color(0xFFFFF7ED),
    warning = Color(0xFFEA580C),
    dangerText = Color(0xFFDC2626),
    dangerSubtle = Color(0xFFFEF2F2),
    danger = Color(0xFFDC2626),
    infoText = Color(0xFF2563EB),
    infoSubtle = Color(0xFFEFF6FF),
    info = Color(0xFF2563EB),
    violetText = Color(0xFF6D28D9),
    violetSubtle = Color(0xFFF5F3FF),
    violet = Color(0xFF7C3AED),
    stateHover = Color(0x0A1C1917),
    statePressed = Color(0x141C1917),
    textOnDanger = Color(0xFFFFFFFF),
    iconSecondary = Color(0xFF6C6661),
    borderControl = Color(0xFFDEDBD8),
    borderSelection = Color(0xFF89827D),
    textPlaceholder = Color(0xFF6C6661),
    skeleton = Color(0xFFDEDBD8),
    skeletonHighlight = Color(0x99FFFFFF),
    mediaScrim = Color(0x66141210),
    mediaScrimStrong = Color(0xEB141210),
    surfaceOnMedia = Color(0xA3141210),
    surfaceOnMediaHover = Color(0xC7141210),
    textOnMedia = Color(0xFFFFFFFF),
    textOnMediaSecondary = Color(0xC2FFFFFF),
    borderOnMedia = Color(0x70FFFFFF),
    data1 = Color(0xFFF2C230),
    data2 = Color(0xFF5B8DEF),
    data3 = Color(0xFF3FB27F),
    data4 = Color(0xFFE8743A),
    data5 = Color(0xFFA67DE8),
    data6 = Color(0xFF3AB4C8),
    data7 = Color(0xFFD9628F),
    data8 = Color(0xFF9A948E),
    dataMuted = Color(0xFFDEDBD8),
    avatar1Bg = Color(0xFFFCEFB5),
    avatar1Fg = Color(0xFF6B520E),
    avatar2Bg = Color(0xFFFFEDD5),
    avatar2Fg = Color(0xFF9A3412),
    avatar3Bg = Color(0xFFFEE2E2),
    avatar3Fg = Color(0xFF991B1B),
    avatar4Bg = Color(0xFFFCE7F3),
    avatar4Fg = Color(0xFF9D174D),
    avatar5Bg = Color(0xFFEDE9FE),
    avatar5Fg = Color(0xFF5B21B6),
    avatar6Bg = Color(0xFFDBEAFE),
    avatar6Fg = Color(0xFF1E40AF),
    avatar7Bg = Color(0xFFCCFBF1),
    avatar7Fg = Color(0xFF115E59),
    avatar8Bg = Color(0xFFDCFCE7),
    avatar8Fg = Color(0xFF166534),
    isDark = false,
)

val HanaDarkColorScheme = HanaColorScheme(
    background = Color(0xFF2E2B29),
    surface = Color(0xFF383633),
    surfaceSubtle = Color(0xFF33302D),
    surfaceSecondary = Color(0xFF46423F),
    surfaceTertiary = Color(0xFF4F4B47),
    surfaceOverlay = Color(0xFF484441),
    borderOverlay = Color(0x14FFFFFF),
    scrim = Color(0x80141210),
    border = Color(0xFF4A4642),
    borderStrong = Color(0xFF5C5853),
    textPrimary = Color(0xFFEBEBEA),
    textSecondary = Color(0xFFBEBDBB),
    textTertiary = Color(0xFF9A9895),
    textDisabled = Color(0xFF5C5853),
    textInverse = Color(0xFF2E2B29),
    surfaceInverse = Color(0xFFEBEBEA),
    accent = Color(0xFFF2C230),
    accentHover = Color(0xFFF4CA57),
    accentPressed = Color(0xFFDCAC1E),
    textOnAccent = Color(0xFF1C1917),
    accentText = Color(0xFFF2C230),
    accentSubtle = Color(0xFF60553B),
    accentSubtleText = Color(0xFFF9E491),
    focusRing = Color(0xFFF2C230),
    successText = Color(0xFF5CCF86),
    successSubtle = Color(0x245CCF86),
    success = Color(0xFF3FB27F),
    warningText = Color(0xFFFB9A50),
    warningSubtle = Color(0x24FB9A50),
    warning = Color(0xFFE8743A),
    dangerText = Color(0xFFF87777),
    dangerSubtle = Color(0x24F87777),
    danger = Color(0xFFE05656),
    infoText = Color(0xFF6AA8F7),
    infoSubtle = Color(0x246AA8F7),
    info = Color(0xFF5B8DEF),
    violetText = Color(0xFFB39BF5),
    violetSubtle = Color(0x26B39BF5),
    violet = Color(0xFF9B7CF0),
    stateHover = Color(0x0DFFFFFF),
    statePressed = Color(0x17FFFFFF),
    textOnDanger = Color(0xFFFFFFFF),
    iconSecondary = Color(0xFFC2BFBC),
    borderControl = Color(0xFF4F4B47),
    borderSelection = Color(0xFF84817E),
    textPlaceholder = Color(0xFFBEBDBB),
    skeleton = Color(0xFF4F4B47),
    skeletonHighlight = Color(0x0FFFFFFF),
    mediaScrim = Color(0x66141210),
    mediaScrimStrong = Color(0xEB141210),
    surfaceOnMedia = Color(0xA3141210),
    surfaceOnMediaHover = Color(0xC7141210),
    textOnMedia = Color(0xFFFFFFFF),
    textOnMediaSecondary = Color(0xC2FFFFFF),
    borderOnMedia = Color(0x70FFFFFF),
    data1 = Color(0xFFD9B54A),
    data2 = Color(0xFF6C95E0),
    data3 = Color(0xFF4CAA80),
    data4 = Color(0xFFD9824F),
    data5 = Color(0xFFA088DD),
    data6 = Color(0xFF4DAAB8),
    data7 = Color(0xFFCC7598),
    data8 = Color(0xFF8F8A85),
    dataMuted = Color(0xFF5C5853),
    avatar1Bg = Color(0xFF4A3D12),
    avatar1Fg = Color(0xFFF9E491),
    avatar2Bg = Color(0xFF4D2A14),
    avatar2Fg = Color(0xFFFDBA74),
    avatar3Bg = Color(0xFF4C1F1F),
    avatar3Fg = Color(0xFFFCA5A5),
    avatar4Bg = Color(0xFF4A1D33),
    avatar4Fg = Color(0xFFF9A8D4),
    avatar5Bg = Color(0xFF34275A),
    avatar5Fg = Color(0xFFC4B5FD),
    avatar6Bg = Color(0xFF1E3050),
    avatar6Fg = Color(0xFF93C5FD),
    avatar7Bg = Color(0xFF133F3C),
    avatar7Fg = Color(0xFF5EEAD4),
    avatar8Bg = Color(0xFF173D25),
    avatar8Fg = Color(0xFF86EFAC),
    isDark = true,
)

val HanaLightShadowScheme = HanaShadowScheme(
    sm = listOf(HanaShadowLayer(0.dp, 1.dp, 2.dp, 0.dp, Color(0x0F1C1917)), HanaShadowLayer(0.dp, 1.dp, 1.dp, 0.dp, Color(0x0A1C1917))),
    md = listOf(HanaShadowLayer(0.dp, 4.dp, 12.dp, 0.dp, Color(0x141C1917)), HanaShadowLayer(0.dp, 1.dp, 3.dp, 0.dp, Color(0x0F1C1917))),
    lg = listOf(HanaShadowLayer(0.dp, 12.dp, 32.dp, 0.dp, Color(0x241C1917)), HanaShadowLayer(0.dp, 2.dp, 6.dp, 0.dp, Color(0x0F1C1917))),
)

val HanaDarkShadowScheme = HanaShadowScheme(
    sm = listOf(HanaShadowLayer(0.dp, 1.dp, 2.dp, 0.dp, Color(0x2E000000))),
    md = listOf(HanaShadowLayer(0.dp, 4.dp, 14.dp, 0.dp, Color(0x3D000000))),
    lg = listOf(HanaShadowLayer(0.dp, 12.dp, 32.dp, 0.dp, Color(0x52000000))),
)

@Immutable
data class HanaSpace(
    val unit: Dp = 4.dp,
    val s0: Dp = 0.dp,
    val s1: Dp = 2.dp,
    val s2: Dp = 4.dp,
    val s3: Dp = 6.dp,
    val s4: Dp = 8.dp,
    val s5: Dp = 12.dp,
    val s6: Dp = 16.dp,
    val s7: Dp = 20.dp,
    val s8: Dp = 24.dp,
    val s9: Dp = 32.dp,
    val s10: Dp = 40.dp,
    val s11: Dp = 48.dp,
    val s12: Dp = 64.dp,
)

@Immutable
data class HanaRadius(
    val xs: Dp = 6.dp,
    val sm: Dp = 10.dp,
    val md: Dp = 14.dp,
    val lg: Dp = 18.dp,
    val xl: Dp = 22.dp,
    val xxl: Dp = 28.dp,
    val full: Dp = 999.dp,
) {
    fun scaled(scale: Float): HanaRadius = copy(
        xs = xs * scale,
        sm = sm * scale,
        md = md * scale,
        lg = lg * scale,
        xl = xl * scale,
        xxl = xxl * scale,
    )
}

@Immutable
data class HanaBorder(
    val thin: Dp = 1.dp,
    val thick: Dp = 1.5.dp,
    val focusRing: Dp = 2.dp,
)

@Immutable
data class HanaSize(
    val controlXs: Dp = 28.dp,
    val controlSm: Dp = 32.dp,
    val controlMd: Dp = 40.dp,
    val controlLg: Dp = 52.dp,
    val brandMark: Dp = 26.dp,
    val touchTarget: Dp = 44.dp,
    val iconSm: Dp = 16.dp,
    val iconMd: Dp = 20.dp,
    val iconLg: Dp = 24.dp,
)

@Immutable
data class HanaTypography(
    val display: TextStyle,
    val title1: TextStyle,
    val title2: TextStyle,
    val title3: TextStyle,
    val headline: TextStyle,
    val bodyLg: TextStyle,
    val body: TextStyle,
    val label: TextStyle,
    val callout: TextStyle,
    val caption: TextStyle,
    val caption2: TextStyle,
    val code: TextStyle,
) {
    companion object {
        fun default(
            sans: FontFamily = FontFamily.Default,
            mono: FontFamily = FontFamily.Monospace,
        ): HanaTypography = HanaTypography(
            display = TextStyle(fontFamily = sans, fontSize = 34.sp, lineHeight = 40.8.sp, letterSpacing = (-0.025).em, fontWeight = FontWeight(600)),
            title1 = TextStyle(fontFamily = sans, fontSize = 28.sp, lineHeight = 35.sp, letterSpacing = (-0.02).em, fontWeight = FontWeight(600)),
            title2 = TextStyle(fontFamily = sans, fontSize = 24.sp, lineHeight = 31.2.sp, letterSpacing = (-0.02).em, fontWeight = FontWeight(600)),
            title3 = TextStyle(fontFamily = sans, fontSize = 20.sp, lineHeight = 27.sp, letterSpacing = (-0.01).em, fontWeight = FontWeight(600)),
            headline = TextStyle(fontFamily = sans, fontSize = 17.sp, lineHeight = 23.8.sp, letterSpacing = (-0.01).em, fontWeight = FontWeight(600)),
            bodyLg = TextStyle(fontFamily = sans, fontSize = 15.sp, lineHeight = 24.sp, letterSpacing = (-0.005).em, fontWeight = FontWeight(400)),
            body = TextStyle(fontFamily = sans, fontSize = 14.sp, lineHeight = 21.7.sp, letterSpacing = (-0.005).em, fontWeight = FontWeight(400)),
            label = TextStyle(fontFamily = sans, fontSize = 14.sp, lineHeight = 19.6.sp, letterSpacing = (-0.005).em, fontWeight = FontWeight(500)),
            callout = TextStyle(fontFamily = sans, fontSize = 13.sp, lineHeight = 19.5.sp, letterSpacing = 0.em, fontWeight = FontWeight(400)),
            caption = TextStyle(fontFamily = sans, fontSize = 12.sp, lineHeight = 17.4.sp, letterSpacing = 0.em, fontWeight = FontWeight(400)),
            caption2 = TextStyle(fontFamily = sans, fontSize = 11.sp, lineHeight = 15.4.sp, letterSpacing = 0.01.em, fontWeight = FontWeight(500)),
            code = TextStyle(fontFamily = mono, fontSize = 13.sp, lineHeight = 20.sp, letterSpacing = 0.em, fontWeight = FontWeight(400)),
        )
    }
}

@Immutable
data class HanaMotion(
    val instantMs: Int = 80,
    val fastMs: Int = 140,
    val baseMs: Int = 220,
    val slowMs: Int = 360,
    val easingStandard: CubicBezierEasing = CubicBezierEasing(0.2f, 0f, 0f, 1f),
    val easingOut: CubicBezierEasing = CubicBezierEasing(0.16f, 1f, 0.3f, 1f),
    val easingIn: CubicBezierEasing = CubicBezierEasing(0.4f, 0f, 1f, 1f),
    val easingSheet: CubicBezierEasing = CubicBezierEasing(0.32f, 0.72f, 0f, 1f),
    val scalePressed: Float = 0.97f,
)

@Immutable
data class HanaZIndex(
    val base: Float = 0f,
    val sticky: Float = 10f,
    val nav: Float = 20f,
    val overlay: Float = 40f,
    val modal: Float = 50f,
    val popover: Float = 60f,
    val toast: Float = 70f,
    val tooltip: Float = 80f,
)

@Immutable
data class HanaLayout(
    val compact: Dp = 600.dp,
    val medium: Dp = 840.dp,
    val expanded: Dp = 1200.dp,
    val containerNarrow: Dp = 720.dp,
    val containerWide: Dp = 1120.dp,
    val panelSm: Dp = 360.dp,
    val panelMd: Dp = 420.dp,
    val sidebarWidth: Dp = 240.dp,
    val sidebarRailWidth: Dp = 64.dp,
    val pageGutter: Dp = 24.dp,
    val pageGutterCompact: Dp = 16.dp,
    val shellBarHeight: Dp = 52.dp,
)
