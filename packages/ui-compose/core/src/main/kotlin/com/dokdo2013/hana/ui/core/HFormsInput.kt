package com.dokdo2013.hana.ui.core

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.VisualTransformation
import com.dokdo2013.hana.ui.icons.HIcon
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme
import kotlin.math.roundToInt

@Composable
fun HField(
    modifier: Modifier = Modifier,
    label: String? = null,
    description: String? = null,
    error: String? = null,
    required: Boolean = false,
    trailing: (@Composable () -> Unit)? = null,
    content: @Composable () -> Unit,
) {
    val space = HanaTheme.space
    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(space.s2),
    ) {
        if (!label.isNullOrBlank() || trailing != null) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                if (!label.isNullOrBlank()) {
                    Row(horizontalArrangement = Arrangement.spacedBy(space.s1)) {
                        HText(text = label, variant = HTextVariant.Label)
                        if (required) {
                            HText(text = "*", variant = HTextVariant.Label, tone = HTextTone.Danger)
                        }
                    }
                }
                trailing?.invoke()
            }
        }
        content()
        if (!error.isNullOrBlank()) {
            HText(text = error, variant = HTextVariant.Caption, tone = HTextTone.Danger)
        } else if (!description.isNullOrBlank()) {
            HText(text = description, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
        }
    }
}

@Composable
fun HFieldset(
    legend: String,
    modifier: Modifier = Modifier,
    description: String? = null,
    content: @Composable () -> Unit,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val shape = RoundedCornerShape(radius.md)

    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surface)
            .border(border.thin, colors.border, shape)
            .padding(space.s6),
        verticalArrangement = Arrangement.spacedBy(space.s4),
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(space.s1)) {
            HText(text = legend, variant = HTextVariant.Headline)
            if (!description.isNullOrBlank()) {
                HText(text = description, variant = HTextVariant.Callout, tone = HTextTone.Secondary)
            }
        }
        content()
    }
}

@Composable
fun HTextField(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    placeholder: String? = null,
    description: String? = null,
    error: String? = null,
    required: Boolean = false,
    enabled: Boolean = true,
    readOnly: Boolean = false,
    size: HanaControlSize = HanaTheme.defaultControlSize,
    leading: (@Composable () -> Unit)? = null,
    trailing: (@Composable () -> Unit)? = null,
    visualTransformation: VisualTransformation = VisualTransformation.None,
    keyboardOptions: KeyboardOptions = KeyboardOptions.Default,
    keyboardActions: KeyboardActions = KeyboardActions.Default,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val border = HanaTheme.border
    var focused by remember { mutableStateOf(false) }
    val shape = RoundedCornerShape(size.cornerRadius)
    val strokeColor = when {
        !error.isNullOrBlank() -> colors.danger
        focused -> colors.focusRing
        else -> colors.borderControl
    }
    val strokeWidth = if (focused) border.thick else border.thin
    val textStyle = size.textStyle(HanaTheme.typography).copy(color = colors.textPrimary)

    HField(
        modifier = modifier,
        label = label,
        description = description,
        error = error,
        required = required,
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(size.height)
                .alpha(if (enabled) 1f else 0.5f)
                .clip(shape)
                .background(if (enabled) colors.surface else colors.surfaceSecondary)
                .border(strokeWidth, strokeColor, shape)
                .padding(horizontal = size.horizontalPadding),
            horizontalArrangement = Arrangement.spacedBy(space.s3),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            leading?.invoke()
            Box(modifier = Modifier.weight(1f), contentAlignment = Alignment.CenterStart) {
                BasicTextField(
                    value = value,
                    onValueChange = onValueChange,
                    enabled = enabled,
                    readOnly = readOnly,
                    singleLine = true,
                    textStyle = textStyle,
                    cursorBrush = SolidColor(colors.accent),
                    visualTransformation = visualTransformation,
                    keyboardOptions = keyboardOptions,
                    keyboardActions = keyboardActions,
                    modifier = Modifier
                        .fillMaxWidth()
                        .onFocusChanged { focused = it.isFocused },
                    decorationBox = { inner ->
                        if (value.isEmpty() && !placeholder.isNullOrBlank()) {
                            HText(
                                text = placeholder,
                                variant = when (size) {
                                    HanaControlSize.Xs -> HTextVariant.Caption
                                    HanaControlSize.Sm -> HTextVariant.Callout
                                    HanaControlSize.Md -> HTextVariant.Body
                                    HanaControlSize.Lg -> HTextVariant.BodyLg
                                },
                                color = colors.textPlaceholder,
                                maxLines = 1,
                            )
                        }
                        inner()
                    },
                )
            }
            trailing?.invoke()
        }
    }
}

@Composable
fun HTextarea(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    placeholder: String? = null,
    description: String? = null,
    error: String? = null,
    required: Boolean = false,
    enabled: Boolean = true,
    readOnly: Boolean = false,
    minLines: Int = 3,
    maxLines: Int = 8,
    maxLength: Int? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    var focused by remember { mutableStateOf(false) }
    val shape = RoundedCornerShape(radius.md)
    val strokeColor = when {
        !error.isNullOrBlank() -> colors.danger
        focused -> colors.focusRing
        else -> colors.borderControl
    }
    val strokeWidth = if (focused) border.thick else border.thin
    val textStyle = HanaTheme.typography.body.copy(color = colors.textPrimary)

    HField(
        modifier = modifier,
        label = label,
        description = description,
        error = error,
        required = required,
        trailing = maxLength?.let { cap ->
            {
                HText(
                    text = "${value.length}/$cap",
                    variant = HTextVariant.Caption,
                    tone = if (value.length > cap) HTextTone.Danger else HTextTone.Tertiary,
                    tabularNums = true,
                )
            }
        },
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .defaultMinSize(minHeight = space.s12 + space.s8)
                .alpha(if (enabled) 1f else 0.5f)
                .clip(shape)
                .background(if (enabled) colors.surface else colors.surfaceSecondary)
                .border(strokeWidth, strokeColor, shape)
                .padding(space.s5),
        ) {
            BasicTextField(
                value = value,
                onValueChange = { next ->
                    if (maxLength == null || next.length <= maxLength) {
                        onValueChange(next)
                    }
                },
                enabled = enabled,
                readOnly = readOnly,
                minLines = minLines,
                maxLines = maxLines,
                textStyle = textStyle,
                cursorBrush = SolidColor(colors.accent),
                modifier = Modifier
                    .fillMaxWidth()
                    .onFocusChanged { focused = it.isFocused },
                decorationBox = { inner ->
                    if (value.isEmpty() && !placeholder.isNullOrBlank()) {
                        HText(
                            text = placeholder,
                            variant = HTextVariant.Body,
                            color = colors.textPlaceholder,
                        )
                    }
                    inner()
                },
            )
        }
    }
}

@Composable
fun HSearchField(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    placeholder: String = "Search",
    size: HanaControlSize = HanaTheme.defaultControlSize,
    enabled: Boolean = true,
    loading: Boolean = false,
    onSearch: ((String) -> Unit)? = null,
) {
    val colors = HanaTheme.color
    HTextField(
        value = value,
        onValueChange = onValueChange,
        modifier = modifier,
        placeholder = placeholder,
        size = size,
        enabled = enabled,
        leading = {
            if (loading) {
                HSpinner(size = HSpinnerSize.Xs, color = colors.iconSecondary)
            } else {
                HIcon(name = HIconName.Search, size = size.iconSize, tint = colors.iconSecondary)
            }
        },
        trailing = if (value.isNotEmpty() && enabled) {
            {
                HIconButton(
                    icon = HIconName.Close,
                    contentDescription = "Clear search",
                    onClick = { onValueChange("") },
                    variant = HButtonVariant.Ghost,
                    size = HanaControlSize.Xs,
                )
            }
        } else {
            null
        },
        keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
        keyboardActions = KeyboardActions(onSearch = { onSearch?.invoke(value) }),
    )
}

/** Pure clamp + step arithmetic for [HNumberField]. */
fun stepNumberValue(
    current: Double,
    deltaSteps: Int,
    step: Double = 1.0,
    min: Double? = null,
    max: Double? = null,
): Double {
    val next = current + deltaSteps * step
    val clampedMin = if (min != null) next.coerceAtLeast(min) else next
    return if (max != null) clampedMin.coerceAtMost(max) else clampedMin
}

@Composable
fun HNumberField(
    value: Double,
    onValueChange: (Double) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    description: String? = null,
    error: String? = null,
    min: Double? = null,
    max: Double? = null,
    step: Double = 1.0,
    enabled: Boolean = true,
    size: HanaControlSize = HanaTheme.defaultControlSize,
    formatValue: (Double) -> String = { v ->
        if (v == v.roundToInt().toDouble()) v.roundToInt().toString() else v.toString()
    },
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val border = HanaTheme.border
    val shape = RoundedCornerShape(size.cornerRadius)
    val canDecrement = enabled && (min == null || value > min)
    val canIncrement = enabled && (max == null || value < max)

    HField(
        modifier = modifier,
        label = label,
        description = description,
        error = error,
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(size.height)
                .alpha(if (enabled) 1f else 0.5f)
                .clip(shape)
                .background(colors.surface)
                .border(border.thin, if (!error.isNullOrBlank()) colors.danger else colors.borderControl, shape)
                .padding(horizontal = space.s2),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(space.s2),
        ) {
            HIconButton(
                icon = HIconName.Remove,
                contentDescription = "Decrement",
                onClick = { onValueChange(stepNumberValue(value, -1, step, min, max)) },
                enabled = canDecrement,
                variant = HButtonVariant.Ghost,
                size = HanaControlSize.Xs,
            )
            Box(modifier = Modifier.weight(1f), contentAlignment = Alignment.Center) {
                BasicTextField(
                    value = formatValue(value),
                    onValueChange = { raw ->
                        raw.toDoubleOrNull()?.let { parsed ->
                            val c1 = if (min != null) parsed.coerceAtLeast(min) else parsed
                            val c2 = if (max != null) c1.coerceAtMost(max) else c1
                            onValueChange(c2)
                        }
                    },
                    enabled = enabled,
                    singleLine = true,
                    textStyle = size.textStyle(HanaTheme.typography).copy(
                        color = colors.textPrimary,
                        fontFeatureSettings = "tnum",
                    ),
                    cursorBrush = SolidColor(colors.accent),
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal),
                )
            }
            HIconButton(
                icon = HIconName.Add,
                contentDescription = "Increment",
                onClick = { onValueChange(stepNumberValue(value, 1, step, min, max)) },
                enabled = canIncrement,
                variant = HButtonVariant.Ghost,
                size = HanaControlSize.Xs,
            )
        }
    }
}

/** Pure tag normalization & dedup helper for [HTagInput]. */
fun addTagValue(tags: List<String>, raw: String, maxTags: Int? = null): List<String> {
    val cleaned = raw.trim()
    if (cleaned.isEmpty()) return tags
    if (cleaned in tags) return tags
    if (maxTags != null && tags.size >= maxTags) return tags
    return tags + cleaned
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun HTagInput(
    value: List<String>,
    onValueChange: (List<String>) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    placeholder: String = "Add tag",
    description: String? = null,
    error: String? = null,
    maxTags: Int? = null,
    enabled: Boolean = true,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    var draft by remember { mutableStateOf("") }
    var focused by remember { mutableStateOf(false) }
    val shape = RoundedCornerShape(radius.md)

    fun commitDraft() {
        val next = addTagValue(value, draft, maxTags)
        if (next != value) onValueChange(next)
        draft = ""
    }

    HField(
        modifier = modifier,
        label = label,
        description = description,
        error = error,
    ) {
        FlowRow(
            modifier = Modifier
                .fillMaxWidth()
                .defaultMinSize(minHeight = HanaTheme.size.controlMd)
                .alpha(if (enabled) 1f else 0.5f)
                .clip(shape)
                .background(colors.surface)
                .border(
                    width = if (focused) border.thick else border.thin,
                    color = when {
                        !error.isNullOrBlank() -> colors.danger
                        focused -> colors.focusRing
                        else -> colors.borderControl
                    },
                    shape = shape,
                )
                .padding(horizontal = space.s4, vertical = space.s3),
            horizontalArrangement = Arrangement.spacedBy(space.s2),
            verticalArrangement = Arrangement.spacedBy(space.s2),
        ) {
            value.forEach { tag ->
                HTag(
                    label = tag,
                    onRemove = if (enabled) {
                        { onValueChange(value - tag) }
                    } else {
                        null
                    },
                )
            }
            if (enabled && (maxTags == null || value.size < maxTags)) {
                BasicTextField(
                    value = draft,
                    onValueChange = { next ->
                        if (next.endsWith(",") || next.endsWith("\n")) {
                            val token = next.dropLast(1)
                            val updated = addTagValue(value, token, maxTags)
                            if (updated != value) onValueChange(updated)
                            draft = ""
                        } else {
                            draft = next
                        }
                    },
                    singleLine = true,
                    textStyle = HanaTheme.typography.body.copy(color = colors.textPrimary),
                    cursorBrush = SolidColor(colors.accent),
                    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Done),
                    keyboardActions = KeyboardActions(onDone = { commitDraft() }),
                    modifier = Modifier
                        .widthIn(min = space.s12)
                        .padding(vertical = space.s2)
                        .onFocusChanged { focused = it.isFocused },
                    decorationBox = { inner ->
                        if (draft.isEmpty()) {
                            HText(
                                text = placeholder,
                                variant = HTextVariant.Body,
                                color = colors.textPlaceholder,
                            )
                        }
                        inner()
                    },
                )
            }
        }
    }
}
