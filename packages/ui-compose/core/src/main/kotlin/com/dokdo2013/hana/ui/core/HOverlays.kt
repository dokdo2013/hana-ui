package com.dokdo2013.hana.ui.core

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.draggable
import androidx.compose.foundation.gestures.rememberDraggableState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import androidx.compose.ui.window.Popup
import androidx.compose.ui.window.PopupProperties
import com.dokdo2013.hana.ui.icons.HIcon
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme
import com.dokdo2013.hana.ui.tokens.hanaShadow

@Composable
fun HDialog(
    open: Boolean,
    onOpenChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    title: String? = null,
    description: String? = null,
    dismissOnBackdrop: Boolean = true,
    showClose: Boolean = true,
    scrollable: Boolean = true,
    footer: (@Composable () -> Unit)? = null,
    content: @Composable ColumnScope.() -> Unit,
) {
    if (!open) return
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val strings = LocalHanaStrings.current
    val shape = RoundedCornerShape(radius.xl)

    Dialog(
        onDismissRequest = { if (dismissOnBackdrop) onOpenChange(false) },
        properties = DialogProperties(
            dismissOnBackPress = dismissOnBackdrop,
            dismissOnClickOutside = dismissOnBackdrop,
            usePlatformDefaultWidth = false,
        ),
    ) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(colors.scrim)
                .hanaClickable(enabled = dismissOnBackdrop, showIndication = false) { onOpenChange(false) }
                .padding(space.s6),
            contentAlignment = Alignment.Center,
        ) {
            Column(
                modifier = modifier
                    .fillMaxWidth()
                    .widthIn(max = HanaTheme.layout.compact)
                    .hanaShadow(HanaTheme.shadow.lg, radius.xl)
                    .clip(shape)
                    .background(colors.surfaceOverlay)
                    .border(border.thin, hanaOverlayBorderColor(), shape)
                    .hanaClickable(enabled = true, showIndication = false) { /* absorb backdrop click */ }
                    .padding(space.s7),
                verticalArrangement = Arrangement.spacedBy(space.s5),
            ) {
                if (!title.isNullOrBlank() || showClose) {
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
                                HText(text = title, variant = HTextVariant.Title3)
                            }
                            if (!description.isNullOrBlank()) {
                                HText(text = description, variant = HTextVariant.Callout, tone = HTextTone.Secondary)
                            }
                        }
                        if (showClose) {
                            HIconButton(
                                icon = HIconName.Close,
                                contentDescription = strings.close,
                                onClick = { onOpenChange(false) },
                                variant = HButtonVariant.Ghost,
                                size = HanaControlSize.Sm,
                            )
                        }
                    }
                }
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .weight(1f, fill = false)
                        .let { if (scrollable) it.verticalScroll(rememberScrollState()) else it },
                    content = content,
                )
                if (footer != null) {
                    footer()
                }
            }
        }
    }
}

@Composable
fun HConfirmDialog(
    open: Boolean,
    onOpenChange: (Boolean) -> Unit,
    title: String,
    onConfirm: () -> Unit,
    modifier: Modifier = Modifier,
    description: String? = null,
    confirmLabel: String = LocalHanaStrings.current.confirm,
    cancelLabel: String = LocalHanaStrings.current.cancel,
    destructive: Boolean = false,
    loading: Boolean = false,
) {
    val space = HanaTheme.space
    HDialog(
        open = open,
        onOpenChange = onOpenChange,
        modifier = modifier,
        title = title,
        description = description,
        dismissOnBackdrop = !loading,
        showClose = false,
        footer = {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(space.s3, Alignment.End),
            ) {
                HButton(
                    text = cancelLabel,
                    onClick = { onOpenChange(false) },
                    variant = HButtonVariant.Outline,
                    enabled = !loading,
                )
                HButton(
                    text = confirmLabel,
                    onClick = onConfirm,
                    variant = if (destructive) HButtonVariant.Danger else HButtonVariant.Primary,
                    loading = loading,
                )
            }
        },
    ) {}
}

enum class HBottomSheetDetent(val heightFraction: Float) {
    Half(0.5f),
    Large(0.88f),
    Fit(0f),
}

@Composable
fun HBottomSheet(
    open: Boolean,
    onOpenChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    title: String? = null,
    modal: Boolean = true,
    detents: List<HBottomSheetDetent> = listOf(HBottomSheetDetent.Fit),
    initialDetentIndex: Int = 0,
    showHandle: Boolean = true,
    content: @Composable ColumnScope.() -> Unit,
) {
    if (!open) return
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val strings = LocalHanaStrings.current
    val shape = RoundedCornerShape(topStart = radius.xxl, topEnd = radius.xxl)
    var currentIdx by remember(detents, initialDetentIndex) {
        mutableIntStateOf(initialDetentIndex.coerceIn(0, (detents.size - 1).coerceAtLeast(0)))
    }
    var dragAccum by remember { mutableFloatStateOf(0f) }
    val detent = detents.getOrElse(currentIdx) { HBottomSheetDetent.Fit }

    @Composable
    fun SheetSurface() {
        val heightMod = if (detent.heightFraction > 0f) {
            Modifier.fillMaxHeight(detent.heightFraction)
        } else {
            Modifier
        }
        Column(
            modifier = modifier
                .fillMaxWidth()
                .then(heightMod)
                .hanaShadow(HanaTheme.shadow.lg, radius.xxl)
                .clip(shape)
                .background(colors.surfaceOverlay)
                .border(border.thin, hanaOverlayBorderColor(), shape)
                .hanaClickable(enabled = true, showIndication = false) { /* absorb */ }
                .padding(bottom = space.s7),
        ) {
            if (showHandle) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .draggable(
                            orientation = Orientation.Vertical,
                            state = rememberDraggableState { delta -> dragAccum += delta },
                            onDragStopped = {
                                when {
                                    dragAccum > 120f -> {
                                        if (currentIdx > 0) currentIdx -= 1 else onOpenChange(false)
                                    }
                                    dragAccum < -120f -> {
                                        if (currentIdx < detents.lastIndex) currentIdx += 1
                                    }
                                }
                                dragAccum = 0f
                            },
                        )
                        .padding(vertical = space.s4),
                    contentAlignment = Alignment.Center,
                ) {
                    Box(
                        modifier = Modifier
                            .width(space.s10)
                            .height(space.s2)
                            .clip(RoundedCornerShape(radius.full))
                            .background(colors.borderStrong),
                    )
                }
            }
            if (!title.isNullOrBlank()) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = space.s6, vertical = space.s2),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    HText(text = title, variant = HTextVariant.Headline)
                    HIconButton(
                        icon = HIconName.Close,
                        contentDescription = strings.closeSheet,
                        onClick = { onOpenChange(false) },
                        variant = HButtonVariant.Ghost,
                        size = HanaControlSize.Sm,
                    )
                }
                HDivider()
            }
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = space.s6, vertical = space.s4),
                content = content,
            )
        }
    }

    if (modal) {
        Dialog(
            onDismissRequest = { onOpenChange(false) },
            properties = DialogProperties(usePlatformDefaultWidth = false),
        ) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .background(colors.scrim)
                    .hanaClickable(showIndication = false) { onOpenChange(false) },
                contentAlignment = Alignment.BottomCenter,
            ) {
                SheetSurface()
            }
        }
    } else {
        Popup(
            alignment = Alignment.BottomCenter,
            onDismissRequest = { onOpenChange(false) },
            properties = PopupProperties(focusable = false),
        ) {
            SheetSurface()
        }
    }
}

@Immutable
data class HActionSheetItem(
    val id: String,
    val label: String,
    val icon: HIconName? = null,
    val destructive: Boolean = false,
    val enabled: Boolean = true,
    val onClick: () -> Unit,
)

@Composable
fun HActionSheet(
    open: Boolean,
    onOpenChange: (Boolean) -> Unit,
    actions: List<HActionSheetItem>,
    modifier: Modifier = Modifier,
    title: String? = null,
    cancelLabel: String = LocalHanaStrings.current.cancel,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    HBottomSheet(
        open = open,
        onOpenChange = onOpenChange,
        modifier = modifier,
        title = title,
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(space.s2)) {
            actions.forEach { action ->
                val tint = if (action.destructive) colors.dangerText else colors.textPrimary
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .alpha(if (action.enabled) 1f else 0.45f)
                        .clip(RoundedCornerShape(HanaTheme.radius.md))
                        .hanaClickable(enabled = action.enabled, role = Role.Button) {
                            onOpenChange(false)
                            action.onClick()
                        }
                        .padding(horizontal = space.s4, vertical = space.s5),
                    horizontalArrangement = Arrangement.spacedBy(space.s4),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    if (action.icon != null) {
                        HIcon(name = action.icon, size = HanaTheme.size.iconMd, tint = tint)
                    }
                    HText(text = action.label, variant = HTextVariant.BodyLg, color = tint)
                }
            }
            Spacer(Modifier.height(space.s2))
            HButton(
                text = cancelLabel,
                onClick = { onOpenChange(false) },
                variant = HButtonVariant.Secondary,
                block = true,
            )
        }
    }
}

enum class HDrawerEdge {
    Start,
    End,
}

@Composable
fun HDrawer(
    open: Boolean,
    onOpenChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    edge: HDrawerEdge = HDrawerEdge.Start,
    title: String? = null,
    content: @Composable ColumnScope.() -> Unit,
) {
    if (!open) return
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val strings = LocalHanaStrings.current
    val align = if (edge == HDrawerEdge.Start) Alignment.CenterStart else Alignment.CenterEnd

    Dialog(
        onDismissRequest = { onOpenChange(false) },
        properties = DialogProperties(usePlatformDefaultWidth = false),
    ) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(colors.scrim)
                .hanaClickable(showIndication = false) { onOpenChange(false) },
            contentAlignment = align,
        ) {
            Column(
                modifier = modifier
                    .fillMaxHeight()
                    .widthIn(min = space.s12 * 4, max = space.s12 * 5)
                    .background(colors.surfaceOverlay)
                    .hanaClickable(enabled = true, showIndication = false) { /* absorb */ },
            ) {
                if (!title.isNullOrBlank()) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = space.s6, vertical = space.s5),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        HText(text = title, variant = HTextVariant.Headline)
                        HIconButton(
                            icon = HIconName.Close,
                            contentDescription = strings.closeDrawer,
                            onClick = { onOpenChange(false) },
                            variant = HButtonVariant.Ghost,
                            size = HanaControlSize.Sm,
                        )
                    }
                    HDivider()
                }
                content()
            }
        }
    }
}

sealed interface HMenuEntry {
    data class Item(
        val id: String,
        val label: String,
        val icon: HIconName? = null,
        val shortcut: List<String>? = null,
        val destructive: Boolean = false,
        val enabled: Boolean = true,
        val onClick: () -> Unit,
    ) : HMenuEntry

    data class Label(val text: String) : HMenuEntry
    data object Separator : HMenuEntry
}

@Composable
private fun MenuSurface(
    entries: List<HMenuEntry>,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val shape = RoundedCornerShape(radius.md)

    Column(
        modifier = modifier
            .widthIn(min = space.s12 * 3, max = space.s12 * 4)
            .hanaShadow(HanaTheme.shadow.md, radius.md)
            .clip(shape)
            .background(colors.surfaceOverlay)
            .border(border.thin, hanaOverlayBorderColor(), shape)
            .padding(space.s2),
        verticalArrangement = Arrangement.spacedBy(space.s1),
    ) {
        entries.forEach { entry ->
            when (entry) {
                HMenuEntry.Separator -> HDivider(modifier = Modifier.padding(vertical = space.s1))
                is HMenuEntry.Label -> HText(
                    text = entry.text,
                    variant = HTextVariant.Caption2,
                    tone = HTextTone.Tertiary,
                    modifier = Modifier.padding(horizontal = space.s4, vertical = space.s2),
                )
                is HMenuEntry.Item -> {
                    val fg = if (entry.destructive) colors.dangerText else colors.textPrimary
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .alpha(if (entry.enabled) 1f else 0.45f)
                            .clip(RoundedCornerShape(radius.sm))
                            .hanaClickable(enabled = entry.enabled, role = Role.Button) {
                                onDismiss()
                                entry.onClick()
                            }
                            .padding(horizontal = space.s4, vertical = space.s3),
                        horizontalArrangement = Arrangement.spacedBy(space.s3),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        if (entry.icon != null) {
                            HIcon(name = entry.icon, size = HanaTheme.size.iconSm, tint = fg)
                        }
                        HText(
                            text = entry.label,
                            variant = HTextVariant.Callout,
                            color = fg,
                            modifier = Modifier.weight(1f),
                        )
                        if (!entry.shortcut.isNullOrEmpty()) {
                            HKbd(keys = entry.shortcut)
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun HMenu(
    entries: List<HMenuEntry>,
    modifier: Modifier = Modifier,
    open: Boolean? = null,
    onOpenChange: ((Boolean) -> Unit)? = null,
    trigger: (@Composable (toggle: () -> Unit) -> Unit)? = null,
) {
    var internalOpen by remember { mutableStateOf(false) }
    val isOpen = open ?: internalOpen
    val setOpen: (Boolean) -> Unit = { next ->
        internalOpen = next
        onOpenChange?.invoke(next)
    }

    Box(modifier = modifier) {
        trigger?.invoke { setOpen(!isOpen) }
        if (isOpen) {
            Popup(
                alignment = Alignment.TopStart,
                onDismissRequest = { setOpen(false) },
                properties = PopupProperties(focusable = true),
            ) {
                MenuSurface(entries = entries, onDismiss = { setOpen(false) })
            }
        }
    }
}

@Composable
fun HContextMenu(
    entries: List<HMenuEntry>,
    modifier: Modifier = Modifier,
    open: Boolean? = null,
    onOpenChange: ((Boolean) -> Unit)? = null,
    content: @Composable () -> Unit,
) {
    var internalOpen by remember { mutableStateOf(false) }
    val isOpen = open ?: internalOpen
    val setOpen: (Boolean) -> Unit = { next ->
        internalOpen = next
        onOpenChange?.invoke(next)
    }

    Box(
        modifier = modifier.hanaClickable(
            onLongPress = { setOpen(true) },
            onClick = {},
        ),
    ) {
        content()
        if (isOpen) {
            Popup(
                alignment = Alignment.TopStart,
                onDismissRequest = { setOpen(false) },
                properties = PopupProperties(focusable = true),
            ) {
                MenuSurface(entries = entries, onDismiss = { setOpen(false) })
            }
        }
    }
}

@Composable
fun HPopover(
    open: Boolean,
    onOpenChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    anchor: (@Composable (toggle: () -> Unit) -> Unit)? = null,
    content: @Composable ColumnScope.() -> Unit,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val shape = RoundedCornerShape(radius.lg)

    Box(modifier = modifier) {
        anchor?.invoke { onOpenChange(!open) }
        if (open) {
            Popup(
                alignment = Alignment.TopStart,
                onDismissRequest = { onOpenChange(false) },
                properties = PopupProperties(focusable = true),
            ) {
                Column(
                    modifier = Modifier
                        .hanaShadow(HanaTheme.shadow.md, radius.lg)
                        .clip(shape)
                        .background(colors.surfaceOverlay)
                        .border(border.thin, hanaOverlayBorderColor(), shape)
                        .padding(space.s5),
                    content = content,
                )
            }
        }
    }
}

@Immutable
data class HCommandItem(
    val id: String,
    val label: String,
    val description: String? = null,
    val icon: HIconName? = null,
    val shortcut: List<String>? = null,
    val keywords: List<String> = emptyList(),
    val enabled: Boolean = true,
    val onSelect: () -> Unit,
)

@Immutable
data class HCommandGroup(
    val id: String,
    val heading: String,
    val items: List<HCommandItem>,
)

/** Pure search filter for [HCommandPalette]. */
fun filterCommandGroups(groups: List<HCommandGroup>, query: String): List<HCommandGroup> {
    val q = query.trim()
    if (q.isEmpty()) return groups.filter { it.items.isNotEmpty() }
    return groups.mapNotNull { group ->
        val matched = group.items.filter { item ->
            item.label.contains(q, ignoreCase = true) ||
                (item.description?.contains(q, ignoreCase = true) == true) ||
                item.keywords.any { it.contains(q, ignoreCase = true) }
        }
        if (matched.isEmpty()) null else group.copy(items = matched)
    }
}

@Composable
fun HCommandPalette(
    open: Boolean,
    onOpenChange: (Boolean) -> Unit,
    groups: List<HCommandGroup>,
    modifier: Modifier = Modifier,
    placeholder: String = LocalHanaStrings.current.searchCommands,
    emptyText: String = LocalHanaStrings.current.noCommandsFound,
) {
    if (!open) return
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    var query by remember { mutableStateOf("") }
    val filtered = remember(groups, query) { filterCommandGroups(groups, query) }
    val shape = RoundedCornerShape(radius.xl)

    Dialog(
        onDismissRequest = { onOpenChange(false) },
        properties = DialogProperties(usePlatformDefaultWidth = false),
    ) {
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(colors.scrim)
                .hanaClickable(showIndication = false) { onOpenChange(false) }
                .padding(horizontal = space.s6, vertical = space.s11),
            contentAlignment = Alignment.TopCenter,
        ) {
            Column(
                modifier = modifier
                    .fillMaxWidth()
                    .widthIn(max = HanaTheme.layout.compact)
                    .hanaShadow(HanaTheme.shadow.lg, radius.xl)
                    .clip(shape)
                    .background(colors.surfaceOverlay)
                    .border(border.thin, hanaOverlayBorderColor(), shape)
                    .hanaClickable(enabled = true, showIndication = false) { /* absorb */ },
            ) {
                Box(modifier = Modifier.padding(space.s4)) {
                    HSearchField(
                        value = query,
                        onValueChange = { query = it },
                        placeholder = placeholder,
                    )
                }
                HDivider()
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .heightIn(max = space.s12 * 5)
                        .verticalScroll(rememberScrollState())
                        .padding(space.s3),
                    verticalArrangement = Arrangement.spacedBy(space.s4),
                ) {
                    if (filtered.isEmpty()) {
                        Box(
                            modifier = Modifier.fillMaxWidth().padding(space.s7),
                            contentAlignment = Alignment.Center,
                        ) {
                            HText(text = emptyText, variant = HTextVariant.Callout, tone = HTextTone.Secondary)
                        }
                    } else {
                        filtered.forEach { group ->
                            Column(verticalArrangement = Arrangement.spacedBy(space.s1)) {
                                HText(
                                    text = group.heading,
                                    variant = HTextVariant.Caption2,
                                    tone = HTextTone.Tertiary,
                                    modifier = Modifier.padding(horizontal = space.s4, vertical = space.s1),
                                )
                                group.items.forEach { item ->
                                    Row(
                                        modifier = Modifier
                                            .fillMaxWidth()
                                            .alpha(if (item.enabled) 1f else 0.45f)
                                            .clip(RoundedCornerShape(radius.sm))
                                            .hanaClickable(enabled = item.enabled, role = Role.Button) {
                                                onOpenChange(false)
                                                item.onSelect()
                                            }
                                            .padding(horizontal = space.s4, vertical = space.s3),
                                        horizontalArrangement = Arrangement.spacedBy(space.s3),
                                        verticalAlignment = Alignment.CenterVertically,
                                    ) {
                                        if (item.icon != null) {
                                            HIcon(name = item.icon, size = HanaTheme.size.iconSm, tint = colors.iconSecondary)
                                        }
                                        Column(modifier = Modifier.weight(1f)) {
                                            HText(text = item.label, variant = HTextVariant.Body)
                                            if (!item.description.isNullOrBlank()) {
                                                HText(
                                                    text = item.description,
                                                    variant = HTextVariant.Caption,
                                                    tone = HTextTone.Secondary,
                                                )
                                            }
                                        }
                                        if (!item.shortcut.isNullOrEmpty()) {
                                            HKbd(keys = item.shortcut)
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}
