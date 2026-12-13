package com.dokdo2013.hana.ui.charts

import com.dokdo2013.hana.ui.tokens.HanaDarkColorScheme
import com.dokdo2013.hana.ui.tokens.HanaLightColorScheme
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class HanaChartsTest {

    @Test
    fun chartBoundsScalesSeriesAndReferenceLine() {
        val series = listOf(
            HChartSeries("Requests", listOf(10f, 40f, 80f)),
            HChartSeries("Errors", listOf(2f, 5f, 12f)),
        )
        val bounds = computeChartBounds(series, referenceValue = 100f, includeZero = true, tickCount = 5)
        assertEquals(0f, bounds.min, 0.0001f)
        assertTrue(bounds.max >= 100f)
        assertEquals(5, bounds.ticks.size)
        assertEquals(bounds.min, bounds.ticks.first(), 0.0001f)
        assertEquals(bounds.max, bounds.ticks.last(), 0.0001f)
    }

    @Test
    fun chartBoundsHandlesEmptySeries() {
        val bounds = computeChartBounds(emptyList())
        assertEquals(0f, bounds.min, 0.0001f)
        assertEquals(1f, bounds.max, 0.0001f)
    }

    @Test
    fun meterNormalizationClampsSafely() {
        assertEquals(0.5f, normalizeMeterFraction(50f, 0f, 100f), 0.0001f)
        assertEquals(0f, normalizeMeterFraction(-10f, 0f, 100f), 0.0001f)
        assertEquals(1f, normalizeMeterFraction(150f, 0f, 100f), 0.0001f)
        assertEquals(0f, normalizeMeterFraction(50f, 100f, 100f), 0.0001f)
    }

    @Test
    fun dataColorPaletteCyclesAcrossAllEightTokens() {
        val lightSet = (0 until 8).map { HanaLightColorScheme.dataColorAt(it) }.toSet()
        val darkSet = (0 until 8).map { HanaDarkColorScheme.dataColorAt(it) }.toSet()
        assertEquals(8, lightSet.size)
        assertEquals(8, darkSet.size)
        assertEquals(HanaLightColorScheme.data1, HanaLightColorScheme.dataColorAt(8))
    }
}
