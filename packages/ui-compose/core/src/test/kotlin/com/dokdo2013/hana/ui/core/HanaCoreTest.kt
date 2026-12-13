package com.dokdo2013.hana.ui.core

import androidx.compose.ui.state.ToggleableState
import com.dokdo2013.hana.ui.tokens.HanaDarkColorScheme
import com.dokdo2013.hana.ui.tokens.HanaLightColorScheme
import com.dokdo2013.hana.ui.tokens.HanaTypography
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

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
}
