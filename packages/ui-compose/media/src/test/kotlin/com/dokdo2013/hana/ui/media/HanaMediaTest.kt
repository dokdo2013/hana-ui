package com.dokdo2013.hana.ui.media

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class HanaMediaTest {

    @Test
    fun mediaGridColumnsScaleResponsively() {
        assertEquals(1, computeMediaGridColumns(360f, 200f, maxColumns = 4))
        assertEquals(2, computeMediaGridColumns(480f, 200f, maxColumns = 4))
        assertEquals(4, computeMediaGridColumns(1200f, 200f, maxColumns = 4))
        assertEquals(1, computeMediaGridColumns(0f, 200f, maxColumns = 4))
    }

    @Test
    fun infiniteScrollThresholdEvaluatesCorrectly() {
        assertTrue(shouldTriggerInfiniteLoad(lastVisibleIndex = 17, totalItemsCount = 20, threshold = 3))
        assertFalse(shouldTriggerInfiniteLoad(lastVisibleIndex = 10, totalItemsCount = 20, threshold = 3))
        assertFalse(shouldTriggerInfiniteLoad(lastVisibleIndex = 19, totalItemsCount = 20, hasMore = false))
        assertFalse(shouldTriggerInfiniteLoad(lastVisibleIndex = 19, totalItemsCount = 20, loading = true))
        assertFalse(shouldTriggerInfiniteLoad(lastVisibleIndex = 0, totalItemsCount = 0))
    }
}
