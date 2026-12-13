package com.dokdo2013.hana.ui.core

import android.provider.Settings
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.LocalIndication
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.composed
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp
import com.dokdo2013.hana.ui.tokens.HanaColorScheme
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme

/** Shared semantic tone across Hana UI components. */
enum class HTone {
    Neutral,
    Accent,
    Success,
    Warning,
    Danger,
    Info,
    Violet,
}

typealias HanaTone = HTone
typealias HSize = HanaControlSize

/** Shape choice for interactive controls such as HButton and HIconButton. */
enum class HShape {
    Default,
    Pill,
}

@Immutable
data class HToneColors(
    val solid: Color,
    val subtle: Color,
    val text: Color,
    val onSolid: Color,
)

fun HanaColorScheme.toneColors(tone: HTone): HToneColors = when (tone) {
    HTone.Neutral -> HToneColors(
        solid = surfaceInverse,
        subtle = surfaceSecondary,
        text = textSecondary,
        onSolid = textInverse,
    )
    HTone.Accent -> HToneColors(
        solid = accent,
        subtle = accentSubtle,
        text = accentSubtleText,
        onSolid = textOnAccent,
    )
    HTone.Success -> HToneColors(
        solid = success,
        subtle = successSubtle,
        text = successText,
        onSolid = textOnDanger,
    )
    HTone.Warning -> HToneColors(
        solid = warning,
        subtle = warningSubtle,
        text = warningText,
        onSolid = textOnDanger,
    )
    HTone.Danger -> HToneColors(
        solid = danger,
        subtle = dangerSubtle,
        text = dangerText,
        onSolid = textOnDanger,
    )
    HTone.Info -> HToneColors(
        solid = info,
        subtle = infoSubtle,
        text = infoText,
        onSolid = textOnDanger,
    )
    HTone.Violet -> HToneColors(
        solid = violet,
        subtle = violetSubtle,
        text = violetText,
        onSolid = textOnDanger,
    )
}

/** Reads Android's "Remove animations" / animator duration scale setting safely. */
@Composable
fun rememberReducedMotion(): Boolean {
    val context = LocalContext.current
    return remember(context) {
        try {
            Settings.Global.getFloat(
                context.contentResolver,
                Settings.Global.ANIMATOR_DURATION_SCALE,
                1f,
            ) == 0f
        } catch (_: Throwable) {
            false
        }
    }
}

internal val HanaMinTouchTargetSize = 48.dp

/** Ensures at least a 48dp minimum interactive touch target on small controls. */
fun Modifier.hanaMinTouchTarget(): Modifier =
    this.defaultMinSize(minWidth = HanaMinTouchTargetSize, minHeight = HanaMinTouchTargetSize)

/**
 * Clickable modifier with optional haptic [onLongPress] matching Hana UI multi-platform conventions.
 */
@OptIn(ExperimentalFoundationApi::class)
fun Modifier.hanaClickable(
    enabled: Boolean = true,
    role: Role? = null,
    interactionSource: MutableInteractionSource? = null,
    onClickLabel: String? = null,
    onLongPress: (() -> Unit)? = null,
    showIndication: Boolean = true,
    onClick: () -> Unit,
): Modifier = composed {
    val haptics = LocalHapticFeedback.current
    val resolvedSource = interactionSource ?: remember { MutableInteractionSource() }
    val indication = if (showIndication) LocalIndication.current else null
    this.combinedClickable(
        interactionSource = resolvedSource,
        indication = indication,
        enabled = enabled,
        onClickLabel = onClickLabel,
        role = role,
        onLongClick = onLongPress?.let { cb ->
            {
                haptics.performHapticFeedback(HapticFeedbackType.LongPress)
                cb()
            }
        },
        onClick = onClick,
    )
}

internal fun HanaColorScheme.overlayBorderOrFallback(): Color =
    if (borderOverlay.alpha > 0f) borderOverlay else border

@Composable
internal fun hanaOverlayBorderColor(): Color = HanaTheme.color.overlayBorderOrFallback()
