package com.dokdo2013.hana.ui.core

import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.dokdo2013.hana.ui.tokens.HanaTheme

/** Width step of [HContainer]: Narrow 720 (lists, documents, chat, settings), Wide 1120 (dashboards), Full (maps, tables, workspaces). */
enum class HContainerSize { Narrow, Wide, Full }

/** Padding of [HContainer]: Page (gutter + top 16 / bottom 32), Inline (gutter only), None. */
enum class HContainerInset { Page, Inline, None }

/** Max width for a step, read from HanaTheme.layout. Full returns null (no limit). */
@Composable
fun hContainerMaxWidth(size: HContainerSize): Dp? = when (size) {
    HContainerSize.Narrow -> HanaTheme.layout.containerNarrow
    HContainerSize.Wide -> HanaTheme.layout.containerWide
    HContainerSize.Full -> null
}

/**
 * Page content frame. Centers the content at one of three width steps and applies the shared page gutter
 * (pageGutterCompact below the medium breakpoint, pageGutter from medium up), matching the web Container.
 * The width includes the gutters.
 */
@Composable
fun HContainer(
    modifier: Modifier = Modifier,
    size: HContainerSize = HContainerSize.Wide,
    inset: HContainerInset = HContainerInset.Page,
    content: @Composable ColumnScope.() -> Unit,
) {
    val layout = HanaTheme.layout
    val space = HanaTheme.space
    BoxWithConstraints(modifier = modifier.fillMaxWidth(), contentAlignment = Alignment.TopCenter) {
        val gutter = if (inset == HContainerInset.None) 0.dp else if (maxWidth >= layout.medium) layout.pageGutter else layout.pageGutterCompact
        val top = if (inset == HContainerInset.Page) space.s6 else 0.dp
        val bottom = if (inset == HContainerInset.Page) space.s9 else 0.dp
        val max = hContainerMaxWidth(size)
        Column(
            modifier = (if (max != null) Modifier.widthIn(max = max) else Modifier)
                .fillMaxWidth()
                .padding(start = gutter, end = gutter, top = top, bottom = bottom),
            content = content,
        )
    }
}
