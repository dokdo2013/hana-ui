package com.dokdo2013.hana.ui.core

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutVertically
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.Stable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.window.Popup
import androidx.compose.ui.window.PopupProperties
import com.dokdo2013.hana.ui.icons.HIcon
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme
import com.dokdo2013.hana.ui.tokens.hanaShadow
import kotlinx.coroutines.delay
import java.util.concurrent.atomic.AtomicLong

enum class HSpinnerSize {
    Xs,
    Sm,
    Md,
    Lg,
}

@Composable
fun HSpinner(
    modifier: Modifier = Modifier,
    size: HSpinnerSize = HSpinnerSize.Md,
    color: Color = HanaTheme.color.accent,
    trackColor: Color = HanaTheme.color.border,
    label: String = LocalHanaStrings.current.loading,
) {
    val space = HanaTheme.space
    val diameter = when (size) {
        HSpinnerSize.Xs -> space.s5
        HSpinnerSize.Sm -> space.s6
        HSpinnerSize.Md -> space.s7
        HSpinnerSize.Lg -> space.s8 + space.s2
    }
    val strokeWidth = when (size) {
        HSpinnerSize.Xs, HSpinnerSize.Sm -> HanaTheme.border.thick
        HSpinnerSize.Md, HSpinnerSize.Lg -> HanaTheme.border.focusRing
    }
    val reducedMotion = rememberReducedMotion()
    val angle = if (reducedMotion) {
        0f
    } else {
        val transition = rememberInfiniteTransition(label = "HSpinner")
        val animated by transition.animateFloat(
            initialValue = 0f,
            targetValue = 360f,
            animationSpec = infiniteRepeatable(
                animation = tween(durationMillis = 900, easing = LinearEasing),
                repeatMode = RepeatMode.Restart,
            ),
            label = "HSpinnerAngle",
        )
        animated
    }

    Canvas(
        modifier = modifier
            .size(diameter)
            .semantics { contentDescription = label },
    ) {
        val stroke = Stroke(width = strokeWidth.toPx(), cap = StrokeCap.Round)
        val inset = stroke.width / 2f
        val arcSize = Size(this.size.width - stroke.width, this.size.height - stroke.width)
        drawArc(
            color = trackColor,
            startAngle = 0f,
            sweepAngle = 360f,
            useCenter = false,
            topLeft = Offset(inset, inset),
            size = arcSize,
            style = stroke,
        )
        drawArc(
            color = color,
            startAngle = angle - 90f,
            sweepAngle = 100f,
            useCenter = false,
            topLeft = Offset(inset, inset),
            size = arcSize,
            style = stroke,
        )
    }
}

enum class HProgressVariant {
    Linear,
    Circular,
}

@Immutable
data class HProgressSegment(
    val label: String,
    val value: Float,
    val tone: HTone = HTone.Accent,
    val color: Color = Color.Unspecified,
)

@Composable
fun HProgress(
    value: Float? = null,
    modifier: Modifier = Modifier,
    max: Float = 1f,
    variant: HProgressVariant = HProgressVariant.Linear,
    tone: HTone = HTone.Accent,
    label: String? = null,
    showValue: Boolean = false,
    segments: List<HProgressSegment>? = null,
    showLegend: Boolean = false,
    circularSize: Dp? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val toneColors = colors.toneColors(tone)
    val safeMax = if (max <= 0f) 1f else max
    val fraction = value?.let { (it / safeMax).coerceIn(0f, 1f) }
    val reducedMotion = rememberReducedMotion()

    if (variant == HProgressVariant.Circular) {
        val diameter = circularSize ?: HanaTheme.size.controlMd
        val strokeWidth = space.s2
        val sweepProgress = if (fraction != null) {
            fraction * 360f
        } else if (reducedMotion) {
            120f
        } else {
            val transition = rememberInfiniteTransition(label = "HProgressCircular")
            val spin by transition.animateFloat(
                initialValue = 0f,
                targetValue = 360f,
                animationSpec = infiniteRepeatable(tween(1100, easing = LinearEasing)),
                label = "HProgressCircularSpin",
            )
            spin
        }
        Box(modifier = modifier.size(diameter), contentAlignment = Alignment.Center) {
            Canvas(modifier = Modifier.size(diameter)) {
                val stroke = Stroke(width = strokeWidth.toPx(), cap = StrokeCap.Round)
                val inset = stroke.width / 2f
                val arcSize = Size(size.width - stroke.width, size.height - stroke.width)
                drawArc(
                    color = colors.surfaceTertiary,
                    startAngle = 0f,
                    sweepAngle = 360f,
                    useCenter = false,
                    topLeft = Offset(inset, inset),
                    size = arcSize,
                    style = stroke,
                )
                if (fraction != null) {
                    drawArc(
                        color = toneColors.solid,
                        startAngle = -90f,
                        sweepAngle = sweepProgress,
                        useCenter = false,
                        topLeft = Offset(inset, inset),
                        size = arcSize,
                        style = stroke,
                    )
                } else {
                    drawArc(
                        color = toneColors.solid,
                        startAngle = sweepProgress - 90f,
                        sweepAngle = 90f,
                        useCenter = false,
                        topLeft = Offset(inset, inset),
                        size = arcSize,
                        style = stroke,
                    )
                }
            }
            if (showValue && fraction != null) {
                HText(
                    text = "${(fraction * 100).toInt()}%",
                    variant = HTextVariant.Caption2,
                    tabularNums = true,
                )
            }
        }
        return
    }

    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(space.s2),
    ) {
        if (label != null || (showValue && fraction != null)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                if (label != null) {
                    HText(text = label, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
                } else {
                    Spacer(Modifier.width(space.s1))
                }
                if (showValue && fraction != null) {
                    HText(
                        text = "${(fraction * 100).toInt()}%",
                        variant = HTextVariant.Caption,
                        tone = HTextTone.Secondary,
                        tabularNums = true,
                    )
                }
            }
        }

        val trackShape = RoundedCornerShape(radius.full)
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(space.s4)
                .clip(trackShape)
                .background(colors.surfaceTertiary),
        ) {
            if (!segments.isNullOrEmpty()) {
                Row(modifier = Modifier.fillMaxWidth().height(space.s4)) {
                    segments.forEach { seg ->
                        val w = (seg.value / safeMax).coerceIn(0f, 1f)
                        if (w > 0f) {
                            val segColor = if (seg.color != Color.Unspecified) {
                                seg.color
                            } else {
                                colors.toneColors(seg.tone).solid
                            }
                            Box(
                                modifier = Modifier
                                    .weight(w)
                                    .height(space.s4)
                                    .background(segColor),
                            )
                        }
                    }
                    val total = segments.sumOf { it.value.toDouble() }.toFloat()
                    val remaining = (safeMax - total).coerceAtLeast(0f) / safeMax
                    if (remaining > 0f) {
                        Spacer(Modifier.weight(remaining))
                    }
                }
            } else if (fraction != null) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth(fraction)
                        .height(space.s4)
                        .clip(trackShape)
                        .background(toneColors.solid),
                )
            } else {
                val offset = if (reducedMotion) {
                    0.3f
                } else {
                    val transition = rememberInfiniteTransition(label = "HProgressIndeterminate")
                    val anim by transition.animateFloat(
                        initialValue = 0f,
                        targetValue = 1f,
                        animationSpec = infiniteRepeatable(tween(1200, easing = LinearEasing)),
                        label = "HProgressOffset",
                    )
                    anim
                }
                Canvas(modifier = Modifier.fillMaxWidth().height(space.s4)) {
                    val barW = size.width * 0.35f
                    val startX = (size.width + barW) * offset - barW
                    drawRect(
                        color = toneColors.solid,
                        topLeft = Offset(startX.coerceAtLeast(0f), 0f),
                        size = Size(barW.coerceAtMost(size.width - startX.coerceAtLeast(0f)).coerceAtLeast(0f), size.height),
                    )
                }
            }
        }

        if (showLegend && !segments.isNullOrEmpty()) {
            Row(
                horizontalArrangement = Arrangement.spacedBy(space.s5),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                segments.forEach { seg ->
                    val segColor = if (seg.color != Color.Unspecified) {
                        seg.color
                    } else {
                        colors.toneColors(seg.tone).solid
                    }
                    Row(
                        horizontalArrangement = Arrangement.spacedBy(space.s2),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Box(
                            modifier = Modifier
                                .size(space.s4)
                                .clip(CircleShape)
                                .background(segColor),
                        )
                        HText(text = seg.label, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
                    }
                }
            }
        }
    }
}

enum class HSkeletonVariant {
    Rect,
    Text,
    Circle,
}

@Composable
fun HSkeleton(
    modifier: Modifier = Modifier,
    variant: HSkeletonVariant = HSkeletonVariant.Rect,
    width: Dp? = null,
    height: Dp? = null,
    lines: Int = 3,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val reducedMotion = rememberReducedMotion()
    val shift = if (reducedMotion) {
        0f
    } else {
        val transition = rememberInfiniteTransition(label = "HSkeleton")
        val animated by transition.animateFloat(
            initialValue = -1f,
            targetValue = 2f,
            animationSpec = infiniteRepeatable(
                animation = tween(durationMillis = 1300, easing = LinearEasing),
                repeatMode = RepeatMode.Restart,
            ),
            label = "HSkeletonShift",
        )
        animated
    }
    val brush = if (reducedMotion) {
        Brush.linearGradient(listOf(colors.skeleton, colors.skeleton))
    } else {
        Brush.linearGradient(
            colors = listOf(colors.skeleton, colors.skeletonHighlight, colors.skeleton),
            start = Offset(shift * 400f, 0f),
            end = Offset((shift + 1f) * 400f, 0f),
        )
    }

    when (variant) {
        HSkeletonVariant.Circle -> {
            val d = width ?: height ?: HanaTheme.size.controlMd
            Box(
                modifier = modifier
                    .size(d)
                    .clip(CircleShape)
                    .background(brush),
            )
        }
        HSkeletonVariant.Text -> {
            Column(
                modifier = modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(space.s4),
            ) {
                repeat(lines.coerceAtLeast(1)) { idx ->
                    val frac = if (idx == lines - 1 && lines > 1) 0.65f else 1f
                    Box(
                        modifier = Modifier
                            .fillMaxWidth(frac)
                            .height(height ?: space.s5)
                            .clip(RoundedCornerShape(radius.xs))
                            .background(brush),
                    )
                }
            }
        }
        HSkeletonVariant.Rect -> {
            Box(
                modifier = modifier
                    .then(if (width != null) Modifier.width(width) else Modifier.fillMaxWidth())
                    .height(height ?: HanaTheme.size.controlLg)
                    .clip(RoundedCornerShape(radius.sm))
                    .background(brush),
            )
        }
    }
}

@Composable
fun HBanner(
    title: String,
    modifier: Modifier = Modifier,
    description: String? = null,
    tone: HTone = HTone.Info,
    icon: HIconName? = null,
    action: (@Composable () -> Unit)? = null,
    onDismiss: (() -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val toneColors = colors.toneColors(tone)
    val resolvedIcon = icon ?: when (tone) {
        HTone.Success -> HIconName.CheckCircle
        HTone.Warning -> HIconName.Warning
        HTone.Danger -> HIconName.WarningCircle
        HTone.Info -> HIconName.Info
        else -> HIconName.Info
    }
    val shape = RoundedCornerShape(radius.md)

    Row(
        modifier = modifier
            .fillMaxWidth()
            .clip(shape)
            .background(toneColors.subtle)
            .border(border.thin, toneColors.solid.copy(alpha = 0.28f), shape)
            .padding(space.s5),
        horizontalArrangement = Arrangement.spacedBy(space.s4),
        verticalAlignment = Alignment.Top,
    ) {
        HIcon(
            name = resolvedIcon,
            size = HanaTheme.size.iconMd,
            tint = toneColors.text,
        )
        Column(
            modifier = Modifier.weight(1f),
            verticalArrangement = Arrangement.spacedBy(space.s1),
        ) {
            HText(text = title, variant = HTextVariant.Label, color = toneColors.text)
            if (!description.isNullOrBlank()) {
                HText(text = description, variant = HTextVariant.Callout, tone = HTextTone.Secondary)
            }
        }
        if (action != null) {
            action()
        }
        if (onDismiss != null) {
            HIconButton(
                icon = HIconName.Close,
                contentDescription = LocalHanaStrings.current.dismiss,
                onClick = onDismiss,
                variant = HButtonVariant.Ghost,
                size = HanaControlSize.Xs,
            )
        }
    }
}

enum class HToastPlacement {
    Top,
    Bottom,
}

@Immutable
data class HToastItem(
    val id: String,
    val title: String,
    val description: String? = null,
    val tone: HTone = HTone.Neutral,
    val durationMs: Long = 3500L,
    val actionLabel: String? = null,
    val onAction: (() -> Unit)? = null,
)

@Stable
class HToastState(private val maxVisible: Int = 3) {
    private val seq = AtomicLong(0L)
    private val _items = mutableStateListOf<HToastItem>()
    val items: List<HToastItem> get() = _items

    fun show(
        title: String,
        description: String? = null,
        tone: HTone = HTone.Neutral,
        durationMs: Long = 3500L,
        id: String? = null,
        actionLabel: String? = null,
        onAction: (() -> Unit)? = null,
    ): String {
        val resolvedId = id ?: "toast-${seq.incrementAndGet()}"
        val item = HToastItem(
            id = resolvedId,
            title = title,
            description = description,
            tone = tone,
            durationMs = durationMs,
            actionLabel = actionLabel,
            onAction = onAction,
        )
        val existingIdx = _items.indexOfFirst { it.id == resolvedId }
        if (existingIdx >= 0) {
            _items[existingIdx] = item
        } else {
            _items.add(item)
            while (_items.size > maxVisible) {
                _items.removeAt(0)
            }
        }
        return resolvedId
    }

    fun dismiss(id: String) {
        _items.removeAll { it.id == id }
    }

    fun clear() {
        _items.clear()
    }
}

@Composable
fun rememberHToastState(maxVisible: Int = 3): HToastState = remember(maxVisible) { HToastState(maxVisible) }

@Composable
fun HToast(
    item: HToastItem,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val toneColors = colors.toneColors(item.tone)
    val shape = RoundedCornerShape(radius.md)

    Row(
        modifier = modifier
            .fillMaxWidth()
            .hanaShadow(HanaTheme.shadow.md, radius.md)
            .clip(shape)
            .background(colors.surfaceOverlay)
            .border(border.thin, hanaOverlayBorderColor(), shape)
            .semantics { liveRegion = LiveRegionMode.Polite }
            .padding(horizontal = space.s5, vertical = space.s4),
        horizontalArrangement = Arrangement.spacedBy(space.s4),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (item.tone != HTone.Neutral) {
            HStatusDot(tone = item.tone)
        }
        Column(
            modifier = Modifier.weight(1f),
            verticalArrangement = Arrangement.spacedBy(space.s1),
        ) {
            HText(text = item.title, variant = HTextVariant.Label)
            if (!item.description.isNullOrBlank()) {
                HText(text = item.description, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
            }
        }
        if (item.actionLabel != null && item.onAction != null) {
            HButton(
                text = item.actionLabel,
                onClick = {
                    item.onAction.invoke()
                    onDismiss()
                },
                variant = HButtonVariant.Ghost,
                size = HanaControlSize.Xs,
            )
        }
        HIconButton(
            icon = HIconName.Close,
            contentDescription = LocalHanaStrings.current.close,
            onClick = onDismiss,
            variant = HButtonVariant.Ghost,
            size = HanaControlSize.Xs,
        )
    }
}

@Composable
fun HToastHost(
    state: HToastState,
    modifier: Modifier = Modifier,
    placement: HToastPlacement = HToastPlacement.Bottom,
) {
    val space = HanaTheme.space
    val alignment = if (placement == HToastPlacement.Top) Alignment.TopCenter else Alignment.BottomCenter
    Box(
        modifier = modifier
            .fillMaxWidth()
            .padding(space.s6),
        contentAlignment = alignment,
    ) {
        Column(
            modifier = Modifier.widthIn(max = HanaTheme.layout.compact),
            verticalArrangement = Arrangement.spacedBy(space.s3),
        ) {
            state.items.forEach { item ->
                LaunchedEffect(item.id, item.durationMs) {
                    if (item.durationMs > 0L) {
                        delay(item.durationMs)
                        state.dismiss(item.id)
                    }
                }
                AnimatedVisibility(
                    visible = true,
                    enter = fadeIn() + slideInVertically { if (placement == HToastPlacement.Top) -it else it },
                    exit = fadeOut() + slideOutVertically { if (placement == HToastPlacement.Top) -it else it },
                ) {
                    HToast(item = item, onDismiss = { state.dismiss(item.id) })
                }
            }
        }
    }
}

@Composable
fun HTooltip(
    text: String,
    modifier: Modifier = Modifier,
    open: Boolean? = null,
    onOpenChange: ((Boolean) -> Unit)? = null,
    content: @Composable () -> Unit,
) {
    var internalOpen by remember { mutableStateOf(false) }
    val visible = open ?: internalOpen
    val setVisible: (Boolean) -> Unit = { next ->
        internalOpen = next
        onOpenChange?.invoke(next)
    }
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius

    Box(
        modifier = modifier.hanaClickable(
            onLongPress = { setVisible(true) },
            onClick = { setVisible(!visible) },
        ),
    ) {
        content()
        if (visible) {
            Popup(
                alignment = Alignment.TopCenter,
                onDismissRequest = { setVisible(false) },
                properties = PopupProperties(focusable = false),
            ) {
                Box(
                    modifier = Modifier
                        .padding(bottom = space.s2)
                        .hanaShadow(HanaTheme.shadow.sm, radius.sm)
                        .clip(RoundedCornerShape(radius.sm))
                        .background(colors.surfaceInverse)
                        .padding(horizontal = space.s4, vertical = space.s2),
                ) {
                    HText(
                        text = text,
                        variant = HTextVariant.Caption,
                        tone = HTextTone.Inverse,
                    )
                }
            }
        }
    }
}
