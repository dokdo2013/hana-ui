package com.dokdo2013.hana.ui.core

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.expandVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkVertically
import androidx.activity.compose.BackHandler
import androidx.activity.compose.LocalOnBackPressedDispatcherOwner
import androidx.compose.foundation.ScrollState
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import com.dokdo2013.hana.ui.icons.HIcon
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaTheme
import com.dokdo2013.hana.ui.tokens.HanaWindowClass

enum class HCardVariant {
    Default,
    Subtle,
    Outlined,
}

enum class HCardPadding {
    None,
    Sm,
    Md,
    Lg,
}

@Composable
fun HCard(
    modifier: Modifier = Modifier,
    variant: HCardVariant = HCardVariant.Default,
    padding: HCardPadding = HCardPadding.Md,
    title: String? = null,
    subtitle: String? = null,
    header: (@Composable () -> Unit)? = null,
    trailing: (@Composable () -> Unit)? = null,
    footer: (@Composable () -> Unit)? = null,
    enabled: Boolean = true,
    onClick: (() -> Unit)? = null,
    onLongPress: (() -> Unit)? = null,
    content: @Composable ColumnScope.() -> Unit,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val shape = RoundedCornerShape(radius.lg)

    val bg = when (variant) {
        HCardVariant.Default -> colors.surface
        HCardVariant.Subtle -> colors.surfaceSecondary
        HCardVariant.Outlined -> Color.Transparent
    }
    val stroke = when (variant) {
        HCardVariant.Default -> colors.border
        HCardVariant.Subtle -> Color.Transparent
        HCardVariant.Outlined -> colors.borderStrong
    }
    val innerPad = when (padding) {
        HCardPadding.None -> PaddingValues(space.s0)
        HCardPadding.Sm -> PaddingValues(space.s4)
        HCardPadding.Md -> PaddingValues(space.s6)
        HCardPadding.Lg -> PaddingValues(space.s8)
    }

    val clickMod = if (onClick != null || onLongPress != null) {
        Modifier.hanaClickable(
            enabled = enabled,
            role = Role.Button,
            onLongPress = onLongPress,
            onClick = { onClick?.invoke() },
        )
    } else {
        Modifier
    }

    Column(
        modifier = modifier
            .fillMaxWidth()
            .alpha(if (enabled) 1f else 0.5f)
            .clip(shape)
            .background(bg)
            .then(if (stroke != Color.Transparent) Modifier.border(border.thin, stroke, shape) else Modifier)
            .then(clickMod)
            .padding(innerPad),
        verticalArrangement = Arrangement.spacedBy(space.s4),
    ) {
        if (header != null) {
            header()
        } else if (!title.isNullOrBlank() || !subtitle.isNullOrBlank() || trailing != null) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Column(
                    modifier = Modifier.weight(1f),
                    verticalArrangement = Arrangement.spacedBy(space.s1),
                ) {
                    if (!title.isNullOrBlank()) {
                        HText(text = title, variant = HTextVariant.Headline)
                    }
                    if (!subtitle.isNullOrBlank()) {
                        HText(text = subtitle, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
                    }
                }
                trailing?.invoke()
            }
        }
        content()
        if (footer != null) {
            HDivider()
            footer()
        }
    }
}

@Composable
fun HListRow(
    title: String,
    modifier: Modifier = Modifier,
    description: String? = null,
    meta: String? = null,
    leading: (@Composable () -> Unit)? = null,
    trailing: (@Composable () -> Unit)? = null,
    chevron: Boolean = false,
    selected: Boolean = false,
    enabled: Boolean = true,
    onClick: (() -> Unit)? = null,
    onLongPress: (() -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val clickMod = if (onClick != null || onLongPress != null) {
        Modifier.hanaClickable(
            enabled = enabled,
            role = Role.Button,
            onLongPress = onLongPress,
            onClick = { onClick?.invoke() },
        )
    } else {
        Modifier
    }

    Row(
        modifier = modifier
            .fillMaxWidth()
            .alpha(if (enabled) 1f else 0.45f)
            .background(if (selected) colors.accentSubtle.copy(alpha = 0.4f) else Color.Transparent)
            .then(clickMod)
            .padding(horizontal = space.s6, vertical = space.s5),
        horizontalArrangement = Arrangement.spacedBy(space.s4),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        leading?.invoke()
        Column(
            modifier = Modifier.weight(1f),
            verticalArrangement = Arrangement.spacedBy(space.s1),
        ) {
            HText(
                text = title,
                variant = HTextVariant.Body,
                fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium,
                maxLines = 2,
                overflow = TextOverflow.Ellipsis,
            )
            if (!description.isNullOrBlank()) {
                HText(
                    text = description,
                    variant = HTextVariant.Caption,
                    tone = HTextTone.Secondary,
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis,
                )
            }
        }
        if (!meta.isNullOrBlank()) {
            HText(text = meta, variant = HTextVariant.Caption, tone = HTextTone.Tertiary)
        }
        trailing?.invoke()
        if (chevron) {
            HIcon(
                name = HIconName.ChevronRight,
                size = HanaTheme.size.iconSm,
                tint = colors.iconSecondary,
            )
        }
    }
}

@Composable
fun HList(
    modifier: Modifier = Modifier,
    outlined: Boolean = true,
    content: @Composable ColumnScope.() -> Unit,
) {
    val colors = HanaTheme.color
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val shape = RoundedCornerShape(radius.lg)
    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surface)
            .then(if (outlined) Modifier.border(border.thin, colors.border, shape) else Modifier),
        content = content,
    )
}

@Composable
fun HDivider(
    modifier: Modifier = Modifier,
    vertical: Boolean = false,
    inset: Boolean = false,
    label: String? = null,
    color: Color = HanaTheme.color.border,
) {
    val space = HanaTheme.space
    val border = HanaTheme.border
    if (vertical) {
        Box(
            modifier = modifier
                .width(border.thin)
                .fillMaxHeight()
                .background(color),
        )
        return
    }
    if (!label.isNullOrBlank()) {
        Row(
            modifier = modifier
                .fillMaxWidth()
                .then(if (inset) Modifier.padding(horizontal = space.s6) else Modifier),
            horizontalArrangement = Arrangement.spacedBy(space.s4),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Box(modifier = Modifier.weight(1f).height(border.thin).background(color))
            HText(text = label, variant = HTextVariant.Caption, tone = HTextTone.Tertiary)
            Box(modifier = Modifier.weight(1f).height(border.thin).background(color))
        }
        return
    }
    Box(
        modifier = modifier
            .fillMaxWidth()
            .then(if (inset) Modifier.padding(start = space.s6) else Modifier)
            .height(border.thin)
            .background(color),
    )
}

@Composable
fun HSectionTitle(
    title: String,
    modifier: Modifier = Modifier,
    subtitle: String? = null,
    count: Int? = null,
    action: (@Composable () -> Unit)? = null,
) {
    val space = HanaTheme.space
    Row(
        modifier = modifier
            .fillMaxWidth()
            .padding(vertical = space.s2),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Column(
            modifier = Modifier.weight(1f),
            verticalArrangement = Arrangement.spacedBy(space.s1),
        ) {
            Row(
                horizontalArrangement = Arrangement.spacedBy(space.s2),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                HText(text = title, variant = HTextVariant.Headline)
                if (count != null) {
                    HText(
                        text = count.toString(),
                        variant = HTextVariant.Caption,
                        tone = HTextTone.Tertiary,
                        tabularNums = true,
                    )
                }
            }
            if (!subtitle.isNullOrBlank()) {
                HText(text = subtitle, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
            }
        }
        action?.invoke()
    }
}

@Composable
fun HCollapsible(
    title: String,
    modifier: Modifier = Modifier,
    open: Boolean? = null,
    defaultOpen: Boolean = false,
    onOpenChange: ((Boolean) -> Unit)? = null,
    leading: (@Composable () -> Unit)? = null,
    trailing: (@Composable () -> Unit)? = null,
    content: @Composable ColumnScope.() -> Unit,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    var internalOpen by remember { mutableStateOf(defaultOpen) }
    val isOpen = open ?: internalOpen
    val toggle: () -> Unit = {
        val next = !isOpen
        internalOpen = next
        onOpenChange?.invoke(next)
    }

    Column(modifier = modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .hanaClickable(role = Role.Button, onClick = toggle)
                .padding(vertical = space.s4),
            horizontalArrangement = Arrangement.spacedBy(space.s3),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            leading?.invoke()
            HText(
                text = title,
                variant = HTextVariant.Label,
                modifier = Modifier.weight(1f),
            )
            trailing?.invoke()
            HIcon(
                name = if (isOpen) HIconName.ChevronUp else HIconName.ChevronDown,
                size = HanaTheme.size.iconSm,
                tint = colors.iconSecondary,
            )
        }
        AnimatedVisibility(
            visible = isOpen,
            enter = expandVertically() + fadeIn(),
            exit = shrinkVertically() + fadeOut(),
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(bottom = space.s4),
                content = content,
            )
        }
    }
}

@Immutable
data class HAccordionItem(
    val value: String,
    val title: String,
    val subtitle: String? = null,
    val enabled: Boolean = true,
    val content: @Composable ColumnScope.() -> Unit,
)

/** Pure accordion toggle logic supporting single and multiple open panels. */
fun toggleAccordionValue(
    openValues: Set<String>,
    toggled: String,
    multiple: Boolean,
): Set<String> = if (multiple) {
    if (toggled in openValues) openValues - toggled else openValues + toggled
} else {
    if (toggled in openValues) emptySet() else setOf(toggled)
}

@Composable
fun HAccordion(
    items: List<HAccordionItem>,
    modifier: Modifier = Modifier,
    multiple: Boolean = false,
    openValues: Set<String>? = null,
    defaultOpenValues: Set<String> = emptySet(),
    onOpenValuesChange: ((Set<String>) -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    var internalOpen by remember { mutableStateOf(defaultOpenValues) }
    val currentOpen = openValues ?: internalOpen
    val shape = RoundedCornerShape(radius.md)

    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surface)
            .border(border.thin, colors.border, shape),
    ) {
        items.forEachIndexed { idx, item ->
            if (idx > 0) HDivider()
            val isOpen = item.value in currentOpen
            Column(modifier = Modifier.fillMaxWidth().alpha(if (item.enabled) 1f else 0.45f)) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .hanaClickable(enabled = item.enabled, role = Role.Button) {
                            val next = toggleAccordionValue(currentOpen, item.value, multiple)
                            internalOpen = next
                            onOpenValuesChange?.invoke(next)
                        }
                        .padding(horizontal = space.s6, vertical = space.s5),
                    horizontalArrangement = Arrangement.spacedBy(space.s3),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(space.s1)) {
                        HText(text = item.title, variant = HTextVariant.Label)
                        if (!item.subtitle.isNullOrBlank()) {
                            HText(text = item.subtitle, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
                        }
                    }
                    HIcon(
                        name = if (isOpen) HIconName.ChevronUp else HIconName.ChevronDown,
                        size = HanaTheme.size.iconSm,
                        tint = colors.iconSecondary,
                    )
                }
                AnimatedVisibility(
                    visible = isOpen,
                    enter = expandVertically() + fadeIn(),
                    exit = shrinkVertically() + fadeOut(),
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(start = space.s6, end = space.s6, bottom = space.s5),
                        content = item.content,
                    )
                }
            }
        }
    }
}

enum class HScrollOrientation {
    Vertical,
    Horizontal,
}

@Composable
fun HScrollArea(
    modifier: Modifier = Modifier,
    orientation: HScrollOrientation = HScrollOrientation.Vertical,
    scrollState: ScrollState = rememberScrollState(),
    content: @Composable () -> Unit,
) {
    val scrollMod = when (orientation) {
        HScrollOrientation.Vertical -> Modifier.verticalScroll(scrollState)
        HScrollOrientation.Horizontal -> Modifier.horizontalScroll(scrollState)
    }
    Box(modifier = modifier.then(scrollMod)) {
        content()
    }
}

/**
 * Responsive list/detail split container.
 *
 * [posture] ([HanaWindowPosture]) is a layout posture hint (provided by the host via
 * [LocalHanaWindowPosture] or passed explicitly) rather than a direct hardware sensor query:
 * [HanaWindowPosture.Book] and [HanaWindowPosture.Tabletop] both keep list and detail panes
 * visible simultaneously even when the measured width falls in [HanaWindowClass.Compact].
 */
@Composable
fun HSplitView(
    list: @Composable () -> Unit,
    detail: @Composable () -> Unit,
    modifier: Modifier = Modifier,
    showDetailOnCompact: Boolean = false,
    listWidth: Dp? = null,
    onBack: (() -> Unit)? = null,
    posture: HanaWindowPosture = LocalHanaWindowPosture.current,
) {
    val layout = HanaTheme.layout
    val space = HanaTheme.space
    BoxWithConstraints(modifier = modifier.fillMaxSize()) {
        val measuredClass = HanaWindowClass.fromWidth(maxWidth, layout)
        val book = posture == HanaWindowPosture.Book
        val tabletop = posture == HanaWindowPosture.Tabletop
        // HanaWindowPosture is a layout posture hint: Book (vertical hinge) and Tabletop
        // (horizontal hinge) both enter 2-pane split mode even at Compact widths.
        val isCompact = measuredClass == HanaWindowClass.Compact && !book && !tabletop
        val showDetail = showDetailOnCompact || book || tabletop

        // System Back returns from the detail pane to the list instead of leaving the screen.
        if (LocalOnBackPressedDispatcherOwner.current != null) {
            BackHandler(enabled = isCompact && showDetail && onBack != null) { onBack?.invoke() }
        }

        if (isCompact) {
            Box(modifier = Modifier.fillMaxSize()) {
                if (showDetail) detail() else list()
            }
        } else if (tabletop) {
            // Tabletop hinge runs horizontally: panes stack vertically so neither sits under the hinge.
            Column(modifier = Modifier.fillMaxSize()) {
                Box(modifier = Modifier.fillMaxWidth().weight(1f)) {
                    list()
                }
                HDivider()
                Box(modifier = Modifier.fillMaxWidth().weight(1f)) {
                    detail()
                }
            }
        } else {
            val paneWidth = listWidth ?: (space.s12 * 5)
            Row(modifier = Modifier.fillMaxSize()) {
                Box(modifier = Modifier.width(paneWidth).fillMaxHeight()) {
                    list()
                }
                HDivider(vertical = true)
                Box(modifier = Modifier.weight(1f).fillMaxHeight()) {
                    detail()
                }
            }
        }
    }
}
