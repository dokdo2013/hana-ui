package com.dokdo2013.hana.ui.tokens

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class HanaTokensTest {
    @Test
    fun colorSchemesMatchLightAndDark() {
        assertFalse(HanaLightColorScheme.isDark)
        assertTrue(HanaDarkColorScheme.isDark)
        assertEquals(HanaPrimitives.yellow6, HanaLightColorScheme.accent)
        assertEquals(HanaPrimitives.grayDark1, HanaDarkColorScheme.background)
    }

    @Test
    fun spacingAndRadiusScale() {
        val space = HanaSpace()
        assertEquals(16.dp, space.s6)
        val radius = HanaRadius().scaled(1.5f)
        assertEquals(21.dp, radius.md)
        assertEquals(999.dp, radius.full)
    }

    @Test
    fun customAccentComputesContrastForeground() {
        val blue = HanaAccent(Color(0xFF3182F6)).applyTo(HanaLightColorScheme)
        assertEquals(Color(0xFF3182F6), blue.accent)
        assertEquals(HanaPrimitives.gray0, blue.textOnAccent)

        val yellow = HanaAccent(Color(0xFFF2C230)).applyTo(HanaLightColorScheme)
        assertEquals(HanaPrimitives.gray12, yellow.textOnAccent)
    }

    @Test
    fun windowClassFollowsBreakpoints() {
        assertEquals(HanaWindowClass.Compact, HanaWindowClass.fromWidth(390.dp))
        assertEquals(HanaWindowClass.Medium, HanaWindowClass.fromWidth(680.dp))
        assertEquals(HanaWindowClass.Expanded, HanaWindowClass.fromWidth(1024.dp))
    }
}
