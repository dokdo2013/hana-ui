package com.dokdo2013.hana.ui.core

import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.awaitHorizontalTouchSlopOrCancellation
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.gestures.horizontalDrag
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.selection.triStateToggleable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.input.pointer.changedToUp
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.ProgressBarRangeInfo
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.disabled
import androidx.compose.ui.semantics.progressBarRangeInfo
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.setProgress
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.state.ToggleableState
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.dokdo2013.hana.ui.icons.HIcon
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme
import com.dokdo2013.hana.ui.tokens.hanaShadow
import java.util.Locale
import kotlin.math.abs
import kotlin.math.round
import kotlin.math.roundToInt

enum class HSwitchSize {
    Sm,
    Md,
}

@Composable
fun HSwitch(
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    description: String? = null,
    size: HSwitchSize = HSwitchSize.Md,
    enabled: Boolean = true,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val motion = HanaTheme.motion
    val reducedMotion = rememberReducedMotion()
    val trackW = if (size == HSwitchSize.Sm) space.s9 + space.s2 else space.s10 + space.s2
    val trackH = if (size == HSwitchSize.Sm) space.s7 else space.s8
    val thumbSize = trackH - space.s2
    val thumbTravel = trackW - thumbSize - space.s2
    val targetOffset = if (checked) thumbTravel else space.s0
    val thumbOffset by animateDpAsState(
        targetValue = targetOffset,
        animationSpec = tween(if (reducedMotion) 0 else motion.fastMs, easing = motion.easingStandard),
        label = "HSwitchThumb",
    )

    Row(
        modifier = modifier
            .hanaMinTouchTarget()
            .alpha(if (enabled) 1f else 0.45f)
            .toggleable(
                value = checked,
                enabled = enabled,
                role = Role.Switch,
                onValueChange = onCheckedChange,
            ),
        horizontalArrangement = Arrangement.spacedBy(space.s4),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(
            modifier = Modifier
                .width(trackW)
                .height(trackH)
                .clip(RoundedCornerShape(radius.full))
                .background(if (checked) colors.accent else colors.surfaceTertiary)
                .padding(space.s1),
            contentAlignment = Alignment.CenterStart,
        ) {
            Box(
                modifier = Modifier
                    .offset(x = thumbOffset)
                    .size(thumbSize)
                    .hanaShadow(HanaTheme.shadow.sm, radius.full)
                    .clip(CircleShape)
                    .background(colors.surface),
            )
        }
        if (!label.isNullOrBlank() || !description.isNullOrBlank()) {
            Column(verticalArrangement = Arrangement.spacedBy(space.s1)) {
                if (!label.isNullOrBlank()) {
                    HText(text = label, variant = HTextVariant.Label)
                }
                if (!description.isNullOrBlank()) {
                    HText(text = description, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
                }
            }
        }
    }
}

@Composable
fun HCheckbox(
    checked: Boolean,
    onCheckedChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    description: String? = null,
    enabled: Boolean = true,
    size: HCheckboxSize = HCheckboxSize.Md,
) {
    HTriStateCheckbox(
        state = if (checked) ToggleableState.On else ToggleableState.Off,
        onClick = { onCheckedChange(!checked) },
        modifier = modifier,
        label = label,
        description = description,
        enabled = enabled,
        size = size,
    )
}

/** Md: forms and settings. Sm: a checkbox sitting on a line of body text (to-do lists), smaller box and spacing. */
enum class HCheckboxSize { Sm, Md }

@Composable
fun HTriStateCheckbox(
    state: ToggleableState,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    description: String? = null,
    enabled: Boolean = true,
    size: HCheckboxSize = HCheckboxSize.Md,
) {
    val sm = size == HCheckboxSize.Sm
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val active = state != ToggleableState.Off
    val boxShape = RoundedCornerShape(radius.xs)

    Row(
        modifier = modifier
            .hanaMinTouchTarget()
            .alpha(if (enabled) 1f else 0.45f)
            .triStateToggleable(
                state = state,
                enabled = enabled,
                role = Role.Checkbox,
                onClick = onClick,
            ),
        horizontalArrangement = Arrangement.spacedBy(if (sm) space.s3 else space.s4),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(
            modifier = Modifier
                .size(if (sm) space.s6 else space.s7)
                .clip(boxShape)
                .background(if (active) colors.accent else colors.surface)
                .border(border.thick, if (active) colors.accent else colors.borderSelection, boxShape),
            contentAlignment = Alignment.Center,
        ) {
            when (state) {
                ToggleableState.On -> HIcon(
                    name = HIconName.Check,
                    size = space.s5,
                    tint = colors.textOnAccent,
                )
                ToggleableState.Indeterminate -> HIcon(
                    name = HIconName.Remove,
                    size = space.s5,
                    tint = colors.textOnAccent,
                )
                ToggleableState.Off -> Unit
            }
        }
        if (!label.isNullOrBlank() || !description.isNullOrBlank()) {
            Column(verticalArrangement = Arrangement.spacedBy(space.s1)) {
                if (!label.isNullOrBlank()) {
                    HText(text = label, variant = HTextVariant.Body)
                }
                if (!description.isNullOrBlank()) {
                    HText(text = description, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
                }
            }
        }
    }
}

@Immutable
data class HCheckboxGroupItem(
    val value: String,
    val label: String,
    val description: String? = null,
    val enabled: Boolean = true,
)

/** Computes parent [ToggleableState] for a [HCheckboxGroup]. */
fun checkboxGroupParentState(selected: Set<String>, allValues: List<String>): ToggleableState {
    if (allValues.isEmpty()) return ToggleableState.Off
    val count = allValues.count { it in selected }
    return when (count) {
        0 -> ToggleableState.Off
        allValues.size -> ToggleableState.On
        else -> ToggleableState.Indeterminate
    }
}

@Composable
fun HCheckboxGroup(
    items: List<HCheckboxGroupItem>,
    value: Set<String>,
    onValueChange: (Set<String>) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    selectAllLabel: String? = null,
    enabled: Boolean = true,
) {
    val space = HanaTheme.space
    val enabledValues = items.filter { it.enabled }.map { it.value }
    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(space.s4),
    ) {
        if (!label.isNullOrBlank()) {
            HText(text = label, variant = HTextVariant.Label)
        }
        if (!selectAllLabel.isNullOrBlank()) {
            val parentState = checkboxGroupParentState(value, enabledValues)
            HTriStateCheckbox(
                state = parentState,
                onClick = {
                    val next = if (parentState == ToggleableState.On) {
                        value - enabledValues.toSet()
                    } else {
                        value + enabledValues
                    }
                    onValueChange(next)
                },
                label = selectAllLabel,
                enabled = enabled && enabledValues.isNotEmpty(),
            )
            HDivider()
        }
        items.forEach { item ->
            val checked = item.value in value
            HCheckbox(
                checked = checked,
                onCheckedChange = { next ->
                    onValueChange(if (next) value + item.value else value - item.value)
                },
                label = item.label,
                description = item.description,
                enabled = enabled && item.enabled,
            )
        }
    }
}

@Immutable
data class HRadioOption(
    val value: String,
    val label: String,
    val description: String? = null,
    val enabled: Boolean = true,
)

@Composable
fun HRadioGroup(
    options: List<HRadioOption>,
    value: String?,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    enabled: Boolean = true,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val border = HanaTheme.border

    Column(
        modifier = modifier
            .fillMaxWidth()
            .selectableGroup(),
        verticalArrangement = Arrangement.spacedBy(space.s4),
    ) {
        if (!label.isNullOrBlank()) {
            HText(text = label, variant = HTextVariant.Label)
        }
        options.forEach { option ->
            val selected = option.value == value
            val rowEnabled = enabled && option.enabled
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .hanaMinTouchTarget()
                    .alpha(if (rowEnabled) 1f else 0.45f)
                    .selectable(
                        selected = selected,
                        enabled = rowEnabled,
                        role = Role.RadioButton,
                    ) {
                        onValueChange(option.value)
                    },
                horizontalArrangement = Arrangement.spacedBy(space.s4),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Box(
                    modifier = Modifier
                        .size(space.s7)
                        .clip(CircleShape)
                        .border(
                            width = border.thick,
                            color = if (selected) colors.accent else colors.borderSelection,
                            shape = CircleShape,
                        ),
                    contentAlignment = Alignment.Center,
                ) {
                    if (selected) {
                        Box(
                            modifier = Modifier
                                .size(space.s4 + space.s1)
                                .clip(CircleShape)
                                .background(colors.accent),
                        )
                    }
                }
                Column(verticalArrangement = Arrangement.spacedBy(space.s1)) {
                    HText(text = option.label, variant = HTextVariant.Body)
                    if (!option.description.isNullOrBlank()) {
                        HText(text = option.description, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
                    }
                }
            }
        }
    }
}

/** Thumb identifier for range [HSlider] drag locking. */
enum class HSliderThumb {
    Start,
    End,
}

/** Pure value snapping helper for [HSlider], snapping relative to `range.start`. */
fun snapSliderValue(
    raw: Float,
    range: ClosedFloatingPointRange<Float>,
    step: Float = 0f,
): Float {
    val minValue = range.start
    val maxValue = range.endInclusive.coerceAtLeast(minValue)
    if (!raw.isFinite()) return minValue
    val clamped = raw.coerceIn(minValue, maxValue)
    if (step <= 0f || !step.isFinite()) return clamped
    val span = maxValue - minValue
    if (span <= 0f) return minValue
    val f = (clamped - minValue) / span
    if (f >= 0.999f) return maxValue
    val steps = round((clamped - minValue) / step)
    val snapped = (minValue + steps * step).coerceIn(minValue, maxValue)
    return if (abs(clamped - maxValue) < abs(clamped - snapped)) maxValue else snapped
}

/** Normalizes [value] into `[0f, 1f]` within [range]. */
fun sliderFraction(
    value: Float,
    range: ClosedFloatingPointRange<Float>,
): Float {
    val span = range.endInclusive - range.start
    if (span <= 0f || !span.isFinite()) return 0f
    return ((value - range.start) / span).coerceIn(0f, 1f)
}

/** Maps pointer X coordinate to a snapped slider value within [range]. */
fun sliderValueFromX(
    x: Float,
    widthPx: Float,
    thumbRadiusPx: Float = 0f,
    range: ClosedFloatingPointRange<Float>,
    step: Float = 0f,
): Float {
    val usableWidth = (widthPx - thumbRadiusPx * 2f).coerceAtLeast(1f)
    val fraction = ((x - thumbRadiusPx) / usableWidth).coerceIn(0f, 1f)
    val span = (range.endInclusive - range.start).coerceAtLeast(0f)
    val raw = range.start + fraction * span
    return snapSliderValue(raw, range, step)
}

/** Picks which thumb of a range slider is closest to [targetValue], handling overlapping thumbs cleanly. */
fun pickActiveSliderThumb(
    targetValue: Float,
    currentRange: ClosedFloatingPointRange<Float>,
): HSliderThumb {
    if (currentRange.start == currentRange.endInclusive) {
        return if (targetValue > currentRange.start) HSliderThumb.End else HSliderThumb.Start
    }
    val distStart = abs(targetValue - currentRange.start)
    val distEnd = abs(targetValue - currentRange.endInclusive)
    return if (distStart <= distEnd) HSliderThumb.Start else HSliderThumb.End
}

/** Applies a new [targetValue] to the locked [activeThumb] without crossing the opposite thumb. */
fun updateSliderRange(
    activeThumb: HSliderThumb,
    targetValue: Float,
    currentRange: ClosedFloatingPointRange<Float>,
    valueRange: ClosedFloatingPointRange<Float>,
    step: Float = 0f,
): ClosedFloatingPointRange<Float> {
    val snapped = snapSliderValue(targetValue, valueRange, step)
    return when (activeThumb) {
        HSliderThumb.Start -> snapped.coerceAtMost(currentRange.endInclusive)..currentRange.endInclusive
        HSliderThumb.End -> currentRange.start..snapped.coerceAtLeast(currentRange.start)
    }
}

/** Formats slider value using [Locale.US] so decimal formatting is locale-independent. */
fun formatSliderValue(value: Float, step: Float): String {
    if (!value.isFinite()) return "0"
    return if (step >= 1f) {
        value.roundToInt().toString()
    } else {
        String.format(Locale.US, "%.2f", value)
    }
}

@Composable
fun HSlider(
    value: Float,
    onValueChange: (Float) -> Unit,
    modifier: Modifier = Modifier,
    valueRange: ClosedFloatingPointRange<Float> = 0f..1f,
    step: Float = 0f,
    enabled: Boolean = true,
    label: String? = null,
    showValue: Boolean = false,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val span = (valueRange.endInclusive - valueRange.start).coerceAtLeast(0.0001f)
    val fraction = sliderFraction(value, valueRange)
    val stepsCount = if (step > 0f && span > 0f) {
        ((span / step).roundToInt() - 1).coerceAtLeast(0)
    } else {
        0
    }
    val formattedValue = formatSliderValue(value, step)
    val thumbRadiusPx = with(LocalDensity.current) { space.s4.toPx() }
    val safeMax = valueRange.endInclusive.coerceAtLeast(valueRange.start)
    val safeRange = valueRange.start..safeMax
    val currentValue by rememberUpdatedState(value)
    val currentOnValueChange by rememberUpdatedState(onValueChange)
    val currentValueRange by rememberUpdatedState(valueRange)
    val currentStep by rememberUpdatedState(step)
    val currentThumbRadiusPx by rememberUpdatedState(thumbRadiusPx)

    Column(
        modifier = modifier
            .fillMaxWidth()
            .alpha(if (enabled) 1f else 0.45f),
        verticalArrangement = Arrangement.spacedBy(space.s2),
    ) {
        if (label != null || showValue) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                if (label != null) {
                    HText(text = label, variant = HTextVariant.Label)
                } else {
                    Spacer(Modifier.width(space.s1))
                }
                if (showValue) {
                    HText(
                        text = formattedValue,
                        variant = HTextVariant.Caption,
                        tone = HTextTone.Secondary,
                        tabularNums = true,
                    )
                }
            }
        }

        Canvas(
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = HanaMinTouchTargetSize)
                .semantics {
                    if (!label.isNullOrBlank()) {
                        contentDescription = label
                    }
                    stateDescription = formattedValue
                    progressBarRangeInfo = ProgressBarRangeInfo(
                        current = value.coerceIn(safeRange.start, safeRange.endInclusive),
                        range = safeRange,
                        steps = stepsCount,
                    )
                    if (!enabled) {
                        disabled()
                    }
                    setProgress { target ->
                        if (!enabled) return@setProgress false
                        val snapped = snapSliderValue(target, currentValueRange, currentStep)
                        if (snapped == currentValue) {
                            false
                        } else {
                            currentOnValueChange(snapped)
                            true
                        }
                    }
                }
                .pointerInput(enabled) {
                    if (!enabled) return@pointerInput
                    detectTapGestures { offset ->
                        val widthPx = size.width.toFloat().coerceAtLeast(1f)
                        currentOnValueChange(
                            sliderValueFromX(offset.x, widthPx, currentThumbRadiusPx, currentValueRange, currentStep),
                        )
                    }
                }
                .pointerInput(enabled) {
                    if (!enabled) return@pointerInput
                    detectHorizontalDragGestures { change, _ ->
                        change.consume()
                        val widthPx = size.width.toFloat().coerceAtLeast(1f)
                        currentOnValueChange(
                            sliderValueFromX(change.position.x, widthPx, currentThumbRadiusPx, currentValueRange, currentStep),
                        )
                    }
                },
        ) {
            val centerY = size.height / 2f
            val trackH = space.s2.toPx()
            val thumbR = space.s4.toPx()
            val thumbX = (fraction * (size.width - thumbR * 2) + thumbR)
            drawLine(
                color = colors.surfaceTertiary,
                start = Offset(thumbR, centerY),
                end = Offset(size.width - thumbR, centerY),
                strokeWidth = trackH,
                cap = StrokeCap.Round,
            )
            drawLine(
                color = colors.accent,
                start = Offset(thumbR, centerY),
                end = Offset(thumbX, centerY),
                strokeWidth = trackH,
                cap = StrokeCap.Round,
            )
            drawCircle(
                color = colors.accent,
                radius = thumbR,
                center = Offset(thumbX, centerY),
            )
            drawCircle(
                color = colors.surface,
                radius = thumbR * 0.5f,
                center = Offset(thumbX, centerY),
            )
        }
    }
}

/** Range overload for [HSlider]. */
@Composable
fun HSlider(
    values: ClosedFloatingPointRange<Float>,
    onValuesChange: (ClosedFloatingPointRange<Float>) -> Unit,
    modifier: Modifier = Modifier,
    valueRange: ClosedFloatingPointRange<Float> = 0f..1f,
    step: Float = 0f,
    enabled: Boolean = true,
    label: String? = null,
    showValue: Boolean = false,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val strings = LocalHanaStrings.current
    val baseLabel = if (label.isNullOrBlank()) "Range" else label
    val span = (valueRange.endInclusive - valueRange.start).coerceAtLeast(0.0001f)
    val startF = sliderFraction(values.start, valueRange)
    val endF = sliderFraction(values.endInclusive, valueRange)
    val stepsCount = if (step > 0f && span > 0f) {
        ((span / step).roundToInt() - 1).coerceAtLeast(0)
    } else {
        0
    }
    val formattedRange = "${formatSliderValue(values.start, step)} - ${formatSliderValue(values.endInclusive, step)}"
    val thumbRadiusPx = with(LocalDensity.current) { space.s4.toPx() }
    val safeMax = valueRange.endInclusive.coerceAtLeast(valueRange.start)
    val safeRange = valueRange.start..safeMax
    val currentValues by rememberUpdatedState(values)
    val currentOnValuesChange by rememberUpdatedState(onValuesChange)
    val currentValueRange by rememberUpdatedState(valueRange)
    val currentStep by rememberUpdatedState(step)
    val currentThumbRadiusPx by rememberUpdatedState(thumbRadiusPx)

    Column(
        modifier = modifier
            .fillMaxWidth()
            .alpha(if (enabled) 1f else 0.45f),
        verticalArrangement = Arrangement.spacedBy(space.s2),
    ) {
        if (label != null || showValue) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                if (label != null) {
                    HText(text = label, variant = HTextVariant.Label)
                } else {
                    Spacer(Modifier.width(space.s1))
                }
                if (showValue) {
                    HText(
                        text = formattedRange,
                        variant = HTextVariant.Caption,
                        tone = HTextTone.Secondary,
                        tabularNums = true,
                    )
                }
            }
        }
        BoxWithConstraints(
            contentAlignment = Alignment.CenterStart,
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = HanaMinTouchTargetSize)
                .pointerInput(enabled) {
                    if (!enabled) return@pointerInput
                    awaitEachGesture {
                        val down = awaitFirstDown(requireUnconsumed = false)
                        val widthPx = size.width.toFloat().coerceAtLeast(1f)
                        val downRaw = sliderValueFromX(
                            down.position.x,
                            widthPx,
                            currentThumbRadiusPx,
                            currentValueRange,
                            step = 0f,
                        )
                        val activeThumb = pickActiveSliderThumb(downRaw, currentValues)
                        val drag = awaitHorizontalTouchSlopOrCancellation(down.id) { change, _ ->
                            change.consume()
                        }
                        if (drag != null) {
                            val startTarget = sliderValueFromX(
                                drag.position.x,
                                size.width.toFloat().coerceAtLeast(1f),
                                currentThumbRadiusPx,
                                currentValueRange,
                                currentStep,
                            )
                            currentOnValuesChange(
                                updateSliderRange(activeThumb, startTarget, currentValues, currentValueRange, currentStep),
                            )
                            horizontalDrag(drag.id) { change ->
                                change.consume()
                                val dragTarget = sliderValueFromX(
                                    change.position.x,
                                    size.width.toFloat().coerceAtLeast(1f),
                                    currentThumbRadiusPx,
                                    currentValueRange,
                                    currentStep,
                                )
                                currentOnValuesChange(
                                    updateSliderRange(activeThumb, dragTarget, currentValues, currentValueRange, currentStep),
                                )
                            }
                        } else {
                            val up = currentEvent.changes.firstOrNull { it.id == down.id }
                            if (up != null && up.changedToUp()) {
                                up.consume()
                                val tapTarget = sliderValueFromX(
                                    up.position.x,
                                    size.width.toFloat().coerceAtLeast(1f),
                                    currentThumbRadiusPx,
                                    currentValueRange,
                                    currentStep,
                                )
                                currentOnValuesChange(
                                    updateSliderRange(activeThumb, tapTarget, currentValues, currentValueRange, currentStep),
                                )
                            }
                        }
                    }
                },
        ) {
            val thumbRadius = space.s4
            val usableWidth = (maxWidth - thumbRadius * 2).coerceAtLeast(0.dp)
            val maxOffset = (maxWidth - HanaMinTouchTargetSize).coerceAtLeast(0.dp)
            val startOffset = (thumbRadius + usableWidth * startF - HanaMinTouchTargetSize / 2).coerceIn(0.dp, maxOffset)
            val endOffset = (thumbRadius + usableWidth * endF - HanaMinTouchTargetSize / 2).coerceIn(0.dp, maxOffset)

            Canvas(modifier = Modifier.matchParentSize()) {
                val centerY = size.height / 2f
                val trackH = space.s2.toPx()
                val thumbR = space.s4.toPx()
                val startX = startF * (size.width - thumbR * 2) + thumbR
                val endX = endF * (size.width - thumbR * 2) + thumbR
                drawLine(
                    color = colors.surfaceTertiary,
                    start = Offset(thumbR, centerY),
                    end = Offset(size.width - thumbR, centerY),
                    strokeWidth = trackH,
                    cap = StrokeCap.Round,
                )
                drawLine(
                    color = colors.accent,
                    start = Offset(startX, centerY),
                    end = Offset(endX, centerY),
                    strokeWidth = trackH,
                    cap = StrokeCap.Round,
                )
                drawCircle(color = colors.accent, radius = thumbR, center = Offset(startX, centerY))
                drawCircle(color = colors.surface, radius = thumbR * 0.5f, center = Offset(startX, centerY))
                drawCircle(color = colors.accent, radius = thumbR, center = Offset(endX, centerY))
                drawCircle(color = colors.surface, radius = thumbR * 0.5f, center = Offset(endX, centerY))
            }

            Box(
                modifier = Modifier
                    .offset(x = startOffset)
                    .size(HanaMinTouchTargetSize)
                    .semantics {
                        contentDescription = "$baseLabel ${strings.minimum}"
                        stateDescription = formatSliderValue(values.start, step)
                        progressBarRangeInfo = ProgressBarRangeInfo(
                            current = values.start.coerceIn(safeRange.start, safeRange.endInclusive),
                            range = safeRange,
                            steps = stepsCount,
                        )
                        if (!enabled) {
                            disabled()
                        }
                        setProgress { target ->
                            if (!enabled) return@setProgress false
                            val updated = updateSliderRange(HSliderThumb.Start, target, currentValues, currentValueRange, currentStep)
                            if (updated == currentValues) {
                                false
                            } else {
                                currentOnValuesChange(updated)
                                true
                            }
                        }
                    },
            )

            Box(
                modifier = Modifier
                    .offset(x = endOffset)
                    .size(HanaMinTouchTargetSize)
                    .semantics {
                        contentDescription = "$baseLabel ${strings.maximum}"
                        stateDescription = formatSliderValue(values.endInclusive, step)
                        progressBarRangeInfo = ProgressBarRangeInfo(
                            current = values.endInclusive.coerceIn(safeRange.start, safeRange.endInclusive),
                            range = safeRange,
                            steps = stepsCount,
                        )
                        if (!enabled) {
                            disabled()
                        }
                        setProgress { target ->
                            if (!enabled) return@setProgress false
                            val updated = updateSliderRange(HSliderThumb.End, target, currentValues, currentValueRange, currentStep)
                            if (updated == currentValues) {
                                false
                            } else {
                                currentOnValuesChange(updated)
                                true
                            }
                        }
                    },
            )
        }
    }
}

@Immutable
data class HSegmentItem(
    val value: String,
    val label: String,
    val icon: HIconName? = null,
    val enabled: Boolean = true,
)

@Composable
fun HSegmentedControl(
    items: List<HSegmentItem>,
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    size: HanaControlSize = HanaTheme.defaultControlSize,
    enabled: Boolean = true,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val containerShape = RoundedCornerShape(size.cornerRadius)
    val itemShape = RoundedCornerShape((size.cornerRadius - space.s1).coerceAtLeast(HanaTheme.radius.xs))

    Row(
        modifier = modifier
            .fillMaxWidth()
            .height(size.height)
            .alpha(if (enabled) 1f else 0.5f)
            .clip(containerShape)
            .background(colors.surfaceSecondary)
            .selectableGroup()
            .padding(space.s1),
        horizontalArrangement = Arrangement.spacedBy(space.s1),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        items.forEach { item ->
            val selected = item.value == value
            Row(
                modifier = Modifier
                    .weight(1f)
                    .height(size.height - space.s2)
                    .then(if (selected) Modifier.hanaShadow(HanaTheme.shadow.sm, size.cornerRadius) else Modifier)
                    .clip(itemShape)
                    .background(if (selected) colors.surface else Color.Transparent)
                    .selectable(
                        selected = selected,
                        enabled = enabled && item.enabled,
                        role = Role.RadioButton,
                    ) {
                        onValueChange(item.value)
                    },
                horizontalArrangement = Arrangement.spacedBy(space.s2, Alignment.CenterHorizontally),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                if (item.icon != null) {
                    HIcon(
                        name = item.icon,
                        size = size.iconSize,
                        tint = if (selected) colors.textPrimary else colors.textSecondary,
                    )
                }
                HText(
                    text = item.label,
                    variant = HTextVariant.Label,
                    tone = if (selected) HTextTone.Primary else HTextTone.Secondary,
                    fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Medium,
                    maxLines = 1,
                )
            }
        }
    }
}

enum class HChipVariant {
    Filter,
    Input,
    Assist,
}

@Composable
fun HChip(
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    selected: Boolean = false,
    variant: HChipVariant = HChipVariant.Filter,
    icon: HIconName? = null,
    enabled: Boolean = true,
    onRemove: (() -> Unit)? = null,
    onLongPress: (() -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val shape = RoundedCornerShape(radius.full)
    val bg = if (selected) colors.accentSubtle else colors.surface
    val fg = if (selected) colors.accentSubtleText else colors.textPrimary
    val stroke = if (selected) colors.accent else colors.borderControl

    Row(
        modifier = modifier
            .height(HanaTheme.size.controlSm)
            .alpha(if (enabled) 1f else 0.45f)
            .clip(shape)
            .background(bg)
            .border(border.thin, stroke, shape)
            .hanaClickable(enabled = enabled, role = Role.Button, onLongPress = onLongPress, onClick = onClick)
            .padding(horizontal = space.s5),
        horizontalArrangement = Arrangement.spacedBy(space.s2),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (selected && variant == HChipVariant.Filter && icon == null) {
            HIcon(name = HIconName.Check, size = HanaTheme.size.iconSm, tint = fg)
        } else if (icon != null) {
            HIcon(name = icon, size = HanaTheme.size.iconSm, tint = fg)
        }
        HText(text = label, variant = HTextVariant.Callout, color = fg, fontWeight = FontWeight.Medium)
        if (variant == HChipVariant.Input && onRemove != null) {
            Box(
                modifier = Modifier
                    .clip(CircleShape)
                    .hanaClickable(enabled = enabled, role = Role.Button, onClick = onRemove)
                    .padding(space.s1),
            ) {
                HIcon(name = HIconName.Close, size = space.s5, tint = fg, contentDescription = "Remove $label")
            }
        }
    }
}

@Immutable
data class HChipGroupItem(
    val value: String,
    val label: String,
    val icon: HIconName? = null,
    val enabled: Boolean = true,
)

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun HChipGroup(
    items: List<HChipGroupItem>,
    value: Set<String>,
    onValueChange: (Set<String>) -> Unit,
    modifier: Modifier = Modifier,
    multiple: Boolean = true,
    variant: HChipVariant = HChipVariant.Filter,
    enabled: Boolean = true,
) {
    val space = HanaTheme.space
    FlowRow(
        modifier = modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(space.s3),
        verticalArrangement = Arrangement.spacedBy(space.s3),
    ) {
        items.forEach { item ->
            val selected = item.value in value
            HChip(
                label = item.label,
                selected = selected,
                variant = variant,
                icon = item.icon,
                enabled = enabled && item.enabled,
                onClick = {
                    onValueChange(toggleGroupSelection(value, item.value, multiple = multiple, allowEmpty = true))
                },
                onRemove = if (variant == HChipVariant.Input) {
                    { onValueChange(value - item.value) }
                } else {
                    null
                },
            )
        }
    }
}
