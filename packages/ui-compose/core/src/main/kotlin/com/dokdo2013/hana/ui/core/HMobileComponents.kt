package com.dokdo2013.hana.ui.core

import android.content.Intent
import android.net.Uri
import android.provider.Settings
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.tween
import androidx.compose.animation.expandHorizontally
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkHorizontally
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.ime
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.union
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.PagerState
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.LargeTopAppBar
import androidx.compose.material3.SwipeToDismissBox
import androidx.compose.material3.SwipeToDismissBoxValue
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.material3.TopAppBarScrollBehavior
import androidx.compose.material3.rememberSwipeToDismissBoxState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.CustomAccessibilityAction
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.customActions
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.dokdo2013.hana.ui.icons.HIcon
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme
import com.dokdo2013.hana.ui.tokens.hanaShadow

private val HanaFabMinSize = 56.dp

/** Semantic tone for [HSwipeAction] background and foreground styling. */
enum class HSwipeActionTone {
    Neutral,
    Primary,
    Destructive,
}

/** Configuration for a leading or trailing swipe action inside [HSwipeActions]. */
@Immutable
data class HSwipeAction(
    val label: String,
    val icon: HIconName,
    val tone: HSwipeActionTone = HSwipeActionTone.Neutral,
    val dismissOnAction: Boolean = false,
    val onAction: () -> Unit,
)

/**
 * Swipe-to-action row wrapping Material3 [SwipeToDismissBox] with Hana tokens and haptic feedback.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun HSwipeActions(
    modifier: Modifier = Modifier,
    leadingAction: HSwipeAction? = null,
    trailingAction: HSwipeAction? = null,
    gesturesEnabled: Boolean = true,
    content: @Composable RowScope.() -> Unit,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val haptics = LocalHapticFeedback.current
    val currentLeading by rememberUpdatedState(leadingAction)
    val currentTrailing by rememberUpdatedState(trailingAction)

    val dismissState = rememberSwipeToDismissBoxState(
        confirmValueChange = { target ->
            when (target) {
                SwipeToDismissBoxValue.StartToEnd -> currentLeading != null
                SwipeToDismissBoxValue.EndToStart -> currentTrailing != null
                SwipeToDismissBoxValue.Settled -> true
            }
        },
    )

    LaunchedEffect(dismissState.currentValue) {
        val action = when (dismissState.currentValue) {
            SwipeToDismissBoxValue.StartToEnd -> currentLeading
            SwipeToDismissBoxValue.EndToStart -> currentTrailing
            SwipeToDismissBoxValue.Settled -> null
        }
        if (action != null) {
            haptics.performHapticFeedback(HapticFeedbackType.LongPress)
            action.onAction()
            if (!action.dismissOnAction) {
                dismissState.reset()
            }
        }
    }

    val accessibilityActions = buildList {
        leadingAction?.let { action ->
            add(
                CustomAccessibilityAction(label = action.label) {
                    haptics.performHapticFeedback(HapticFeedbackType.LongPress)
                    currentLeading?.onAction?.invoke()
                    true
                },
            )
        }
        trailingAction?.let { action ->
            add(
                CustomAccessibilityAction(label = action.label) {
                    haptics.performHapticFeedback(HapticFeedbackType.LongPress)
                    currentTrailing?.onAction?.invoke()
                    true
                },
            )
        }
    }

    SwipeToDismissBox(
        state = dismissState,
        modifier = modifier.semantics {
            if (accessibilityActions.isNotEmpty()) {
                customActions = accessibilityActions
            }
        },
        enableDismissFromStartToEnd = leadingAction != null,
        enableDismissFromEndToStart = trailingAction != null,
        gesturesEnabled = gesturesEnabled,
        backgroundContent = {
            val direction = dismissState.dismissDirection
            val action = when (direction) {
                SwipeToDismissBoxValue.StartToEnd -> leadingAction
                SwipeToDismissBoxValue.EndToStart -> trailingAction
                SwipeToDismissBoxValue.Settled -> null
            }
            if (action == null) {
                Box(modifier = Modifier.fillMaxSize().background(Color.Transparent))
            } else {
                val (bg, fg) = when (action.tone) {
                    HSwipeActionTone.Destructive -> colors.danger to colors.textOnDanger
                    HSwipeActionTone.Primary -> colors.accent to colors.textOnAccent
                    HSwipeActionTone.Neutral -> colors.surfaceSecondary to colors.textPrimary
                }
                val alignment = if (direction == SwipeToDismissBoxValue.StartToEnd) {
                    Alignment.CenterStart
                } else {
                    Alignment.CenterEnd
                }
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .background(bg)
                        .padding(horizontal = space.s6),
                    contentAlignment = alignment,
                ) {
                    Row(
                        horizontalArrangement = Arrangement.spacedBy(space.s2),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        if (direction == SwipeToDismissBoxValue.StartToEnd) {
                            HIcon(name = action.icon, size = HanaTheme.size.iconMd, tint = fg)
                            HText(
                                text = action.label,
                                variant = HTextVariant.Label,
                                color = fg,
                                fontWeight = FontWeight.SemiBold,
                            )
                        } else {
                            HText(
                                text = action.label,
                                variant = HTextVariant.Label,
                                color = fg,
                                fontWeight = FontWeight.SemiBold,
                            )
                            HIcon(name = action.icon, size = HanaTheme.size.iconMd, tint = fg)
                        }
                    }
                }
            }
        },
        content = content,
    )
}

/**
 * Sticky bottom CTA bar with navigation bar + IME window insets and hairline top divider.
 */
@Composable
fun HBottomActionBar(
    primaryLabel: String,
    onPrimaryClick: () -> Unit,
    modifier: Modifier = Modifier,
    primaryEnabled: Boolean = true,
    primaryLoading: Boolean = false,
    primaryTone: HButtonTone = HButtonTone.Neutral,
    primaryIcon: HIconName? = null,
    secondaryLabel: String? = null,
    onSecondaryClick: (() -> Unit)? = null,
    secondaryEnabled: Boolean = true,
    leading: (@Composable () -> Unit)? = null,
    windowInsets: WindowInsets = WindowInsets.navigationBars.union(WindowInsets.ime),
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
                .padding(horizontal = space.s6, vertical = space.s4),
            horizontalArrangement = Arrangement.spacedBy(space.s3),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            if (leading != null) {
                Box(modifier = Modifier.weight(1f)) {
                    leading()
                }
            }
            if (!secondaryLabel.isNullOrBlank() && onSecondaryClick != null) {
                HButton(
                    text = secondaryLabel,
                    onClick = onSecondaryClick,
                    variant = HButtonVariant.Outline,
                    size = HanaControlSize.Lg,
                    enabled = secondaryEnabled,
                    modifier = if (leading == null) Modifier.weight(1f) else Modifier,
                )
            }
            HButton(
                text = primaryLabel,
                onClick = onPrimaryClick,
                variant = HButtonVariant.Primary,
                tone = primaryTone,
                size = HanaControlSize.Lg,
                enabled = primaryEnabled,
                loading = primaryLoading,
                icon = primaryIcon,
                modifier = if (leading == null) Modifier.weight(1f) else Modifier,
            )
        }
    }
}

/**
 * Creates and remembers an exit-until-collapsed [TopAppBarScrollBehavior] for [HLargeHeader].
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun rememberHLargeHeaderScrollBehavior(): TopAppBarScrollBehavior =
    TopAppBarDefaults.exitUntilCollapsedScrollBehavior()

/**
 * Collapsing large header wrapping Material3 [LargeTopAppBar] styled with Hana tokens.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun HLargeHeader(
    title: String,
    modifier: Modifier = Modifier,
    scrollBehavior: TopAppBarScrollBehavior? = null,
    onBack: (() -> Unit)? = null,
    trailing: (@Composable RowScope.() -> Unit)? = null,
    windowInsets: WindowInsets = TopAppBarDefaults.windowInsets,
) {
    val colors = HanaTheme.color
    val strings = LocalHanaStrings.current
    val collapsedFraction = scrollBehavior?.state?.collapsedFraction ?: 0f
    val titleVariant = if (collapsedFraction >= 0.5f) HTextVariant.Title3 else HTextVariant.Title1

    LargeTopAppBar(
        title = {
            HText(
                text = title,
                variant = titleVariant,
                color = colors.textPrimary,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
            )
        },
        modifier = modifier,
        navigationIcon = {
            if (onBack != null) {
                HIconButton(
                    icon = HIconName.ArrowLeft,
                    contentDescription = strings.back,
                    onClick = onBack,
                    variant = HButtonVariant.Ghost,
                    size = HanaControlSize.Sm,
                )
            }
        },
        actions = {
            trailing?.invoke(this)
        },
        windowInsets = windowInsets,
        colors = TopAppBarDefaults.largeTopAppBarColors(
            containerColor = colors.surface,
            scrolledContainerColor = colors.surface,
            navigationIconContentColor = colors.textPrimary,
            titleContentColor = colors.textPrimary,
            actionIconContentColor = colors.textPrimary,
        ),
        scrollBehavior = scrollBehavior,
    )
}

/**
 * Android-idiomatic Floating Action Button supporting standard and extended states.
 */
@Composable
fun HFloatingActionButton(
    icon: HIconName,
    onClick: () -> Unit,
    contentDescription: String,
    modifier: Modifier = Modifier,
    label: String? = null,
    expanded: Boolean = label != null,
    tone: HTone = HTone.Neutral,
    enabled: Boolean = true,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val motion = HanaTheme.motion
    val haptics = LocalHapticFeedback.current
    val shape = RoundedCornerShape(radius.lg)

    val (bg, fg) = when (tone) {
        HTone.Neutral, HTone.Accent -> colors.accent to colors.textOnAccent
        else -> {
            val toneColors = colors.toneColors(tone)
            toneColors.solid to toneColors.onSolid
        }
    }

    val showLabel = expanded && !label.isNullOrBlank()
    val horizontalPad = if (showLabel) space.s6 else space.s5

    Row(
        modifier = modifier
            .defaultMinSize(minWidth = HanaFabMinSize, minHeight = HanaFabMinSize)
            .hanaShadow(HanaTheme.shadow.lg, radius.lg)
            .clip(shape)
            .background(if (enabled) bg else colors.surfaceSecondary)
            .hanaClickable(
                enabled = enabled,
                role = Role.Button,
                onClickLabel = contentDescription,
                showIndication = true,
            ) {
                haptics.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                onClick()
            }
            .semantics {
                this.contentDescription = contentDescription
                this.role = Role.Button
            }
            .padding(horizontal = horizontalPad, vertical = space.s5),
        horizontalArrangement = Arrangement.Center,
        verticalAlignment = Alignment.CenterVertically,
    ) {
        val contentColor = if (enabled) fg else colors.textDisabled
        HIcon(
            name = icon,
            size = HanaTheme.size.iconLg,
            tint = contentColor,
        )
        AnimatedVisibility(
            visible = showLabel,
            enter = fadeIn(tween(motion.fastMs)) + expandHorizontally(tween(motion.fastMs)),
            exit = fadeOut(tween(motion.fastMs)) + shrinkHorizontally(tween(motion.fastMs)),
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(modifier = Modifier.width(space.s3))
                HText(
                    text = label.orEmpty(),
                    variant = HTextVariant.Label,
                    color = contentColor,
                    fontWeight = FontWeight.SemiBold,
                    maxLines = 1,
                )
            }
        }
    }
}

/** Pure helper clamping a carousel page index within `[0, itemCount - 1]` (or `0` when empty). */
fun clampCarouselIndex(index: Int, itemCount: Int): Int {
    if (itemCount <= 0) return 0
    return index.coerceIn(0, itemCount - 1)
}

/** Pure helper computing normalized `[0f, 1f]` scroll progress across carousel pages. */
fun carouselPageFraction(
    currentPage: Int,
    currentPageOffsetFraction: Float,
    itemCount: Int,
): Float {
    if (itemCount <= 1) return 0f
    return ((currentPage + currentPageOffsetFraction) / (itemCount - 1)).coerceIn(0f, 1f)
}

/**
 * Horizontal pager carousel with Hana spacing and crisp page indicator dots.
 */
@Composable
fun HCarousel(
    itemCount: Int,
    modifier: Modifier = Modifier,
    initialPage: Int = 0,
    state: PagerState? = null,
    contentPadding: PaddingValues = PaddingValues(horizontal = HanaTheme.space.s6),
    pageSpacing: Dp = HanaTheme.space.s4,
    showIndicator: Boolean = true,
    itemContent: @Composable (page: Int) -> Unit,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val motion = HanaTheme.motion
    val pagerState = state ?: rememberPagerState(
        initialPage = clampCarouselIndex(initialPage, itemCount),
    ) { itemCount }
    val effectiveCount = pagerState.pageCount

    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(space.s4),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        HorizontalPager(
            state = pagerState,
            modifier = Modifier.fillMaxWidth(),
            contentPadding = contentPadding,
            pageSpacing = pageSpacing,
        ) { page ->
            itemContent(page)
        }

        if (showIndicator && effectiveCount > 1) {
            val activePage = clampCarouselIndex(pagerState.currentPage, effectiveCount)
            Row(
                horizontalArrangement = Arrangement.spacedBy(space.s2),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                repeat(effectiveCount) { index ->
                    val isSelected = activePage == index
                    val dotWidth by animateDpAsState(
                        targetValue = if (isSelected) space.s6 else space.s3,
                        animationSpec = tween(durationMillis = motion.fastMs),
                        label = "HCarouselDotWidth",
                    )
                    Box(
                        modifier = Modifier
                            .height(space.s3)
                            .width(dotWidth)
                            .clip(CircleShape)
                            .background(if (isSelected) colors.accent else colors.borderStrong),
                    )
                }
            }
        }
    }
}

/** Permission prompt state for [HPermissionPrompt]. */
enum class HPermissionState {
    Rationale,
    PermanentlyDenied,
    Granted,
}

/** Pure helper resolving the primary action label for [HPermissionPrompt]. */
fun permissionPromptActionLabel(
    state: HPermissionState,
    strings: HanaStrings,
    requestLabel: String? = null,
    settingsLabel: String? = null,
): String = when (state) {
    HPermissionState.Rationale -> requestLabel ?: strings.grantPermission
    HPermissionState.PermanentlyDenied -> settingsLabel ?: strings.openSettings
    HPermissionState.Granted -> strings.confirm
}

/**
 * Card prompt explaining why a runtime permission is needed and guiding the user to allow or open Settings.
 */
@Composable
fun HPermissionPrompt(
    state: HPermissionState,
    title: String,
    description: String,
    onRequestPermission: () -> Unit,
    modifier: Modifier = Modifier,
    icon: HIconName = if (state == HPermissionState.PermanentlyDenied) {
        HIconName.ShieldWarning
    } else {
        HIconName.ShieldCheck
    },
    requestLabel: String? = null,
    settingsLabel: String? = null,
    dismissLabel: String? = null,
    onOpenSettings: (() -> Unit)? = null,
    onDismiss: (() -> Unit)? = null,
) {
    if (state == HPermissionState.Granted) return

    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val strings = LocalHanaStrings.current
    val context = LocalContext.current

    val isDenied = state == HPermissionState.PermanentlyDenied
    val badgeBg = if (isDenied) colors.warningSubtle else colors.accentSubtle
    val badgeFg = if (isDenied) colors.warningText else colors.accentSubtleText
    val primaryLabel = permissionPromptActionLabel(state, strings, requestLabel, settingsLabel)

    HCard(modifier = modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(space.s4),
            verticalAlignment = Alignment.Top,
        ) {
            Box(
                modifier = Modifier
                    .size(HanaTheme.size.controlMd)
                    .clip(RoundedCornerShape(radius.md))
                    .background(badgeBg),
                contentAlignment = Alignment.Center,
            ) {
                HIcon(
                    name = icon,
                    size = HanaTheme.size.iconMd,
                    tint = badgeFg,
                )
            }
            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.spacedBy(space.s2),
            ) {
                HText(text = title, variant = HTextVariant.Headline)
                HText(text = description, variant = HTextVariant.Body, tone = HTextTone.Secondary)
            }
        }

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(space.s3, Alignment.End),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            if (onDismiss != null) {
                HButton(
                    text = dismissLabel ?: strings.notNow,
                    onClick = onDismiss,
                    variant = HButtonVariant.Ghost,
                    size = HanaControlSize.Sm,
                )
            }
            HButton(
                text = primaryLabel,
                onClick = {
                    if (isDenied) {
                        if (onOpenSettings != null) {
                            onOpenSettings()
                        } else {
                            val intent = Intent(
                                Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                                Uri.fromParts("package", context.packageName, null),
                            ).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                            context.startActivity(intent)
                        }
                    } else {
                        onRequestPermission()
                    }
                },
                variant = HButtonVariant.Primary,
                size = HanaControlSize.Sm,
            )
        }
    }
}

/** Pure helper creating a chooser [Intent] for sharing plain text. */
fun createShareIntent(
    text: String,
    subject: String? = null,
    title: String? = null,
): Intent {
    val sendIntent = Intent(Intent.ACTION_SEND).apply {
        type = "text/plain"
        putExtra(Intent.EXTRA_TEXT, text)
        if (!subject.isNullOrBlank()) {
            putExtra(Intent.EXTRA_SUBJECT, subject)
        }
    }
    return Intent.createChooser(sendIntent, title)
}

/**
 * Android native Sharesheet trigger wrapped as a Hana button or icon button.
 */
@Composable
fun HShareAction(
    text: String,
    modifier: Modifier = Modifier,
    title: String? = null,
    label: String? = LocalHanaStrings.current.share,
    subject: String? = null,
    icon: HIconName = HIconName.Share,
    variant: HButtonVariant = HButtonVariant.Outline,
    size: HanaControlSize = HanaTheme.defaultControlSize,
    enabled: Boolean = true,
    onShared: (() -> Unit)? = null,
) {
    val context = LocalContext.current
    val strings = LocalHanaStrings.current
    val launchShare: () -> Unit = {
        val chooser = createShareIntent(text = text, subject = subject, title = title)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        context.startActivity(chooser)
        onShared?.invoke()
    }

    if (!label.isNullOrBlank()) {
        HButton(
            text = label,
            onClick = launchShare,
            modifier = modifier,
            variant = variant,
            size = size,
            enabled = enabled,
            icon = icon,
        )
    } else {
        HIconButton(
            icon = icon,
            contentDescription = title ?: strings.share,
            onClick = launchShare,
            modifier = modifier,
            variant = variant,
            size = size,
            enabled = enabled,
        )
    }
}
