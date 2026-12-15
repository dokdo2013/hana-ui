package com.dokdo2013.hana.ui.core

import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import com.dokdo2013.hana.ui.icons.HIcon
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaColorScheme
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme

enum class HAvatarSize {
    Xs,
    Sm,
    Md,
    Lg,
    Xl,
}

/** Pure helper extracting up to 2 uppercase initials from a person's name. */
fun avatarInitials(name: String?): String {
    if (name.isNullOrBlank()) return ""
    val parts = name.trim().split(Regex("\\s+")).filter { it.isNotEmpty() }
    return when {
        parts.isEmpty() -> ""
        parts.size == 1 -> parts[0].take(2).uppercase()
        else -> "${parts.first().first()}${parts.last().first()}".uppercase()
    }
}

/**
 * Pure helper picking one of the 8 avatar tones (1..8) for an initials avatar.
 * Same hash as the web Avatar: for each UTF-16 code unit of the trimmed name,
 * h = (h * 31 + c) mod 2^32 starting at 0, then tone = h % 8 + 1.
 */
fun hanaAvatarTone(name: String): Int {
    var h = 0L
    for (c in name.trim()) {
        h = (h * 31L + c.code.toLong()) and 0xFFFFFFFFL
    }
    return (h % 8L).toInt() + 1
}

/** Background color of avatar tone [tone] (1..8, wraps around). */
fun HanaColorScheme.avatarToneBackground(tone: Int): Color = when (Math.floorMod(tone - 1, 8) + 1) {
    1 -> avatar1Bg
    2 -> avatar2Bg
    3 -> avatar3Bg
    4 -> avatar4Bg
    5 -> avatar5Bg
    6 -> avatar6Bg
    7 -> avatar7Bg
    else -> avatar8Bg
}

/** Initials (foreground) color of avatar tone [tone] (1..8, wraps around). */
fun HanaColorScheme.avatarToneForeground(tone: Int): Color = when (Math.floorMod(tone - 1, 8) + 1) {
    1 -> avatar1Fg
    2 -> avatar2Fg
    3 -> avatar3Fg
    4 -> avatar4Fg
    5 -> avatar5Fg
    6 -> avatar6Fg
    7 -> avatar7Fg
    else -> avatar8Fg
}

@Composable
fun HAvatar(
    modifier: Modifier = Modifier,
    name: String? = null,
    size: HAvatarSize = HAvatarSize.Md,
    tone: HTone = HTone.Neutral,
    status: HStatusDotState? = null,
    statusTone: HTone? = null,
    image: (@Composable () -> Unit)? = null,
    fallback: (@Composable () -> Unit)? = null,
    colorful: Boolean = true,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val border = HanaTheme.border
    val diameter = when (size) {
        HAvatarSize.Xs -> space.s8
        HAvatarSize.Sm -> HanaTheme.size.controlSm
        HAvatarSize.Md -> HanaTheme.size.controlMd
        HAvatarSize.Lg -> space.s11
        HAvatarSize.Xl -> space.s12
    }
    val textVariant = when (size) {
        HAvatarSize.Xs -> HTextVariant.Caption2
        HAvatarSize.Sm -> HTextVariant.Caption
        HAvatarSize.Md -> HTextVariant.Callout
        HAvatarSize.Lg -> HTextVariant.Headline
        HAvatarSize.Xl -> HTextVariant.Title3
    }
    val toneColors = colors.toneColors(tone)
    val initials = avatarInitials(name)
    // Initials tone: only for the initials fallback, and only when no explicit non-neutral tone is given.
    val initialsTone = if (
        colorful && image == null && fallback == null && initials.isNotEmpty() && tone == HTone.Neutral
    ) {
        hanaAvatarTone(name.orEmpty())
    } else {
        null
    }
    val circleBackground = initialsTone?.let { colors.avatarToneBackground(it) } ?: toneColors.subtle
    val initialsColor = initialsTone?.let { colors.avatarToneForeground(it) } ?: toneColors.text

    Box(modifier = modifier.size(diameter)) {
        Box(
            modifier = Modifier
                .size(diameter)
                .clip(CircleShape)
                .background(circleBackground)
                .border(border.thin, colors.border, CircleShape),
            contentAlignment = Alignment.Center,
        ) {
            when {
                image != null -> image()
                fallback != null -> fallback()
                initials.isNotEmpty() -> HText(
                    text = initials,
                    variant = textVariant,
                    color = initialsColor,
                    fontWeight = FontWeight.SemiBold,
                    maxLines = 1,
                )
                else -> HIcon(
                    name = HIconName.User,
                    size = when (size) {
                        HAvatarSize.Xs, HAvatarSize.Sm -> HanaTheme.size.iconSm
                        HAvatarSize.Md -> HanaTheme.size.iconMd
                        else -> HanaTheme.size.iconLg
                    },
                    tint = toneColors.text,
                )
            }
        }
        if (status != null || statusTone != null) {
            Box(
                modifier = Modifier
                    .align(Alignment.BottomEnd)
                    .clip(CircleShape)
                    .background(colors.surface)
                    .padding(space.s1),
            ) {
                HStatusDot(state = status, tone = statusTone ?: HTone.Success)
            }
        }
    }
}

/** Formats badge count respecting [max] cap and [showZero]. Returns null when hidden. */
fun formatBadgeCount(count: Int?, max: Int = 99, showZero: Boolean = false): String? {
    if (count == null) return null
    if (count <= 0 && !showZero) return null
    return if (count > max) "$max+" else count.toString()
}

@Composable
fun HBadge(
    modifier: Modifier = Modifier,
    count: Int? = null,
    max: Int = 99,
    dot: Boolean = false,
    showZero: Boolean = false,
    tone: HTone = HTone.Danger,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val toneColors = colors.toneColors(tone)
    val formatted = formatBadgeCount(count, max, showZero)

    if (dot && formatted == null) {
        Box(
            modifier = modifier
                .size(space.s4)
                .clip(CircleShape)
                .background(toneColors.solid),
        )
        return
    }
    if (formatted == null) return

    val shape = RoundedCornerShape(radius.full)
    Box(
        modifier = modifier
            .defaultMinSize(minWidth = space.s7, minHeight = space.s7)
            .clip(shape)
            .background(toneColors.solid)
            .padding(horizontal = space.s3, vertical = space.s1),
        contentAlignment = Alignment.Center,
    ) {
        HText(
            text = formatted,
            variant = HTextVariant.Caption2,
            color = toneColors.onSolid,
            tabularNums = true,
            maxLines = 1,
        )
    }
}

enum class HTagVariant {
    Subtle,
    Solid,
    Outline,
    Overlay,
}

@Composable
fun HTag(
    label: String,
    modifier: Modifier = Modifier,
    variant: HTagVariant = HTagVariant.Subtle,
    tone: HTone = HTone.Neutral,
    icon: HIconName? = null,
    onRemove: (() -> Unit)? = null,
    onClick: (() -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val toneColors = colors.toneColors(tone)
    val shape = RoundedCornerShape(radius.full)

    val (bg, fg, stroke) = when (variant) {
        HTagVariant.Subtle -> Triple(toneColors.subtle, toneColors.text, Color.Transparent)
        HTagVariant.Solid -> Triple(toneColors.solid, toneColors.onSolid, Color.Transparent)
        HTagVariant.Outline -> Triple(Color.Transparent, toneColors.text, toneColors.solid.copy(alpha = 0.45f))
        HTagVariant.Overlay -> Triple(colors.surfaceOnMedia, colors.textOnMedia, colors.borderOnMedia)
    }

    Row(
        modifier = modifier
            .clip(shape)
            .background(bg)
            .then(if (stroke != Color.Transparent) Modifier.border(border.thin, stroke, shape) else Modifier)
            .then(if (onClick != null) Modifier.hanaClickable(role = Role.Button, onClick = onClick) else Modifier)
            .padding(horizontal = space.s4, vertical = space.s2),
        horizontalArrangement = Arrangement.spacedBy(space.s2),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (icon != null) {
            HIcon(name = icon, size = HanaTheme.size.iconSm, tint = fg)
        }
        HText(
            text = label,
            variant = HTextVariant.Caption,
            color = fg,
            fontWeight = FontWeight.Medium,
            maxLines = 1,
        )
        if (onRemove != null) {
            Box(
                modifier = Modifier
                    .clip(CircleShape)
                    .hanaClickable(role = Role.Button, onClick = onRemove)
                    .padding(space.s1),
            ) {
                HIcon(
                    name = HIconName.Close,
                    size = space.s5,
                    tint = fg,
                    contentDescription = "Remove $label",
                )
            }
        }
    }
}

enum class HStatusDotState {
    Running,
    Waiting,
    Done,
    Failed,
    Stopped,
}

@Composable
fun HStatusDot(
    modifier: Modifier = Modifier,
    state: HStatusDotState? = null,
    tone: HTone = HTone.Neutral,
    pulse: Boolean = state == HStatusDotState.Running,
    label: String? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val resolvedTone = when (state) {
        HStatusDotState.Running -> HTone.Info
        HStatusDotState.Waiting -> HTone.Accent
        HStatusDotState.Done -> HTone.Success
        HStatusDotState.Failed -> HTone.Danger
        HStatusDotState.Stopped -> HTone.Neutral
        null -> tone
    }
    val dotColor = if (resolvedTone == HTone.Neutral) colors.textTertiary else colors.toneColors(resolvedTone).solid
    val reducedMotion = rememberReducedMotion()
    val pulseScale = if (pulse && !reducedMotion) {
        val transition = rememberInfiniteTransition(label = "HStatusDotPulse")
        val scale by transition.animateFloat(
            initialValue = 1f,
            targetValue = 1.8f,
            animationSpec = infiniteRepeatable(tween(1000), RepeatMode.Restart),
            label = "HStatusDotScale",
        )
        scale
    } else {
        1f
    }
    val pulseAlpha = if (pulse && !reducedMotion) (1.8f - pulseScale).coerceIn(0f, 0.5f) else 0f

    Row(
        modifier = modifier,
        horizontalArrangement = Arrangement.spacedBy(space.s3),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(modifier = Modifier.size(space.s5), contentAlignment = Alignment.Center) {
            if (pulse && !reducedMotion) {
                Box(
                    modifier = Modifier
                        .size(space.s4)
                        .graphicsLayer {
                            scaleX = pulseScale
                            scaleY = pulseScale
                        }
                        .alpha(pulseAlpha)
                        .clip(CircleShape)
                        .background(dotColor),
                )
            }
            Box(
                modifier = Modifier
                    .size(space.s4)
                    .clip(CircleShape)
                    .background(dotColor),
            )
        }
        if (!label.isNullOrBlank()) {
            HText(text = label, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
        }
    }
}

@Composable
fun HStat(
    label: String,
    value: String,
    modifier: Modifier = Modifier,
    delta: String? = null,
    deltaTone: HTone = HTone.Neutral,
    meta: String? = null,
    leading: (@Composable () -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    Column(
        modifier = modifier,
        verticalArrangement = Arrangement.spacedBy(space.s2),
    ) {
        Row(
            horizontalArrangement = Arrangement.spacedBy(space.s2),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            leading?.invoke()
            HText(text = label, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
        }
        Row(
            horizontalArrangement = Arrangement.spacedBy(space.s3),
            verticalAlignment = Alignment.Bottom,
        ) {
            HText(text = value, variant = HTextVariant.Title2, tabularNums = true)
            if (!delta.isNullOrBlank()) {
                HText(
                    text = delta,
                    variant = HTextVariant.Caption,
                    color = colors.toneColors(deltaTone).text,
                    tabularNums = true,
                    fontWeight = FontWeight.Medium,
                )
            }
        }
        if (!meta.isNullOrBlank()) {
            HText(text = meta, variant = HTextVariant.Caption, tone = HTextTone.Tertiary)
        }
    }
}

@Composable
fun HStatGroup(
    modifier: Modifier = Modifier,
    showDividers: Boolean = true,
    content: List<@Composable () -> Unit>,
) {
    val space = HanaTheme.space
    Row(
        modifier = modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(space.s6),
        verticalAlignment = Alignment.Top,
    ) {
        content.forEachIndexed { idx, item ->
            Box(modifier = Modifier.weight(1f)) {
                item()
            }
            if (showDividers && idx < content.lastIndex) {
                HDivider(vertical = true)
            }
        }
    }
}

@Immutable
data class HDescriptionItem(
    val term: String,
    val value: String? = null,
    val content: (@Composable () -> Unit)? = null,
)

@Composable
fun HDescriptionList(
    items: List<HDescriptionItem>,
    modifier: Modifier = Modifier,
    stacked: Boolean = false,
    dividers: Boolean = true,
) {
    val space = HanaTheme.space
    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(space.s4),
    ) {
        items.forEachIndexed { idx, item ->
            if (stacked) {
                Column(verticalArrangement = Arrangement.spacedBy(space.s1)) {
                    HText(text = item.term, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
                    if (item.content != null) {
                        item.content.invoke()
                    } else if (item.value != null) {
                        HText(text = item.value, variant = HTextVariant.Body)
                    }
                }
            } else {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    HText(
                        text = item.term,
                        variant = HTextVariant.Callout,
                        tone = HTextTone.Secondary,
                        modifier = Modifier.weight(0.4f),
                    )
                    Box(modifier = Modifier.weight(0.6f), contentAlignment = Alignment.CenterEnd) {
                        if (item.content != null) {
                            item.content.invoke()
                        } else if (item.value != null) {
                            HText(
                                text = item.value,
                                variant = HTextVariant.Body,
                                textAlign = TextAlign.End,
                            )
                        }
                    }
                }
            }
            if (dividers && idx < items.lastIndex) {
                HDivider()
            }
        }
    }
}

@Composable
fun HEmptyState(
    title: String,
    modifier: Modifier = Modifier,
    description: String? = null,
    icon: HIconName? = null,
    error: Boolean = false,
    action: (@Composable () -> Unit)? = null,
    secondaryAction: (@Composable () -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val resolvedIcon = icon ?: if (error) HIconName.WarningCircle else HIconName.Inbox
    val iconTint = if (error) colors.danger else colors.iconSecondary
    val iconBg = if (error) colors.dangerSubtle else colors.surfaceSecondary

    Column(
        modifier = modifier
            .fillMaxWidth()
            .padding(space.s8),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(space.s4),
    ) {
        Box(
            modifier = Modifier
                .size(space.s11)
                .clip(CircleShape)
                .background(iconBg),
            contentAlignment = Alignment.Center,
        ) {
            HIcon(name = resolvedIcon, size = HanaTheme.size.iconLg, tint = iconTint)
        }
        HText(
            text = title,
            variant = HTextVariant.Headline,
            textAlign = TextAlign.Center,
        )
        if (!description.isNullOrBlank()) {
            HText(
                text = description,
                variant = HTextVariant.Callout,
                tone = HTextTone.Secondary,
                textAlign = TextAlign.Center,
            )
        }
        if (action != null || secondaryAction != null) {
            Spacer(Modifier.height(space.s2))
            Row(
                horizontalArrangement = Arrangement.spacedBy(space.s3),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                secondaryAction?.invoke()
                action?.invoke()
            }
        }
    }
}

enum class HTableDensity {
    Sm,
    Md,
}

/** How the header "select all" checkbox treats rows that are not currently visible. */
enum class HTableSelectionScope {
    /** Select-all affects only the rows currently passed to [HTable]; off-page selections survive. */
    Visible,

    /**
     * Select-all replaces the whole selection set (off-page keys are dropped) when the current
     * page has rows; an empty page leaves existing selections untouched.
     */
    All,
}

/**
 * Pure header select-all toggle for [HTable].
 *
 * When [visibleKeys] is empty, [selectedKeys] is returned unchanged in both modes so an empty
 * page never wipes off-page selections. In [HTableSelectionScope.Visible] mode a fully selected
 * visible page clears only those visible keys, preserving off-page selections.
 */
fun toggleTableSelectAll(
    selectedKeys: Set<String>,
    visibleKeys: Set<String>,
    scope: HTableSelectionScope = HTableSelectionScope.Visible,
): Set<String> {
    if (visibleKeys.isEmpty()) return selectedKeys
    val allVisibleSelected = selectedKeys.containsAll(visibleKeys)
    return when (scope) {
        HTableSelectionScope.All -> if (allVisibleSelected) emptySet() else visibleKeys
        HTableSelectionScope.Visible -> if (allVisibleSelected) selectedKeys - visibleKeys else selectedKeys + visibleKeys
    }
}

enum class HSortDirection {
    Asc,
    Desc,
}

@Immutable
data class HTableSort(
    val columnKey: String,
    val direction: HSortDirection = HSortDirection.Asc,
)

data class HTableColumn<T>(
    val key: String,
    val header: String,
    val width: Dp? = null,
    val weight: Float = 1f,
    val sortable: Boolean = false,
    val alignEnd: Boolean = false,
    val cell: @Composable (T) -> Unit,
)

/** Pure sorting helper for [HTable]. */
fun <T, R : Comparable<R>> sortTableRows(
    rows: List<T>,
    sort: HTableSort?,
    selector: (T, String) -> R?,
): List<T> {
    if (sort == null) return rows
    val comparator = Comparator<T> { a, b ->
        val va = selector(a, sort.columnKey)
        val vb = selector(b, sort.columnKey)
        when {
            va == null && vb == null -> 0
            va == null -> 1
            vb == null -> -1
            else -> va.compareTo(vb)
        }
    }
    return if (sort.direction == HSortDirection.Asc) {
        rows.sortedWith(comparator)
    } else {
        rows.sortedWith(comparator.reversed())
    }
}

@Composable
fun <T> HTable(
    columns: List<HTableColumn<T>>,
    rows: List<T>,
    rowKey: (T) -> String,
    modifier: Modifier = Modifier,
    density: HTableDensity = HTableDensity.Md,
    sort: HTableSort? = null,
    onSortChange: ((HTableSort) -> Unit)? = null,
    selectable: Boolean = false,
    selectedKeys: Set<String> = emptySet(),
    onSelectionChange: ((Set<String>) -> Unit)? = null,
    onRowClick: ((T) -> Unit)? = null,
    emptyState: (@Composable () -> Unit)? = null,
    selectionScope: HTableSelectionScope = HTableSelectionScope.Visible,
    adaptToCompact: Boolean = true,
    virtualizedHeight: Dp? = null,
) {
    val layout = HanaTheme.layout
    BoxWithConstraints(modifier = modifier.fillMaxWidth()) {
        val stacked = adaptToCompact && maxWidth < layout.compact && columns.size > 2
        if (stacked) {
            HStackedTable(
                columns = columns,
                rows = rows,
                rowKey = rowKey,
                density = density,
                sort = sort,
                onSortChange = onSortChange,
                selectable = selectable,
                selectedKeys = selectedKeys,
                onSelectionChange = onSelectionChange,
                onRowClick = onRowClick,
                emptyState = emptyState,
                selectionScope = selectionScope,
                virtualizedHeight = virtualizedHeight,
            )
        } else {
            HGridTable(
                columns = columns,
                rows = rows,
                rowKey = rowKey,
                density = density,
                sort = sort,
                onSortChange = onSortChange,
                selectable = selectable,
                selectedKeys = selectedKeys,
                onSelectionChange = onSelectionChange,
                onRowClick = onRowClick,
                emptyState = emptyState,
                selectionScope = selectionScope,
                virtualizedHeight = virtualizedHeight,
            )
        }
    }
}

/**
 * Column modifier shared by header and body cells.
 *
 * [HTableColumn.weight] is honoured whenever the table fits: when every column omits an explicit
 * [HTableColumn.width] the columns divide the available width by weight instead of being frozen at
 * a hardcoded fallback. Explicit widths keep the table horizontally scrollable.
 */
private fun <T> RowScope.hanaTableColumnModifier(
    column: HTableColumn<T>,
    useWeights: Boolean,
    fallbackWidth: Dp,
): Modifier = when {
    column.width != null -> Modifier.width(column.width)
    useWeights -> Modifier.weight(column.weight)
    else -> Modifier.width(fallbackWidth)
}

@Composable
private fun <T> HGridTable(
    columns: List<HTableColumn<T>>,
    rows: List<T>,
    rowKey: (T) -> String,
    density: HTableDensity,
    sort: HTableSort?,
    onSortChange: ((HTableSort) -> Unit)?,
    selectable: Boolean,
    selectedKeys: Set<String>,
    onSelectionChange: ((Set<String>) -> Unit)?,
    onRowClick: ((T) -> Unit)?,
    emptyState: (@Composable () -> Unit)?,
    selectionScope: HTableSelectionScope,
    virtualizedHeight: Dp?,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val rowPaddingV = if (density == HTableDensity.Sm) space.s3 else space.s5
    val shape = RoundedCornerShape(radius.md)
    val useWeights = columns.isNotEmpty() && columns.all { it.width == null }
    val fallbackWidth = space.s12 + space.s12
    val showSelection = selectable && onSelectionChange != null
    val visibleKeys = rows.map(rowKey).toSet()

    val scrollMod = if (useWeights) Modifier else Modifier.horizontalScroll(rememberScrollState())

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surface)
            .border(border.thin, colors.border, shape)
            .then(scrollMod),
    ) {
        // Header row
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .background(colors.surfaceSecondary)
                .padding(horizontal = space.s5, vertical = space.s4),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(space.s4),
        ) {
            if (showSelection && onSelectionChange != null) {
                val allSelected = visibleKeys.isNotEmpty() && selectedKeys.containsAll(visibleKeys)
                HCheckbox(
                    checked = allSelected,
                    onCheckedChange = {
                        onSelectionChange(toggleTableSelectAll(selectedKeys, visibleKeys, selectionScope))
                    },
                )
            }
            columns.forEach { col ->
                Row(
                    modifier = hanaTableColumnModifier(col, useWeights, fallbackWidth).then(
                        if (col.sortable && onSortChange != null) {
                            Modifier.hanaClickable(role = Role.Button) {
                                val nextDir = if (sort?.columnKey == col.key && sort.direction == HSortDirection.Asc) {
                                    HSortDirection.Desc
                                } else {
                                    HSortDirection.Asc
                                }
                                onSortChange(HTableSort(col.key, nextDir))
                            }
                        } else {
                            Modifier
                        },
                    ),
                    horizontalArrangement = if (col.alignEnd) Arrangement.End else Arrangement.Start,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    HText(
                        text = col.header,
                        variant = HTextVariant.Caption,
                        tone = HTextTone.Secondary,
                        fontWeight = FontWeight.SemiBold,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                    )
                    if (col.sortable) {
                        Spacer(Modifier.width(space.s1))
                        val sortIcon = when {
                            sort?.columnKey != col.key -> HIconName.ChevronUpDown
                            sort.direction == HSortDirection.Asc -> HIconName.ChevronUp
                            else -> HIconName.ChevronDown
                        }
                        HIcon(name = sortIcon, size = HanaTheme.size.iconSm, tint = colors.iconSecondary)
                    }
                }
            }
        }

        if (rows.isEmpty()) {
            if (emptyState != null) {
                emptyState()
            } else {
                HEmptyState(title = LocalHanaStrings.current.noData)
            }
        } else {
            // Each row is a self-contained Row so LazyColumn and eager layout share one cell impl.
            @Composable
            fun TableRow(row: T) {
                val key = rowKey(row)
                val isSelected = key in selectedKeys
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(if (isSelected) colors.accentSubtle.copy(alpha = 0.35f) else Color.Transparent)
                        .then(
                            if (onRowClick != null) {
                                Modifier.hanaClickable(onClick = { onRowClick(row) })
                            } else {
                                Modifier
                            },
                        )
                        .padding(horizontal = space.s5, vertical = rowPaddingV),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(space.s4),
                ) {
                    if (showSelection && onSelectionChange != null) {
                        HCheckbox(
                            checked = isSelected,
                            onCheckedChange = { checked ->
                                onSelectionChange(if (checked) selectedKeys + key else selectedKeys - key)
                            },
                        )
                    }
                    columns.forEach { col ->
                        Box(
                            modifier = hanaTableColumnModifier(col, useWeights, fallbackWidth),
                            contentAlignment = if (col.alignEnd) Alignment.CenterEnd else Alignment.CenterStart,
                        ) {
                            col.cell(row)
                        }
                    }
                }
            }

            if (virtualizedHeight != null) {
                LazyColumn(modifier = Modifier.fillMaxWidth().heightIn(max = virtualizedHeight)) {
                    items(rows, key = { rowKey(it) }) { row ->
                        TableRow(row)
                        HDivider()
                    }
                }
            } else {
                rows.forEachIndexed { idx, row ->
                    if (idx > 0) HDivider()
                    TableRow(row)
                }
            }
        }
    }
}

/** Compact (below [HanaTheme.layout.compact]) rendering: one crisp card per row with key/value lines. */
@Composable
private fun <T> HStackedTable(
    columns: List<HTableColumn<T>>,
    rows: List<T>,
    rowKey: (T) -> String,
    density: HTableDensity,
    sort: HTableSort?,
    onSortChange: ((HTableSort) -> Unit)?,
    selectable: Boolean,
    selectedKeys: Set<String>,
    onSelectionChange: ((Set<String>) -> Unit)?,
    onRowClick: ((T) -> Unit)?,
    emptyState: (@Composable () -> Unit)?,
    selectionScope: HTableSelectionScope,
    virtualizedHeight: Dp?,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val shape = RoundedCornerShape(radius.md)
    val showSelection = selectable && onSelectionChange != null
    val visibleKeys = rows.map(rowKey).toSet()
    val sortableColumns = columns.filter { it.sortable }
    val showSortBar = onSortChange != null && sortableColumns.isNotEmpty()

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surface)
            .border(border.thin, colors.border, shape),
    ) {
        if (showSelection && onSelectionChange != null) {
            val allSelected = visibleKeys.isNotEmpty() && selectedKeys.containsAll(visibleKeys)
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(colors.surfaceSecondary)
                    .padding(horizontal = space.s5, vertical = space.s3),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                HCheckbox(
                    checked = allSelected,
                    onCheckedChange = {
                        onSelectionChange(toggleTableSelectAll(selectedKeys, visibleKeys, selectionScope))
                    },
                )
            }
        }

        if (showSortBar && onSortChange != null) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(colors.surfaceSecondary)
                    .horizontalScroll(rememberScrollState())
                    .padding(horizontal = space.s5, vertical = space.s3),
                horizontalArrangement = Arrangement.spacedBy(space.s2),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                sortableColumns.forEach { col ->
                    val isActive = sort?.columnKey == col.key
                    val icon = when {
                        !isActive -> HIconName.ChevronUpDown
                        sort?.direction == HSortDirection.Asc -> HIconName.ChevronUp
                        else -> HIconName.ChevronDown
                    }
                    HChip(
                        label = col.header,
                        selected = isActive,
                        icon = icon,
                        onClick = {
                            val nextDir = if (isActive && sort?.direction == HSortDirection.Asc) {
                                HSortDirection.Desc
                            } else {
                                HSortDirection.Asc
                            }
                            onSortChange(HTableSort(col.key, nextDir))
                        },
                    )
                }
            }
            HDivider()
        }

        if (rows.isEmpty()) {
            if (emptyState != null) {
                emptyState()
            } else {
                HEmptyState(title = LocalHanaStrings.current.noData)
            }
        } else {
            @Composable
            fun StackedRow(row: T) {
                val key = rowKey(row)
                val isSelected = key in selectedKeys
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .background(if (isSelected) colors.accentSubtle.copy(alpha = 0.35f) else Color.Transparent)
                        .then(
                            if (onRowClick != null) {
                                Modifier.hanaClickable(onClick = { onRowClick(row) })
                            } else {
                                Modifier
                            },
                        )
                        .padding(horizontal = space.s5, vertical = if (density == HTableDensity.Sm) space.s3 else space.s4),
                    horizontalArrangement = Arrangement.spacedBy(space.s3),
                ) {
                    if (showSelection && onSelectionChange != null) {
                        HCheckbox(
                            checked = isSelected,
                            onCheckedChange = { checked ->
                                onSelectionChange(if (checked) selectedKeys + key else selectedKeys - key)
                            },
                        )
                    }
                    Column(
                        modifier = Modifier.weight(1f),
                        verticalArrangement = Arrangement.spacedBy(space.s2),
                    ) {
                        columns.forEach { col ->
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.spacedBy(space.s3),
                                verticalAlignment = Alignment.CenterVertically,
                            ) {
                                HText(
                                    text = col.header,
                                    variant = HTextVariant.Caption2,
                                    tone = HTextTone.Tertiary,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                    modifier = Modifier.weight(0.4f),
                                )
                                Box(modifier = Modifier.weight(0.6f)) {
                                    col.cell(row)
                                }
                            }
                        }
                    }
                }
            }

            if (virtualizedHeight != null) {
                LazyColumn(modifier = Modifier.fillMaxWidth().heightIn(max = virtualizedHeight)) {
                    items(rows, key = { rowKey(it) }) { row ->
                        StackedRow(row)
                        HDivider()
                    }
                }
            } else {
                rows.forEachIndexed { idx, row ->
                    if (idx > 0) HDivider()
                    StackedRow(row)
                }
            }
        }
    }
}
