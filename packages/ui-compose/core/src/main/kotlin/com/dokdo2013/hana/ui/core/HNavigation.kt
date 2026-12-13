package com.dokdo2013.hana.ui.core

import androidx.activity.compose.BackHandler
import androidx.activity.compose.LocalOnBackPressedDispatcherOwner
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.WindowInsetsSides
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.only
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.compositionLocalOf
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
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import com.dokdo2013.hana.ui.icons.HIcon
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.icons.HIconWeight
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme
import com.dokdo2013.hana.ui.tokens.HanaWindowClass

/**
 * Foldable / dual-screen posture of the host window.
 *
 * Apps integrating `androidx.window` (Jetpack WindowManager) read `FoldingFeature` and feed the
 * posture down through [LocalHanaWindowPosture]; [HAppShell] and [HSplitView] then adapt their
 * chrome and pane arrangement without every screen needing to know about hinges.
 *
 * - [Flat]: no hinge, or the device is opened flat (single continuous surface).
 * - [Book]: vertical hinge; content is split into two side-by-side panes.
 * - [Tabletop]: horizontal hinge; content should avoid the hinge band (top pane + bottom pane).
 */
enum class HanaWindowPosture {
    Flat,
    Book,
    Tabletop,
}

/** Current foldable posture. Apps with WindowManager should provide this above [HAppShell]. */
val LocalHanaWindowPosture = compositionLocalOf { HanaWindowPosture.Flat }

/**
 * Ownership contract for edge-to-edge `WindowInsets`.
 *
 * When `true`, an ancestor (typically [HAppShell]) already consumed `statusBars`,
 * `navigationBars` and `displayCutout` for its own chrome, so nested [HPageHeader] and [HTabBar]
 * default to zero insets to avoid double padding. Set it back to `false` if you render those
 * components outside [HAppShell].
 */
val LocalHanaShellManagesInsets = compositionLocalOf { false }

/** Zero insets reused by [HPageHeader] and [HTabBar] when a shell already applied padding. */
private val hanaZeroInsets: WindowInsets = WindowInsets(0, 0, 0, 0)


@Composable
fun HPageHeader(
    title: String,
    modifier: Modifier = Modifier,
    subtitle: String? = null,
    leading: (@Composable () -> Unit)? = null,
    trailing: (@Composable () -> Unit)? = null,
    onBack: (() -> Unit)? = null,
    divider: Boolean = true,
    windowInsets: WindowInsets = if (LocalHanaShellManagesInsets.current) {
        hanaZeroInsets
    } else {
        WindowInsets.statusBars
    },
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    Column(
        modifier = modifier
            .fillMaxWidth()
            .background(colors.surface)
            .windowInsetsPadding(windowInsets),
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = space.s6, vertical = space.s5),
            horizontalArrangement = Arrangement.spacedBy(space.s4),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            if (leading != null) {
                leading()
            } else if (onBack != null) {
                HIconButton(
                    icon = HIconName.ArrowLeft,
                    contentDescription = LocalHanaStrings.current.back,
                    onClick = onBack,
                    variant = HButtonVariant.Ghost,
                    size = HanaControlSize.Sm,
                )
            }
            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(space.s1),
            ) {
                HText(
                    text = title,
                    variant = HTextVariant.Title3,
                    maxLines = 1,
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
            }
            trailing?.invoke()
        }
        if (divider) {
            HDivider()
        }
    }
}

enum class HTabsVariant {
    Underline,
    Pill,
}

@Immutable
data class HTabItem(
    val value: String,
    val label: String,
    val icon: HIconName? = null,
    val badgeCount: Int? = null,
    val enabled: Boolean = true,
)

@Composable
fun HTabs(
    items: List<HTabItem>,
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    variant: HTabsVariant = HTabsVariant.Underline,
    scrollable: Boolean = false,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val scrollMod = if (scrollable) Modifier.horizontalScroll(rememberScrollState()) else Modifier

    Column(modifier = modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .selectableGroup()
                .then(scrollMod)
                .then(
                    if (variant == HTabsVariant.Pill) {
                        Modifier
                            .clip(RoundedCornerShape(radius.md))
                            .background(colors.surfaceSecondary)
                            .padding(space.s1)
                    } else {
                        Modifier
                    },
                ),
            horizontalArrangement = Arrangement.spacedBy(if (variant == HTabsVariant.Pill) space.s1 else space.s5),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            items.forEach { item ->
                val selected = item.value == value
                val itemModifier = if (scrollable) Modifier else Modifier.weight(1f)
                if (variant == HTabsVariant.Pill) {
                    val pillShape = RoundedCornerShape(radius.sm)
                    Row(
                        modifier = itemModifier
                            .hanaMinTouchTarget()
                            .alpha(if (item.enabled) 1f else 0.45f)
                            .clip(pillShape)
                            .background(if (selected) colors.surface else Color.Transparent)
                            .selectable(
                                selected = selected,
                                enabled = item.enabled,
                                role = Role.Tab,
                            ) {
                                onValueChange(item.value)
                            }
                            .padding(horizontal = space.s4, vertical = space.s3),
                        horizontalArrangement = Arrangement.spacedBy(space.s2, Alignment.CenterHorizontally),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        if (item.icon != null) {
                            HIcon(
                                name = item.icon,
                                size = HanaTheme.size.iconSm,
                                weight = if (selected) HIconWeight.Fill else HIconWeight.Regular,
                                tint = if (selected) colors.textPrimary else colors.iconSecondary,
                            )
                        }
                        HText(
                            text = item.label,
                            variant = HTextVariant.Label,
                            tone = if (selected) HTextTone.Primary else HTextTone.Secondary,
                            fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium,
                            maxLines = 1,
                        )
                        if (item.badgeCount != null) {
                            HBadge(count = item.badgeCount)
                        }
                    }
                } else {
                    Column(
                        modifier = itemModifier
                            .hanaMinTouchTarget()
                            .alpha(if (item.enabled) 1f else 0.45f)
                            .selectable(
                                selected = selected,
                                enabled = item.enabled,
                                role = Role.Tab,
                            ) {
                                onValueChange(item.value)
                            },
                        horizontalAlignment = Alignment.CenterHorizontally,
                    ) {
                        Row(
                            modifier = Modifier.padding(vertical = space.s4),
                            horizontalArrangement = Arrangement.spacedBy(space.s2),
                            verticalAlignment = Alignment.CenterVertically,
                        ) {
                            if (item.icon != null) {
                                HIcon(
                                    name = item.icon,
                                    size = HanaTheme.size.iconSm,
                                    weight = if (selected) HIconWeight.Fill else HIconWeight.Regular,
                                    tint = if (selected) colors.textPrimary else colors.iconSecondary,
                                )
                            }
                            HText(
                                text = item.label,
                                variant = HTextVariant.Label,
                                tone = if (selected) HTextTone.Primary else HTextTone.Secondary,
                                fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium,
                                maxLines = 1,
                            )
                            if (item.badgeCount != null) {
                                HBadge(count = item.badgeCount)
                            }
                        }
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(border.focusRing)
                                .background(if (selected) colors.accent else Color.Transparent),
                        )
                    }
                }
            }
        }
        if (variant == HTabsVariant.Underline) {
            HDivider()
        }
    }
}

@Immutable
data class HTabBarItem(
    val value: String,
    val label: String,
    val icon: HIconName,
    val badgeCount: Int? = null,
    val badgeDot: Boolean = false,
    val enabled: Boolean = true,
)

@Composable
fun HTabBar(
    items: List<HTabBarItem>,
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    windowInsets: WindowInsets = if (LocalHanaShellManagesInsets.current) {
        hanaZeroInsets
    } else {
        WindowInsets.navigationBars
    },
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    Column(
        modifier = modifier
            .fillMaxWidth()
            .background(colors.surface)
            .windowInsetsPadding(windowInsets),
    ) {
        HDivider()
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .selectableGroup()
                .padding(horizontal = space.s3, vertical = space.s3),
            horizontalArrangement = Arrangement.SpaceAround,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            items.forEach { item ->
                val selected = item.value == value
                val tint = if (selected) colors.textPrimary else colors.iconSecondary
                Column(
                    modifier = Modifier
                        .weight(1f)
                        .hanaMinTouchTarget()
                        .alpha(if (item.enabled) 1f else 0.45f)
                        .selectable(
                            selected = selected,
                            enabled = item.enabled,
                            role = Role.Tab,
                        ) {
                            onValueChange(item.value)
                        }
                        .padding(vertical = space.s1),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(space.s1),
                ) {
                    Box {
                        HIcon(
                            name = item.icon,
                            size = HanaTheme.size.iconMd,
                            weight = if (selected) HIconWeight.Fill else HIconWeight.Regular,
                            tint = tint,
                        )
                        if (item.badgeCount != null || item.badgeDot) {
                            Box(modifier = Modifier.align(Alignment.TopEnd)) {
                                HBadge(count = item.badgeCount, dot = item.badgeDot && item.badgeCount == null)
                            }
                        }
                    }
                    HText(
                        text = item.label,
                        variant = HTextVariant.Caption2,
                        color = tint,
                        fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                    )
                }
            }
        }
    }
}

@Immutable
data class HSidebarItem(
    val value: String,
    val label: String,
    val icon: HIconName? = null,
    val badgeCount: Int? = null,
    val enabled: Boolean = true,
)

@Immutable
data class HSidebarGroup(
    val id: String,
    val label: String? = null,
    val items: List<HSidebarItem>,
    val collapsible: Boolean = false,
)

@Composable
fun HSidebar(
    groups: List<HSidebarGroup>,
    value: String?,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    collapsed: Boolean = false,
    header: (@Composable () -> Unit)? = null,
    footer: (@Composable () -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val sidebarWidth = if (collapsed) space.s12 else space.s12 * 4
    var collapsedGroups by remember { mutableStateOf(emptySet<String>()) }

    Column(
        modifier = modifier
            .width(sidebarWidth)
            .fillMaxHeight()
            .background(colors.surface)
            .padding(space.s4),
        verticalArrangement = Arrangement.spacedBy(space.s4),
    ) {
        header?.invoke()
        Column(
            modifier = Modifier
                .weight(1f)
                .verticalScroll(rememberScrollState()),
            verticalArrangement = Arrangement.spacedBy(space.s5),
        ) {
            groups.forEach { group ->
                val isGroupClosed = group.id in collapsedGroups
                Column(verticalArrangement = Arrangement.spacedBy(space.s1)) {
                    if (!collapsed && !group.label.isNullOrBlank()) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .then(
                                    if (group.collapsible) {
                                        Modifier.hanaClickable(role = Role.Button) {
                                            collapsedGroups = if (isGroupClosed) {
                                                collapsedGroups - group.id
                                            } else {
                                                collapsedGroups + group.id
                                            }
                                        }
                                    } else {
                                        Modifier
                                    },
                                )
                                .padding(horizontal = space.s3, vertical = space.s2),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically,
                        ) {
                            HText(
                                text = group.label,
                                variant = HTextVariant.Caption2,
                                tone = HTextTone.Tertiary,
                            )
                            if (group.collapsible) {
                                HIcon(
                                    name = if (isGroupClosed) HIconName.ChevronRight else HIconName.ChevronDown,
                                    size = HanaTheme.size.iconSm,
                                    tint = colors.textTertiary,
                                )
                            }
                        }
                    }
                    if (!isGroupClosed) {
                        Column(
                            modifier = Modifier.selectableGroup(),
                            verticalArrangement = Arrangement.spacedBy(space.s1),
                        ) {
                            group.items.forEach { item ->
                                val selected = item.value == value
                                val itemShape = RoundedCornerShape(radius.sm)
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .hanaMinTouchTarget()
                                        .alpha(if (item.enabled) 1f else 0.45f)
                                        .clip(itemShape)
                                        .background(if (selected) colors.accentSubtle else Color.Transparent)
                                        .semantics {
                                            if (collapsed) {
                                                contentDescription = item.label
                                            }
                                            this.selected = selected
                                        }
                                        .selectable(
                                            selected = selected,
                                            enabled = item.enabled,
                                            role = Role.Tab,
                                        ) {
                                            onValueChange(item.value)
                                        }
                                        .padding(horizontal = space.s4, vertical = space.s3),
                                    horizontalArrangement = if (collapsed) Arrangement.Center else Arrangement.spacedBy(space.s3),
                                    verticalAlignment = Alignment.CenterVertically,
                                ) {
                                    if (item.icon != null) {
                                        HIcon(
                                            name = item.icon,
                                            size = HanaTheme.size.iconMd,
                                            weight = if (selected) HIconWeight.Fill else HIconWeight.Regular,
                                            tint = if (selected) colors.accentSubtleText else colors.iconSecondary,
                                        )
                                    }
                                    if (!collapsed) {
                                        HText(
                                            text = item.label,
                                            variant = HTextVariant.Label,
                                            color = if (selected) colors.accentSubtleText else colors.textPrimary,
                                            maxLines = 1,
                                            overflow = TextOverflow.Ellipsis,
                                            modifier = Modifier.weight(1f),
                                        )
                                        if (item.badgeCount != null) {
                                            HBadge(count = item.badgeCount)
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
        if (footer != null) {
            HDivider()
            footer()
        }
    }
}

@Composable
fun HAppShell(
    modifier: Modifier = Modifier,
    sidebarGroups: List<HSidebarGroup> = emptyList(),
    tabBarItems: List<HTabBarItem> = emptyList(),
    selectedValue: String? = null,
    onSelect: ((String) -> Unit)? = null,
    topBar: (@Composable (windowClass: HanaWindowClass, openDrawer: () -> Unit) -> Unit)? = null,
    sidebarHeader: (@Composable () -> Unit)? = null,
    sidebarFooter: (@Composable () -> Unit)? = null,
    drawerOpen: Boolean? = null,
    onDrawerOpenChange: ((Boolean) -> Unit)? = null,
    windowInsets: WindowInsets = WindowInsets.safeDrawing,
    posture: HanaWindowPosture = LocalHanaWindowPosture.current,
    content: @Composable () -> Unit,
) {
    val colors = HanaTheme.color
    val layout = HanaTheme.layout
    var internalDrawerOpen by remember { mutableStateOf(false) }
    val isDrawerOpen = drawerOpen ?: internalDrawerOpen
    val setDrawerOpen: (Boolean) -> Unit = { next ->
        internalDrawerOpen = next
        onDrawerOpenChange?.invoke(next)
    }

    val topInsets = windowInsets.only(WindowInsetsSides.Top)
    val bottomInsets = windowInsets.only(WindowInsetsSides.Bottom)
    val sideInsets = windowInsets.only(WindowInsetsSides.Horizontal)
    val showTabBar = tabBarItems.isNotEmpty() && selectedValue != null && onSelect != null
    val showSidebar = sidebarGroups.isNotEmpty() && onSelect != null

    CompositionLocalProvider(LocalHanaShellManagesInsets provides true) {
        BoxWithConstraints(
            modifier = modifier
                .fillMaxSize()
                .background(colors.background),
        ) {
            val measuredClass = HanaWindowClass.fromWidth(maxWidth, layout)
            // Book posture has two physical panes even when the measured width reports Compact,
            // so the shell docks a rail + content instead of hiding navigation in a drawer.
            val windowClass = if (posture == HanaWindowPosture.Book && measuredClass == HanaWindowClass.Compact) {
                HanaWindowClass.Medium
            } else {
                measuredClass
            }
            val canShowDrawer = windowClass == HanaWindowClass.Compact &&
                sidebarGroups.isNotEmpty() &&
                onSelect != null

            LaunchedEffect(canShowDrawer) {
                if (!canShowDrawer && isDrawerOpen) setDrawerOpen(false)
            }

            // Real system Back closes the modal drawer only when the drawer can actually be shown.
            // Guarded on the dispatcher owner so previews and non-Activity hosts stay inert.
            if (LocalOnBackPressedDispatcherOwner.current != null) {
                BackHandler(enabled = canShowDrawer && isDrawerOpen) { setDrawerOpen(false) }
            }

            when (windowClass) {
                HanaWindowClass.Compact -> {
                    Column(
                        modifier = Modifier
                            .fillMaxSize()
                            .windowInsetsPadding(sideInsets),
                    ) {
                        if (topBar != null) {
                            Box(modifier = Modifier.windowInsetsPadding(topInsets)) {
                                topBar.invoke(windowClass) { setDrawerOpen(true) }
                            }
                        }
                        Box(
                            modifier = Modifier
                                .weight(1f)
                                .fillMaxWidth()
                                .then(if (topBar == null) Modifier.windowInsetsPadding(topInsets) else Modifier)
                                .then(if (showTabBar) Modifier else Modifier.windowInsetsPadding(bottomInsets)),
                        ) {
                            content()
                        }
                        if (showTabBar) {
                            Box(modifier = Modifier.windowInsetsPadding(bottomInsets)) {
                                HTabBar(
                                    items = tabBarItems,
                                    value = selectedValue,
                                    onValueChange = onSelect,
                                )
                            }
                        }
                    }
                    if (showSidebar) {
                        HDrawer(
                            open = isDrawerOpen,
                            onOpenChange = setDrawerOpen,
                            edge = HDrawerEdge.Start,
                        ) {
                            HSidebar(
                                groups = sidebarGroups,
                                value = selectedValue,
                                onValueChange = {
                                    onSelect(it)
                                    setDrawerOpen(false)
                                },
                                header = sidebarHeader,
                                footer = sidebarFooter,
                            )
                        }
                    }
                }
                HanaWindowClass.Medium, HanaWindowClass.Expanded -> {
                    val railMode = windowClass == HanaWindowClass.Medium
                    Row(
                        modifier = Modifier
                            .fillMaxSize()
                            .windowInsetsPadding(sideInsets),
                    ) {
                        if (showSidebar) {
                            Box(
                                modifier = Modifier
                                    .fillMaxHeight()
                                    .windowInsetsPadding(topInsets)
                                    .windowInsetsPadding(bottomInsets),
                            ) {
                                HSidebar(
                                    groups = sidebarGroups,
                                    value = selectedValue,
                                    onValueChange = onSelect,
                                    collapsed = railMode,
                                    header = sidebarHeader,
                                    footer = sidebarFooter,
                                )
                            }
                            HDivider(vertical = true)
                        }
                        Column(modifier = Modifier.weight(1f).fillMaxHeight()) {
                            if (topBar != null) {
                                Box(modifier = Modifier.windowInsetsPadding(topInsets)) {
                                    topBar.invoke(windowClass) { setDrawerOpen(!isDrawerOpen) }
                                }
                            }
                            Box(
                                modifier = Modifier
                                    .weight(1f)
                                    .fillMaxWidth()
                                    .then(if (topBar == null) Modifier.windowInsetsPadding(topInsets) else Modifier)
                                    .windowInsetsPadding(bottomInsets),
                            ) {
                                content()
                            }
                        }
                    }
                }
            }
        }
    }
}
