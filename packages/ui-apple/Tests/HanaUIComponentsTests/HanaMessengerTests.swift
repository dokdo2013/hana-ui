import XCTest
import SwiftUI
import HanaUI

@MainActor
final class HanaMessengerTests: XCTestCase {
    private let seoul = TimeZone(identifier: "Asia/Seoul")!
    private let ko = Locale(identifier: "ko_KR")
    private let en = Locale(identifier: "en_US")

    private func instant(_ iso: String) -> Date {
        ISO8601DateFormatter().date(from: iso)!
    }

    // 2026-12-16 10:00 KST (Wednesday)
    private var now: Date { instant("2026-12-16T01:00:00Z") }

    func testAvatarToneMatchesWebHash() {
        // Expected values computed with the web hash (node): h = (h * 31 + charCode) >>> 0 over the trimmed name, h % 8 + 1.
        XCTAssertEqual(hanaAvatarTone("하나"), 1)
        XCTAssertEqual(hanaAvatarTone("Hyeonwoo Kim"), 4)
        XCTAssertEqual(hanaAvatarTone(""), 1)
        XCTAssertEqual(hanaAvatarTone("Hana"), 5)
        XCTAssertEqual(hanaAvatarTone("  Hana  "), 5)
        XCTAssertEqual(hanaAvatarTone("닷"), 8)
        for name in ["a", "Zed", "에이닷올", "Very long name with many words to overflow 32 bits"] {
            XCTAssertTrue((1...8).contains(hanaAvatarTone(name)))
        }
    }

    func testMessageTimeFormatsKoreanAndEnglishTwelveHourClock() {
        let afternoon = instant("2026-12-16T06:12:00Z") // 15:12 KST
        XCTAssertEqual(formatHanaMessageTime(afternoon, locale: ko, timeZone: seoul), "오후 3:12")
        XCTAssertEqual(formatHanaMessageTime(afternoon, locale: en, timeZone: seoul), "3:12 PM")
        let morning = instant("2026-12-16T00:05:00Z") // 09:05 KST
        XCTAssertEqual(formatHanaMessageTime(morning, locale: ko, timeZone: seoul), "오전 9:05")
        XCTAssertEqual(formatHanaMessageTime(morning, locale: en, timeZone: seoul), "9:05 AM")
        let midnight = instant("2026-12-15T15:30:00Z") // 00:30 KST
        XCTAssertEqual(formatHanaMessageTime(midnight, locale: ko, timeZone: seoul), "오전 12:30")
        XCTAssertEqual(formatHanaMessageTime(midnight, locale: en, timeZone: seoul), "12:30 AM")
        let noon = instant("2026-12-16T03:00:00Z") // 12:00 KST
        XCTAssertEqual(formatHanaMessageTime(noon, locale: ko, timeZone: seoul), "오후 12:00")
        XCTAssertEqual(formatHanaMessageTime(noon, locale: en, timeZone: seoul), "12:00 PM")
    }

    func testDateDividerUsesTodayYesterdayThisYearAndOtherYear() {
        let todayLate = instant("2026-12-16T14:00:00Z") // 23:00 KST same day
        XCTAssertEqual(formatHanaDateDivider(todayLate, now: now, locale: ko, timeZone: seoul), "오늘")
        XCTAssertEqual(formatHanaDateDivider(todayLate, now: now, locale: en, timeZone: seoul), "Today")
        let yesterday = instant("2026-12-15T03:00:00Z")
        XCTAssertEqual(formatHanaDateDivider(yesterday, now: now, locale: ko, timeZone: seoul), "어제")
        XCTAssertEqual(formatHanaDateDivider(yesterday, now: now, locale: en, timeZone: seoul), "Yesterday")
        let thisYear = instant("2026-12-01T03:00:00Z") // Tuesday
        XCTAssertEqual(formatHanaDateDivider(thisYear, now: now, locale: ko, timeZone: seoul), "12월 1일 (화)")
        XCTAssertEqual(formatHanaDateDivider(thisYear, now: now, locale: en, timeZone: seoul), "Tue, Dec 1")
        let otherYear = instant("2025-11-06T03:00:00Z")
        XCTAssertEqual(formatHanaDateDivider(otherYear, now: now, locale: ko, timeZone: seoul), "2025년 11월 6일")
        XCTAssertEqual(formatHanaDateDivider(otherYear, now: now, locale: en, timeZone: seoul), "Nov 6, 2025")
        let earlyKst = instant("2026-12-15T15:10:00Z") // 00:10 KST on the 16th
        XCTAssertEqual(formatHanaDateDivider(earlyKst, now: now, locale: ko, timeZone: seoul), "오늘")
    }

    func testConversationListTimeUsesClockDateOrFullDate() {
        let today = instant("2026-12-16T06:12:00Z")
        XCTAssertEqual(formatHanaConversationListTime(today, now: now, locale: ko, timeZone: seoul), "오후 3:12")
        XCTAssertEqual(formatHanaConversationListTime(today, now: now, locale: en, timeZone: seoul), "3:12 PM")
        let thisYear = instant("2026-12-15T03:00:00Z")
        XCTAssertEqual(formatHanaConversationListTime(thisYear, now: now, locale: ko, timeZone: seoul), "12/15")
        XCTAssertEqual(formatHanaConversationListTime(thisYear, now: now, locale: en, timeZone: seoul), "Dec 15")
        let otherYear = instant("2025-11-06T03:00:00Z")
        XCTAssertEqual(formatHanaConversationListTime(otherYear, now: now, locale: ko, timeZone: seoul), "2025. 11. 6.")
        XCTAssertEqual(formatHanaConversationListTime(otherYear, now: now, locale: en, timeZone: seoul), "11/6/2025")
    }

    func testMessageGroupControlsTimeCaptionAndBubbleCorners() {
        XCTAssertEqual(HMessageGroup.allCases, [.single, .first, .middle, .last])
        XCTAssertEqual(HMessageTimeDisplay.allCases, [.hover, .last, .always])
        XCTAssertTrue(hanaMessageShowsTime(.single, .last))
        XCTAssertTrue(hanaMessageShowsTime(.last, .last))
        XCTAssertFalse(hanaMessageShowsTime(.first, .last))
        XCTAssertFalse(hanaMessageShowsTime(.middle, .last))
        XCTAssertTrue(hanaMessageShowsTime(.middle, .always))
        XCTAssertFalse(hanaMessageShowsTime(.last, .hover))

        XCTAssertFalse(hanaMessageTightCorners(.single).top || hanaMessageTightCorners(.single).bottom)
        XCTAssertTrue(hanaMessageTightCorners(.first) == (top: false, bottom: true))
        XCTAssertTrue(hanaMessageTightCorners(.middle) == (top: true, bottom: true))
        XCTAssertTrue(hanaMessageTightCorners(.last) == (top: true, bottom: false))
    }

    func testStringsCarryMessengerLabels() {
        XCTAssertEqual(HanaStrings.korean.today, "오늘")
        XCTAssertEqual(HanaStrings.korean.yesterday, "어제")
        XCTAssertEqual(HanaStrings.korean.newMessages, "새 메시지")
        XCTAssertEqual(HanaStrings.korean.noMessages, "대화 없음")
        XCTAssertEqual(HanaStrings.english.newMessages, "New messages")
        XCTAssertEqual(HanaStrings.english.noMessages, "No messages")
    }

    func testMessengerComponentsInstantiate() {
        let date = instant("2026-12-15T06:12:00Z")
        let divider = HConversationDateDivider(date: date, now: now)
        let unread = HConversationUnreadDivider()
        let unreadCustom = HConversationUnreadDivider(label: "Unread")
        let row = HConversationListItem(
            title: "Hana",
            preview: "Deploy finished",
            time: date,
            unread: 3,
            running: false,
            active: true,
            now: now,
            action: AnyView(HIconButton(icon: .moreHorizontal, label: "More", variant: .plain, size: .sm) {}),
            onTap: {}
        )
        let emptyRow = HConversationListItem(title: "Dot", running: true)
        let header = HConversationHeader(title: "Hana", status: "Online", onTap: {})
        let headerPlain = HConversationHeader(title: "Dot")
        let message = HMessage(role: .user, group: .first, time: date, timeDisplay: .always) {
            HText("First")
        }
        let avatarPlain = HAvatar(name: "Hana", colorful: false)
        let persona = HPersonaHeader(
            title: "Hana",
            status: "Replying",
            start: AnyView(HIconButton(icon: .menu, label: "Open sidebar", variant: .plain, size: .sm) {}),
            end: AnyView(HIconButton(icon: .moreHorizontal, label: "More", variant: .soft, size: .sm) {})
        )
        let personaPlain = HPersonaHeader(title: "Dot", scrim: true)
        XCTAssertNotNil(divider)
        XCTAssertNotNil(unread)
        XCTAssertNotNil(unreadCustom)
        XCTAssertNotNil(row)
        XCTAssertNotNil(emptyRow)
        XCTAssertNotNil(header)
        XCTAssertNotNil(headerPlain)
        XCTAssertNotNil(message)
        XCTAssertNotNil(avatarPlain)
        XCTAssertNotNil(persona)
        XCTAssertNotNil(personaPlain)
    }

    func testPersonaHeaderMatchesWebGeometry() {
        let space = HanaSpace()
        let radius = HanaRadius()
        XCTAssertEqual(HPersonaHeader.avatarSize, 56)
        XCTAssertEqual(HPersonaHeader.capCornerRadius(status: nil, radius: radius), radius.md)
        XCTAssertEqual(HPersonaHeader.capCornerRadius(status: "", radius: radius), radius.md)
        XCTAssertEqual(HPersonaHeader.capCornerRadius(status: "Replying", radius: radius), radius.lg)
        XCTAssertEqual(HPersonaHeader.capOverlap(space: space), 12)
        XCTAssertEqual(HPersonaHeader.capMinWidth(space: space), 88)
        // Inner circle space is 56 - 2 * space.s1 = 52; the default avatar is 48 (space.s11), like the web Avatar 48.
        XCTAssertEqual(HPersonaHeader.avatarSize - space.s1 * 2, 52)
        XCTAssertEqual(space.s11, 48)
    }
}
