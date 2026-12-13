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
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.text.AnnotatedString
import com.dokdo2013.hana.ui.core.HButton
import com.dokdo2013.hana.ui.core.HButtonVariant
import com.dokdo2013.hana.ui.core.HDivider
import com.dokdo2013.hana.ui.core.HIconButton
import com.dokdo2013.hana.ui.core.HTag
import com.dokdo2013.hana.ui.core.HText
import com.dokdo2013.hana.ui.core.HTextTone
import com.dokdo2013.hana.ui.core.HTextVariant
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme

@Composable
fun HCodeBlock(
    code: String,
    modifier: Modifier = Modifier,
    language: String? = null,
    title: String? = null,
    showLineNumbers: Boolean = false,
    highlightLines: Set<Int> = emptySet(),
    wrap: Boolean = false,
    maxCollapsedLines: Int? = null,
    showCopy: Boolean = true,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val clipboard = LocalClipboardManager.current
    var copied by remember { mutableStateOf(false) }
    var softWrap by remember(wrap) { mutableStateOf(wrap) }
    var expanded by remember { mutableStateOf(false) }

    val lines = remember(code) { code.trimEnd('\n').lines() }
    val canFold = maxCollapsedLines != null && lines.size > maxCollapsedLines
    val visibleLines = if (canFold && !expanded) lines.take(maxCollapsedLines!!) else lines
    val shape = RoundedCornerShape(radius.md)

    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surfaceSecondary)
            .border(border.thin, colors.border, shape),
    ) {
        if (!title.isNullOrBlank() || !language.isNullOrBlank() || showCopy) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(colors.surfaceTertiary)
                    .padding(horizontal = space.s4, vertical = space.s2),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Row(
                    horizontalArrangement = Arrangement.spacedBy(space.s2),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    if (!title.isNullOrBlank()) {
                        HText(text = title, variant = HTextVariant.Caption, tone = HTextTone.Primary)
                    }
                    if (!language.isNullOrBlank()) {
                        HTag(label = language)
                    }
                }
                Row(
                    horizontalArrangement = Arrangement.spacedBy(space.s1),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    HIconButton(
                        icon = HIconName.Code,
                        contentDescription = if (softWrap) "Disable wrap" else "Enable wrap",
                        onClick = { softWrap = !softWrap },
                        variant = HButtonVariant.Ghost,
                        size = HanaControlSize.Xs,
                        pressed = softWrap,
                    )
                    if (showCopy) {
                        HIconButton(
                            icon = if (copied) HIconName.ClipboardCheck else HIconName.Copy,
                            contentDescription = if (copied) "Copied" else "Copy code",
                            onClick = {
                                clipboard.setText(AnnotatedString(code))
                                copied = true
                            },
                            variant = HButtonVariant.Ghost,
                            size = HanaControlSize.Xs,
                        )
                    }
                }
            }
            HDivider()
        }

        val codeScrollMod = if (softWrap) Modifier else Modifier.horizontalScroll(rememberScrollState())
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .then(codeScrollMod)
                .padding(vertical = space.s4),
        ) {
            visibleLines.forEachIndexed { idx, line ->
                val lineNo = idx + 1
                val isHighlighted = lineNo in highlightLines
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(if (isHighlighted) colors.accentSubtle.copy(alpha = 0.45f) else Color.Transparent)
                        .padding(horizontal = space.s5, vertical = space.s1 / 2),
                    horizontalArrangement = Arrangement.spacedBy(space.s4),
                ) {
                    if (showLineNumbers) {
                        HText(
                            text = lineNo.toString(),
                            variant = HTextVariant.Code,
                            tone = HTextTone.Tertiary,
                            tabularNums = true,
                            modifier = Modifier.widthIn(min = space.s7),
                        )
                    }
                    HText(
                        text = line.ifEmpty { " " },
                        variant = HTextVariant.Code,
                        tone = HTextTone.Primary,
                        softWrap = softWrap,
                    )
                }
            }
        }

        if (canFold) {
            HDivider()
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(space.s2),
                contentAlignment = Alignment.Center,
            ) {
                HButton(
                    text = if (expanded) "Collapse" else "Show all ${lines.size} lines",
                    onClick = { expanded = !expanded },
                    variant = HButtonVariant.Ghost,
                    size = HanaControlSize.Xs,
                )
            }
        }
    }
}
