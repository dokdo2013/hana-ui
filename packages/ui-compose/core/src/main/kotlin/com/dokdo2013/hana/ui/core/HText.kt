package com.dokdo2013.hana.ui.core

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicText
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.TextLayoutResult
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.text.withStyle
import com.dokdo2013.hana.ui.tokens.HanaColorScheme
import com.dokdo2013.hana.ui.tokens.HanaTheme
import com.dokdo2013.hana.ui.tokens.HanaTypography
import com.dokdo2013.hana.ui.tokens.LocalHanaContentColor

enum class HTextVariant {
    Display,
    Title1,
    Title2,
    Title3,
    Headline,
    BodyLg,
    Body,
    Label,
    Callout,
    Caption,
    Caption2,
    Code,
}

enum class HTextTone {
    Primary,
    Secondary,
    Tertiary,
    Disabled,
    Inverse,
    Accent,
    Success,
    Warning,
    Danger,
    Info,
    Violet,
    OnMedia,
    OnMediaSecondary,
    Inherit,
}

fun HanaTypography.styleFor(variant: HTextVariant): TextStyle = when (variant) {
    HTextVariant.Display -> display
    HTextVariant.Title1 -> title1
    HTextVariant.Title2 -> title2
    HTextVariant.Title3 -> title3
    HTextVariant.Headline -> headline
    HTextVariant.BodyLg -> bodyLg
    HTextVariant.Body -> body
    HTextVariant.Label -> label
    HTextVariant.Callout -> callout
    HTextVariant.Caption -> caption
    HTextVariant.Caption2 -> caption2
    HTextVariant.Code -> code
}

fun HanaColorScheme.textColorFor(tone: HTextTone, inherited: Color): Color = when (tone) {
    HTextTone.Primary -> textPrimary
    HTextTone.Secondary -> textSecondary
    HTextTone.Tertiary -> textTertiary
    HTextTone.Disabled -> textDisabled
    HTextTone.Inverse -> textInverse
    HTextTone.Accent -> accentText
    HTextTone.Success -> successText
    HTextTone.Warning -> warningText
    HTextTone.Danger -> dangerText
    HTextTone.Info -> infoText
    HTextTone.Violet -> violetText
    HTextTone.OnMedia -> textOnMedia
    HTextTone.OnMediaSecondary -> textOnMediaSecondary
    HTextTone.Inherit -> inherited
}

@Composable
fun HText(
    text: String,
    modifier: Modifier = Modifier,
    variant: HTextVariant = HTextVariant.Body,
    tone: HTextTone = HTextTone.Primary,
    color: Color = Color.Unspecified,
    fontWeight: FontWeight? = null,
    textAlign: TextAlign = TextAlign.Unspecified,
    textDecoration: TextDecoration? = null,
    tabularNums: Boolean = false,
    maxLines: Int = Int.MAX_VALUE,
    minLines: Int = 1,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    onTextLayout: ((TextLayoutResult) -> Unit)? = null,
) {
    val inherited = LocalHanaContentColor.current
    val resolvedColor = if (color != Color.Unspecified) color else HanaTheme.color.textColorFor(tone, inherited)
    val base = HanaTheme.typography.styleFor(variant)
    val mergedStyle = base.copy(
        color = resolvedColor,
        fontWeight = fontWeight ?: base.fontWeight,
        textAlign = textAlign,
        textDecoration = textDecoration ?: base.textDecoration,
        fontFeatureSettings = if (tabularNums) "tnum" else base.fontFeatureSettings,
    )
    BasicText(
        text = text,
        modifier = modifier,
        style = mergedStyle,
        softWrap = softWrap,
        overflow = overflow,
        maxLines = maxLines,
        minLines = minLines,
        onTextLayout = onTextLayout,
    )
}

@Composable
fun HText(
    text: AnnotatedString,
    modifier: Modifier = Modifier,
    variant: HTextVariant = HTextVariant.Body,
    tone: HTextTone = HTextTone.Primary,
    color: Color = Color.Unspecified,
    fontWeight: FontWeight? = null,
    textAlign: TextAlign = TextAlign.Unspecified,
    tabularNums: Boolean = false,
    maxLines: Int = Int.MAX_VALUE,
    minLines: Int = 1,
    overflow: TextOverflow = TextOverflow.Clip,
    softWrap: Boolean = true,
    onTextLayout: ((TextLayoutResult) -> Unit)? = null,
) {
    val inherited = LocalHanaContentColor.current
    val resolvedColor = if (color != Color.Unspecified) color else HanaTheme.color.textColorFor(tone, inherited)
    val base = HanaTheme.typography.styleFor(variant)
    val mergedStyle = base.copy(
        color = resolvedColor,
        fontWeight = fontWeight ?: base.fontWeight,
        textAlign = textAlign,
        fontFeatureSettings = if (tabularNums) "tnum" else base.fontFeatureSettings,
    )
    BasicText(
        text = text,
        modifier = modifier,
        style = mergedStyle,
        softWrap = softWrap,
        overflow = overflow,
        maxLines = maxLines,
        minLines = minLines,
        onTextLayout = onTextLayout,
    )
}

/** Pure helper computing case-insensitive match ranges for [HHighlight]. */
fun findHighlightRanges(text: String, query: String, ignoreCase: Boolean = true): List<IntRange> {
    val needle = query.trim()
    if (needle.isEmpty() || text.isEmpty()) return emptyList()
    val ranges = mutableListOf<IntRange>()
    var startIndex = 0
    while (startIndex <= text.length - needle.length) {
        val found = text.indexOf(needle, startIndex = startIndex, ignoreCase = ignoreCase)
        if (found < 0) break
        ranges.add(found until (found + needle.length))
        startIndex = found + needle.length
    }
    return ranges
}

@Composable
fun HHighlight(
    text: String,
    query: String,
    modifier: Modifier = Modifier,
    variant: HTextVariant = HTextVariant.Body,
    tone: HTextTone = HTextTone.Primary,
    highlightTone: HTone = HTone.Accent,
    ignoreCase: Boolean = true,
    maxLines: Int = Int.MAX_VALUE,
    overflow: TextOverflow = TextOverflow.Clip,
) {
    val colors = HanaTheme.color
    val toneColors = colors.toneColors(highlightTone)
    val annotated = remember(text, query, ignoreCase, toneColors) {
        val ranges = findHighlightRanges(text, query, ignoreCase)
        buildAnnotatedString {
            var cursor = 0
            for (range in ranges) {
                if (range.first > cursor) {
                    append(text.substring(cursor, range.first))
                }
                withStyle(
                    SpanStyle(
                        background = toneColors.subtle,
                        color = toneColors.text,
                        fontWeight = FontWeight.SemiBold,
                    ),
                ) {
                    append(text.substring(range.first, range.last + 1))
                }
                cursor = range.last + 1
            }
            if (cursor < text.length) {
                append(text.substring(cursor))
            }
        }
    }
    HText(
        text = annotated,
        modifier = modifier,
        variant = variant,
        tone = tone,
        maxLines = maxLines,
        overflow = overflow,
    )
}

@Composable
fun HKbd(
    keys: List<String>,
    modifier: Modifier = Modifier,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    Row(
        modifier = modifier,
        horizontalArrangement = Arrangement.spacedBy(space.s1),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        keys.forEach { key ->
            val shape = RoundedCornerShape(radius.xs)
            Box(
                modifier = Modifier
                    .clip(shape)
                    .background(colors.surfaceSecondary)
                    .border(border.thin, colors.borderStrong, shape)
                    .padding(horizontal = space.s2, vertical = space.s1),
                contentAlignment = Alignment.Center,
            ) {
                HText(
                    text = key,
                    variant = HTextVariant.Caption2,
                    tone = HTextTone.Secondary,
                )
            }
        }
    }
}

@Composable
fun HKbd(
    key: String,
    modifier: Modifier = Modifier,
) {
    HKbd(keys = listOf(key), modifier = modifier)
}
