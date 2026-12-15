import SwiftUI
import HanaUITokens
import HanaUIIcons
import HanaUICore

/// Position of a message inside a run of consecutive messages from the same sender.
public enum HMessageGroup: String, CaseIterable, Sendable, Hashable {
    case single
    case first
    case middle
    case last
}

/// When `HMessage` shows its time caption. `.hover` is treated as hidden on touch screens.
public enum HMessageTimeDisplay: String, CaseIterable, Sendable, Hashable {
    case hover
    case last
    case always
}

/// Whether a message in `group` shows its time caption for `timeDisplay`.
public func hanaMessageShowsTime(_ group: HMessageGroup, _ timeDisplay: HMessageTimeDisplay) -> Bool {
    switch timeDisplay {
    case .always: true
    case .last: group == .single || group == .last
    case .hover: false
    }
}

/// Which trailing-side corners of a user bubble are tightened to `radius.xs` inside a group.
public func hanaMessageTightCorners(_ group: HMessageGroup) -> (top: Bool, bottom: Bool) {
    switch group {
    case .single: (top: false, bottom: false)
    case .first: (top: false, bottom: true)
    case .middle: (top: true, bottom: true)
    case .last: (top: true, bottom: false)
    }
}

private let hanaKoWeekdays = ["일", "월", "화", "수", "목", "금", "토"]
private let hanaEnWeekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
private let hanaEnMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

private func hanaIsKorean(_ locale: Locale) -> Bool {
    let lang = locale.language.languageCode?.identifier.lowercased()
        ?? String(locale.identifier.lowercased().prefix(2))
    return lang == "ko"
}

private func hanaCalendar(_ timeZone: TimeZone) -> Calendar {
    var calendar = Calendar(identifier: .gregorian)
    calendar.timeZone = timeZone
    return calendar
}

/// Formats a message time: "오후 3:12" (Korean) or "3:12 PM" (other locales).
public func formatHanaMessageTime(_ date: Date, locale: Locale = .current, timeZone: TimeZone = .current) -> String {
    let parts = hanaCalendar(timeZone).dateComponents([.hour, .minute], from: date)
    let hour = parts.hour ?? 0
    let minute = parts.minute ?? 0
    let h12 = hour % 12 == 0 ? 12 : hour % 12
    let mm = minute < 10 ? "0\(minute)" : "\(minute)"
    if hanaIsKorean(locale) {
        return "\(hour < 12 ? "오전" : "오후") \(h12):\(mm)"
    }
    return "\(h12):\(mm) \(hour < 12 ? "AM" : "PM")"
}

/// Formats a conversation date divider.
/// Korean: 오늘, 어제, "12월 15일 (월)" (this year), "2025년 11월 6일" (other years).
/// English: Today, Yesterday, "Mon, Dec 15", "Nov 6, 2025".
public func formatHanaDateDivider(
    _ date: Date,
    now: Date = Date(),
    locale: Locale = .current,
    timeZone: TimeZone = .current,
    strings: HanaStrings? = nil
) -> String {
    let labels = strings ?? HanaStrings.forLocale(locale)
    let calendar = hanaCalendar(timeZone)
    let day = calendar.startOfDay(for: date)
    let today = calendar.startOfDay(for: now)
    if day == today { return labels.today }
    if let yesterday = calendar.date(byAdding: .day, value: -1, to: today), day == yesterday {
        return labels.yesterday
    }
    let parts = calendar.dateComponents([.year, .month, .day, .weekday], from: date)
    let year = parts.year ?? 0
    let month = parts.month ?? 1
    let dayOfMonth = parts.day ?? 1
    let weekdayIndex = max(0, min(6, (parts.weekday ?? 1) - 1))
    let thisYear = calendar.component(.year, from: now)
    let ko = hanaIsKorean(locale)
    if year == thisYear {
        return ko
            ? "\(month)월 \(dayOfMonth)일 (\(hanaKoWeekdays[weekdayIndex]))"
            : "\(hanaEnWeekdays[weekdayIndex]), \(hanaEnMonths[month - 1]) \(dayOfMonth)"
    }
    return ko
        ? "\(year)년 \(month)월 \(dayOfMonth)일"
        : "\(hanaEnMonths[month - 1]) \(dayOfMonth), \(year)"
}

/// Formats the time column of a conversation list row.
/// Korean: "오후 3:12" (today), "12/15" (this year), "2025. 11. 6." (other years).
/// English: "3:12 PM", "Dec 15", "11/6/2025".
public func formatHanaConversationListTime(
    _ date: Date,
    now: Date = Date(),
    locale: Locale = .current,
    timeZone: TimeZone = .current
) -> String {
    let calendar = hanaCalendar(timeZone)
    if calendar.startOfDay(for: date) == calendar.startOfDay(for: now) {
        return formatHanaMessageTime(date, locale: locale, timeZone: timeZone)
    }
    let parts = calendar.dateComponents([.year, .month, .day], from: date)
    let year = parts.year ?? 0
    let month = parts.month ?? 1
    let dayOfMonth = parts.day ?? 1
    let ko = hanaIsKorean(locale)
    if year == calendar.component(.year, from: now) {
        return ko ? "\(month)/\(dayOfMonth)" : "\(hanaEnMonths[month - 1]) \(dayOfMonth)"
    }
    return ko ? "\(year). \(month). \(dayOfMonth)." : "\(month)/\(dayOfMonth)/\(year)"
}

/// Item spacing of the enclosing `HConversation`, used by grouped messages to tighten the gap.
private struct HanaConversationItemSpacingKey: EnvironmentKey {
    static let defaultValue: CGFloat? = nil
}

extension EnvironmentValues {
    var hanaConversationItemSpacing: CGFloat? {
        get { self[HanaConversationItemSpacingKey.self] }
        set { self[HanaConversationItemSpacingKey.self] = newValue }
    }
}

/// Centered small date caption between messages of different days. No rule line.
public struct HConversationDateDivider: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings
    @Environment(\.locale) private var locale
    @Environment(\.timeZone) private var timeZone

    private let date: Date
    private let now: Date?

    public init(date: Date, now: Date? = nil) {
        self.date = date
        self.now = now
    }

    public var body: some View {
        Text(formatHanaDateDivider(date, now: now ?? Date(), locale: locale, timeZone: timeZone, strings: strings))
            .hanaText(theme.typography.caption)
            .foregroundStyle(theme.color.textTertiary)
            .lineLimit(1)
            .frame(maxWidth: .infinity, alignment: .center)
            .padding(.vertical, theme.space.s4)
            .accessibilityAddTraits(.isHeader)
    }
}

/// "New messages" marker: thin accent rules around one accent label.
public struct HConversationUnreadDivider: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings

    private let label: String?

    public init(label: String? = nil) {
        self.label = label
    }

    public var body: some View {
        HStack(spacing: theme.space.s4) {
            Rectangle()
                .fill(theme.color.accent)
                .frame(height: theme.border.thin)
            Text(label ?? strings.newMessages)
                .hanaText(theme.typography.caption)
                .fontWeight(.semibold)
                .foregroundStyle(theme.color.accentText)
                .lineLimit(1)
                .fixedSize()
            Rectangle()
                .fill(theme.color.accent)
                .frame(height: theme.border.thin)
        }
        .padding(.vertical, theme.space.s4)
    }
}

/// Messenger conversation row with a fixed 64pt height: leading avatar, title with time, one preview
/// line (or a muted empty word), and an unread badge or running dot. Rows in a list share one anatomy.
public struct HConversationListItem: View {
    @Environment(\.hanaTheme) private var theme
    @Environment(\.hanaStrings) private var strings
    @Environment(\.locale) private var locale
    @Environment(\.timeZone) private var timeZone

    private let title: String
    private let preview: String?
    private let time: Date?
    private let unread: Int
    private let running: Bool
    private let active: Bool
    private let emptyPreview: String?
    private let now: Date?
    private let leading: AnyView?
    private let action: AnyView?
    private let onTap: (() -> Void)?

    @State private var isHovered = false

    public init(
        title: String,
        preview: String? = nil,
        time: Date? = nil,
        unread: Int = 0,
        running: Bool = false,
        active: Bool = false,
        emptyPreview: String? = nil,
        now: Date? = nil,
        leading: AnyView? = nil,
        action: AnyView? = nil,
        onTap: (() -> Void)? = nil
    ) {
        self.title = title
        self.preview = preview
        self.time = time
        self.unread = unread
        self.running = running
        self.active = active
        self.emptyPreview = emptyPreview
        self.now = now
        self.leading = leading
        self.action = action
        self.onTap = onTap
    }

    private var hasPreview: Bool {
        guard let preview else { return false }
        return !preview.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
    }

    private var rowContent: some View {
        HStack(spacing: theme.space.s5) {
            if let leading {
                leading
            } else {
                HAvatar(name: title, size: .md)
            }
            VStack(alignment: .leading, spacing: theme.space.s1) {
                HStack(spacing: theme.space.s3) {
                    Text(title)
                        .hanaText(theme.typography.body)
                        .fontWeight(.semibold)
                        .foregroundStyle(theme.color.textPrimary)
                        .lineLimit(1)
                        .frame(maxWidth: .infinity, alignment: .leading)
                    if let time {
                        Text(formatHanaConversationListTime(time, now: now ?? Date(), locale: locale, timeZone: timeZone))
                            .hanaText(theme.typography.caption, tabular: true)
                            .foregroundStyle(theme.color.textTertiary)
                            .lineLimit(1)
                    }
                }
                HStack(spacing: theme.space.s3) {
                    Text(hasPreview ? (preview ?? "") : (emptyPreview ?? strings.noMessages))
                        .hanaText(theme.typography.callout)
                        .foregroundStyle(hasPreview ? theme.color.textSecondary : theme.color.textTertiary)
                        .lineLimit(1)
                        .frame(maxWidth: .infinity, alignment: .leading)
                    if unread > 0 {
                        HBadge(count: unread)
                    } else if running {
                        HStatusDot(tone: .info, pulse: true)
                    }
                }
            }
            if let action {
                action
            }
        }
        .padding(.horizontal, theme.space.s4)
        .frame(height: theme.space.s12)
        .background(
            active
                ? theme.color.surfaceSecondary
                : (isHovered && onTap != nil ? theme.color.stateHover : .clear),
            in: RoundedRectangle(cornerRadius: theme.radius.md, style: .continuous)
        )
        .contentShape(Rectangle())
    }

    public var body: some View {
        Group {
            if let onTap {
                Button(action: onTap) {
                    rowContent
                }
                .buttonStyle(.plain)
            } else {
                rowContent
            }
        }
        .onHover { isHovered = $0 }
        .accessibilityElement(children: .combine)
        .accessibilityAddTraits(active ? .isSelected : [])
    }
}

/// Conversation title for a top bar center: small avatar, name, and an optional status line.
/// Height is fixed; without a status the name is vertically centered. No pill background.
public struct HConversationHeader: View {
    @Environment(\.hanaTheme) private var theme

    private let title: String
    private let status: String?
    private let leading: AnyView?
    private let onTap: (() -> Void)?

    public init(
        title: String,
        status: String? = nil,
        leading: AnyView? = nil,
        onTap: (() -> Void)? = nil
    ) {
        self.title = title
        self.status = status
        self.leading = leading
        self.onTap = onTap
    }

    private var content: some View {
        HStack(spacing: theme.space.s4) {
            if let leading {
                leading
            } else {
                HAvatar(name: title, size: .xs)
            }
            VStack(alignment: .leading, spacing: 0) {
                Text(title)
                    .hanaText(theme.typography.label)
                    .fontWeight(.semibold)
                    .foregroundStyle(theme.color.textPrimary)
                    .lineLimit(1)
                if let status, !status.isEmpty {
                    Text(status)
                        .hanaText(theme.typography.caption)
                        .foregroundStyle(theme.color.textTertiary)
                        .lineLimit(1)
                }
            }
        }
        .padding(.horizontal, theme.space.s3)
        .frame(height: theme.size.controlMd)
        .contentShape(Rectangle())
    }

    public var body: some View {
        Group {
            if let onTap {
                Button(action: onTap) {
                    content
                }
                .buttonStyle(.plain)
            } else {
                content
            }
        }
        .accessibilityElement(children: .combine)
    }
}
