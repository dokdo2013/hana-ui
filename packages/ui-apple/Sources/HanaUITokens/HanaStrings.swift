import SwiftUI

/// Localized UI chrome strings for Hana UI Apple components.
/// Defaults follow the active SwiftUI `locale` (English or Korean) and can be overridden via `\.hanaStrings`.
public struct HanaStrings: Sendable, Equatable {
    public var back: String
    public var close: String
    public var cancel: String
    public var confirm: String
    public var noData: String
    public var decrease: String
    public var increase: String
    public var calloutNote: String
    public var calloutTip: String
    public var calloutImportant: String
    public var calloutWarning: String
    public var calloutCaution: String
    public var previous: String
    public var next: String
    public var zoom: String
    public var resetZoom: String
    public var minimum: String
    public var maximum: String
    public var selectAll: String
    public var selectRow: String
    public var expand: String
    public var collapse: String
    public var today: String
    public var yesterday: String
    public var newMessages: String
    public var noMessages: String

    public init(
        back: String = "Back",
        close: String = "Close",
        cancel: String = "Cancel",
        confirm: String = "Confirm",
        noData: String = "No data",
        decrease: String = "Decrease",
        increase: String = "Increase",
        calloutNote: String = "Note",
        calloutTip: String = "Tip",
        calloutImportant: String = "Important",
        calloutWarning: String = "Warning",
        calloutCaution: String = "Caution",
        previous: String = "Previous",
        next: String = "Next",
        zoom: String = "Zoom",
        resetZoom: String = "Reset",
        minimum: String = "Minimum",
        maximum: String = "Maximum",
        selectAll: String = "Select all",
        selectRow: String = "Select row",
        expand: String = "Expand",
        collapse: String = "Collapse",
        today: String = "Today",
        yesterday: String = "Yesterday",
        newMessages: String = "New messages",
        noMessages: String = "No messages"
    ) {
        self.back = back
        self.close = close
        self.cancel = cancel
        self.confirm = confirm
        self.noData = noData
        self.decrease = decrease
        self.increase = increase
        self.calloutNote = calloutNote
        self.calloutTip = calloutTip
        self.calloutImportant = calloutImportant
        self.calloutWarning = calloutWarning
        self.calloutCaution = calloutCaution
        self.previous = previous
        self.next = next
        self.zoom = zoom
        self.resetZoom = resetZoom
        self.minimum = minimum
        self.maximum = maximum
        self.selectAll = selectAll
        self.selectRow = selectRow
        self.expand = expand
        self.collapse = collapse
        self.today = today
        self.yesterday = yesterday
        self.newMessages = newMessages
        self.noMessages = noMessages
    }

    public static let english = HanaStrings()

    public static let korean = HanaStrings(
        back: "뒤로",
        close: "닫기",
        cancel: "취소",
        confirm: "확인",
        noData: "데이터 없음",
        decrease: "감소",
        increase: "증가",
        calloutNote: "참고",
        calloutTip: "팁",
        calloutImportant: "중요",
        calloutWarning: "주의",
        calloutCaution: "경고",
        previous: "이전",
        next: "다음",
        zoom: "확대",
        resetZoom: "원래 크기",
        minimum: "최솟값",
        maximum: "최댓값",
        selectAll: "전체 선택",
        selectRow: "행 선택",
        expand: "펼치기",
        collapse: "접기",
        today: "오늘",
        yesterday: "어제",
        newMessages: "새 메시지",
        noMessages: "대화 없음"
    )

    public static func forLocale(_ locale: Locale = .current) -> HanaStrings {
        let lang = locale.language.languageCode?.identifier.lowercased()
            ?? String(locale.identifier.lowercased().prefix(2))
        return lang == "ko" ? .korean : .english
    }
}

private struct HanaStringsKey: EnvironmentKey {
    static let defaultValue: HanaStrings? = nil
}

public extension EnvironmentValues {
    var hanaStrings: HanaStrings {
        get { self[HanaStringsKey.self] ?? .forLocale(locale) }
        set { self[HanaStringsKey.self] = newValue }
    }
}
