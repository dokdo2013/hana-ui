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
        val accessibleBlue = HanaAccent(Color(0xFF2563EB)).applyTo(HanaLightColorScheme)
        assertEquals(Color(0xFF2563EB), accessibleBlue.accent)
        assertEquals(HanaPrimitives.gray0, accessibleBlue.textOnAccent)

        val explicitBlue = HanaAccent(Color(0xFF3182F6), textOnAccent = HanaPrimitives.gray0).applyTo(HanaLightColorScheme)
        assertEquals(Color(0xFF3182F6), explicitBlue.accent)
        assertEquals(HanaPrimitives.gray0, explicitBlue.textOnAccent)

        val autoBlue = HanaAccent(Color(0xFF3182F6)).applyTo(HanaLightColorScheme)
        assertEquals(HanaPrimitives.gray0, autoBlue.textOnAccent)
        assertTrue(contrastRatio(autoBlue.accent, autoBlue.textOnAccent) >= 4.5)
        assertTrue(contrastRatio(autoBlue.accentHover, autoBlue.textOnAccent) >= 4.5)
        assertTrue(contrastRatio(autoBlue.accentPressed, autoBlue.textOnAccent) >= 4.5)

        val yellow = HanaAccent(Color(0xFFF2C230)).applyTo(HanaLightColorScheme)
        assertEquals(HanaPrimitives.gray12, yellow.textOnAccent)
    }

    @Test
    fun customAccentMeetsWcagAaContrastForEdgeColors() {
        val testCases = listOf(
            Color(0xFF777777) to HanaPrimitives.gray0,
            Color(0xFF888888) to HanaPrimitives.gray12,
            Color(0xFF999999) to HanaPrimitives.gray12,
            Color(0xFF18181B) to HanaPrimitives.gray0,
            Color(0xFFF4F4F5) to HanaPrimitives.gray12,
            Color(0xFF2563EB) to HanaPrimitives.gray0,
            Color(0xFFFACC15) to HanaPrimitives.gray12,
        )
        for ((accentColor, expectedFg) in testCases) {
            for (scheme in listOf(
                HanaAccent(accentColor).applyTo(HanaLightColorScheme),
                HanaAccent(accentColor).applyTo(HanaDarkColorScheme),
            )) {
                val mode = if (scheme.isDark) "Dark" else "Light"
                assertEquals("$mode mode fg for $accentColor", expectedFg, scheme.textOnAccent)
                for ((stateName, stateColor) in listOf(
                    "accent" to scheme.accent,
                    "accentHover" to scheme.accentHover,
                    "accentPressed" to scheme.accentPressed,
                )) {
                    assertTrue(
                        "$mode mode $stateName contrast < 4.5 for $accentColor",
                        contrastRatio(stateColor, scheme.textOnAccent) >= 4.5,
                    )
                }
            }
        }
        // #777777 fails raw WCAG AA against both white and #1C1917 yet resolves >= 4.5 across all states
        assertTrue(contrastRatio(Color(0xFF777777), HanaPrimitives.gray0) < 4.5)
        assertTrue(contrastRatio(Color(0xFF777777), HanaPrimitives.gray12) < 4.5)
        assertEquals(21.0, contrastRatio(Color.Black, Color.White), 0.01)
    }

    @Test
    fun windowClassFollowsBreakpoints() {
        assertEquals(HanaWindowClass.Compact, HanaWindowClass.fromWidth(390.dp))
        assertEquals(HanaWindowClass.Medium, HanaWindowClass.fromWidth(680.dp))
        assertEquals(HanaWindowClass.Expanded, HanaWindowClass.fromWidth(1024.dp))
    }
}
