package com.dokdo2013.hana.ui.core

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.draggable
import androidx.compose.foundation.gestures.rememberDraggableState
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.unit.IntOffset
import com.dokdo2013.hana.ui.icons.HIcon
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.icons.HIconWeight
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme
import com.dokdo2013.hana.ui.tokens.LocalHanaContentColor
import kotlin.math.roundToInt

enum class HButtonVariant {
    Primary,
    Secondary,
    Outline,
    Ghost,
    Danger,
    Inverse,
}

enum class HButtonTone {
    Neutral,
    Danger,
    OnMedia,
}

private data class HButtonPalette(
    val bg: Color,
    val pressedBg: Color,
    val fg: Color,
    val border: Color,
)

@Composable
private fun resolveButtonPalette(
    variant: HButtonVariant,
    tone: HButtonTone,
    active: Boolean,
): HButtonPalette {
    val c = HanaTheme.color
    if (tone == HButtonTone.OnMedia) {
        return when (variant) {
            HButtonVariant.Primary -> HButtonPalette(
                bg = c.textOnMedia,
                pressedBg = c.textOnMediaSecondary,
                fg = c.surfaceOnMedia,
                border = Color.Transparent,
            )
            HButtonVariant.Outline -> HButtonPalette(
                bg = if (active) c.surfaceOnMediaHover else c.surfaceOnMedia,
                pressedBg = c.surfaceOnMediaHover,
                fg = c.textOnMedia,
                border = c.borderOnMedia,
            )
            else -> HButtonPalette(
                bg = if (active) c.surfaceOnMediaHover else c.surfaceOnMedia,
                pressedBg = c.surfaceOnMediaHover,
                fg = c.textOnMedia,
                border = Color.Transparent,
            )
        }
    }
    val effectiveVariant = if (tone == HButtonTone.Danger && variant == HButtonVariant.Primary) {
        HButtonVariant.Danger
    } else {
        variant
    }
    return when (effectiveVariant) {
        HButtonVariant.Primary -> HButtonPalette(
            bg = if (active) c.accentPressed else c.accent,
            pressedBg = c.accentPressed,
            fg = c.textOnAccent,
            border = Color.Transparent,
        )
        HButtonVariant.Secondary -> HButtonPalette(
            bg = if (active) c.surfaceTertiary else c.surfaceSecondary,
            pressedBg = c.surfaceTertiary,
            fg = if (tone == HButtonTone.Danger) c.dangerText else c.textPrimary,
            border = Color.Transparent,
        )
        HButtonVariant.Outline -> HButtonPalette(
            bg = if (active) c.statePressed else Color.Transparent,
            pressedBg = c.statePressed,
            fg = if (tone == HButtonTone.Danger) c.dangerText else c.textPrimary,
            border = if (tone == HButtonTone.Danger) c.danger else c.borderControl,
        )
        HButtonVariant.Ghost -> HButtonPalette(
            bg = if (active) c.statePressed else Color.Transparent,
            pressedBg = c.statePressed,
            fg = if (tone == HButtonTone.Danger) c.dangerText else c.textPrimary,
            border = Color.Transparent,
        )
        HButtonVariant.Danger -> HButtonPalette(
            bg = c.danger,
            pressedBg = c.dangerText,
            fg = c.textOnDanger,
            border = Color.Transparent,
        )
        HButtonVariant.Inverse -> HButtonPalette(
            bg = c.surfaceInverse,
            pressedBg = c.surfaceInverse,
            fg = c.textInverse,
            border = Color.Transparent,
        )
    }
}

@Composable
fun HButton(
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    variant: HButtonVariant = HButtonVariant.Primary,
    tone: HButtonTone = HButtonTone.Neutral,
    size: HanaControlSize = HanaTheme.defaultControlSize,
    shape: HShape = HShape.Default,
    enabled: Boolean = true,
    loading: Boolean = false,
    block: Boolean = false,
    pressed: Boolean = false,
    icon: HIconName? = null,
    iconEnd: HIconName? = null,
    shortcut: List<String>? = null,
    onLongPress: (() -> Unit)? = null,
    contentPadding: PaddingValues? = null,
    content: @Composable () -> Unit,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val motion = HanaTheme.motion
    val reducedMotion = rememberReducedMotion()
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()
    val effectiveEnabled = enabled && !loading
    val palette = resolveButtonPalette(variant, tone, pressed)

    val cornerRadius = if (shape == HShape.Pill) radius.full else size.cornerRadius
    val clipShape = RoundedCornerShape(cornerRadius)
    val scale by animateFloatAsState(
        targetValue = if ((isPressed || pressed) && effectiveEnabled && !reducedMotion) motion.scalePressed else 1f,
        animationSpec = tween(durationMillis = motion.instantMs, easing = motion.easingStandard),
        label = "HButtonScale",
    )
    val bgColor = if (isPressed && effectiveEnabled) palette.pressedBg else palette.bg
    val resolvedPadding = contentPadding ?: PaddingValues(horizontal = size.horizontalPadding)

    Row(
        modifier = modifier
            .then(if (block) Modifier.fillMaxWidth() else Modifier)
            .defaultMinSize(minHeight = size.height)
            .height(size.height)
            .graphicsLayer {
                scaleX = scale
                scaleY = scale
            }
            .alpha(if (enabled) 1f else 0.45f)
            .clip(clipShape)
            .background(bgColor)
            .then(
                if (palette.border != Color.Transparent) {
                    Modifier.border(border.thin, palette.border, clipShape)
                } else {
                    Modifier
                },
            )
            .hanaClickable(
                enabled = effectiveEnabled,
                role = Role.Button,
                interactionSource = interactionSource,
                onLongPress = onLongPress,
                showIndication = false,
                onClick = onClick,
            )
            .padding(resolvedPadding),
        horizontalArrangement = Arrangement.spacedBy(space.s2, Alignment.CenterHorizontally),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        CompositionLocalProvider(LocalHanaContentColor provides palette.fg) {
            if (loading) {
                HSpinner(
                    size = when (size) {
                        HanaControlSize.Xs -> HSpinnerSize.Xs
                        HanaControlSize.Sm -> HSpinnerSize.Sm
                        else -> HSpinnerSize.Sm
                    },
                    color = palette.fg,
                )
            } else if (icon != null) {
                HIcon(name = icon, size = size.iconSize, tint = palette.fg)
            }
            content()
            if (iconEnd != null && !loading) {
                HIcon(name = iconEnd, size = size.iconSize, tint = palette.fg)
            }
            if (!shortcut.isNullOrEmpty()) {
                HKbd(keys = shortcut)
            }
        }
    }
}

@Composable
fun HButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    variant: HButtonVariant = HButtonVariant.Primary,
    tone: HButtonTone = HButtonTone.Neutral,
    size: HanaControlSize = HanaTheme.defaultControlSize,
    shape: HShape = HShape.Default,
    enabled: Boolean = true,
    loading: Boolean = false,
    block: Boolean = false,
    pressed: Boolean = false,
    icon: HIconName? = null,
    iconEnd: HIconName? = null,
    shortcut: List<String>? = null,
    onLongPress: (() -> Unit)? = null,
) {
    val textVariant = when (size) {
        HanaControlSize.Xs -> HTextVariant.Caption
        HanaControlSize.Sm -> HTextVariant.Callout
        HanaControlSize.Md -> HTextVariant.Label
        HanaControlSize.Lg -> HTextVariant.BodyLg
    }
    HButton(
        onClick = onClick,
        modifier = modifier,
        variant = variant,
        tone = tone,
        size = size,
        shape = shape,
        enabled = enabled,
        loading = loading,
        block = block,
        pressed = pressed,
        icon = icon,
        iconEnd = iconEnd,
        shortcut = shortcut,
        onLongPress = onLongPress,
    ) {
        HText(
            text = text,
            variant = textVariant,
            tone = HTextTone.Inherit,
            fontWeight = FontWeight.Medium,
            maxLines = 1,
        )
    }
}

@Composable
fun HIconButton(
    icon: HIconName,
    contentDescription: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    variant: HButtonVariant = HButtonVariant.Ghost,
    tone: HButtonTone = HButtonTone.Neutral,
    size: HanaControlSize = HanaTheme.defaultControlSize,
    shape: HShape = HShape.Default,
    iconWeight: HIconWeight = HIconWeight.Regular,
    enabled: Boolean = true,
    loading: Boolean = false,
    pressed: Boolean = false,
    badgeCount: Int? = null,
    badgeDot: Boolean = false,
    onLongPress: (() -> Unit)? = null,
) {
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val motion = HanaTheme.motion
    val reducedMotion = rememberReducedMotion()
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()
    val effectiveEnabled = enabled && !loading
    val palette = resolveButtonPalette(variant, tone, pressed)
    val cornerRadius = if (shape == HShape.Pill) radius.full else size.cornerRadius
    val clipShape = RoundedCornerShape(cornerRadius)
    val scale by animateFloatAsState(
        targetValue = if ((isPressed || pressed) && effectiveEnabled && !reducedMotion) motion.scalePressed else 1f,
        animationSpec = tween(durationMillis = motion.instantMs, easing = motion.easingStandard),
        label = "HIconButtonScale",
    )

    Box(modifier = modifier) {
        Box(
            modifier = Modifier
                .size(size.height)
                .graphicsLayer {
                    scaleX = scale
                    scaleY = scale
                }
                .alpha(if (enabled) 1f else 0.45f)
                .clip(clipShape)
                .background(if (isPressed && effectiveEnabled) palette.pressedBg else palette.bg)
                .then(
                    if (palette.border != Color.Transparent) {
                        Modifier.border(border.thin, palette.border, clipShape)
                    } else {
                        Modifier
                    },
                )
                .semantics {
                    this.contentDescription = contentDescription
                    this.role = Role.Button
                }
                .hanaClickable(
                    enabled = effectiveEnabled,
                    role = Role.Button,
                    interactionSource = interactionSource,
                    onLongPress = onLongPress,
                    showIndication = false,
                    onClick = onClick,
                ),
            contentAlignment = Alignment.Center,
        ) {
            if (loading) {
                HSpinner(size = HSpinnerSize.Sm, color = palette.fg)
            } else {
                HIcon(
                    name = icon,
                    size = size.iconSize,
                    weight = iconWeight,
                    tint = palette.fg,
                    contentDescription = null,
                )
            }
        }
        if (badgeCount != null || badgeDot) {
            Box(modifier = Modifier.align(Alignment.TopEnd)) {
                HBadge(count = badgeCount, dot = badgeDot && badgeCount == null)
            }
        }
    }
}

enum class HLinkTone {
    Accent,
    Primary,
    Secondary,
    Danger,
}

@Composable
fun HLink(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    tone: HLinkTone = HLinkTone.Accent,
    variant: HTextVariant = HTextVariant.Body,
    underline: Boolean = true,
    external: Boolean = false,
    enabled: Boolean = true,
) {
    val space = HanaTheme.space
    val textTone = when (tone) {
        HLinkTone.Accent -> HTextTone.Accent
        HLinkTone.Primary -> HTextTone.Primary
        HLinkTone.Secondary -> HTextTone.Secondary
        HLinkTone.Danger -> HTextTone.Danger
    }
    Row(
        modifier = modifier
            .alpha(if (enabled) 1f else 0.45f)
            .hanaClickable(enabled = enabled, role = Role.Button, onClick = onClick),
        horizontalArrangement = Arrangement.spacedBy(space.s1),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        HText(
            text = text,
            variant = variant,
            tone = textTone,
            textDecoration = if (underline) TextDecoration.Underline else TextDecoration.None,
        )
        if (external) {
            HIcon(
                name = HIconName.ExternalLink,
                size = HanaTheme.size.iconSm,
                tint = HanaTheme.color.textColorFor(textTone, HanaTheme.color.accentText),
            )
        }
    }
}

@Composable
fun HToggle(
    pressed: Boolean,
    onPressedChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    size: HanaControlSize = HanaTheme.defaultControlSize,
    enabled: Boolean = true,
    icon: HIconName? = null,
    content: (@Composable () -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val border = HanaTheme.border
    val shape = RoundedCornerShape(size.cornerRadius)
    val bg = if (pressed) colors.accentSubtle else Color.Transparent
    val fg = if (pressed) colors.accentSubtleText else colors.textSecondary
    val stroke = if (pressed) colors.accent else colors.borderControl

    Row(
        modifier = modifier
            .height(size.height)
            .alpha(if (enabled) 1f else 0.45f)
            .clip(shape)
            .background(bg)
            .border(border.thin, stroke, shape)
            .semantics {
                role = Role.Checkbox
                stateDescription = if (pressed) "pressed" else "unpressed"
            }
            .hanaClickable(enabled = enabled, onClick = { onPressedChange(!pressed) })
            .padding(horizontal = size.horizontalPadding),
        horizontalArrangement = Arrangement.spacedBy(space.s2, Alignment.CenterHorizontally),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        CompositionLocalProvider(LocalHanaContentColor provides fg) {
            if (icon != null) {
                HIcon(
                    name = icon,
                    size = size.iconSize,
                    weight = if (pressed) HIconWeight.Fill else HIconWeight.Regular,
                    tint = fg,
                )
            }
            content?.invoke()
        }
    }
}

data class HToggleGroupItem(
    val value: String,
    val label: String? = null,
    val icon: HIconName? = null,
    val enabled: Boolean = true,
)

/** Pure selection toggle logic for [HToggleGroup] supporting single & multi-select. */
fun toggleGroupSelection(
    current: Set<String>,
    toggled: String,
    multiple: Boolean,
    allowEmpty: Boolean = true,
): Set<String> = if (multiple) {
    if (toggled in current) {
        if (!allowEmpty && current.size == 1) current else current - toggled
    } else {
        current + toggled
    }
} else {
    if (toggled in current) {
        if (allowEmpty) emptySet() else current
    } else {
        setOf(toggled)
    }
}

@Composable
fun HToggleGroup(
    items: List<HToggleGroupItem>,
    value: Set<String>,
    onValueChange: (Set<String>) -> Unit,
    modifier: Modifier = Modifier,
    multiple: Boolean = false,
    allowEmpty: Boolean = true,
    size: HanaControlSize = HanaTheme.defaultControlSize,
    enabled: Boolean = true,
) {
    val space = HanaTheme.space
    Row(
        modifier = modifier,
        horizontalArrangement = Arrangement.spacedBy(space.s2),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        items.forEach { item ->
            val isSelected = item.value in value
            HToggle(
                pressed = isSelected,
                onPressedChange = {
                    onValueChange(toggleGroupSelection(value, item.value, multiple, allowEmpty))
                },
                size = size,
                enabled = enabled && item.enabled,
                icon = item.icon,
                content = item.label?.let { label ->
                    {
                        HText(
                            text = label,
                            variant = HTextVariant.Label,
                            tone = HTextTone.Inherit,
                        )
                    }
                },
            )
        }
    }
}

/**
 * Slide-to-confirm destructive or high-intent action control.
 */
@Composable
fun HSlideToConfirm(
    label: String,
    onConfirm: () -> Unit,
    modifier: Modifier = Modifier,
    confirmedLabel: String = label,
    tone: HTone = HTone.Danger,
    enabled: Boolean = true,
    confirmed: Boolean = false,
    threshold: Float = 0.85f,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val toneColors = colors.toneColors(tone)
    val haptics = LocalHapticFeedback.current
    val density = LocalDensity.current

    var isConfirmed by remember(confirmed) { mutableStateOf(confirmed) }
    var dragPx by remember { mutableFloatStateOf(0f) }

    LaunchedEffect(confirmed) {
        isConfirmed = confirmed
        if (!confirmed) dragPx = 0f
    }

    val trackHeight = HanaTheme.size.controlLg
    val thumbSize = HanaTheme.size.touchTarget
    val trackShape = RoundedCornerShape(radius.full)

    BoxWithConstraints(
        modifier = modifier
            .fillMaxWidth()
            .height(trackHeight)
            .alpha(if (enabled) 1f else 0.45f)
            .clip(trackShape)
            .background(if (isConfirmed) toneColors.solid else toneColors.subtle)
            .border(border.thin, toneColors.solid.copy(alpha = 0.35f), trackShape)
            .padding(space.s2),
    ) {
        val maxDragPx = with(density) { (maxWidth - thumbSize).toPx().coerceAtLeast(1f) }
        val progress = if (isConfirmed) 1f else (dragPx / maxDragPx).coerceIn(0f, 1f)

        // Filled trail
        Box(
            modifier = Modifier
                .fillMaxHeight()
                .fillMaxWidth(progress)
                .clip(trackShape)
                .background(toneColors.solid.copy(alpha = 0.25f)),
        )

        // Centered label
        HText(
            text = if (isConfirmed) confirmedLabel else label,
            variant = HTextVariant.Label,
            color = if (isConfirmed) toneColors.onSolid else toneColors.text,
            modifier = Modifier.align(Alignment.Center),
        )

        // Draggable thumb
        val draggableState = rememberDraggableState { delta ->
            if (!enabled || isConfirmed) return@rememberDraggableState
            dragPx = (dragPx + delta).coerceIn(0f, maxDragPx)
        }
        val offsetX = if (isConfirmed) maxDragPx.roundToInt() else dragPx.roundToInt()

        Box(
            modifier = Modifier
                .offset { IntOffset(offsetX, 0) }
                .size(thumbSize)
                .clip(CircleShape)
                .background(if (isConfirmed) toneColors.onSolid else toneColors.solid)
                .draggable(
                    state = draggableState,
                    orientation = Orientation.Horizontal,
                    enabled = enabled && !isConfirmed,
                    onDragStopped = {
                        if (dragPx / maxDragPx >= threshold) {
                            isConfirmed = true
                            dragPx = maxDragPx
                            haptics.performHapticFeedback(HapticFeedbackType.LongPress)
                            onConfirm()
                        } else {
                            dragPx = 0f
                        }
                    },
                ),
            contentAlignment = Alignment.Center,
        ) {
            HIcon(
                name = if (isConfirmed) HIconName.Check else HIconName.ChevronRight,
                size = HanaTheme.size.iconMd,
                tint = if (isConfirmed) toneColors.solid else toneColors.onSolid,
            )
        }
    }
}
