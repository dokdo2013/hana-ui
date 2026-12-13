package com.dokdo2013.hana.ui.core

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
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
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.window.Popup
import androidx.compose.ui.window.PopupProperties
import com.dokdo2013.hana.ui.icons.HIcon
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme
import com.dokdo2013.hana.ui.tokens.hanaShadow

@Immutable
data class HSelectOption(
    val value: String,
    val label: String,
    val description: String? = null,
    val group: String? = null,
    val icon: HIconName? = null,
    val enabled: Boolean = true,
)

/** Pure case-insensitive filter helper for [HCombobox] and [HAutocomplete]. */
fun filterSelectOptions(options: List<HSelectOption>, query: String): List<HSelectOption> {
    val q = query.trim()
    if (q.isEmpty()) return options
    return options.filter { opt ->
        opt.label.contains(q, ignoreCase = true) ||
            (opt.description?.contains(q, ignoreCase = true) == true) ||
            (opt.group?.contains(q, ignoreCase = true) == true)
    }
}

@Composable
fun HSelect(
    options: List<HSelectOption>,
    value: String?,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    placeholder: String = LocalHanaStrings.current.select,
    description: String? = null,
    error: String? = null,
    enabled: Boolean = true,
    size: HanaControlSize = HanaTheme.defaultControlSize,
    open: Boolean? = null,
    onOpenChange: ((Boolean) -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    var internalOpen by remember { mutableStateOf(false) }
    val isOpen = open ?: internalOpen
    val setOpen: (Boolean) -> Unit = { next ->
        internalOpen = next
        onOpenChange?.invoke(next)
    }
    val selectedOption = options.firstOrNull { it.value == value }
    val shape = RoundedCornerShape(size.cornerRadius)

    HField(
        modifier = modifier,
        label = label,
        description = description,
        error = error,
    ) {
        Box(modifier = Modifier.fillMaxWidth()) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(size.height)
                    .alpha(if (enabled) 1f else 0.5f)
                    .clip(shape)
                    .background(if (enabled) colors.surface else colors.surfaceSecondary)
                    .border(
                        width = if (isOpen) border.thick else border.thin,
                        color = when {
                            !error.isNullOrBlank() -> colors.danger
                            isOpen -> colors.focusRing
                            else -> colors.borderControl
                        },
                        shape = shape,
                    )
                    .hanaClickable(enabled = enabled, role = Role.DropdownList) { setOpen(!isOpen) }
                    .padding(horizontal = size.horizontalPadding),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                HText(
                    text = selectedOption?.label ?: placeholder,
                    variant = HTextVariant.Body,
                    color = if (selectedOption != null) colors.textPrimary else colors.textPlaceholder,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier.weight(1f),
                )
                HIcon(
                    name = if (isOpen) HIconName.ChevronUp else HIconName.ChevronDown,
                    size = size.iconSize,
                    tint = colors.iconSecondary,
                )
            }

            if (isOpen) {
                Popup(
                    alignment = Alignment.TopStart,
                    onDismissRequest = { setOpen(false) },
                    properties = PopupProperties(focusable = true),
                ) {
                    val popupShape = RoundedCornerShape(radius.md)
                    Column(
                        modifier = Modifier
                            .padding(top = size.height + space.s2)
                            .fillMaxWidth()
                            .heightIn(max = space.s12 * 4)
                            .hanaShadow(HanaTheme.shadow.md, radius.md)
                            .clip(popupShape)
                            .background(colors.surfaceOverlay)
                            .border(border.thin, hanaOverlayBorderColor(), popupShape)
                            .verticalScroll(rememberScrollState())
                            .padding(space.s2),
                        verticalArrangement = Arrangement.spacedBy(space.s1),
                    ) {
                        options.forEach { opt ->
                            val isSelected = opt.value == value
                            OptionRow(
                                option = opt,
                                selected = isSelected,
                                onClick = {
                                    onValueChange(opt.value)
                                    setOpen(false)
                                },
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun OptionRow(
    option: HSelectOption,
    selected: Boolean,
    onClick: () -> Unit,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val shape = RoundedCornerShape(radius.sm)
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .alpha(if (option.enabled) 1f else 0.45f)
            .clip(shape)
            .background(if (selected) colors.accentSubtle else Color.Transparent)
            .hanaClickable(enabled = option.enabled, onClick = onClick)
            .padding(horizontal = space.s4, vertical = space.s3),
        horizontalArrangement = Arrangement.spacedBy(space.s3),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (option.icon != null) {
            HIcon(name = option.icon, size = HanaTheme.size.iconSm, tint = colors.iconSecondary)
        }
        Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(space.s1)) {
            HText(
                text = option.label,
                variant = HTextVariant.Body,
                color = if (selected) colors.accentSubtleText else colors.textPrimary,
            )
            if (!option.description.isNullOrBlank()) {
                HText(text = option.description, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
            }
        }
        if (selected) {
            HIcon(name = HIconName.Check, size = HanaTheme.size.iconSm, tint = colors.accentSubtleText)
        }
    }
}

/** Single-select searchable [HCombobox]. */
@Composable
fun HCombobox(
    options: List<HSelectOption>,
    value: String?,
    onValueChange: (String?) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    placeholder: String = LocalHanaStrings.current.searchOrSelect,
    emptyText: String = LocalHanaStrings.current.noMatches,
    description: String? = null,
    error: String? = null,
    enabled: Boolean = true,
    size: HanaControlSize = HanaTheme.defaultControlSize,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    var query by remember { mutableStateOf("") }
    var open by remember { mutableStateOf(false) }
    val filtered = remember(options, query) { filterSelectOptions(options, query) }
    val selectedOption = options.firstOrNull { it.value == value }

    HField(
        modifier = modifier,
        label = label,
        description = description,
        error = error,
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(space.s2)) {
            HSearchField(
                value = if (open) query else (selectedOption?.label ?: query),
                onValueChange = { next ->
                    query = next
                    open = true
                    if (next.isEmpty()) onValueChange(null)
                },
                placeholder = placeholder,
                size = size,
                enabled = enabled,
            )
            if (open) {
                val popupShape = RoundedCornerShape(radius.md)
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .heightIn(max = space.s12 * 4)
                        .hanaShadow(HanaTheme.shadow.md, radius.md)
                        .clip(popupShape)
                        .background(colors.surfaceOverlay)
                        .border(border.thin, hanaOverlayBorderColor(), popupShape)
                        .verticalScroll(rememberScrollState())
                        .padding(space.s2),
                    verticalArrangement = Arrangement.spacedBy(space.s1),
                ) {
                    if (filtered.isEmpty()) {
                        Box(modifier = Modifier.fillMaxWidth().padding(space.s5), contentAlignment = Alignment.Center) {
                            HText(text = emptyText, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
                        }
                    } else {
                        filtered.forEach { opt ->
                            OptionRow(
                                option = opt,
                                selected = opt.value == value,
                                onClick = {
                                    onValueChange(opt.value)
                                    query = opt.label
                                    open = false
                                },
                            )
                        }
                    }
                }
            }
        }
    }
}

/** Multi-select searchable [HCombobox]. */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun HCombobox(
    options: List<HSelectOption>,
    values: Set<String>,
    onValuesChange: (Set<String>) -> Unit,
    modifier: Modifier = Modifier,
    label: String? = null,
    placeholder: String = LocalHanaStrings.current.searchOptions,
    emptyText: String = LocalHanaStrings.current.noMatches,
    description: String? = null,
    error: String? = null,
    enabled: Boolean = true,
    size: HanaControlSize = HanaTheme.defaultControlSize,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    var query by remember { mutableStateOf("") }
    var open by remember { mutableStateOf(false) }
    val filtered = remember(options, query) { filterSelectOptions(options, query) }
    val selectedOpts = options.filter { it.value in values }

    HField(
        modifier = modifier,
        label = label,
        description = description,
        error = error,
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(space.s2)) {
            if (selectedOpts.isNotEmpty()) {
                FlowRow(
                    horizontalArrangement = Arrangement.spacedBy(space.s2),
                    verticalArrangement = Arrangement.spacedBy(space.s2),
                ) {
                    selectedOpts.forEach { opt ->
                        HTag(
                            label = opt.label,
                            onRemove = if (enabled) {
                                { onValuesChange(values - opt.value) }
                            } else {
                                null
                            },
                        )
                    }
                }
            }
            HSearchField(
                value = query,
                onValueChange = { next ->
                    query = next
                    open = true
                },
                placeholder = placeholder,
                size = size,
                enabled = enabled,
            )
            if (open) {
                val popupShape = RoundedCornerShape(radius.md)
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .heightIn(max = space.s12 * 4)
                        .hanaShadow(HanaTheme.shadow.md, radius.md)
                        .clip(popupShape)
                        .background(colors.surfaceOverlay)
                        .border(border.thin, hanaOverlayBorderColor(), popupShape)
                        .verticalScroll(rememberScrollState())
                        .padding(space.s2),
                    verticalArrangement = Arrangement.spacedBy(space.s1),
                ) {
                    if (filtered.isEmpty()) {
                        Box(modifier = Modifier.fillMaxWidth().padding(space.s5), contentAlignment = Alignment.Center) {
                            HText(text = emptyText, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
                        }
                    } else {
                        filtered.forEach { opt ->
                            val isSelected = opt.value in values
                            OptionRow(
                                option = opt,
                                selected = isSelected,
                                onClick = {
                                    onValuesChange(if (isSelected) values - opt.value else values + opt.value)
                                },
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun HAutocomplete(
    value: String,
    onValueChange: (String) -> Unit,
    suggestions: List<HSelectOption>,
    modifier: Modifier = Modifier,
    onSelect: ((HSelectOption) -> Unit)? = null,
    label: String? = null,
    placeholder: String? = null,
    description: String? = null,
    error: String? = null,
    enabled: Boolean = true,
    size: HanaControlSize = HanaTheme.defaultControlSize,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    var showMenu by remember { mutableStateOf(false) }
    val filtered = remember(suggestions, value) { filterSelectOptions(suggestions, value) }

    Column(modifier = modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(space.s2)) {
        HTextField(
            value = value,
            onValueChange = { next ->
                onValueChange(next)
                showMenu = next.isNotBlank()
            },
            label = label,
            placeholder = placeholder,
            description = description,
            error = error,
            enabled = enabled,
            size = size,
        )
        if (showMenu && filtered.isNotEmpty()) {
            val popupShape = RoundedCornerShape(radius.md)
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(max = space.s12 * 3)
                    .hanaShadow(HanaTheme.shadow.md, radius.md)
                    .clip(popupShape)
                    .background(colors.surfaceOverlay)
                    .border(border.thin, hanaOverlayBorderColor(), popupShape)
                    .verticalScroll(rememberScrollState())
                    .padding(space.s2),
                verticalArrangement = Arrangement.spacedBy(space.s1),
            ) {
                filtered.forEach { opt ->
                    OptionRow(
                        option = opt,
                        selected = opt.label.equals(value, ignoreCase = true),
                        onClick = {
                            onValueChange(opt.label)
                            onSelect?.invoke(opt)
                            showMenu = false
                        },
                    )
                }
            }
        }
    }
}
