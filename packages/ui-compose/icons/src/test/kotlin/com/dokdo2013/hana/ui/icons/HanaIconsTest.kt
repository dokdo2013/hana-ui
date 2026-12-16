package com.dokdo2013.hana.ui.icons

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotEquals
import org.junit.Test

class HanaIconsTest {
    @Test
    fun uiIconCatalogComplete() {
        assertEquals(206, HIconName.entries.size)
        assertEquals(HIconName.Search, HIconName.resolve("search"))
        assertEquals(HIconName.Repeat, HIconName.fromRaw("repeat"))
        assertNotEquals(
            HIconName.Search.drawableRes(HIconWeight.Regular),
            HIconName.Search.drawableRes(HIconWeight.Bold),
        )
    }
}
