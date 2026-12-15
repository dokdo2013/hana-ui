package com.dokdo2013.hana.ui.core

import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.compositionLocalWithComputedDefaultOf
import androidx.compose.runtime.remember
import androidx.compose.ui.platform.LocalConfiguration
import java.util.Locale

/**
 * Localized UI strings for Hana UI Compose components.
 * Defaults to Korean when the system locale language is `ko`, otherwise English.
 */
@Immutable
data class HanaStrings(
    val back: String = "Back",
    val close: String = "Close",
    val closeSheet: String = "Close sheet",
    val closeDrawer: String = "Close drawer",
    val cancel: String = "Cancel",
    val confirm: String = "Confirm",
    val dismiss: String = "Dismiss",
    val loading: String = "Loading",
    val noData: String = "No data",
    val noItems: String = "No items",
    val search: String = "Search",
    val clearSearch: String = "Clear search",
    val decrease: String = "Decrease",
    val increase: String = "Increase",
    val minimum: String = "Minimum",
    val maximum: String = "Maximum",
    val select: String = "Select",
    val searchOrSelect: String = "Search or select",
    val searchOptions: String = "Search options",
    val noMatches: String = "No matches",
    val searchCommands: String = "Search commands",
    val noCommandsFound: String = "No commands found",
    val addTag: String = "Add tag",
    val calloutNote: String = "Note",
    val calloutTip: String = "Tip",
    val calloutImportant: String = "Important",
    val calloutWarning: String = "Warning",
    val calloutCaution: String = "Caution",
    val done: String = "Done",
    val openSettings: String = "Open Settings",
    val share: String = "Share",
    val previous: String = "Previous",
    val next: String = "Next",
    val notNow: String = "Not now",
    val grantPermission: String = "Allow",
    val today: String = "Today",
    val yesterday: String = "Yesterday",
    val newMessages: String = "New messages",
    val noMessages: String = "No messages",
) {
    companion object {
        val English = HanaStrings()

        val Korean = HanaStrings(
            back = "뒤로",
            close = "닫기",
            closeSheet = "시트 닫기",
            closeDrawer = "서랍 닫기",
            cancel = "취소",
            confirm = "확인",
            dismiss = "닫기",
            loading = "불러오는 중",
            noData = "데이터 없음",
            noItems = "항목 없음",
            search = "검색",
            clearSearch = "검색어 지우기",
            decrease = "감소",
            increase = "증가",
            minimum = "최솟값",
            maximum = "최댓값",
            select = "선택",
            searchOrSelect = "검색 또는 선택",
            searchOptions = "옵션 검색",
            noMatches = "일치하는 항목 없음",
            searchCommands = "명령 검색",
            noCommandsFound = "일치하는 명령 없음",
            addTag = "태그 추가",
            calloutNote = "참고",
            calloutTip = "팁",
            calloutImportant = "중요",
            calloutWarning = "주의",
            calloutCaution = "경고",
            done = "완료",
            openSettings = "설정 열기",
            share = "공유",
            previous = "이전",
            next = "다음",
            notNow = "나중에",
            grantPermission = "허용",
            today = "오늘",
            yesterday = "어제",
            newMessages = "새 메시지",
            noMessages = "대화 없음",
        )

        fun forLocale(locale: Locale = Locale.getDefault()): HanaStrings =
            if (locale.language.equals("ko", ignoreCase = true)) Korean else English
    }
}

@Composable
fun rememberHanaStrings(): HanaStrings {
    val locales = LocalConfiguration.current.locales
    val locale = if (!locales.isEmpty) locales[0] else Locale.getDefault()
    return remember(locale) { HanaStrings.forLocale(locale) }
}

/** Current UI locale from the composition configuration (first configured locale, else the JVM default). */
@Composable
fun currentHanaLocale(): Locale {
    val locales = LocalConfiguration.current.locales
    return if (!locales.isEmpty) locales[0] else Locale.getDefault()
}

val LocalHanaStrings = compositionLocalWithComputedDefaultOf {
    val locales = LocalConfiguration.currentValue.locales
    val locale = if (!locales.isEmpty) locales[0] else Locale.getDefault()
    HanaStrings.forLocale(locale)
}
