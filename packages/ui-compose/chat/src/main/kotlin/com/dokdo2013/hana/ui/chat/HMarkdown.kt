package com.dokdo2013.hana.ui.chat

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.LinkAnnotation
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.TextLinkStyles
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.text.withLink
import androidx.compose.ui.text.withStyle
import com.dokdo2013.hana.ui.core.HDivider
import com.dokdo2013.hana.ui.core.HText
import com.dokdo2013.hana.ui.core.HTextTone
import com.dokdo2013.hana.ui.core.HTextVariant
import com.dokdo2013.hana.ui.core.HTone
import com.dokdo2013.hana.ui.core.LocalHanaStrings
import com.dokdo2013.hana.ui.core.toneColors
import com.dokdo2013.hana.ui.icons.HIcon
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaColorScheme
import com.dokdo2013.hana.ui.tokens.HanaTheme
import com.dokdo2013.hana.ui.tokens.HanaTypography

@Composable
fun HMarkdown(
    markdown: String,
    modifier: Modifier = Modifier,
    onLinkClick: ((String) -> Unit)? = null,
) {
    val blocks = remember(markdown) { HMarkdownParser.parse(markdown) }
    val space = HanaTheme.space
    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(space.s4),
    ) {
        blocks.forEach { block ->
            MarkdownBlockView(block = block, onLinkClick = onLinkClick)
        }
    }
}

@Composable
private fun MarkdownBlockView(
    block: HMarkdownBlock,
    onLinkClick: ((String) -> Unit)?,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val typography = HanaTheme.typography

    when (block) {
        is HMarkdownBlock.Heading -> {
            val variant = when (block.level) {
                1 -> HTextVariant.Title1
                2 -> HTextVariant.Title2
                3 -> HTextVariant.Title3
                4 -> HTextVariant.Headline
                else -> HTextVariant.Label
            }
            HText(
                text = renderInlines(block.inlines, colors, typography, onLinkClick),
                variant = variant,
            )
        }
        is HMarkdownBlock.Paragraph -> {
            HText(
                text = renderInlines(block.inlines, colors, typography, onLinkClick),
                variant = HTextVariant.Body,
            )
        }
        is HMarkdownBlock.CodeBlock -> {
            HCodeBlock(code = block.code, language = block.language)
        }
        HMarkdownBlock.HorizontalRule -> {
            HDivider()
        }
        is HMarkdownBlock.Blockquote -> {
            val tone = when (block.callout) {
                HCalloutKind.Note -> HTone.Info
                HCalloutKind.Tip -> HTone.Success
                HCalloutKind.Important -> HTone.Violet
                HCalloutKind.Warning -> HTone.Warning
                HCalloutKind.Caution -> HTone.Danger
                null -> HTone.Neutral
            }
            val toneColors = colors.toneColors(tone)
            val shape = RoundedCornerShape(radius.sm)
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(shape)
                    .background(if (block.callout != null) toneColors.subtle else colors.surfaceSecondary)
                    .padding(space.s4),
                horizontalArrangement = Arrangement.spacedBy(space.s4),
            ) {
                Box(
                    modifier = Modifier
                        .width(border.focusRing)
                        .background(if (block.callout != null) toneColors.solid else colors.borderStrong),
                )
                Column(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(space.s2),
                ) {
                    if (block.callout != null) {
                        val strings = LocalHanaStrings.current
                        val calloutTitle = when (block.callout) {
                            HCalloutKind.Note -> strings.calloutNote
                            HCalloutKind.Tip -> strings.calloutTip
                            HCalloutKind.Important -> strings.calloutImportant
                            HCalloutKind.Warning -> strings.calloutWarning
                            HCalloutKind.Caution -> strings.calloutCaution
                        }
                        HText(
                            text = calloutTitle,
                            variant = HTextVariant.Label,
                            color = toneColors.text,
                        )
                    }
                    block.blocks.forEach { inner ->
                        MarkdownBlockView(block = inner, onLinkClick = onLinkClick)
                    }
                }
            }
        }
        is HMarkdownBlock.BulletList -> {
            Column(verticalArrangement = Arrangement.spacedBy(space.s2)) {
                block.items.forEach { item ->
                    Row(
                        horizontalArrangement = Arrangement.spacedBy(space.s3),
                        verticalAlignment = Alignment.Top,
                    ) {
                        if (item.checked != null) {
                            HIcon(
                                name = if (item.checked) HIconName.CheckCircle else HIconName.Circle,
                                size = HanaTheme.size.iconSm,
                                tint = if (item.checked) colors.success else colors.iconSecondary,
                            )
                        } else {
                            HText(text = "•", variant = HTextVariant.Body, tone = HTextTone.Secondary)
                        }
                        HText(
                            text = renderInlines(item.inlines, colors, typography, onLinkClick),
                            variant = HTextVariant.Body,
                            modifier = Modifier.weight(1f),
                        )
                    }
                }
            }
        }
        is HMarkdownBlock.OrderedList -> {
            Column(verticalArrangement = Arrangement.spacedBy(space.s2)) {
                block.items.forEachIndexed { idx, item ->
                    Row(
                        horizontalArrangement = Arrangement.spacedBy(space.s3),
                        verticalAlignment = Alignment.Top,
                    ) {
                        HText(
                            text = "${block.start + idx}.",
                            variant = HTextVariant.Body,
                            tone = HTextTone.Secondary,
                            tabularNums = true,
                        )
                        HText(
                            text = renderInlines(item.inlines, colors, typography, onLinkClick),
                            variant = HTextVariant.Body,
                            modifier = Modifier.weight(1f),
                        )
                    }
                }
            }
        }
        is HMarkdownBlock.Table -> {
            val shape = RoundedCornerShape(radius.sm)
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .clip(shape)
                    .border(border.thin, colors.border, shape)
                    .horizontalScroll(rememberScrollState()),
            ) {
                Row(
                    modifier = Modifier
                        .background(colors.surfaceSecondary)
                        .padding(horizontal = space.s4, vertical = space.s3),
                    horizontalArrangement = Arrangement.spacedBy(space.s5),
                ) {
                    block.headers.forEach { cell ->
                        HText(
                            text = renderInlines(cell, colors, typography, onLinkClick),
                            variant = HTextVariant.Label,
                            modifier = Modifier.width(space.s12 * 2),
                        )
                    }
                }
                block.rows.forEach { row ->
                    HDivider()
                    Row(
                        modifier = Modifier.padding(horizontal = space.s4, vertical = space.s3),
                        horizontalArrangement = Arrangement.spacedBy(space.s5),
                    ) {
                        row.forEach { cell ->
                            HText(
                                text = renderInlines(cell, colors, typography, onLinkClick),
                                variant = HTextVariant.Callout,
                                modifier = Modifier.width(space.s12 * 2),
                            )
                        }
                    }
                }
            }
        }
    }
}

private fun renderInlines(
    inlines: List<HMarkdownInline>,
    colors: HanaColorScheme,
    typography: HanaTypography,
    onLinkClick: ((String) -> Unit)?,
): AnnotatedString = buildAnnotatedString {
    fun appendList(nodes: List<HMarkdownInline>) {
        nodes.forEach { node ->
            when (node) {
                is HMarkdownInline.Text -> append(node.text)
                is HMarkdownInline.Bold -> withStyle(SpanStyle(fontWeight = FontWeight.SemiBold)) {
                    appendList(node.children)
                }
                is HMarkdownInline.Italic -> withStyle(SpanStyle(fontStyle = FontStyle.Italic)) {
                    appendList(node.children)
                }
                is HMarkdownInline.Strikethrough -> withStyle(SpanStyle(textDecoration = TextDecoration.LineThrough)) {
                    appendList(node.children)
                }
                is HMarkdownInline.Code -> withStyle(
                    SpanStyle(
                        fontFamily = typography.code.fontFamily,
                        background = colors.surfaceSecondary,
                        color = colors.textPrimary,
                    ),
                ) {
                    append(" ${node.code} ")
                }
                is HMarkdownInline.Link -> {
                    val linkStyle = TextLinkStyles(
                        style = SpanStyle(
                            color = colors.accentText,
                            textDecoration = TextDecoration.Underline,
                        ),
                    )
                    if (onLinkClick != null) {
                        withLink(
                            LinkAnnotation.Clickable(
                                tag = node.url,
                                styles = linkStyle,
                                linkInteractionListener = { onLinkClick(node.url) },
                            ),
                        ) {
                            append(node.label)
                        }
                    } else {
                        withLink(LinkAnnotation.Url(url = node.url, styles = linkStyle)) {
                            append(node.label)
                        }
                    }
                }
            }
        }
    }
    appendList(inlines)
}
