package com.dokdo2013.hana.ui.chat

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.animation.expandVertically
import androidx.compose.animation.shrinkVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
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
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import com.dokdo2013.hana.ui.core.HButton
import com.dokdo2013.hana.ui.core.HButtonVariant
import com.dokdo2013.hana.ui.core.HDivider
import com.dokdo2013.hana.ui.core.HPopover
import com.dokdo2013.hana.ui.core.HSearchField
import com.dokdo2013.hana.ui.core.HSpinner
import com.dokdo2013.hana.ui.core.HSpinnerSize
import com.dokdo2013.hana.ui.core.HStatusDot
import com.dokdo2013.hana.ui.core.HStatusDotState
import com.dokdo2013.hana.ui.core.HTag
import com.dokdo2013.hana.ui.core.HText
import com.dokdo2013.hana.ui.core.HTextTone
import com.dokdo2013.hana.ui.core.HTextVariant
import com.dokdo2013.hana.ui.core.HTone
import com.dokdo2013.hana.ui.core.hanaClickable
import com.dokdo2013.hana.ui.core.rememberReducedMotion
import com.dokdo2013.hana.ui.icons.HIcon
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme

@Immutable
data class HModelOption(
    val id: String,
    val label: String,
    val provider: String,
    val brandSlug: String? = null,
    val badge: String? = null,
    val description: String? = null,
    val enabled: Boolean = true,
)

/**
 * Pure fallback for model provider badges when no brand icon pack is linked.
 *
 * Returns up to two uppercase characters from the provider name so `HModelSelector` can draw a
 * tinted initial badge without depending on `:brand-icons`.
 */
fun modelProviderInitials(provider: String): String {
    val trimmed = provider.trim()
    if (trimmed.isEmpty()) return ""
    val words = trimmed.split(Regex("\\s+")).filter { it.isNotEmpty() }
    return if (words.size == 1) {
        val word = words[0]
        val innerCaps = word.drop(1).filter { it.isUpperCase() }
        if (innerCaps.isNotEmpty()) {
            (word.first() + innerCaps).take(2).uppercase()
        } else {
            word.take(2).uppercase()
        }
    } else {
        "${words.first().first()}${words.last().first()}".uppercase()
    }
}

/** Pure search filter for [HModelSelector]. */
fun filterModelOptions(models: List<HModelOption>, query: String): List<HModelOption> {
    val q = query.trim()
    if (q.isEmpty()) return models
    return models.filter { m ->
        m.label.contains(q, ignoreCase = true) ||
            m.provider.contains(q, ignoreCase = true) ||
            m.id.contains(q, ignoreCase = true) ||
            (m.description?.contains(q, ignoreCase = true) == true)
    }
}

/** Default provider badge used when the host passes no `providerIcon` slot. */
@Composable
private fun DefaultProviderBadge(provider: String) {
    val colors = HanaTheme.color
    val initials = modelProviderInitials(provider)
    Box(
        modifier = Modifier
            .size(HanaTheme.size.iconLg)
            .clip(CircleShape)
            .background(colors.surfaceSecondary),
        contentAlignment = Alignment.Center,
    ) {
        if (initials.isEmpty()) {
            HIcon(name = HIconName.Sparkle, size = HanaTheme.size.iconSm, tint = colors.iconSecondary)
        } else {
            HText(
                text = initials,
                variant = HTextVariant.Caption2,
                tone = HTextTone.Secondary,
                fontWeight = FontWeight.SemiBold,
                maxLines = 1,
            )
        }
    }
}

@Composable
fun HModelSelector(
    models: List<HModelOption>,
    value: String?,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    placeholder: String = "Select model",
    searchPlaceholder: String = "Search models",
    enabled: Boolean = true,
    providerIcon: (@Composable (HModelOption) -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    var open by remember { mutableStateOf(false) }
    var query by remember { mutableStateOf("") }
    val selected = models.firstOrNull { it.id == value }
    val filtered = remember(models, query) { filterModelOptions(models, query) }
    val grouped = remember(filtered) { filtered.groupBy { it.provider } }
    val triggerShape = RoundedCornerShape(radius.full)
    val iconSlot: @Composable (HModelOption) -> Unit = providerIcon ?: { opt ->
        DefaultProviderBadge(opt.provider)
    }

    HPopover(
        open = open,
        onOpenChange = { open = it },
        modifier = modifier,
        anchor = { toggle ->
            Row(
                modifier = Modifier
                    .alpha(if (enabled) 1f else 0.45f)
                    .clip(triggerShape)
                    .background(colors.surfaceSecondary)
                    .border(border.thin, colors.border, triggerShape)
                    .hanaClickable(enabled = enabled, role = Role.DropdownList, onClick = toggle)
                    .padding(horizontal = space.s4, vertical = space.s2),
                horizontalArrangement = Arrangement.spacedBy(space.s2),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                if (selected != null) iconSlot(selected)
                HText(
                    text = selected?.label ?: placeholder,
                    variant = HTextVariant.Callout,
                    fontWeight = FontWeight.Medium,
                    maxLines = 1,
                )
                HIcon(
                    name = if (open) HIconName.ChevronUp else HIconName.ChevronDown,
                    size = HanaTheme.size.iconSm,
                    tint = colors.iconSecondary,
                )
            }
        },
    ) {
        Column(
            modifier = Modifier.heightIn(max = space.s12 * 5),
            verticalArrangement = Arrangement.spacedBy(space.s3),
        ) {
            HSearchField(
                value = query,
                onValueChange = { query = it },
                placeholder = searchPlaceholder,
                size = HanaControlSize.Sm,
            )
            Column(
                modifier = Modifier.verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(space.s4),
            ) {
                grouped.forEach { (provider, items) ->
                    Column(verticalArrangement = Arrangement.spacedBy(space.s1)) {
                        HText(
                            text = provider,
                            variant = HTextVariant.Caption2,
                            tone = HTextTone.Tertiary,
                            modifier = Modifier.padding(horizontal = space.s3),
                        )
                        items.forEach { opt ->
                            val isSelected = opt.id == value
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .alpha(if (opt.enabled) 1f else 0.45f)
                                    .clip(RoundedCornerShape(radius.sm))
                                    .background(if (isSelected) colors.accentSubtle else Color.Transparent)
                                    .hanaClickable(enabled = opt.enabled, role = Role.Button) {
                                        onValueChange(opt.id)
                                        open = false
                                    }
                                    .padding(horizontal = space.s3, vertical = space.s3),
                                horizontalArrangement = Arrangement.spacedBy(space.s3),
                                verticalAlignment = Alignment.CenterVertically,
                            ) {
                                iconSlot(opt)
                                Column(modifier = Modifier.weight(1f)) {
                                    HText(
                                        text = opt.label,
                                        variant = HTextVariant.Callout,
                                        color = if (isSelected) colors.accentSubtleText else colors.textPrimary,
                                        maxLines = 1,
                                        overflow = TextOverflow.Ellipsis,
                                    )
                                    if (!opt.description.isNullOrBlank()) {
                                        HText(
                                            text = opt.description,
                                            variant = HTextVariant.Caption2,
                                            tone = HTextTone.Secondary,
                                            maxLines = 1,
                                            overflow = TextOverflow.Ellipsis,
                                        )
                                    }
                                }
                                if (!opt.badge.isNullOrBlank()) {
                                    HTag(label = opt.badge, tone = HTone.Accent)
                                }
                                if (isSelected) {
                                    HIcon(name = HIconName.Check, size = HanaTheme.size.iconSm, tint = colors.accentSubtleText)
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

enum class HToolStatus {
    Pending,
    Running,
    Done,
    Failed,
    Stopped,
}

@Composable
fun HToolSteps(
    title: String,
    modifier: Modifier = Modifier,
    count: Int? = null,
    running: Boolean = false,
    open: Boolean? = null,
    defaultOpen: Boolean = false,
    onOpenChange: ((Boolean) -> Unit)? = null,
    content: @Composable ColumnScope.() -> Unit,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    var internalOpen by remember { mutableStateOf(defaultOpen) }
    val isOpen = open ?: internalOpen
    val shape = RoundedCornerShape(radius.md)

    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surface)
            .border(border.thin, colors.border, shape),
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .hanaClickable(role = Role.Button) {
                    val next = !isOpen
                    internalOpen = next
                    onOpenChange?.invoke(next)
                }
                .padding(horizontal = space.s5, vertical = space.s4),
            horizontalArrangement = Arrangement.spacedBy(space.s3),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            if (running) {
                HSpinner(size = HSpinnerSize.Xs)
            } else {
                HIcon(name = HIconName.Wrench, size = HanaTheme.size.iconSm, tint = colors.iconSecondary)
            }
            HText(text = title, variant = HTextVariant.Label, modifier = Modifier.weight(1f))
            if (count != null) {
                HText(text = count.toString(), variant = HTextVariant.Caption, tone = HTextTone.Tertiary, tabularNums = true)
            }
            HIcon(
                name = if (isOpen) HIconName.ChevronUp else HIconName.ChevronDown,
                size = HanaTheme.size.iconSm,
                tint = colors.iconSecondary,
            )
        }
        AnimatedVisibility(
            visible = isOpen,
            enter = expandVertically(),
            exit = shrinkVertically(),
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(start = space.s5, end = space.s5, bottom = space.s4),
                verticalArrangement = Arrangement.spacedBy(space.s3),
                content = content,
            )
        }
    }
}

@Composable
fun HToolCall(
    name: String,
    status: HToolStatus,
    modifier: Modifier = Modifier,
    durationLabel: String? = null,
    input: String? = null,
    output: String? = null,
    error: String? = null,
    defaultOpen: Boolean = false,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    var open by remember { mutableStateOf(defaultOpen) }
    val hasDetail = !input.isNullOrBlank() || !output.isNullOrBlank() || !error.isNullOrBlank()
    val dotState = when (status) {
        HToolStatus.Pending -> HStatusDotState.Waiting
        HToolStatus.Running -> HStatusDotState.Running
        HToolStatus.Done -> HStatusDotState.Done
        HToolStatus.Failed -> HStatusDotState.Failed
        HToolStatus.Stopped -> HStatusDotState.Stopped
    }
    val shape = RoundedCornerShape(radius.sm)

    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surfaceSecondary)
            .border(border.thin, if (status == HToolStatus.Failed) colors.danger else colors.border, shape)
            .padding(space.s4),
        verticalArrangement = Arrangement.spacedBy(space.s3),
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .then(if (hasDetail) Modifier.hanaClickable(role = Role.Button) { open = !open } else Modifier),
            horizontalArrangement = Arrangement.spacedBy(space.s3),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            HStatusDot(state = dotState)
            HText(
                text = name,
                variant = HTextVariant.Code,
                modifier = Modifier.weight(1f),
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
            )
            if (!durationLabel.isNullOrBlank()) {
                HText(text = durationLabel, variant = HTextVariant.Caption2, tone = HTextTone.Tertiary, tabularNums = true)
            }
            if (hasDetail) {
                HIcon(
                    name = if (open) HIconName.ChevronUp else HIconName.ChevronDown,
                    size = HanaTheme.size.iconSm,
                    tint = colors.iconSecondary,
                )
            }
        }
        AnimatedVisibility(visible = open && hasDetail) {
            Column(verticalArrangement = Arrangement.spacedBy(space.s3)) {
                if (!input.isNullOrBlank()) {
                    Column(verticalArrangement = Arrangement.spacedBy(space.s1)) {
                        HText(text = "Input", variant = HTextVariant.Caption2, tone = HTextTone.Tertiary)
                        HText(text = input, variant = HTextVariant.Code, tone = HTextTone.Secondary)
                    }
                }
                if (!output.isNullOrBlank()) {
                    Column(verticalArrangement = Arrangement.spacedBy(space.s1)) {
                        HText(text = "Output", variant = HTextVariant.Caption2, tone = HTextTone.Tertiary)
                        HText(text = output, variant = HTextVariant.Code, tone = HTextTone.Secondary)
                    }
                }
                if (!error.isNullOrBlank()) {
                    Column(verticalArrangement = Arrangement.spacedBy(space.s1)) {
                        HText(text = "Error", variant = HTextVariant.Caption2, tone = HTextTone.Danger)
                        HText(text = error, variant = HTextVariant.Code, tone = HTextTone.Danger)
                    }
                }
            }
        }
    }
}

@Composable
fun HReasoning(
    text: String,
    modifier: Modifier = Modifier,
    streaming: Boolean = false,
    durationLabel: String? = null,
    title: String = if (streaming) "Thinking" else "Thought",
    open: Boolean? = null,
    defaultOpen: Boolean = false,
    onOpenChange: ((Boolean) -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    var internalOpen by remember { mutableStateOf(defaultOpen) }
    val isOpen = open ?: internalOpen
    val shape = RoundedCornerShape(radius.md)

    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surfaceSecondary)
            .border(border.thin, colors.border, shape)
            .padding(space.s4),
        verticalArrangement = Arrangement.spacedBy(space.s3),
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .hanaClickable(role = Role.Button) {
                    val next = !isOpen
                    internalOpen = next
                    onOpenChange?.invoke(next)
                },
            horizontalArrangement = Arrangement.spacedBy(space.s3),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            if (streaming) {
                HSpinner(size = HSpinnerSize.Xs, color = colors.textSecondary)
            } else {
                HIcon(name = HIconName.Sparkle, size = HanaTheme.size.iconSm, tint = colors.iconSecondary)
            }
            if (streaming) {
                HShimmer(text = title, modifier = Modifier.weight(1f))
            } else {
                HText(text = title, variant = HTextVariant.Callout, tone = HTextTone.Secondary, modifier = Modifier.weight(1f))
            }
            if (!durationLabel.isNullOrBlank()) {
                HText(text = durationLabel, variant = HTextVariant.Caption2, tone = HTextTone.Tertiary, tabularNums = true)
            }
            HIcon(
                name = if (isOpen) HIconName.ChevronUp else HIconName.ChevronDown,
                size = HanaTheme.size.iconSm,
                tint = colors.iconSecondary,
            )
        }
        AnimatedVisibility(visible = isOpen) {
            HText(text = text, variant = HTextVariant.Callout, tone = HTextTone.Secondary)
        }
    }
}

@Composable
fun HShimmer(
    text: String,
    modifier: Modifier = Modifier,
    variant: HTextVariant = HTextVariant.Callout,
) {
    val reducedMotion = rememberReducedMotion()
    val alpha = if (reducedMotion) {
        0.7f
    } else {
        val transition = rememberInfiniteTransition(label = "HShimmer")
        val anim by transition.animateFloat(
            initialValue = 0.45f,
            targetValue = 1f,
            animationSpec = infiniteRepeatable(tween(900, easing = LinearEasing), RepeatMode.Reverse),
            label = "HShimmerAlpha",
        )
        anim
    }
    HText(
        text = text,
        variant = variant,
        tone = HTextTone.Secondary,
        modifier = modifier.alpha(alpha),
    )
}

@Composable
fun HWorkingLine(
    label: String,
    modifier: Modifier = Modifier,
    active: Boolean = true,
    elapsedLabel: String? = null,
) {
    val space = HanaTheme.space
    Row(
        modifier = modifier,
        horizontalArrangement = Arrangement.spacedBy(space.s3),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (active) {
            HSpinner(size = HSpinnerSize.Xs)
            HShimmer(text = label)
        } else {
            HStatusDot(state = HStatusDotState.Done)
            HText(text = label, variant = HTextVariant.Callout, tone = HTextTone.Secondary)
        }
        if (!elapsedLabel.isNullOrBlank()) {
            HText(text = elapsedLabel, variant = HTextVariant.Caption2, tone = HTextTone.Tertiary, tabularNums = true)
        }
    }
}

@Composable
fun HTypingIndicator(
    modifier: Modifier = Modifier,
    label: String? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val reducedMotion = rememberReducedMotion()
    val phase = if (reducedMotion) {
        0f
    } else {
        val transition = rememberInfiniteTransition(label = "HTyping")
        val anim by transition.animateFloat(
            initialValue = 0f,
            targetValue = 3f,
            animationSpec = infiniteRepeatable(tween(900, easing = LinearEasing), RepeatMode.Restart),
            label = "HTypingPhase",
        )
        anim
    }

    Row(
        modifier = modifier,
        horizontalArrangement = Arrangement.spacedBy(space.s2),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        repeat(3) { idx ->
            val distance = kotlin.math.abs(phase - idx)
            val active = if (reducedMotion) 0.7f else (1f - (distance.coerceAtMost(1f) * 0.55f))
            Box(
                modifier = Modifier
                    .size(space.s3)
                    .graphicsLayer {
                        scaleX = active
                        scaleY = active
                    }
                    .alpha(active)
                    .clip(CircleShape)
                    .background(colors.textTertiary),
            )
        }
        if (!label.isNullOrBlank()) {
            HText(text = label, variant = HTextVariant.Caption, tone = HTextTone.Tertiary)
        }
    }
}

@Immutable
data class HSlashCommand(
    val name: String,
    val description: String? = null,
    val icon: HIconName? = null,
    val aliases: List<String> = emptyList(),
)

/** Pure slash command query matcher for [HSlashMenu]. */
fun filterSlashCommands(commands: List<HSlashCommand>, query: String): List<HSlashCommand> {
    val clean = query.trim().removePrefix("/")
    if (clean.isEmpty()) return commands
    return commands.filter { cmd ->
        cmd.name.contains(clean, ignoreCase = true) ||
            (cmd.description?.contains(clean, ignoreCase = true) == true) ||
            cmd.aliases.any { it.contains(clean, ignoreCase = true) }
    }
}

@Composable
fun HSlashMenu(
    commands: List<HSlashCommand>,
    query: String,
    onSelect: (HSlashCommand) -> Unit,
    modifier: Modifier = Modifier,
    emptyText: String = "No matching commands",
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val filtered = remember(commands, query) { filterSlashCommands(commands, query) }
    val shape = RoundedCornerShape(radius.lg)

    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surfaceOverlay)
            .border(border.thin, colors.border, shape)
            .padding(space.s2),
        verticalArrangement = Arrangement.spacedBy(space.s1),
    ) {
        if (filtered.isEmpty()) {
            Box(modifier = Modifier.fillMaxWidth().padding(space.s5), contentAlignment = Alignment.Center) {
                HText(text = emptyText, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
            }
        } else {
            filtered.forEach { cmd ->
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(radius.sm))
                        .hanaClickable(role = Role.Button) { onSelect(cmd) }
                        .padding(horizontal = space.s4, vertical = space.s3),
                    horizontalArrangement = Arrangement.spacedBy(space.s3),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    if (cmd.icon != null) {
                        HIcon(name = cmd.icon, size = HanaTheme.size.iconSm, tint = colors.iconSecondary)
                    }
                    HText(text = "/${cmd.name}", variant = HTextVariant.Code, fontWeight = FontWeight.Medium)
                    if (!cmd.description.isNullOrBlank()) {
                        HText(
                            text = cmd.description,
                            variant = HTextVariant.Caption,
                            tone = HTextTone.Secondary,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis,
                            modifier = Modifier.weight(1f),
                        )
                    }
                }
            }
        }
    }
}

enum class HConfirmationState {
    Pending,
    Approved,
    Rejected,
    Expired,
}

@Composable
fun HConfirmation(
    title: String,
    state: HConfirmationState,
    onApprove: () -> Unit,
    onReject: () -> Unit,
    modifier: Modifier = Modifier,
    description: String? = null,
    approveLabel: String = "Approve",
    rejectLabel: String = "Reject",
    busy: Boolean = false,
    error: String? = null,
    detail: (@Composable () -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val shape = RoundedCornerShape(radius.lg)
    val stroke = when {
        !error.isNullOrBlank() -> colors.danger
        state == HConfirmationState.Approved -> colors.success
        state == HConfirmationState.Rejected -> colors.danger
        else -> colors.borderStrong
    }

    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surface)
            .border(border.thin, stroke, shape)
            .padding(space.s5),
        verticalArrangement = Arrangement.spacedBy(space.s4),
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            HText(text = title, variant = HTextVariant.Headline, modifier = Modifier.weight(1f))
            when (state) {
                HConfirmationState.Pending -> HTag(label = "Pending", tone = HTone.Accent)
                HConfirmationState.Approved -> HTag(label = "Approved", tone = HTone.Success)
                HConfirmationState.Rejected -> HTag(label = "Rejected", tone = HTone.Danger)
                HConfirmationState.Expired -> HTag(label = "Expired", tone = HTone.Neutral)
            }
        }
        if (!description.isNullOrBlank()) {
            HText(text = description, variant = HTextVariant.Callout, tone = HTextTone.Secondary)
        }
        detail?.invoke()
        if (!error.isNullOrBlank()) {
            HText(text = error, variant = HTextVariant.Caption, tone = HTextTone.Danger)
        }
        if (state == HConfirmationState.Pending) {
            HDivider()
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(space.s3, Alignment.End),
            ) {
                HButton(
                    text = rejectLabel,
                    onClick = onReject,
                    variant = HButtonVariant.Outline,
                    size = HanaControlSize.Sm,
                    enabled = !busy,
                )
                HButton(
                    text = approveLabel,
                    onClick = onApprove,
                    variant = HButtonVariant.Primary,
                    size = HanaControlSize.Sm,
                    loading = busy,
                )
            }
        }
    }
}
