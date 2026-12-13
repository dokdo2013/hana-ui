package com.dokdo2013.hana.ui.core

import com.dokdo2013.hana.ui.icons.HIconName
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import java.util.Locale

class HanaMobileTest {

    @Test
    fun normalizeOtpInputStripsNonDigitsAndTruncates() {
        assertEquals("123456", normalizeOtpInput("123-456", length = 6))
        assertEquals("123456", normalizeOtpInput("12 34 56 78", length = 6))
        assertEquals("42", normalizeOtpInput("ab4c2d", length = 6))
        assertEquals("", normalizeOtpInput("abcdef", length = 6))
        assertEquals("", normalizeOtpInput("", length = 6))
        assertEquals("1234", normalizeOtpInput("123456", length = 4))
        assertEquals("", normalizeOtpInput("123456", length = 0))
        assertEquals("", normalizeOtpInput("123456", length = -1))
    }

    @Test
    fun shouldFireOtpCompleteDeduplicatesAndResetsOnBackspace() {
        // Incomplete code does not fire
        assertFalse(shouldFireOtpComplete("12345", length = 6, lastCompleted = null))
        // Reaching length fires once
        assertTrue(shouldFireOtpComplete("123456", length = 6, lastCompleted = null))
        // Pressing Done or re-emitting the same completed code does not re-fire
        assertFalse(shouldFireOtpComplete("123456", length = 6, lastCompleted = "123456"))
        // After backspace (lastCompleted reset to null) and re-entry, it fires again
        assertTrue(shouldFireOtpComplete("123456", length = 6, lastCompleted = null))
        // Entering a different complete code also fires
        assertTrue(shouldFireOtpComplete("654321", length = 6, lastCompleted = "123456"))
        // Non-positive length never fires
        assertFalse(shouldFireOtpComplete("", length = 0, lastCompleted = null))
    }

    @Test
    fun swipeActionConfigPreservesToneAndDismissBehavior() {
        var triggered = false
        val deleteAction = HSwipeAction(
            label = "Delete",
            icon = HIconName.Check,
            tone = HSwipeActionTone.Destructive,
            dismissOnAction = true,
            onAction = { triggered = true },
        )
        val archiveAction = HSwipeAction(
            label = "Pin",
            icon = HIconName.CheckCircle,
        ) {}

        assertEquals("Delete", deleteAction.label)
        assertEquals(HSwipeActionTone.Destructive, deleteAction.tone)
        assertTrue(deleteAction.dismissOnAction)
        deleteAction.onAction()
        assertTrue(triggered)

        assertEquals(HSwipeActionTone.Neutral, archiveAction.tone)
        assertFalse(archiveAction.dismissOnAction)
    }

    @Test
    fun permissionStateAndPromptActionLabelsResolveByLocale() {
        val en = HanaStrings.forLocale(Locale.US)
        val ko = HanaStrings.forLocale(Locale.KOREAN)

        assertEquals(listOf(HPermissionState.Rationale, HPermissionState.PermanentlyDenied, HPermissionState.Granted), HPermissionState.entries)
        assertEquals(en.grantPermission, permissionPromptActionLabel(HPermissionState.Rationale, en))
        assertEquals(en.openSettings, permissionPromptActionLabel(HPermissionState.PermanentlyDenied, en))
        assertEquals(en.confirm, permissionPromptActionLabel(HPermissionState.Granted, en))

        assertEquals(ko.grantPermission, permissionPromptActionLabel(HPermissionState.Rationale, ko))
        assertEquals(ko.openSettings, permissionPromptActionLabel(HPermissionState.PermanentlyDenied, ko))

        assertEquals(
            "Allow Camera",
            permissionPromptActionLabel(HPermissionState.Rationale, en, requestLabel = "Allow Camera"),
        )
        assertEquals(
            "Go to App Settings",
            permissionPromptActionLabel(HPermissionState.PermanentlyDenied, en, settingsLabel = "Go to App Settings"),
        )
    }

    @Test
    fun clampCarouselIndexAndPageFractionHandleBounds() {
        assertEquals(0, clampCarouselIndex(-2, itemCount = 5))
        assertEquals(0, clampCarouselIndex(0, itemCount = 5))
        assertEquals(3, clampCarouselIndex(3, itemCount = 5))
        assertEquals(4, clampCarouselIndex(9, itemCount = 5))
        assertEquals(0, clampCarouselIndex(2, itemCount = 0))
        assertEquals(0, clampCarouselIndex(1, itemCount = -3))

        assertEquals(0f, carouselPageFraction(0, 0f, itemCount = 0), 0.0001f)
        assertEquals(0f, carouselPageFraction(0, 0f, itemCount = 1), 0.0001f)
        assertEquals(0f, carouselPageFraction(0, 0f, itemCount = 5), 0.0001f)
        assertEquals(0.5f, carouselPageFraction(2, 0f, itemCount = 5), 0.0001f)
        assertEquals(1f, carouselPageFraction(4, 0f, itemCount = 5), 0.0001f)
        assertEquals(0.625f, carouselPageFraction(2, 0.5f, itemCount = 5), 0.0001f)
        assertEquals(1f, carouselPageFraction(4, 0.5f, itemCount = 5), 0.0001f)

        // External PagerState pageCount smaller than itemCount clamps safely within effectiveCount
        val externalEffectiveCount = 3
        assertEquals(2, clampCarouselIndex(index = 4, itemCount = externalEffectiveCount))
        assertEquals(0, clampCarouselIndex(index = 1, itemCount = 0))
    }
}
