package com.dokdo2013.hana.ui.media

import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.dokdo2013.hana.ui.core.HButtonTone
import com.dokdo2013.hana.ui.core.HButtonVariant
import com.dokdo2013.hana.ui.core.HIconButton
import com.dokdo2013.hana.ui.core.HShape
import com.dokdo2013.hana.ui.core.HSkeleton
import com.dokdo2013.hana.ui.core.HText
import com.dokdo2013.hana.ui.core.HTextTone
import com.dokdo2013.hana.ui.core.HTextVariant
import com.dokdo2013.hana.ui.core.hanaClickable
import com.dokdo2013.hana.ui.icons.HIcon
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme
import kotlinx.coroutines.launch
import kotlin.math.max

/** Computes adaptive grid column count from container width and desired min item width. */
fun computeMediaGridColumns(availableWidthDp: Float, minColumnWidthDp: Float, maxColumns: Int = 6): Int {
    if (availableWidthDp <= 0f || minColumnWidthDp <= 0f) return 1
    return (availableWidthDp / minColumnWidthDp).toInt().coerceIn(1, max(1, maxColumns))
}

@Composable
fun HMediaThumbnail(
    modifier: Modifier = Modifier,
    aspectRatio: Float = 16f / 9f,
    loading: Boolean = false,
    durationLabel: String? = null,
    progress: Float? = null,
    topStartBadge: (@Composable () -> Unit)? = null,
    topEndBadge: (@Composable () -> Unit)? = null,
    onClick: (() -> Unit)? = null,
    onLongPress: (() -> Unit)? = null,
    fallback: (@Composable () -> Unit)? = null,
    image: (@Composable () -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val shape = RoundedCornerShape(radius.md)

    Box(
        modifier = modifier
            .fillMaxWidth()
            .aspectRatio(aspectRatio)
            .clip(shape)
            .background(colors.surfaceSecondary)
            .then(
                if (onClick != null || onLongPress != null) {
                    Modifier.hanaClickable(
                        role = Role.Image,
                        onLongPress = onLongPress,
                        onClick = { onClick?.invoke() },
                    )
                } else {
                    Modifier
                },
            ),
    ) {
        when {
            loading -> HSkeleton(modifier = Modifier.fillMaxSize())
            image != null -> Box(modifier = Modifier.fillMaxSize()) { image() }
            fallback != null -> Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) { fallback() }
            else -> Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                HIcon(name = HIconName.Image, size = HanaTheme.size.iconLg, tint = colors.iconSecondary)
            }
        }

        if (topStartBadge != null) {
            Box(modifier = Modifier.align(Alignment.TopStart).padding(space.s3)) {
                topStartBadge()
            }
        }
        if (topEndBadge != null) {
            Box(modifier = Modifier.align(Alignment.TopEnd).padding(space.s3)) {
                topEndBadge()
            }
        }
        if (!durationLabel.isNullOrBlank()) {
            Box(
                modifier = Modifier
                    .align(Alignment.BottomEnd)
                    .padding(space.s3)
                    .clip(RoundedCornerShape(radius.xs))
                    .background(colors.surfaceOnMedia)
                    .padding(horizontal = space.s3, vertical = space.s1),
            ) {
                HText(
                    text = durationLabel,
                    variant = HTextVariant.Caption2,
                    tone = HTextTone.OnMedia,
                    tabularNums = true,
                )
            }
        }
        if (progress != null) {
            Box(
                modifier = Modifier
                    .align(Alignment.BottomStart)
                    .fillMaxWidth()
                    .height(space.s2)
                    .background(colors.mediaScrim),
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth(progress.coerceIn(0f, 1f))
                        .height(space.s2)
                        .background(colors.accent),
                )
            }
        }
    }
}

@Composable
fun HMediaCard(
    title: String,
    thumbnail: @Composable () -> Unit,
    modifier: Modifier = Modifier,
    subtitle: String? = null,
    meta: String? = null,
    leading: (@Composable () -> Unit)? = null,
    trailing: (@Composable () -> Unit)? = null,
    onClick: (() -> Unit)? = null,
    onLongPress: (() -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val shape = RoundedCornerShape(radius.lg)

    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surface)
            .border(border.thin, colors.border, shape)
            .then(
                if (onClick != null || onLongPress != null) {
                    Modifier.hanaClickable(
                        role = Role.Button,
                        onLongPress = onLongPress,
                        onClick = { onClick?.invoke() },
                    )
                } else {
                    Modifier
                },
            ),
    ) {
        thumbnail()
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(space.s4),
            horizontalArrangement = Arrangement.spacedBy(space.s3),
            verticalAlignment = Alignment.Top,
        ) {
            leading?.invoke()
            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(space.s1),
            ) {
                HText(
                    text = title,
                    variant = HTextVariant.Label,
                    fontWeight = FontWeight.SemiBold,
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis,
                )
                if (!subtitle.isNullOrBlank()) {
                    HText(
                        text = subtitle,
                        variant = HTextVariant.Caption,
                        tone = HTextTone.Secondary,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                    )
                }
                if (!meta.isNullOrBlank()) {
                    HText(
                        text = meta,
                        variant = HTextVariant.Caption2,
                        tone = HTextTone.Tertiary,
                        maxLines = 1,
                    )
                }
            }
            trailing?.invoke()
        }
    }
}

@Composable
fun <T> HMediaGrid(
    items: List<T>,
    modifier: Modifier = Modifier,
    minColumnWidth: Dp? = null,
    maxColumns: Int = 4,
    loading: Boolean = false,
    skeletonCount: Int = 6,
    itemContent: @Composable (T) -> Unit,
) {
    val space = HanaTheme.space
    val targetMinWidth = minColumnWidth ?: (space.s12 * 3)

    BoxWithConstraints(modifier = modifier.fillMaxWidth()) {
        val cols = computeMediaGridColumns(maxWidth.value, targetMinWidth.value, maxColumns)
        if (loading && items.isEmpty()) {
            val rows = (skeletonCount + cols - 1) / cols
            Column(verticalArrangement = Arrangement.spacedBy(space.s5)) {
                repeat(rows) { r ->
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(space.s5),
                    ) {
                        repeat(cols) { c ->
                            val idx = r * cols + c
                            Box(modifier = Modifier.weight(1f)) {
                                if (idx < skeletonCount) {
                                    HMediaThumbnail(loading = true)
                                } else {
                                    Spacer(Modifier.fillMaxWidth())
                                }
                            }
                        }
                    }
                }
            }
        } else {
            val chunked = items.chunked(cols)
            Column(verticalArrangement = Arrangement.spacedBy(space.s5)) {
                chunked.forEach { rowItems ->
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(space.s5),
                    ) {
                        rowItems.forEach { item ->
                            Box(modifier = Modifier.weight(1f)) {
                                itemContent(item)
                            }
                        }
                        repeat(cols - rowItems.size) {
                            Spacer(Modifier.weight(1f))
                        }
                    }
                }
            }
        }
    }
}

@Immutable
data class HLightboxItem(
    val id: String,
    val title: String? = null,
    val caption: String? = null,
    val content: @Composable () -> Unit,
)

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun HLightbox(
    open: Boolean,
    items: List<HLightboxItem>,
    onOpenChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    initialIndex: Int = 0,
    actions: (@Composable (HLightboxItem) -> Unit)? = null,
) {
    if (!open || items.isEmpty()) return
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val safeInitial = initialIndex.coerceIn(0, items.lastIndex)
    val pagerState = rememberPagerState(initialPage = safeInitial, pageCount = { items.size })
    val scope = rememberCoroutineScope()
    val current = items[pagerState.currentPage]

    Dialog(
        onDismissRequest = { onOpenChange(false) },
        properties = DialogProperties(usePlatformDefaultWidth = false),
    ) {
        Box(
            modifier = modifier
                .fillMaxSize()
                .background(colors.mediaScrimStrong),
        ) {
            HorizontalPager(
                state = pagerState,
                modifier = Modifier.fillMaxSize(),
            ) { page ->
                Box(
                    modifier = Modifier.fillMaxSize(),
                    contentAlignment = Alignment.Center,
                ) {
                    items[page].content()
                }
            }

            // Top bar
            Row(
                modifier = Modifier
                    .align(Alignment.TopCenter)
                    .fillMaxWidth()
                    .padding(space.s5),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                HText(
                    text = "${pagerState.currentPage + 1} / ${items.size}",
                    variant = HTextVariant.Label,
                    tone = HTextTone.OnMedia,
                    tabularNums = true,
                )
                Row(
                    horizontalArrangement = Arrangement.spacedBy(space.s2),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    actions?.invoke(current)
                    HIconButton(
                        icon = HIconName.Close,
                        contentDescription = "Close lightbox",
                        onClick = { onOpenChange(false) },
                        variant = HButtonVariant.Ghost,
                        tone = HButtonTone.OnMedia,
                        shape = HShape.Pill,
                        size = HanaControlSize.Sm,
                    )
                }
            }

            // Prev / Next buttons for larger displays or click navigation
            if (items.size > 1) {
                if (pagerState.currentPage > 0) {
                    Box(modifier = Modifier.align(Alignment.CenterStart).padding(space.s4)) {
                        HIconButton(
                            icon = HIconName.ChevronLeft,
                            contentDescription = "Previous",
                            onClick = {
                                scope.launch { pagerState.animateScrollToPage(pagerState.currentPage - 1) }
                            },
                            variant = HButtonVariant.Ghost,
                            tone = HButtonTone.OnMedia,
                            shape = HShape.Pill,
                        )
                    }
                }
                if (pagerState.currentPage < items.lastIndex) {
                    Box(modifier = Modifier.align(Alignment.CenterEnd).padding(space.s4)) {
                        HIconButton(
                            icon = HIconName.ChevronRight,
                            contentDescription = "Next",
                            onClick = {
                                scope.launch { pagerState.animateScrollToPage(pagerState.currentPage + 1) }
                            },
                            variant = HButtonVariant.Ghost,
                            tone = HButtonTone.OnMedia,
                            shape = HShape.Pill,
                        )
                    }
                }
            }

            // Bottom caption
            if (!current.title.isNullOrBlank() || !current.caption.isNullOrBlank()) {
                Column(
                    modifier = Modifier
                        .align(Alignment.BottomCenter)
                        .fillMaxWidth()
                        .background(colors.mediaScrim)
                        .padding(space.s6),
                    verticalArrangement = Arrangement.spacedBy(space.s1),
                ) {
                    if (!current.title.isNullOrBlank()) {
                        HText(text = current.title, variant = HTextVariant.Headline, tone = HTextTone.OnMedia)
                    }
                    if (!current.caption.isNullOrBlank()) {
                        HText(text = current.caption, variant = HTextVariant.Callout, tone = HTextTone.OnMediaSecondary)
                    }
                }
            }
        }
    }
}
