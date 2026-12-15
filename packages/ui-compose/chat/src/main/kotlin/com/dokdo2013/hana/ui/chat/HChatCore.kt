package com.dokdo2013.hana.ui.chat

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListScope
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.layout.layout
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.style.TextOverflow
import com.dokdo2013.hana.ui.core.HButton
import com.dokdo2013.hana.ui.core.HButtonVariant
import com.dokdo2013.hana.ui.core.HEmptyState
import com.dokdo2013.hana.ui.core.HIconButton
import com.dokdo2013.hana.ui.core.HProgress
import com.dokdo2013.hana.ui.core.HShape
import com.dokdo2013.hana.ui.core.HTag
import com.dokdo2013.hana.ui.core.HText
import com.dokdo2013.hana.ui.core.HTextTone
import com.dokdo2013.hana.ui.core.HTextVariant
import com.dokdo2013.hana.ui.core.HTone
import com.dokdo2013.hana.ui.core.currentHanaLocale
import com.dokdo2013.hana.ui.core.hanaClickable
import com.dokdo2013.hana.ui.icons.HIcon
import com.dokdo2013.hana.ui.icons.HIconName
import com.dokdo2013.hana.ui.tokens.HanaControlSize
import com.dokdo2013.hana.ui.tokens.HanaTheme
import com.dokdo2013.hana.ui.tokens.hanaShadow
import kotlinx.coroutines.launch
import java.time.Instant
import java.time.ZoneId

@Composable
fun HConversation(
    itemCount: Int,
    modifier: Modifier = Modifier,
    listState: LazyListState = rememberLazyListState(),
    stickToBottom: Boolean = true,
    emptyState: (@Composable () -> Unit)? = null,
    contentPadding: PaddingValues? = null,
    content: LazyListScope.() -> Unit,
) {
    val space = HanaTheme.space
    val scope = rememberCoroutineScope()
    val isAtBottom by remember(listState) {
        derivedStateOf {
            val total = listState.layoutInfo.totalItemsCount
            if (total == 0) true
            else {
                val lastVisible = listState.layoutInfo.visibleItemsInfo.lastOrNull()?.index ?: 0
                lastVisible >= total - 2
            }
        }
    }

    LaunchedEffect(itemCount, stickToBottom) {
        if (stickToBottom && itemCount > 0 && isAtBottom) {
            listState.animateScrollToItem(itemCount - 1)
        }
    }

    Box(modifier = modifier.fillMaxSize()) {
        if (itemCount == 0) {
            Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                if (emptyState != null) {
                    emptyState()
                } else {
                    HEmptyState(title = "Start a conversation", icon = HIconName.Chat)
                }
            }
        } else {
            CompositionLocalProvider(LocalHConversationItemSpacing provides space.s5) {
                LazyColumn(
                    state = listState,
                    modifier = Modifier.fillMaxSize(),
                    contentPadding = contentPadding ?: PaddingValues(space.s6),
                    verticalArrangement = Arrangement.spacedBy(space.s5),
                    content = content,
                )
            }
            if (!isAtBottom) {
                Box(
                    modifier = Modifier
                        .align(Alignment.BottomCenter)
                        .padding(bottom = space.s5),
                ) {
                    HIconButton(
                        icon = HIconName.ArrowDown,
                        contentDescription = "Scroll to bottom",
                        onClick = {
                            scope.launch {
                                if (itemCount > 0) {
                                    listState.animateScrollToItem(itemCount - 1)
                                }
                            }
                        },
                        variant = HButtonVariant.Outline,
                        shape = HShape.Pill,
                        size = HanaControlSize.Sm,
                        modifier = Modifier.hanaShadow(HanaTheme.shadow.md, HanaTheme.radius.full),
                    )
                }
            }
        }
    }
}

enum class HMessageRole {
    User,
    Assistant,
    System,
}

@Composable
fun HMessage(
    role: HMessageRole,
    modifier: Modifier = Modifier,
    avatar: (@Composable () -> Unit)? = null,
    header: (@Composable () -> Unit)? = null,
    attachments: (@Composable () -> Unit)? = null,
    footer: (@Composable () -> Unit)? = null,
    error: String? = null,
    highlighted: Boolean = false,
    onLongPress: (() -> Unit)? = null,
    group: HMessageGroup = HMessageGroup.Single,
    time: Instant? = null,
    timeDisplay: HMessageTimeDisplay = HMessageTimeDisplay.Last,
    content: @Composable ColumnScope.() -> Unit,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val isUser = role == HMessageRole.User
    val locale = currentHanaLocale()
    val (tightTop, tightBottom) = hanaMessageTightCorners(group)
    val bubbleShape = if (isUser) {
        RoundedCornerShape(
            topStart = radius.lg,
            topEnd = if (tightTop) radius.xs else radius.lg,
            bottomEnd = if (tightBottom) radius.xs else radius.lg,
            bottomStart = radius.lg,
        )
    } else {
        RoundedCornerShape(radius.lg)
    }
    // Inside a group (First/Middle) the gap to the next message shrinks from the conversation
    // item spacing to space.s3 by reporting a shorter height to the enclosing list.
    val itemSpacing = LocalHConversationItemSpacing.current
    val inGroup = group == HMessageGroup.First || group == HMessageGroup.Middle
    val groupPull = if (inGroup && itemSpacing != null && itemSpacing > space.s3) itemSpacing - space.s3 else space.s0
    val groupModifier = if (groupPull > space.s0) {
        Modifier.layout { measurable, constraints ->
            val placeable = measurable.measure(constraints)
            val height = (placeable.height - groupPull.roundToPx())
                .coerceIn(constraints.minHeight, constraints.maxHeight)
            layout(placeable.width, height) { placeable.place(0, 0) }
        }
    } else {
        Modifier
    }
    val bubbleBg = when {
        highlighted -> colors.accentSubtle
        isUser -> colors.surfaceSecondary
        role == HMessageRole.System -> colors.surfaceTertiary
        else -> Color.Transparent
    }
    val bubbleBorder = when {
        !error.isNullOrBlank() -> colors.danger
        highlighted -> colors.accent
        else -> Color.Transparent
    }

    Row(
        modifier = modifier
            .then(groupModifier)
            .fillMaxWidth()
            .then(
                if (onLongPress != null) {
                    Modifier.hanaClickable(onLongPress = onLongPress, onClick = {})
                } else {
                    Modifier
                },
            ),
        horizontalArrangement = if (isUser) Arrangement.End else Arrangement.spacedBy(space.s4, Alignment.Start),
        verticalAlignment = Alignment.Top,
    ) {
        if (!isUser && avatar != null) {
            avatar()
        }
        Column(
            modifier = Modifier
                .then(if (isUser) Modifier.widthIn(max = HanaTheme.layout.compact) else Modifier.weight(1f)),
            horizontalAlignment = if (isUser) Alignment.End else Alignment.Start,
            verticalArrangement = Arrangement.spacedBy(space.s2),
        ) {
            header?.invoke()
            attachments?.invoke()
            Column(
                modifier = Modifier
                    .clip(bubbleShape)
                    .background(bubbleBg)
                    .then(
                        if (bubbleBorder != Color.Transparent) {
                            Modifier.border(border.thin, bubbleBorder, bubbleShape)
                        } else {
                            Modifier
                        },
                    )
                    .padding(
                        horizontal = if (bubbleBg != Color.Transparent) space.s5 else space.s0,
                        vertical = if (bubbleBg != Color.Transparent) space.s4 else space.s0,
                    ),
                verticalArrangement = Arrangement.spacedBy(space.s3),
                content = content,
            )
            if (!error.isNullOrBlank()) {
                Row(
                    horizontalArrangement = Arrangement.spacedBy(space.s2),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    HIcon(name = HIconName.WarningCircle, size = HanaTheme.size.iconSm, tint = colors.dangerText)
                    HText(text = error, variant = HTextVariant.Caption, tone = HTextTone.Danger)
                }
            }
            if (time != null && hanaMessageShowsTime(group, timeDisplay)) {
                HText(
                    text = formatHanaMessageTime(time, locale, ZoneId.systemDefault()),
                    variant = HTextVariant.Caption,
                    tone = HTextTone.Tertiary,
                    tabularNums = true,
                    maxLines = 1,
                )
            }
            footer?.invoke()
        }
        if (isUser && avatar != null) {
            avatar()
        }
    }
}

@Immutable
data class HMessageActionItem(
    val id: String,
    val label: String,
    val icon: HIconName,
    val onClick: () -> Unit,
)

@Composable
fun HMessageActions(
    modifier: Modifier = Modifier,
    copyText: String? = null,
    actions: List<HMessageActionItem> = emptyList(),
    meta: String? = null,
) {
    val space = HanaTheme.space
    val clipboard = LocalClipboardManager.current
    var copied by remember { mutableStateOf(false) }

    Row(
        modifier = modifier,
        horizontalArrangement = Arrangement.spacedBy(space.s1),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (copyText != null) {
            HIconButton(
                icon = if (copied) HIconName.ClipboardCheck else HIconName.Copy,
                contentDescription = if (copied) "Copied" else "Copy message",
                onClick = {
                    clipboard.setText(AnnotatedString(copyText))
                    copied = true
                },
                variant = HButtonVariant.Ghost,
                size = HanaControlSize.Xs,
            )
        }
        actions.forEach { action ->
            HIconButton(
                icon = action.icon,
                contentDescription = action.label,
                onClick = action.onClick,
                variant = HButtonVariant.Ghost,
                size = HanaControlSize.Xs,
            )
        }
        if (!meta.isNullOrBlank()) {
            HText(
                text = meta,
                variant = HTextVariant.Caption,
                tone = HTextTone.Tertiary,
                modifier = Modifier.padding(start = space.s2),
            )
        }
    }
}

@Composable
fun HPromptInput(
    value: String,
    onValueChange: (String) -> Unit,
    onSubmit: () -> Unit,
    modifier: Modifier = Modifier,
    placeholder: String = "Message",
    streaming: Boolean = false,
    onStop: (() -> Unit)? = null,
    onAttach: (() -> Unit)? = null,
    enabled: Boolean = true,
    canSubmit: Boolean = value.isNotBlank(),
    header: (@Composable () -> Unit)? = null,
    attachments: (@Composable () -> Unit)? = null,
    toolbar: (@Composable () -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val shape = RoundedCornerShape(radius.xl)

    Column(
        modifier = modifier
            .fillMaxWidth()
            .clip(shape)
            .background(colors.surface)
            .border(border.thin, colors.borderControl, shape)
            .padding(space.s4),
        verticalArrangement = Arrangement.spacedBy(space.s3),
    ) {
        header?.invoke()
        attachments?.invoke()
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = space.s9, max = space.s12 * 3)
                .padding(horizontal = space.s2),
        ) {
            BasicTextField(
                value = value,
                onValueChange = onValueChange,
                enabled = enabled,
                minLines = 1,
                maxLines = 6,
                textStyle = HanaTheme.typography.bodyLg.copy(color = colors.textPrimary),
                cursorBrush = SolidColor(colors.accent),
                modifier = Modifier.fillMaxWidth(),
                decorationBox = { inner ->
                    if (value.isEmpty()) {
                        HText(
                            text = placeholder,
                            variant = HTextVariant.BodyLg,
                            color = colors.textPlaceholder,
                        )
                    }
                    inner()
                },
            )
        }
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Row(
                horizontalArrangement = Arrangement.spacedBy(space.s2),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                if (onAttach != null) {
                    HIconButton(
                        icon = HIconName.Attach,
                        contentDescription = "Attach file",
                        onClick = onAttach,
                        variant = HButtonVariant.Ghost,
                        size = HanaControlSize.Sm,
                        enabled = enabled,
                    )
                }
                toolbar?.invoke()
            }
            if (streaming && onStop != null) {
                HIconButton(
                    icon = HIconName.Stop,
                    contentDescription = "Stop generating",
                    onClick = onStop,
                    variant = HButtonVariant.Inverse,
                    shape = HShape.Pill,
                    size = HanaControlSize.Sm,
                )
            } else {
                HIconButton(
                    icon = HIconName.ArrowUp,
                    contentDescription = "Send",
                    onClick = onSubmit,
                    variant = HButtonVariant.Primary,
                    shape = HShape.Pill,
                    size = HanaControlSize.Sm,
                    enabled = enabled && canSubmit,
                )
            }
        }
    }
}

enum class HAttachmentStatus {
    Ready,
    Uploading,
    Failed,
}

@Composable
fun HAttachment(
    name: String,
    modifier: Modifier = Modifier,
    meta: String? = null,
    status: HAttachmentStatus = HAttachmentStatus.Ready,
    progress: Float? = null,
    preview: (@Composable () -> Unit)? = null,
    onRemove: (() -> Unit)? = null,
    onRetry: (() -> Unit)? = null,
    onClick: (() -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val shape = RoundedCornerShape(radius.md)
    val stroke = if (status == HAttachmentStatus.Failed) colors.danger else colors.border

    Column(
        modifier = modifier
            .widthIn(min = space.s12 * 3, max = space.s12 * 4)
            .clip(shape)
            .background(colors.surface)
            .border(border.thin, stroke, shape)
            .then(if (onClick != null) Modifier.hanaClickable(onClick = onClick) else Modifier)
            .padding(space.s3),
        verticalArrangement = Arrangement.spacedBy(space.s2),
    ) {
        Row(
            horizontalArrangement = Arrangement.spacedBy(space.s3),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            if (preview != null) {
                Box(
                    modifier = Modifier
                        .size(space.s9)
                        .clip(RoundedCornerShape(radius.sm)),
                ) {
                    preview()
                }
            } else {
                Box(
                    modifier = Modifier
                        .size(space.s9)
                        .clip(RoundedCornerShape(radius.sm))
                        .background(colors.surfaceSecondary),
                    contentAlignment = Alignment.Center,
                ) {
                    HIcon(name = HIconName.FileText, size = HanaTheme.size.iconSm, tint = colors.iconSecondary)
                }
            }
            Column(modifier = Modifier.weight(1f)) {
                HText(
                    text = name,
                    variant = HTextVariant.Callout,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                )
                if (!meta.isNullOrBlank()) {
                    HText(
                        text = meta,
                        variant = HTextVariant.Caption2,
                        tone = if (status == HAttachmentStatus.Failed) HTextTone.Danger else HTextTone.Tertiary,
                        maxLines = 1,
                    )
                }
            }
            if (status == HAttachmentStatus.Failed && onRetry != null) {
                HIconButton(
                    icon = HIconName.Refresh,
                    contentDescription = "Retry upload",
                    onClick = onRetry,
                    variant = HButtonVariant.Ghost,
                    size = HanaControlSize.Xs,
                )
            }
            if (onRemove != null) {
                HIconButton(
                    icon = HIconName.Close,
                    contentDescription = "Remove attachment",
                    onClick = onRemove,
                    variant = HButtonVariant.Ghost,
                    size = HanaControlSize.Xs,
                )
            }
        }
        if (status == HAttachmentStatus.Uploading) {
            HProgress(value = progress)
        }
    }
}

@Immutable
data class HSuggestionItem(
    val id: String,
    val label: String,
    val description: String? = null,
    val icon: HIconName? = null,
)

@Composable
fun HSuggestions(
    items: List<HSuggestionItem>,
    onSelect: (HSuggestionItem) -> Unit,
    modifier: Modifier = Modifier,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val border = HanaTheme.border
    val shape = RoundedCornerShape(radius.lg)

    Row(
        modifier = modifier
            .fillMaxWidth()
            .horizontalScroll(rememberScrollState()),
        horizontalArrangement = Arrangement.spacedBy(space.s3),
    ) {
        items.forEach { item ->
            Row(
                modifier = Modifier
                    .clip(shape)
                    .background(colors.surface)
                    .border(border.thin, colors.border, shape)
                    .hanaClickable(role = Role.Button) { onSelect(item) }
                    .padding(horizontal = space.s5, vertical = space.s4),
                horizontalArrangement = Arrangement.spacedBy(space.s3),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                if (item.icon != null) {
                    HIcon(name = item.icon, size = HanaTheme.size.iconSm, tint = colors.iconSecondary)
                }
                Column(verticalArrangement = Arrangement.spacedBy(space.s1)) {
                    HText(text = item.label, variant = HTextVariant.Label, maxLines = 1)
                    if (!item.description.isNullOrBlank()) {
                        HText(
                            text = item.description,
                            variant = HTextVariant.Caption,
                            tone = HTextTone.Secondary,
                            maxLines = 1,
                        )
                    }
                }
            }
        }
    }
}
