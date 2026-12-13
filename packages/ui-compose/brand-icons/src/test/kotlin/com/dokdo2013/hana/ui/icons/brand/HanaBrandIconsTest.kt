package com.dokdo2013.hana.ui.icons.brand

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Test

class HanaBrandIconsTest {
    @Test
    fun brandIconCatalogAndFallback() {
        assertEquals(600, HBrandIconName.entries.size)
        assertEquals(HBrandIconName.Github, resolveBrandIcon("github"))
        assertEquals(HBrandIconName.OnePassword, resolveBrandIcon("1password"))
        assertNotNull(HBrandIconName.Github.colorRes)
        assertNull(HBrandIconName.Antigravity.colorRes)
        assertEquals(
            HBrandIconName.Antigravity.monoRes,
            HBrandIconName.Antigravity.drawableRes(color = true),
        )
    }
}
