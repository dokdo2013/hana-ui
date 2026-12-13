package com.dokdo2013.hana.ui.core

import androidx.activity.compose.BackHandler
import androidx.activity.compose.LocalOnBackPressedDispatcherOwner
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.expandVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.ime
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.union
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.SheetState
import androidx.compose.material3.SheetValue
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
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

/**
 * Hana wrapper around Material3 [SheetState] so screens can hoist and drive a sheet
 * programmatically (expand, partialExpand, hide) without importing Material3 themselves.
 *
 * Material3 remains an implementation detail of `:core`: only [androidx.compose.material3.ModalBottomSheet]
 * and [SheetState] are used here as native structural primitives, with every colour, shape and
 * typography value coming from Hana tokens.
 */
@OptIn(ExperimentalMaterial3Api::class)
class HBottomSheetState internal constructor(
    internal val sheetState: SheetState,
) {
    internal var onDismissRequested: (() -> Unit)? = null

    /** Whether the sheet is currently visible (not hidden). */
    val isVisible: Boolean get() = sheetState.isVisible

    /** Current detent as the Hana detent list index semantics: Expanded / PartiallyExpanded / Hidden. */
    val currentDetent: HanaSheetDetentValue
        get() = when (sheetState.currentValue) {
            SheetValue.Hidden -> HanaSheetDetentValue.Hidden
            SheetValue.PartiallyExpanded -> HanaSheetDetentValue.Partial
            SheetValue.Expanded -> HanaSheetDetentValue.Expanded
            else -> HanaSheetDetentValue.Hidden
        }

    /** Whether a partially expanded (half) detent exists for this sheet. */
    val hasPartialDetent: Boolean get() = sheetState.hasPartiallyExpandedState

    /** Animates to the expanded detent. */
    suspend fun expand() {
        sheetState.expand()
    }

    /** Animates to the partially expanded (half) detent. No-op when the sheet has none. */
    suspend fun partialExpand() {
        if (sheetState.hasPartiallyExpandedState) sheetState.partialExpand()
    }

    /** Animates off screen and notifies the host `onOpenChange(false)` callback. */
    suspend fun hide() {
        try {
            sheetState.hide()
        } finally {
            onDismissRequested?.invoke()
        }
    }
}

/** Resolved visible state of an [HBottomSheetState]. */
enum class HanaSheetDetentValue {
    Hidden,
    Partial,
    Expanded,
}

/**
 * Remembers a hoisted [HBottomSheetState]. Pass [skipPartiallyExpanded] = true when the caller
 * wants a full-height sheet with no half detent (single-detent usage).
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun rememberHBottomSheetState(skipPartiallyExpanded: Boolean = false): HBottomSheetState {
    val state = rememberModalBottomSheetState(skipPartiallyExpanded = skipPartiallyExpanded)
    return remember(state) { HBottomSheetState(state) }
}

@Composable
private fun HanaSheetDragHandle(modifier: Modifier = Modifier) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    Box(
        modifier = modifier
            .fillMaxWidth()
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

/** Shared sheet body: title row + Hana-padded content column. */
@Composable
private fun HBottomSheetBody(
    title: String?,
    onClose: () -> Unit,
    modifier: Modifier = Modifier,
    content: @Composable ColumnScope.() -> Unit,
) {
    val space = HanaTheme.space
    val strings = LocalHanaStrings.current
    Column(modifier = modifier.fillMaxWidth()) {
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
                    onClick = onClose,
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

/**
 * Bottom sheet with a native Material3 [ModalBottomSheet] underneath.
 *
 * Keeps the historical Hana signature (`open`, `onOpenChange`, `title`, `modal`, `detents`, …) and
 * adds [sheetState] so callers can hoist and drive the sheet programmatically.
 *
 * When `modal = false` the sheet is rendered inline by [HPersistentSheet] instead of a modal
 * window: it participates in the host layout, keeps focus behaviour sane, and still honours the
 * system Back key through [onOpenChange].
 */
@OptIn(ExperimentalMaterial3Api::class)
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
    sheetState: HBottomSheetState = rememberHBottomSheetState(
        skipPartiallyExpanded = !(detents.contains(HBottomSheetDetent.Half) &&
            detents.any { it != HBottomSheetDetent.Half }),
    ),
    content: @Composable ColumnScope.() -> Unit,
) {
    if (!modal) {
        HPersistentSheet(
            open = open,
            onOpenChange = onOpenChange,
            modifier = modifier,
            title = title,
            showHandle = showHandle,
            onDismiss = { onOpenChange(false) },
            content = content,
        )
        return
    }

    val currentOnOpenChange by rememberUpdatedState(onOpenChange)
    DisposableEffect(sheetState) {
        sheetState.onDismissRequested = { currentOnOpenChange(false) }
        onDispose {
            sheetState.onDismissRequested = null
        }
    }

    var shouldRender by remember { mutableStateOf(open) }
    LaunchedEffect(open, sheetState) {
        if (open) {
            shouldRender = true
        } else if (shouldRender) {
            try {
                sheetState.sheetState.hide()
            } finally {
                shouldRender = false
            }
        }
    }
    if (!shouldRender) return

    val colors = HanaTheme.color
    val radius = HanaTheme.radius
    val space = HanaTheme.space
    val shape = RoundedCornerShape(topStart = radius.xxl, topEnd = radius.xxl)
    val targetDetent = detents.getOrNull(initialDetentIndex) ?: detents.firstOrNull()

    // `supportsPartial` inspects actual detent values so `[Half, Large]` enables partial expand
    // while `[Large]` or `[Fit]` skips it; `targetDetent` then positions the visible sheet.
    LaunchedEffect(open, shouldRender, initialDetentIndex, sheetState) {
        if (!open || !shouldRender) return@LaunchedEffect
        when (targetDetent) {
            HBottomSheetDetent.Large -> sheetState.expand()
            HBottomSheetDetent.Half -> if (sheetState.hasPartialDetent) sheetState.partialExpand()
            HBottomSheetDetent.Fit -> if (sheetState.hasPartialDetent) sheetState.expand()
            null -> Unit
        }
    }

    ModalBottomSheet(
        onDismissRequest = { onOpenChange(false) },
        modifier = modifier,
        sheetState = sheetState.sheetState,
        containerColor = colors.surfaceOverlay,
        contentColor = colors.textPrimary,
        scrimColor = colors.scrim,
        tonalElevation = space.s0,
        shape = shape,
        dragHandle = if (showHandle) {
            { HanaSheetDragHandle() }
        } else {
            null
        },
        contentWindowInsets = { WindowInsets.navigationBars.union(WindowInsets.ime) },
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(bottom = space.s2),
        ) {
            HBottomSheetBody(title = title, onClose = { onOpenChange(false) }, content = content)
        }
    }
}

/**
 * Genuine inline (non-modal) sheet rendered inside the host screen's layout.
 *
 * Unlike a `Popup(focusable = false)` this is a real layout node: it clips its own rounded top
 * corners, animates visibility, participates in the parent `Column`/`Box`, and handles the system
 * Back key via [onDismiss] so it behaves like a first-class surface.
 */
@Composable
fun HPersistentSheet(
    open: Boolean,
    onOpenChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    title: String? = null,
    showHandle: Boolean = true,
    onDismiss: (() -> Unit)? = null,
    content: @Composable ColumnScope.() -> Unit,
) {
    if (LocalOnBackPressedDispatcherOwner.current != null) {
        BackHandler(enabled = open && onDismiss != null) { onDismiss?.invoke() }
    }
    val colors = HanaTheme.color
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val shape = RoundedCornerShape(topStart = radius.xxl, topEnd = radius.xxl)

    AnimatedVisibility(
        visible = open,
        enter = expandVertically(expandFrom = Alignment.Bottom) + fadeIn(),
        exit = shrinkVertically(shrinkTowards = Alignment.Bottom) + fadeOut(),
    ) {
        Column(
            modifier = modifier
                .fillMaxWidth()
                .clip(shape)
                .background(colors.surfaceOverlay)
                .border(border.thin, hanaOverlayBorderColor(), shape)
                .hanaClickable(enabled = true, showIndication = false) { /* absorb */ }
                .padding(bottom = HanaTheme.space.s7),
        ) {
            if (showHandle) HanaSheetDragHandle()
            HBottomSheetBody(
                title = title,
                onClose = { onOpenChange(false) },
                content = content,
            )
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
