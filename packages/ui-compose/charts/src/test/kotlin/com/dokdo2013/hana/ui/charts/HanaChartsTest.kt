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
    fun meterRingPreservesOptionalMarker() {
        val withoutMarker = HMeterRing(label = "5시간", value = 10f, max = 100f)
        val withMarker = HMeterRing(label = "주", value = 81f, max = 100f, marker = 59f)
        assertEquals(null, withoutMarker.marker)
        assertEquals(59f, withMarker.marker)
    }

    @Test
    fun dataColorPaletteCyclesAcrossAllEightTokens() {
        val lightSet = (0 until 8).map { HanaLightColorScheme.dataColorAt(it) }.toSet()
        val darkSet = (0 until 8).map { HanaDarkColorScheme.dataColorAt(it) }.toSet()
        assertEquals(8, lightSet.size)
        assertEquals(8, darkSet.size)
        assertEquals(HanaLightColorScheme.data1, HanaLightColorScheme.dataColorAt(8))
    }

    @Test
    fun barGeometryAnchorsSignedBarsToZeroBaseline() {
        val height = 210f
        val signedSeries = listOf(HChartSeries("Delta", listOf(-10f, 0f, 10f)))
        val signedBounds = computeChartBounds(signedSeries, includeZero = true)

        val negGeo = computeBarGeometry(-10f, signedBounds, height)
        val zeroGeo = computeBarGeometry(0f, signedBounds, height)
        val posGeo = computeBarGeometry(10f, signedBounds, height)

        // All bars share the same zeroY baseline inside (0, height)
        assertTrue(zeroGeo.zeroY in 1f..(height - 1f))
        assertEquals(zeroGeo.zeroY, negGeo.zeroY, 0.001f)
        assertEquals(zeroGeo.zeroY, posGeo.zeroY, 0.001f)

        // 0f has zero height (does not draw a positive bar)
        assertEquals(0f, zeroGeo.height, 0.001f)

        // Positive bar grows upward from zeroY
        assertTrue(posGeo.height > 0f)
        assertTrue(posGeo.topY < posGeo.zeroY)
        assertEquals(posGeo.zeroY, posGeo.topY + posGeo.height, 0.01f)

        // Negative bar grows downward from zeroY
        assertTrue(negGeo.height > 0f)
        assertEquals(negGeo.zeroY, negGeo.topY, 0.01f)
        assertEquals(height, negGeo.topY + negGeo.height, 0.01f)
    }

    @Test
    fun barGeometryHandlesAllPositiveAllNegativeAndAllZero() {
        val height = 200f

        val posBounds = computeChartBounds(listOf(HChartSeries("Pos", listOf(10f, 20f))), includeZero = true)
        val posBar = computeBarGeometry(10f, posBounds, height)
        assertEquals(height, posBar.zeroY, 0.01f)
        assertTrue(posBar.height > 0f)
        assertEquals(height, posBar.topY + posBar.height, 0.01f)

        val negBounds = computeChartBounds(listOf(HChartSeries("Neg", listOf(-10f, -5f))), includeZero = true)
        val negBar = computeBarGeometry(-5f, negBounds, height)
        assertEquals(0f, negBar.zeroY, 0.01f)
        assertEquals(0f, negBar.topY, 0.01f)
        assertEquals(100f, negBar.height, 0.01f)

        val zeroBounds = computeChartBounds(listOf(HChartSeries("Zero", listOf(0f, 0f))), includeZero = true)
        val zeroBar = computeBarGeometry(0f, zeroBounds, height)
        assertEquals(0f, zeroBar.height, 0.001f)
    }
}
