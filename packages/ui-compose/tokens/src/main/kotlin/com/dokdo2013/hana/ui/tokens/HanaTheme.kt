package com.dokdo2013.hana.ui.tokens

import android.graphics.BlurMaskFilter
import android.os.Build
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.ReadOnlyComposable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Paint
import androidx.compose.ui.graphics.drawscope.drawIntoCanvas
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.text.ExperimentalTextApi
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontVariation
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import kotlin.math.pow

enum class HanaAppearance { System, Light, Dark }

enum class HanaControlSize(
    val height: Dp,
    val horizontalPadding: Dp,
    val cornerRadius: Dp,
    val iconSize: Dp,
) {
    Xs(height = 28.dp, horizontalPadding = 10.dp, cornerRadius = 6.dp, iconSize = 14.dp),
    Sm(height = 32.dp, horizontalPadding = 12.dp, cornerRadius = 10.dp, iconSize = 16.dp),
    Md(height = 40.dp, horizontalPadding = 16.dp, cornerRadius = 14.dp, iconSize = 18.dp),
    Lg(height = 52.dp, horizontalPadding = 20.dp, cornerRadius = 18.dp, iconSize = 20.dp);

    fun textStyle(typography: HanaTypography): TextStyle = when (this) {
        Xs -> typography.caption
        Sm -> typography.callout
        Md -> typography.label
        Lg -> typography.bodyLg
    }
}

enum class HanaWindowClass {
    Compact,
    Medium,
    Expanded;

    companion object {
        fun fromWidth(width: Dp, layout: HanaLayout = HanaLayout()): HanaWindowClass = when {
            width < layout.compact -> Compact
            width < layout.medium -> Medium
            else -> Expanded
        }
    }
}

/** Computes WCAG 2.1 relative luminance in [0.0, 1.0] for an sRGB [Color]. */
fun relativeLuminance(color: Color): Double {
    fun lin(c: Float): Double = if (c <= 0.04045f) c / 12.92 else ((c + 0.055) / 1.055).pow(2.4)
    return 0.2126 * lin(color.red) + 0.7152 * lin(color.green) + 0.0722 * lin(color.blue)
}

/** Computes WCAG 2.1 contrast ratio in [1.0, 21.0] between two colors. */
fun contrastRatio(a: Color, b: Color): Double {
    val l1 = relativeLuminance(a)
    val l2 = relativeLuminance(b)
    return (maxOf(l1, l2) + 0.05) / (minOf(l1, l2) + 0.05)
}

/** Custom product accent override with automatic WCAG contrast foreground & hover/pressed/subtle calculation. */
@Immutable
data class HanaAccent(
    val color: Color,
    val textOnAccent: Color? = null,
) {
    fun applyTo(base: HanaColorScheme): HanaColorScheme {
        fun mix(a: Color, b: Color, t: Float): Color = Color(
            red = a.red + (b.red - a.red) * t,
            green = a.green + (b.green - a.green) * t,
            blue = a.blue + (b.blue - a.blue) * t,
            alpha = 1f,
        )

        val rawHover = if (base.isDark) mix(color, Color.White, 0.12f) else mix(color, Color.Black, 0.08f)
        val rawPressed = mix(color, Color.Black, if (base.isDark) 0.12f else 0.16f)
        val rawStates = listOf(color, rawHover, rawPressed)
        val fg = textOnAccent ?: run {
            val worstLight = rawStates.minOf { contrastRatio(it, HanaPrimitives.gray0) }
            val worstDark = rawStates.minOf { contrastRatio(it, HanaPrimitives.gray12) }
            if (worstLight >= worstDark) HanaPrimitives.gray0 else HanaPrimitives.gray12
        }
        val (resolvedAccent, resolvedHover, resolvedPressed) = if (textOnAccent != null) {
            Triple(color, rawHover, rawPressed)
        } else {
            val target = if (relativeLuminance(fg) > 0.5) Color.Black else Color.White
            fun ensureContrast(candidate: Color, minContrast: Double = 4.505): Color {
                if (contrastRatio(candidate, fg) >= minContrast) return candidate
                var lo = 0f
                var hi = 1f
                repeat(24) {
                    val mid = (lo + hi) * 0.5f
                    if (contrastRatio(mix(candidate, target, mid), fg) >= minContrast) {
                        hi = mid
                    } else {
                        lo = mid
                    }
                }
                return mix(candidate, target, hi)
            }
            Triple(
                ensureContrast(color),
                ensureContrast(rawHover),
                ensureContrast(rawPressed),
            )
        }
        return if (base.isDark) {
            base.copy(
                accent = resolvedAccent,
                accentHover = resolvedHover,
                accentPressed = resolvedPressed,
                textOnAccent = fg,
                accentText = mix(resolvedAccent, Color.White, 0.15f),
                accentSubtle = resolvedAccent.copy(alpha = 0.22f),
                accentSubtleText = mix(resolvedAccent, Color.White, 0.45f),
                focusRing = resolvedAccent,
            )
        } else {
            val lightAccentText = if (contrastRatio(resolvedAccent, base.surface) < 4.5) {
                mix(resolvedAccent, Color.Black, 0.42f)
            } else {
                resolvedAccent
            }
            base.copy(
                accent = resolvedAccent,
                accentHover = resolvedHover,
                accentPressed = resolvedPressed,
                textOnAccent = fg,
                accentText = lightAccentText,
                accentSubtle = resolvedAccent.copy(alpha = 0.14f),
                accentSubtleText = mix(resolvedAccent, Color.Black, 0.48f),
            )
        }
    }
}

/** Bundled variable TTF font families (Pretendard for sans, Geist Mono for code). */
object HanaFonts {
    @OptIn(ExperimentalTextApi::class)
    val sans: FontFamily by lazy {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            FontFamily(
                Font(R.font.pretendard_variable, FontWeight.Normal, variationSettings = FontVariation.Settings(FontVariation.weight(400))),
                Font(R.font.pretendard_variable, FontWeight.Medium, variationSettings = FontVariation.Settings(FontVariation.weight(500))),
                Font(R.font.pretendard_variable, FontWeight.SemiBold, variationSettings = FontVariation.Settings(FontVariation.weight(600))),
                Font(R.font.pretendard_variable, FontWeight.Bold, variationSettings = FontVariation.Settings(FontVariation.weight(700))),
            )
        } else {
            FontFamily.SansSerif
        }
    }

    @OptIn(ExperimentalTextApi::class)
    val mono: FontFamily by lazy {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            FontFamily(
                Font(R.font.geist_mono_variable, FontWeight.Normal, variationSettings = FontVariation.Settings(FontVariation.weight(400))),
                Font(R.font.geist_mono_variable, FontWeight.Medium, variationSettings = FontVariation.Settings(FontVariation.weight(500))),
                Font(R.font.geist_mono_variable, FontWeight.SemiBold, variationSettings = FontVariation.Settings(FontVariation.weight(600))),
            )
        } else {
            FontFamily.Monospace
        }
    }
}

@Immutable
data class HanaThemeValues(
    val color: HanaColorScheme = HanaLightColorScheme,
    val shadow: HanaShadowScheme = HanaLightShadowScheme,
    val space: HanaSpace = HanaSpace(),
    val radius: HanaRadius = HanaRadius(),
    val border: HanaBorder = HanaBorder(),
    val size: HanaSize = HanaSize(),
    val typography: HanaTypography = HanaTypography.default(),
    val motion: HanaMotion = HanaMotion(),
    val zIndex: HanaZIndex = HanaZIndex(),
    val layout: HanaLayout = HanaLayout(),
    val defaultControlSize: HanaControlSize = HanaControlSize.Md,
) {
    val isDark: Boolean get() = color.isDark
}

val LocalHanaTheme = staticCompositionLocalOf { HanaThemeValues() }
val LocalHanaColorScheme = staticCompositionLocalOf { HanaLightColorScheme }
val LocalHanaContentColor = staticCompositionLocalOf { HanaLightColorScheme.textPrimary }

object HanaTheme {
    val values: HanaThemeValues
        @Composable @ReadOnlyComposable get() = LocalHanaTheme.current
    val color: HanaColorScheme
        @Composable @ReadOnlyComposable get() = LocalHanaTheme.current.color
    val shadow: HanaShadowScheme
        @Composable @ReadOnlyComposable get() = LocalHanaTheme.current.shadow
    val space: HanaSpace
        @Composable @ReadOnlyComposable get() = LocalHanaTheme.current.space
    val radius: HanaRadius
        @Composable @ReadOnlyComposable get() = LocalHanaTheme.current.radius
    val border: HanaBorder
        @Composable @ReadOnlyComposable get() = LocalHanaTheme.current.border
    val size: HanaSize
        @Composable @ReadOnlyComposable get() = LocalHanaTheme.current.size
    val typography: HanaTypography
        @Composable @ReadOnlyComposable get() = LocalHanaTheme.current.typography
    val motion: HanaMotion
        @Composable @ReadOnlyComposable get() = LocalHanaTheme.current.motion
    val zIndex: HanaZIndex
        @Composable @ReadOnlyComposable get() = LocalHanaTheme.current.zIndex
    val layout: HanaLayout
        @Composable @ReadOnlyComposable get() = LocalHanaTheme.current.layout
    val defaultControlSize: HanaControlSize
        @Composable @ReadOnlyComposable get() = LocalHanaTheme.current.defaultControlSize
}

@Composable
fun HanaTheme(
    appearance: HanaAppearance = HanaAppearance.System,
    accent: HanaAccent? = null,
    radiusScale: Float = 1f,
    defaultControlSize: HanaControlSize = HanaControlSize.Md,
    useBundledFonts: Boolean = true,
    content: @Composable () -> Unit,
) {
    val dark = when (appearance) {
        HanaAppearance.System -> isSystemInDarkTheme()
        HanaAppearance.Light -> false
        HanaAppearance.Dark -> true
    }
    val baseColors = if (dark) HanaDarkColorScheme else HanaLightColorScheme
    val colors = accent?.applyTo(baseColors) ?: baseColors
    val shadows = if (dark) HanaDarkShadowScheme else HanaLightShadowScheme
    val radius = if (radiusScale == 1f) HanaRadius() else HanaRadius().scaled(radiusScale)
    val typography = if (useBundledFonts) {
        HanaTypography.default(sans = HanaFonts.sans, mono = HanaFonts.mono)
    } else {
        HanaTypography.default()
    }
    val values = HanaThemeValues(
        color = colors,
        shadow = shadows,
        radius = radius,
        typography = typography,
        defaultControlSize = defaultControlSize,
    )
    CompositionLocalProvider(
        LocalHanaTheme provides values,
        LocalHanaColorScheme provides colors,
        LocalHanaContentColor provides colors.textPrimary,
        content = content,
    )
}

/** Multi-layer drop shadow matching CSS box-shadow tokens (offset, blur, spread). */
fun Modifier.hanaShadow(
    layers: List<HanaShadowLayer>,
    cornerRadius: Dp = 0.dp,
): Modifier = drawBehind {
    val radiusPx = cornerRadius.toPx()
    drawIntoCanvas { canvas ->
        for (layer in layers) {
            val spreadPx = layer.spread.toPx()
            val blurPx = layer.blur.toPx()
            val offsetXPx = layer.offsetX.toPx()
            val offsetYPx = layer.offsetY.toPx()
            val paint = Paint()
            val fw = paint.asFrameworkPaint()
            fw.color = layer.color.toArgb()
            fw.isAntiAlias = true
            if (blurPx > 0f) {
                fw.maskFilter = BlurMaskFilter(blurPx, BlurMaskFilter.Blur.NORMAL)
            }
            canvas.drawRoundRect(
                left = offsetXPx - spreadPx,
                top = offsetYPx - spreadPx,
                right = size.width + offsetXPx + spreadPx,
                bottom = size.height + offsetYPx + spreadPx,
                radiusX = radiusPx + spreadPx,
                radiusY = radiusPx + spreadPx,
                paint = paint,
            )
        }
    }
}
