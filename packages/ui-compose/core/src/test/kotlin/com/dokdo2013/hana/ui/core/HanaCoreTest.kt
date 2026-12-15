package com.dokdo2013.hana.ui.core

import androidx.compose.ui.state.ToggleableState
import com.dokdo2013.hana.ui.tokens.HanaDarkColorScheme
import com.dokdo2013.hana.ui.tokens.HanaLightColorScheme
import com.dokdo2013.hana.ui.tokens.HanaTypography
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import java.util.Locale

class HanaCoreTest {

    @Test
    fun toastStateManagesQueueAndUpsertById() {
        val state = HToastState(maxVisible = 2)
        val id1 = state.show("First", id = "a")
        state.show("Second", id = "b")
        assertEquals(2, state.items.size)

        // Updating existing ID replaces in-place without growing queue.
        state.show("First Updated", id = id1)
        assertEquals(2, state.items.size)
        assertEquals("First Updated", state.items.first().title)

        // Exceeding maxVisible drops oldest.
        state.show("Third", id = "c")
        assertEquals(listOf("b", "c"), state.items.map { it.id })

        state.dismiss("b")
        assertEquals(listOf("c"), state.items.map { it.id })
        state.clear()
        assertTrue(state.items.isEmpty())
    }

    @Test
    fun avatarToneMatchesWebHash() {
        // Expected values computed with the web hash (node): h = (h * 31 + charCode) >>> 0 over the trimmed name, h % 8 + 1.
        assertEquals(1, hanaAvatarTone("하나"))
        assertEquals(4, hanaAvatarTone("Hyeonwoo Kim"))
        assertEquals(1, hanaAvatarTone(""))
        assertEquals(5, hanaAvatarTone("Hana"))
        assertEquals(5, hanaAvatarTone("  Hana  "))
        assertEquals(8, hanaAvatarTone("닷"))
        for (name in listOf("a", "Zed", "에이닷올", "Very long name with many words to overflow 32 bits")) {
            assertTrue(hanaAvatarTone(name) in 1..8)
        }
    }

    @Test
    fun stringsCarryMessengerLabels() {
        assertEquals("오늘", HanaStrings.Korean.today)
        assertEquals("어제", HanaStrings.Korean.yesterday)
        assertEquals("새 메시지", HanaStrings.Korean.newMessages)
        assertEquals("대화 없음", HanaStrings.Korean.noMessages)
        assertEquals("Today", HanaStrings.English.today)
        assertEquals("No messages", HanaStrings.English.noMessages)
    }

    @Test
    fun highlightRangesFindsCaseInsensitiveMatches() {
        val ranges = findHighlightRanges("Hana UI builds hana apps", "HANA")
        assertEquals(listOf(0..3, 15..18), ranges)
        assertTrue(findHighlightRanges("Hello", "").isEmpty())
    }

    @Test
    fun avatarInitialsExtractsExpectedLetters() {
        assertEquals("HW", avatarInitials("Hyeon Woo"))
        assertEquals("HA", avatarInitials("Hana"))
        assertEquals("JD", avatarInitials("John Middle Doe"))
        assertEquals("", avatarInitials("   "))
        assertEquals("", avatarInitials(null))
    }

    @Test
    fun badgeCountFormattingRespectsMaxAndZero() {
        assertNull(formatBadgeCount(null))
        assertNull(formatBadgeCount(0, showZero = false))
        assertEquals("0", formatBadgeCount(0, showZero = true))
        assertEquals("7", formatBadgeCount(7))
        assertEquals("99+", formatBadgeCount(120, max = 99))
    }

    @Test
    fun toggleGroupSelectionSupportsSingleAndMulti() {
        assertEquals(setOf("a"), toggleGroupSelection(emptySet(), "a", multiple = false))
        assertEquals(setOf("b"), toggleGroupSelection(setOf("a"), "b", multiple = false))
        assertEquals(emptySet<String>(), toggleGroupSelection(setOf("a"), "a", multiple = false, allowEmpty = true))
        assertEquals(setOf("a"), toggleGroupSelection(setOf("a"), "a", multiple = false, allowEmpty = false))

        assertEquals(setOf("a", "b"), toggleGroupSelection(setOf("a"), "b", multiple = true))
        assertEquals(setOf("b"), toggleGroupSelection(setOf("a", "b"), "a", multiple = true))
    }

    @Test
    fun numberFieldStepClampsToMinMax() {
        assertEquals(5.0, stepNumberValue(4.0, +1, step = 1.0, min = 0.0, max = 10.0), 0.0001)
        assertEquals(10.0, stepNumberValue(9.5, +1, step = 1.0, min = 0.0, max = 10.0), 0.0001)
        assertEquals(0.0, stepNumberValue(0.5, -1, step = 1.0, min = 0.0, max = 10.0), 0.0001)
        assertEquals(7.5, clampAndStepHNumber(5.0, +1, step = 2.5, min = 0.0, max = 10.0), 0.0001)
        assertEquals(0.0, clampAndStepHNumber(Double.NaN, +1, step = 1.0, min = 0.0, max = 10.0), 0.0001)
    }

    @Test
    fun numberFieldDraftParsesLocaleDecimalsAndRejectsIncompleteOrNonFinite() {
        assertNull(parseHNumberDraft(""))
        assertNull(parseHNumberDraft("   "))
        assertNull(parseHNumberDraft("-"))
        assertNull(parseHNumberDraft("+"))
        assertNull(parseHNumberDraft("."))
        assertNull(parseHNumberDraft("NaN"))
        assertNull(parseHNumberDraft("Infinity"))
        assertNull(parseHNumberDraft("-Infinity"))
        assertNull(parseHNumberDraft("12f"))
        assertNull(parseHNumberDraft("12d"))
        assertNull(parseHNumberDraft("abc"))

        assertEquals(1.0, parseHNumberDraft("1.")!!, 0.0001)
        assertEquals(-4.5, parseHNumberDraft("-4.5")!!, 0.0001)
        assertEquals(12.5, parseHNumberDraft("12,5")!!, 0.0001)
        assertEquals(1234.56, parseHNumberDraft("1,234.56")!!, 0.0001)
        assertEquals(1234.56, parseHNumberDraft("1.234,56")!!, 0.0001)
        assertEquals(-7.25, parseHNumberDraft("\u22127,25")!!, 0.0001)
        assertEquals(100.0, parseHNumberDraft("150", min = 0.0, max = 100.0)!!, 0.0001)
        assertEquals(0.0, parseHNumberDraft("-20", min = 0.0, max = 100.0)!!, 0.0001)

        // Locale-specific DecimalFormatSymbols parsing
        assertEquals(1234.0, parseHNumberDraft("1,234", locale = Locale.US)!!, 0.0001)
        assertEquals(1234567.0, parseHNumberDraft("1,234,567", locale = Locale.US)!!, 0.0001)
        assertEquals(1234.56, parseHNumberDraft("1,234.56", locale = Locale.US)!!, 0.0001)
        assertEquals(1.25, parseHNumberDraft("1,25", locale = Locale.GERMANY)!!, 0.0001)
        assertEquals(1.234, parseHNumberDraft("1,234", locale = Locale.GERMANY)!!, 0.0001)
        assertEquals(1234.0, parseHNumberDraft("1.234", locale = Locale.GERMANY)!!, 0.0001)
        assertEquals(1234.56, parseHNumberDraft("1.234,56", locale = Locale.GERMANY)!!, 0.0001)

        val previousLocale = Locale.getDefault()
        try {
            Locale.setDefault(Locale.US)
            assertEquals(1234.0, parseHNumberDraft("1,234")!!, 0.0001)
            Locale.setDefault(Locale.GERMANY)
            assertEquals(1.25, parseHNumberDraft("1,25")!!, 0.0001)
        } finally {
            Locale.setDefault(previousLocale)
        }

        // Blur without typing (didEdit = false) or disabled must never rewrite unrounded values
        assertNull(resolveHNumberCommit(draftText = "1", didEdit = false, enabled = true))
        assertNull(resolveHNumberCommit(draftText = "42", didEdit = true, enabled = false))
        assertEquals(
            1000.0,
            resolveHNumberCommit(draftText = "1,234", didEdit = true, enabled = true, max = 1000.0, locale = Locale.US)!!,
            0.0001,
        )
        assertEquals(
            1.25,
            resolveHNumberCommit(draftText = "1,25", didEdit = true, enabled = true, locale = Locale.GERMANY)!!,
            0.0001,
        )
    }

    @Test
    fun tagInputNormalizesDedupesAndCaps() {
        assertEquals(listOf("android"), addTagValue(emptyList(), "  android  "))
        assertEquals(listOf("android"), addTagValue(listOf("android"), "android"))
        assertEquals(listOf("a", "b"), addTagValue(listOf("a", "b"), "c", maxTags = 2))
    }

    @Test
    fun checkboxGroupParentStateComputesTriState() {
        val all = listOf("a", "b", "c")
        assertEquals(ToggleableState.Off, checkboxGroupParentState(emptySet(), all))
        assertEquals(ToggleableState.Indeterminate, checkboxGroupParentState(setOf("a"), all))
        assertEquals(ToggleableState.On, checkboxGroupParentState(setOf("a", "b", "c"), all))
    }

    @Test
    fun sliderSnapsAndClamps() {
        assertEquals(0.5f, snapSliderValue(0.52f, 0f..1f, step = 0.1f), 0.0001f)
        assertEquals(1f, snapSliderValue(1.5f, 0f..1f, step = 0.25f), 0.0001f)
        assertEquals(0f, snapSliderValue(-0.3f, 0f..1f), 0.0001f)
        // Snapping relative to minValue (not 0)
        assertEquals(3f, snapSliderValue(2.8f, 1f..5f, step = 2f), 0.0001f)
        assertEquals(13f, snapSliderValue(12.2f, 10f..20f, step = 3f), 0.0001f)
        assertEquals(10f, snapSliderValue(Float.NaN, 10f..20f, step = 2f), 0.0001f)
        // Step snap reaches maxValue on non-divisible ranges like 0..10 step 3
        assertEquals(10f, snapSliderValue(10f, 0f..10f, step = 3f), 0.0001f)
        assertEquals(10f, snapSliderValue(9.995f, 0f..10f, step = 3f), 0.0001f)
        assertEquals(10f, snapSliderValue(9.6f, 0f..10f, step = 3f), 0.0001f)
        assertEquals(9f, snapSliderValue(9.4f, 0f..10f, step = 3f), 0.0001f)
        assertEquals(
            10f,
            sliderValueFromX(90f, widthPx = 100f, thumbRadiusPx = 10f, range = 0f..10f, step = 3f),
            0.0001f,
        )
    }

    @Test
    fun sliderRangeHelpersLockThumbAndFormatWithUsLocale() {
        assertEquals(0.5f, sliderFraction(15f, 10f..20f), 0.0001f)
        assertEquals(0f, sliderFraction(10f, 10f..10f), 0.0001f)
        assertEquals(10f, sliderValueFromX(10f, widthPx = 100f, thumbRadiusPx = 10f, range = 10f..20f), 0.0001f)
        assertEquals(20f, sliderValueFromX(90f, widthPx = 100f, thumbRadiusPx = 10f, range = 10f..20f), 0.0001f)

        // Overlapping thumbs pick End when dragging right, Start when dragging left
        assertEquals(HSliderThumb.End, pickActiveSliderThumb(60f, 50f..50f))
        assertEquals(HSliderThumb.Start, pickActiveSliderThumb(40f, 50f..50f))

        // Locked Start thumb clamps at current endInclusive instead of crossing/swapping
        val clampedStart = updateSliderRange(
            activeThumb = HSliderThumb.Start,
            targetValue = 90f,
            currentRange = 20f..60f,
            valueRange = 0f..100f,
            step = 1f,
        )
        assertEquals(60f..60f, clampedStart)

        val snappedEndToMax = updateSliderRange(
            activeThumb = HSliderThumb.End,
            targetValue = 9.995f,
            currentRange = 0f..9f,
            valueRange = 0f..10f,
            step = 3f,
        )
        assertEquals(0f..10f, snappedEndToMax)

        val previousLocale = Locale.getDefault()
        try {
            Locale.setDefault(Locale.FRANCE)
            assertEquals("0.50", formatSliderValue(0.5f, step = 0.1f))
            assertEquals("42", formatSliderValue(42f, step = 1f))
        } finally {
            Locale.setDefault(previousLocale)
        }
    }

    @Test
    fun hanaStringsResolvesKoreanAndEnglishLocales() {
        val ko = HanaStrings.forLocale(Locale.KOREAN)
        assertEquals("뒤로", ko.back)
        assertEquals("닫기", ko.close)
        assertEquals("취소", ko.cancel)
        assertEquals("확인", ko.confirm)
        assertEquals("데이터 없음", ko.noData)
        assertEquals("최솟값", ko.minimum)
        assertEquals("최댓값", ko.maximum)

        val en = HanaStrings.forLocale(Locale.US)
        assertEquals("Back", en.back)
        assertEquals("Close", en.close)
        assertEquals("Cancel", en.cancel)
        assertEquals("Confirm", en.confirm)
        assertEquals("No data", en.noData)
        assertEquals("Minimum", en.minimum)
        assertEquals("Maximum", en.maximum)
    }

    @Test
    fun selectAndCommandFilteringWorks() {
        val opts = listOf(
            HSelectOption("kr", "Korea", group = "Asia"),
            HSelectOption("jp", "Japan", group = "Asia"),
            HSelectOption("us", "United States", group = "Americas"),
        )
        assertEquals(listOf("kr"), filterSelectOptions(opts, "kor").map { it.value })
        assertEquals(2, filterSelectOptions(opts, "asia").size)

        val groups = listOf(
            HCommandGroup(
                id = "nav",
                heading = "Navigation",
                items = listOf(
                    HCommandItem("home", "Go Home", keywords = listOf("start"), onSelect = {}),
                    HCommandItem("settings", "Open Settings", onSelect = {}),
                ),
            ),
        )
        assertEquals(listOf("home"), filterCommandGroups(groups, "start").flatMap { it.items }.map { it.id })
    }

    @Test
    fun accordionAndTableSortingWork() {
        assertEquals(setOf("a"), toggleAccordionValue(emptySet(), "a", multiple = false))
        assertEquals(setOf("b"), toggleAccordionValue(setOf("a"), "b", multiple = false))
        assertEquals(setOf("a", "b"), toggleAccordionValue(setOf("a"), "b", multiple = true))

        val rows = listOf("Charlie", "Alice", "Bob")
        val asc = sortTableRows(rows, HTableSort("name", HSortDirection.Asc)) { r, _ -> r }
        val desc = sortTableRows(rows, HTableSort("name", HSortDirection.Desc)) { r, _ -> r }
        assertEquals(listOf("Alice", "Bob", "Charlie"), asc)
        assertEquals(listOf("Charlie", "Bob", "Alice"), desc)
    }

    @Test
    fun apiEnumsAndTokensCoverAllExpectedVariants() {
        assertEquals(6, HButtonVariant.entries.size)
        assertEquals(3, HButtonTone.entries.size)
        assertEquals(12, HTextVariant.entries.size)
        assertEquals(4, HTagVariant.entries.size)
        assertEquals(3, HCardVariant.entries.size)
        assertEquals(2, HTabsVariant.entries.size)
        assertEquals(5, HStatusDotState.entries.size)
        assertEquals(7, HTone.entries.size)

        val typo = HanaTypography.default()
        HTextVariant.entries.forEach { variant ->
            assertTrue(typo.styleFor(variant).fontSize.value > 0f)
        }
        HTone.entries.forEach { tone ->
            HanaLightColorScheme.toneColors(tone)
            HanaDarkColorScheme.toneColors(tone)
        }
    }

    @Test
    fun tableSelectAllVisibleScopePreservesOffPageSelections() {
        val visible = setOf("r1", "r2")
        val offPage = setOf("r9")

        // Nothing selected: Visible mode adds only the visible page.
        assertEquals(visible, toggleTableSelectAll(emptySet(), visible, HTableSelectionScope.Visible))

        // Off-page selection survives while selecting the visible page.
        assertEquals(
            setOf("r1", "r2", "r9"),
            toggleTableSelectAll(offPage, visible, HTableSelectionScope.Visible),
        )

        // Fully selected visible page clears only those keys, keeping off-page keys.
        assertEquals(
            setOf("r9"),
            toggleTableSelectAll(setOf("r1", "r2", "r9"), visible, HTableSelectionScope.Visible),
        )

        // Partially selected visible page selects all of them and keeps off-page keys.
        assertEquals(
            setOf("r1", "r2", "r9"),
            toggleTableSelectAll(setOf("r1", "r9"), visible, HTableSelectionScope.Visible),
        )
    }

    @Test
    fun tableSelectAllAllScopeReplacesWholeSelection() {
        val visible = setOf("r1", "r2")

        // All mode drops off-page keys when selecting the visible page.
        assertEquals(visible, toggleTableSelectAll(setOf("r9"), visible, HTableSelectionScope.All))

        // All mode clears the whole set once the visible page is fully selected.
        assertEquals(
            emptySet<String>(),
            toggleTableSelectAll(setOf("r1", "r2", "r9"), visible, HTableSelectionScope.All),
        )

        // Empty page never reports "all selected" or wipes off-page selections.
        assertEquals(
            emptySet<String>(),
            toggleTableSelectAll(emptySet(), emptySet(), HTableSelectionScope.Visible),
        )
        assertEquals(
            setOf("r9"),
            toggleTableSelectAll(setOf("r9"), emptySet(), HTableSelectionScope.Visible),
        )
        assertEquals(
            setOf("r9"),
            toggleTableSelectAll(setOf("r9"), emptySet(), HTableSelectionScope.All),
        )
    }

    @Test
    fun tableSelectAllVisibleAndAllParityWithoutOffPageKeys() {
        val visible = setOf("r1", "r2")
        for (scope in HTableSelectionScope.entries) {
            assertEquals(visible, toggleTableSelectAll(emptySet(), visible, scope))
            assertEquals(visible, toggleTableSelectAll(setOf("r1"), visible, scope))
            assertEquals(emptySet<String>(), toggleTableSelectAll(visible, visible, scope))
        }
    }

    @Test
    fun windowPostureAndSelectionScopeExposeStableVariants() {
        assertEquals(
            listOf(HanaWindowPosture.Flat, HanaWindowPosture.Book, HanaWindowPosture.Tabletop),
            HanaWindowPosture.entries.toList(),
        )
        assertEquals(
            listOf(HTableSelectionScope.Visible, HTableSelectionScope.All),
            HTableSelectionScope.entries.toList(),
        )
    }
}
