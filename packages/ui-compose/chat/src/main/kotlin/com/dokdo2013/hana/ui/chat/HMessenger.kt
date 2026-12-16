package com.dokdo2013.hana.ui.chat

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.layout
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.zIndex
import com.dokdo2013.hana.ui.core.HAvatar
import com.dokdo2013.hana.ui.core.HAvatarSize
import com.dokdo2013.hana.ui.core.HBadge
import com.dokdo2013.hana.ui.core.HStatusDot
import com.dokdo2013.hana.ui.core.HStatusDotState
import com.dokdo2013.hana.ui.core.HText
import com.dokdo2013.hana.ui.core.HTextTone
import com.dokdo2013.hana.ui.core.HTextVariant
import com.dokdo2013.hana.ui.core.HanaStrings
import com.dokdo2013.hana.ui.core.LocalHanaStrings
import com.dokdo2013.hana.ui.core.currentHanaLocale
import com.dokdo2013.hana.ui.core.hanaClickable
import com.dokdo2013.hana.ui.tokens.HanaRadius
import com.dokdo2013.hana.ui.tokens.HanaSpace
import com.dokdo2013.hana.ui.tokens.HanaTheme
import com.dokdo2013.hana.ui.tokens.hanaShadow
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.util.Locale

/** Position of a message inside a run of consecutive messages from the same sender. */
enum class HMessageGroup {
    Single,
    First,
    Middle,
    Last,
}

/** When [HMessage] shows its time caption. Hover is treated as hidden on touch screens. */
enum class HMessageTimeDisplay {
    Hover,
    Last,
    Always,
}

/** Item spacing of the enclosing [HConversation], used by grouped messages to tighten the gap. */
internal val LocalHConversationItemSpacing = staticCompositionLocalOf<Dp?> { null }

/** Pure helper: whether a message in [group] shows its time caption for [timeDisplay]. */
fun hanaMessageShowsTime(group: HMessageGroup, timeDisplay: HMessageTimeDisplay): Boolean = when (timeDisplay) {
    HMessageTimeDisplay.Always -> true
    HMessageTimeDisplay.Last -> group == HMessageGroup.Single || group == HMessageGroup.Last
    HMessageTimeDisplay.Hover -> false
}

/**
 * Pure helper: which end-side corners of a user bubble are tightened to radius.xs inside a group.
 * Returns (top end, bottom end).
 */
fun hanaMessageTightCorners(group: HMessageGroup): Pair<Boolean, Boolean> = when (group) {
    HMessageGroup.Single -> false to false
    HMessageGroup.First -> false to true
    HMessageGroup.Middle -> true to true
    HMessageGroup.Last -> true to false
}

private val KoWeekdays = arrayOf("월", "화", "수", "목", "금", "토", "일")
private val EnWeekdays = arrayOf("Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun")
private val EnMonths = arrayOf("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec")

private fun isKorean(locale: Locale): Boolean = locale.language.equals("ko", ignoreCase = true)

/** Pure formatter for a message time: "오후 3:12" (Korean) or "3:12 PM" (other locales). */
fun formatHanaMessageTime(
    time: Instant,
    locale: Locale = Locale.getDefault(),
    zone: ZoneId = ZoneId.systemDefault(),
): String {
    val t = time.atZone(zone)
    val hour = t.hour
    val h12 = if (hour % 12 == 0) 12 else hour % 12
    val mm = t.minute.toString().padStart(2, '0')
    return if (isKorean(locale)) {
        "${if (hour < 12) "오전" else "오후"} $h12:$mm"
    } else {
        "$h12:$mm ${if (hour < 12) "AM" else "PM"}"
    }
}

/**
 * Pure formatter for a conversation date divider.
 * Korean: 오늘, 어제, "12월 15일 (월)" (this year), "2025년 11월 6일" (other years).
 * English: Today, Yesterday, "Mon, Dec 15", "Nov 6, 2025".
 */
fun formatHanaDateDivider(
    date: Instant,
    now: Instant = Instant.now(),
    locale: Locale = Locale.getDefault(),
    zone: ZoneId = ZoneId.systemDefault(),
    strings: HanaStrings = HanaStrings.forLocale(locale),
): String {
    val d: LocalDate = date.atZone(zone).toLocalDate()
    val today: LocalDate = now.atZone(zone).toLocalDate()
    if (d == today) return strings.today
    if (d == today.minusDays(1)) return strings.yesterday
    val ko = isKorean(locale)
    val weekdayIndex = d.dayOfWeek.value - 1
    return if (d.year == today.year) {
        if (ko) {
            "${d.monthValue}월 ${d.dayOfMonth}일 (${KoWeekdays[weekdayIndex]})"
        } else {
            "${EnWeekdays[weekdayIndex]}, ${EnMonths[d.monthValue - 1]} ${d.dayOfMonth}"
        }
    } else {
        if (ko) {
            "${d.year}년 ${d.monthValue}월 ${d.dayOfMonth}일"
        } else {
            "${EnMonths[d.monthValue - 1]} ${d.dayOfMonth}, ${d.year}"
        }
    }
}

/**
 * Pure formatter for the time column of a conversation list row.
 * Korean: "오후 3:12" (today), "12/15" (this year), "2025. 11. 6." (other years).
 * English: "3:12 PM", "Dec 15", "11/6/2025".
 */
fun formatHanaConversationListTime(
    time: Instant,
    now: Instant = Instant.now(),
    locale: Locale = Locale.getDefault(),
    zone: ZoneId = ZoneId.systemDefault(),
): String {
    val d: LocalDate = time.atZone(zone).toLocalDate()
    val today: LocalDate = now.atZone(zone).toLocalDate()
    val ko = isKorean(locale)
    return when {
        d == today -> formatHanaMessageTime(time, locale, zone)
        d.year == today.year -> if (ko) "${d.monthValue}/${d.dayOfMonth}" else "${EnMonths[d.monthValue - 1]} ${d.dayOfMonth}"
        else -> if (ko) "${d.year}. ${d.monthValue}. ${d.dayOfMonth}." else "${d.monthValue}/${d.dayOfMonth}/${d.year}"
    }
}

/** Centered small date caption between messages of different days. No rule line. */
@Composable
fun HConversationDateDivider(
    date: Instant,
    modifier: Modifier = Modifier,
    now: Instant = Instant.now(),
    locale: Locale = currentHanaLocale(),
    zone: ZoneId = ZoneId.systemDefault(),
    strings: HanaStrings = LocalHanaStrings.current,
) {
    val space = HanaTheme.space
    Box(
        modifier = modifier
            .fillMaxWidth()
            .padding(vertical = space.s4),
        contentAlignment = Alignment.Center,
    ) {
        HText(
            text = formatHanaDateDivider(date, now, locale, zone, strings),
            variant = HTextVariant.Caption,
            tone = HTextTone.Tertiary,
            maxLines = 1,
        )
    }
}

/** "New messages" marker: thin accent rules around one accent label. */
@Composable
fun HConversationUnreadDivider(
    modifier: Modifier = Modifier,
    label: String? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val border = HanaTheme.border
    val text = label ?: LocalHanaStrings.current.newMessages
    Row(
        modifier = modifier
            .fillMaxWidth()
            .padding(vertical = space.s4),
        horizontalArrangement = Arrangement.spacedBy(space.s4),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(
            modifier = Modifier
                .weight(1f)
                .height(border.thin)
                .background(colors.accent),
        )
        HText(
            text = text,
            variant = HTextVariant.Caption,
            tone = HTextTone.Accent,
            fontWeight = FontWeight.SemiBold,
            maxLines = 1,
        )
        Box(
            modifier = Modifier
                .weight(1f)
                .height(border.thin)
                .background(colors.accent),
        )
    }
}

/**
 * Messenger conversation row with a fixed 64 height: leading avatar, title with time, one preview
 * line (or a muted empty word), and an unread badge or running dot. Rows in a list share one anatomy.
 */
@Composable
fun HConversationListItem(
    title: String,
    modifier: Modifier = Modifier,
    preview: String? = null,
    time: Instant? = null,
    unread: Int = 0,
    running: Boolean = false,
    active: Boolean = false,
    onClick: (() -> Unit)? = null,
    emptyPreview: String? = null,
    now: Instant = Instant.now(),
    locale: Locale = currentHanaLocale(),
    zone: ZoneId = ZoneId.systemDefault(),
    leading: (@Composable () -> Unit)? = null,
    action: (@Composable () -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val strings = LocalHanaStrings.current
    val shape = RoundedCornerShape(radius.md)
    val hasPreview = !preview.isNullOrBlank()

    Row(
        modifier = modifier
            .fillMaxWidth()
            .height(space.s12)
            .clip(shape)
            .background(if (active) colors.surfaceSecondary else Color.Transparent)
            .then(
                if (onClick != null) {
                    Modifier.hanaClickable(role = Role.Button, onClick = onClick)
                } else {
                    Modifier
                },
            )
            .padding(horizontal = space.s4),
        horizontalArrangement = Arrangement.spacedBy(space.s5),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (leading != null) {
            leading()
        } else {
            HAvatar(name = title, size = HAvatarSize.Md)
        }
        Column(
            modifier = Modifier.weight(1f),
            verticalArrangement = Arrangement.spacedBy(space.s1),
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(space.s3),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                HText(
                    text = title,
                    modifier = Modifier.weight(1f),
                    variant = HTextVariant.Body,
                    fontWeight = FontWeight.SemiBold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                )
                if (time != null) {
                    HText(
                        text = formatHanaConversationListTime(time, now, locale, zone),
                        variant = HTextVariant.Caption,
                        tone = HTextTone.Tertiary,
                        tabularNums = true,
                        maxLines = 1,
                    )
                }
            }
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(space.s3),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                HText(
                    text = if (hasPreview) preview.orEmpty() else emptyPreview ?: strings.noMessages,
                    modifier = Modifier.weight(1f),
                    variant = HTextVariant.Callout,
                    tone = if (hasPreview) HTextTone.Secondary else HTextTone.Tertiary,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                )
                when {
                    unread > 0 -> HBadge(count = unread)
                    running -> HStatusDot(state = HStatusDotState.Running)
                }
            }
        }
        action?.invoke()
    }
}

/**
 * Conversation title for a top bar center: small avatar, name, and an optional status line.
 * Height is fixed; without a status the name is vertically centered. No pill background.
 */
@Composable
fun HConversationHeader(
    title: String,
    modifier: Modifier = Modifier,
    status: String? = null,
    onClick: (() -> Unit)? = null,
    leading: (@Composable () -> Unit)? = null,
) {
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    Row(
        modifier = modifier
            .height(HanaTheme.size.controlMd)
            .clip(RoundedCornerShape(radius.sm))
            .then(
                if (onClick != null) {
                    Modifier.hanaClickable(role = Role.Button, onClick = onClick)
                } else {
                    Modifier
                },
            )
            .padding(horizontal = space.s3),
        horizontalArrangement = Arrangement.spacedBy(space.s4),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (leading != null) {
            leading()
        } else {
            HAvatar(name = title, size = HAvatarSize.Xs)
        }
        Column(verticalArrangement = Arrangement.Center) {
            HText(
                text = title,
                variant = HTextVariant.Label,
                fontWeight = FontWeight.SemiBold,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
            )
            if (!status.isNullOrBlank()) {
                HText(
                    text = status,
                    variant = HTextVariant.Caption,
                    tone = HTextTone.Tertiary,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                )
            }
        }
    }
}

/** Diameter of the [HPersonaHeader] profile circle (web PersonaHeader 56px). */
val HPersonaHeaderAvatarSize = 56.dp

/** Capsule corner radius of [HPersonaHeader]: md, lg while a status line shows (web data-status='active'). */
fun hanaPersonaCapRadius(status: String?, radius: HanaRadius): Dp =
    if (status.isNullOrBlank()) radius.md else radius.lg

/** How far the [HPersonaHeader] capsule slides up under the circle (web margin-top -space-5). */
fun hanaPersonaCapOverlap(space: HanaSpace): Dp = space.s5

/** Minimum capsule width of [HPersonaHeader] (web min-width space-12 + space-8). */
fun hanaPersonaCapMinWidth(space: HanaSpace): Dp = space.s12 + space.s8

/**
 * Messenger conversation head that floats over the conversation (approved design, same geometry as the web PersonaHeader):
 * a 56 profile circle in the centre, the name capsule under it overlapping the circle by space.s5, and start and end slots
 * of equal width so the centre stays centred. Put it on top of the conversation in a Box, aligned to the top.
 * [scrim] lays a vertical band from the surface colour to transparent behind the head (off by default).
 */
@Composable
fun HPersonaHeader(
    title: String,
    modifier: Modifier = Modifier,
    status: String? = null,
    avatar: (@Composable () -> Unit)? = null,
    start: (@Composable () -> Unit)? = null,
    end: (@Composable () -> Unit)? = null,
    scrim: Boolean = false,
) {
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val colors = HanaTheme.color
    val border = HanaTheme.border
    val shadow = HanaTheme.shadow
    val capShape = RoundedCornerShape(hanaPersonaCapRadius(status, radius))
    val overlap = hanaPersonaCapOverlap(space)
    Row(
        modifier = modifier
            .fillMaxWidth()
            .then(
                if (scrim) {
                    Modifier.background(
                        Brush.verticalGradient(
                            0f to colors.surface,
                            0.45f to colors.surface,
                            1f to Color.Transparent,
                        ),
                    )
                } else {
                    Modifier
                },
            )
            .padding(start = space.s4, end = space.s4, top = space.s5, bottom = if (scrim) space.s6 else space.s0),
        horizontalArrangement = Arrangement.spacedBy(space.s2),
        verticalAlignment = Alignment.Top,
    ) {
        Box(modifier = Modifier.weight(1f), contentAlignment = Alignment.TopStart) { start?.invoke() }
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Box(
                modifier = Modifier
                    .zIndex(1f)
                    .size(HPersonaHeaderAvatarSize)
                    .hanaShadow(shadow.sm, radius.full)
                    .clip(CircleShape)
                    .background(colors.surface)
                    .border(border.thin, colors.border, CircleShape)
                    .padding(space.s1),
                contentAlignment = Alignment.Center,
            ) {
                if (avatar != null) avatar() else HAvatar(name = title, size = HAvatarSize.Lg)
            }
            Column(
                modifier = Modifier
                    .layout { measurable, constraints ->
                        val placeable = measurable.measure(constraints)
                        val up = overlap.roundToPx()
                        layout(placeable.width, (placeable.height - up).coerceAtLeast(0)) {
                            placeable.place(0, -up)
                        }
                    }
                    .widthIn(min = hanaPersonaCapMinWidth(space))
                    .hanaShadow(shadow.sm, hanaPersonaCapRadius(status, radius))
                    .clip(capShape)
                    .background(colors.surface.copy(alpha = 0.72f))
                    .border(border.thin, colors.border, capShape)
                    .padding(start = space.s5, end = space.s5, top = space.s2 + space.s4, bottom = space.s2),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                HText(
                    text = title,
                    variant = HTextVariant.Body,
                    fontWeight = FontWeight.SemiBold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                )
                if (!status.isNullOrBlank()) {
                    HText(
                        text = status,
                        variant = HTextVariant.Caption,
                        tone = HTextTone.Tertiary,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                    )
                }
            }
        }
        Box(modifier = Modifier.weight(1f), contentAlignment = Alignment.TopEnd) { end?.invoke() }
    }
}
