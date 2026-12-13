package com.dokdo2013.hana.ui.core

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.DatePicker
import androidx.compose.material3.DatePickerColors
import androidx.compose.material3.DatePickerDefaults
import androidx.compose.material3.DatePickerDialog
import androidx.compose.material3.DatePickerState
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.TimePicker
import androidx.compose.material3.TimePickerColors
import androidx.compose.material3.TimePickerDefaults
import androidx.compose.material3.TimePickerState
import androidx.compose.material3.rememberDatePickerState
import androidx.compose.material3.rememberTimePickerState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.autofill.ContentType
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.semantics.contentType
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.semantics.stateDescription
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun hanaDatePickerColors(): DatePickerColors {
    val colors = HanaTheme.color
    return DatePickerDefaults.colors(
        containerColor = colors.surfaceOverlay,
        titleContentColor = colors.textSecondary,
        headlineContentColor = colors.textPrimary,
        weekdayContentColor = colors.textTertiary,
        subheadContentColor = colors.textSecondary,
        navigationContentColor = colors.textPrimary,
        yearContentColor = colors.textPrimary,
        disabledYearContentColor = colors.textDisabled,
        currentYearContentColor = colors.accentText,
        selectedYearContentColor = colors.textOnAccent,
        selectedYearContainerColor = colors.accent,
        dayContentColor = colors.textPrimary,
        disabledDayContentColor = colors.textDisabled,
        selectedDayContentColor = colors.textOnAccent,
        selectedDayContainerColor = colors.accent,
        todayContentColor = colors.accentText,
        todayDateBorderColor = colors.accent,
        dayInSelectionRangeContainerColor = colors.accentSubtle,
        dayInSelectionRangeContentColor = colors.accentSubtleText,
        dividerColor = colors.border,
    )
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun hanaTimePickerColors(): TimePickerColors {
    val colors = HanaTheme.color
    return TimePickerDefaults.colors(
        clockDialColor = colors.surfaceSecondary,
        clockDialSelectedContentColor = colors.textOnAccent,
        clockDialUnselectedContentColor = colors.textPrimary,
        selectorColor = colors.accent,
        containerColor = colors.surfaceOverlay,
        periodSelectorBorderColor = colors.borderStrong,
        periodSelectorSelectedContainerColor = colors.accentSubtle,
        periodSelectorUnselectedContainerColor = colors.surface,
        periodSelectorSelectedContentColor = colors.accentSubtleText,
        periodSelectorUnselectedContentColor = colors.textSecondary,
        timeSelectorSelectedContainerColor = colors.accentSubtle,
        timeSelectorUnselectedContainerColor = colors.surfaceSecondary,
        timeSelectorSelectedContentColor = colors.accentSubtleText,
        timeSelectorUnselectedContentColor = colors.textPrimary,
    )
}

/**
 * Material3 [DatePicker] wrapper styled exclusively with [HanaTheme.color] tokens.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun HDatePicker(
    state: DatePickerState = rememberDatePickerState(),
    modifier: Modifier = Modifier,
    showModeToggle: Boolean = true,
) {
    DatePicker(
        state = state,
        modifier = modifier,
        showModeToggle = showModeToggle,
        colors = hanaDatePickerColors(),
    )
}

/**
 * Material3 [DatePickerDialog] wrapper with Hana tokens and [HButton] confirm/cancel footer.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun HDatePickerDialog(
    open: Boolean,
    onOpenChange: (Boolean) -> Unit,
    onConfirm: (Long?) -> Unit,
    modifier: Modifier = Modifier,
    state: DatePickerState = rememberDatePickerState(),
    confirmLabel: String = LocalHanaStrings.current.confirm,
    cancelLabel: String = LocalHanaStrings.current.cancel,
    showModeToggle: Boolean = true,
) {
    if (!open) return

    val radius = HanaTheme.radius
    val pickerColors = hanaDatePickerColors()

    DatePickerDialog(
        onDismissRequest = { onOpenChange(false) },
        modifier = modifier,
        shape = RoundedCornerShape(radius.xl),
        colors = pickerColors,
        confirmButton = {
            HButton(
                text = confirmLabel,
                onClick = {
                    onConfirm(state.selectedDateMillis)
                    onOpenChange(false)
                },
                variant = HButtonVariant.Primary,
                size = HanaControlSize.Sm,
            )
        },
        dismissButton = {
            HButton(
                text = cancelLabel,
                onClick = { onOpenChange(false) },
                variant = HButtonVariant.Ghost,
                size = HanaControlSize.Sm,
            )
        },
    ) {
        HDatePicker(
            state = state,
            showModeToggle = showModeToggle,
        )
    }
}

/**
 * Material3 [TimePicker] wrapper styled exclusively with [HanaTheme.color] tokens.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun HTimePicker(
    state: TimePickerState = rememberTimePickerState(),
    modifier: Modifier = Modifier,
) {
    TimePicker(
        state = state,
        modifier = modifier,
        colors = hanaTimePickerColors(),
    )
}

/** Pure helper stripping non-digit characters and truncating to [length]. */
fun normalizeOtpInput(raw: String, length: Int): String {
    if (length <= 0) return ""
    return raw.filter { it.isDigit() }.take(length)
}

/**
 * Pure helper returning `true` when [nextCode] has reached [length] and has not already
 * triggered completion for [lastCompleted].
 */
fun shouldFireOtpComplete(
    nextCode: String,
    length: Int,
    lastCompleted: String?,
): Boolean = length > 0 && nextCode.length == length && nextCode != lastCompleted

/**
 * One-time passcode input backed by a single real [BasicTextField] so SMS autofill,
 * full-code paste, and TalkBack semantics work natively while rendering individual slot boxes.
 */
@Composable
fun HOTPInput(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    length: Int = 6,
    enabled: Boolean = true,
    masked: Boolean = false,
    error: String? = null,
    onComplete: ((String) -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val focusManager = LocalFocusManager.current
    var isFocused by remember { mutableStateOf(false) }
    var lastCompleted by remember { mutableStateOf<String?>(null) }

    val safeLength = length.coerceAtLeast(1)
    val sanitized = normalizeOtpInput(value, safeLength)
    val isError = !error.isNullOrBlank()
    val slotShape = RoundedCornerShape(radius.md)

    LaunchedEffect(sanitized, safeLength) {
        if (sanitized.length < safeLength) {
            lastCompleted = null
        }
    }

    Column(
        modifier = modifier.alpha(if (enabled) 1f else 0.45f),
        verticalArrangement = Arrangement.spacedBy(space.s2),
    ) {
        BasicTextField(
            value = sanitized,
            onValueChange = { raw ->
                val next = normalizeOtpInput(raw, safeLength)
                if (next != sanitized) {
                    if (next.length < safeLength) {
                        lastCompleted = null
                    }
                    onValueChange(next)
                    if (shouldFireOtpComplete(next, safeLength, lastCompleted)) {
                        lastCompleted = next
                        onComplete?.invoke(next)
                    }
                }
            },
            enabled = enabled,
            singleLine = true,
            keyboardOptions = KeyboardOptions(
                keyboardType = KeyboardType.NumberPassword,
                imeAction = ImeAction.Done,
            ),
            keyboardActions = KeyboardActions(
                onDone = {
                    if (shouldFireOtpComplete(sanitized, safeLength, lastCompleted)) {
                        lastCompleted = sanitized
                        onComplete?.invoke(sanitized)
                    }
                    focusManager.clearFocus()
                },
            ),
            cursorBrush = SolidColor(Color.Transparent),
            modifier = Modifier
                .fillMaxWidth()
                .onFocusChanged { isFocused = it.isFocused }
                .semantics {
                    contentType = ContentType.SmsOtpCode
                    stateDescription = "${sanitized.length} / $safeLength"
                },
            decorationBox = { innerTextField ->
                val activeIndex = sanitized.length.coerceAtMost(safeLength - 1)
                Box(modifier = Modifier.fillMaxWidth()) {
                    Box(
                        modifier = Modifier
                            .matchParentSize()
                            .alpha(0.01f),
                    ) {
                        innerTextField()
                    }
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(space.s3),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        repeat(safeLength) { index ->
                            val isActiveSlot = isFocused && enabled && index == activeIndex
                            val slotBorderColor = when {
                                isError -> colors.danger
                                isActiveSlot -> colors.focusRing
                                index < sanitized.length -> colors.borderStrong
                                else -> colors.border
                            }
                            val slotBorderWidth = if (isError || isActiveSlot) {
                                border.focusRing
                            } else {
                                border.thin
                            }
                            val slotBg = if (enabled) colors.surface else colors.surfaceSecondary

                            Box(
                                modifier = Modifier
                                    .weight(1f)
                                    .widthIn(min = HanaTheme.size.controlMd)
                                    .height(HanaTheme.size.controlLg)
                                    .clip(slotShape)
                                    .background(slotBg)
                                    .border(slotBorderWidth, slotBorderColor, slotShape),
                                contentAlignment = Alignment.Center,
                            ) {
                                if (index < sanitized.length) {
                                    HText(
                                        text = if (masked) "•" else sanitized[index].toString(),
                                        variant = HTextVariant.Title3,
                                        color = colors.textPrimary,
                                        fontWeight = FontWeight.SemiBold,
                                    )
                                } else if (isActiveSlot) {
                                    Box(
                                        modifier = Modifier
                                            .width(border.focusRing)
                                            .height(space.s6)
                                            .background(colors.focusRing),
                                    )
                                }
                            }
                        }
                    }
                }
            },
        )

        if (isError) {
            HText(
                text = error.orEmpty(),
                variant = HTextVariant.Caption,
                tone = HTextTone.Danger,
            )
        }
    }
}

/**
 * IME-aware horizontal keyboard accessory bar with optional previous/next navigation and Done button.
 */
@Composable
fun HKeyboardAccessoryBar(
    modifier: Modifier = Modifier,
    onPrevious: (() -> Unit)? = null,
    onNext: (() -> Unit)? = null,
    previousEnabled: Boolean = true,
    nextEnabled: Boolean = true,
    doneLabel: String = LocalHanaStrings.current.done,
    onDone: (() -> Unit)? = null,
    leading: (@Composable () -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val strings = LocalHanaStrings.current
    val focusManager = LocalFocusManager.current

    Column(
        modifier = modifier
            .fillMaxWidth()
            .background(colors.surface)
            .imePadding(),
    ) {
        HDivider()
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = space.s4, vertical = space.s2),
            horizontalArrangement = Arrangement.spacedBy(space.s2),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            if (onPrevious != null) {
                HIconButton(
                    icon = HIconName.ChevronUp,
                    contentDescription = strings.previous,
                    onClick = onPrevious,
                    variant = HButtonVariant.Ghost,
                    size = HanaControlSize.Sm,
                    enabled = previousEnabled,
                )
            }
            if (onNext != null) {
                HIconButton(
                    icon = HIconName.ChevronDown,
                    contentDescription = strings.next,
                    onClick = onNext,
                    variant = HButtonVariant.Ghost,
                    size = HanaControlSize.Sm,
                    enabled = nextEnabled,
                )
            }
            if (leading != null) {
                Box(modifier = Modifier.weight(1f)) {
                    leading()
                }
            } else {
                Spacer(modifier = Modifier.weight(1f))
            }
            HButton(
                text = doneLabel,
                onClick = { onDone?.invoke() ?: focusManager.clearFocus() },
                variant = HButtonVariant.Ghost,
                size = HanaControlSize.Sm,
            )
        }
    }
}
