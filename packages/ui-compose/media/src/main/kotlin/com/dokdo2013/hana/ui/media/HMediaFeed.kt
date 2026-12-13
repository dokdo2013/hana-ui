package com.dokdo2013.hana.ui.media

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.input.nestedscroll.NestedScrollConnection
import androidx.compose.ui.input.nestedscroll.NestedScrollSource
import androidx.compose.ui.input.nestedscroll.nestedScroll
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.Velocity
import com.dokdo2013.hana.ui.core.HButton
import com.dokdo2013.hana.ui.core.HButtonVariant
import com.dokdo2013.hana.ui.core.HSpinner
import com.dokdo2013.hana.ui.core.HSpinnerSize
import com.dokdo2013.hana.ui.core.HText
import com.dokdo2013.hana.ui.core.HTextTone
import com.dokdo2013.hana.ui.core.HTextVariant
import com.dokdo2013.hana.ui.icons.HIcon
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme
import com.dokdo2013.hana.ui.tokens.hanaShadow
import kotlin.math.roundToInt

@Composable
fun HPullToRefresh(
    refreshing: Boolean,
    onRefresh: () -> Unit,
    modifier: Modifier = Modifier,
    enabled: Boolean = true,
    content: @Composable () -> Unit,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val density = LocalDensity.current
    val triggerPx = with(density) { (space.s12 + space.s4).toPx() }
    var pullOffset by remember { mutableFloatStateOf(0f) }

    val connection = remember(enabled, refreshing, triggerPx) {
        object : NestedScrollConnection {
            override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset {
                if (!enabled || refreshing) return Offset.Zero
                if (available.y < 0f && pullOffset > 0f) {
                    val consumed = (pullOffset + available.y).coerceAtLeast(0f) - pullOffset
                    pullOffset = (pullOffset + available.y).coerceAtLeast(0f)
                    return Offset(0f, consumed)
                }
                return Offset.Zero
            }

            override fun onPostScroll(
                consumed: Offset,
                available: Offset,
                source: NestedScrollSource,
            ): Offset {
                if (!enabled || refreshing) return Offset.Zero
                if (available.y > 0f) {
                    pullOffset = (pullOffset + available.y * 0.5f).coerceAtMost(triggerPx * 1.4f)
                    return Offset(0f, available.y)
                }
                return Offset.Zero
            }

            override suspend fun onPreFling(available: Velocity): Velocity {
                if (enabled && !refreshing && pullOffset >= triggerPx) {
                    onRefresh()
                }
                pullOffset = 0f
                return Velocity.Zero
            }
        }
    }

    Box(modifier = modifier.nestedScroll(connection)) {
        content()
        if (refreshing || pullOffset > 8f) {
            val indicatorY = if (refreshing) with(density) { space.s5.toPx() } else (pullOffset * 0.6f)
            Box(
                modifier = Modifier
                    .align(Alignment.TopCenter)
                    .offset { IntOffset(0, indicatorY.roundToInt()) }
                    .hanaShadow(HanaTheme.shadow.md, HanaTheme.radius.full)
                    .clip(CircleShape)
                    .background(colors.surfaceOverlay)
                    .padding(space.s3),
                contentAlignment = Alignment.Center,
            ) {
                if (refreshing) {
                    HSpinner(size = HSpinnerSize.Sm)
                } else {
                    HIcon(
                        name = HIconName.Refresh,
                        size = HanaTheme.size.iconSm,
                        tint = if (pullOffset >= triggerPx) colors.accent else colors.iconSecondary,
                    )
                }
            }
        }
    }
}

/** Pure threshold evaluator for [HInfiniteScroll]. */
fun shouldTriggerInfiniteLoad(
    lastVisibleIndex: Int,
    totalItemsCount: Int,
    threshold: Int = 3,
    hasMore: Boolean = true,
    loading: Boolean = false,
): Boolean {
    if (!hasMore || loading || totalItemsCount <= 0) return false
    return lastVisibleIndex >= (totalItemsCount - 1 - threshold.coerceAtLeast(0))
}

@Composable
fun HInfiniteScroll(
    listState: LazyListState,
    hasMore: Boolean,
    loading: Boolean,
    onLoadMore: () -> Unit,
    modifier: Modifier = Modifier,
    threshold: Int = 3,
    loadingContent: (@Composable () -> Unit)? = null,
    endContent: (@Composable () -> Unit)? = null,
) {
    val space = HanaTheme.space
    val shouldLoad by remember(listState, hasMore, loading, threshold) {
        derivedStateOf {
            val info = listState.layoutInfo
            val lastVisible = info.visibleItemsInfo.lastOrNull()?.index ?: -1
            shouldTriggerInfiniteLoad(
                lastVisibleIndex = lastVisible,
                totalItemsCount = info.totalItemsCount,
                threshold = threshold,
                hasMore = hasMore,
                loading = loading,
            )
        }
    }

    LaunchedEffect(shouldLoad) {
        if (shouldLoad) {
            onLoadMore()
        }
    }

    Box(
        modifier = modifier
            .fillMaxWidth()
            .padding(vertical = space.s5),
        contentAlignment = Alignment.Center,
    ) {
        when {
            loading -> loadingContent?.invoke() ?: HSpinner(size = HSpinnerSize.Sm)
            !hasMore -> endContent?.invoke()
        }
    }
}

@Composable
fun HLoadMore(
    hasMore: Boolean,
    loading: Boolean,
    onLoadMore: () -> Unit,
    modifier: Modifier = Modifier,
    label: String = "Load more",
    endLabel: String? = null,
    error: String? = null,
) {
    val space = HanaTheme.space
    Column(
        modifier = modifier
            .fillMaxWidth()
            .padding(vertical = space.s4),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(space.s2),
    ) {
        if (!error.isNullOrBlank()) {
            HText(text = error, variant = HTextVariant.Caption, tone = HTextTone.Danger)
        }
        when {
            hasMore -> HButton(
                text = label,
                onClick = onLoadMore,
                variant = HButtonVariant.Outline,
                size = HanaControlSize.Sm,
                loading = loading,
            )
            !endLabel.isNullOrBlank() -> Row(
                horizontalArrangement = Arrangement.Center,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                HText(text = endLabel, variant = HTextVariant.Caption, tone = HTextTone.Tertiary)
            }
        }
    }
}
