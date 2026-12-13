package com.dokdo2013.hana.ui.charts

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.unit.Dp
import com.dokdo2013.hana.ui.core.HText
import com.dokdo2013.hana.ui.core.HTextTone
import com.dokdo2013.hana.ui.core.HTextVariant
import com.dokdo2013.hana.ui.tokens.HanaColorScheme
import com.dokdo2013.hana.ui.tokens.HanaTheme
import kotlin.math.ceil
import kotlin.math.max
import kotlin.math.min

@Immutable
data class HChartSeries(
    val name: String,
    val values: List<Float>,
    val color: Color = Color.Unspecified,
)

@Immutable
data class HChartReferenceLine(
    val value: Float,
    val label: String? = null,
    val color: Color = Color.Unspecified,
)

enum class HChartKind {
    Bar,
    Line,
}

/** Pure domain scaling helper returning (min, max) bounds for charts. */
data class HChartBounds(
    val min: Float,
    val max: Float,
    val ticks: List<Float>,
)

fun computeChartBounds(
    series: List<HChartSeries>,
    referenceValue: Float? = null,
    includeZero: Boolean = true,
    tickCount: Int = 4,
): HChartBounds {
    val all = series.flatMap { it.values }.toMutableList()
    if (referenceValue != null) all.add(referenceValue)
    if (all.isEmpty()) return HChartBounds(0f, 1f, listOf(0f, 0.5f, 1f))
    var minV = all.min()
    var maxV = all.max()
    if (includeZero) {
        minV = min(0f, minV)
        maxV = max(0f, maxV)
    }
    if (maxV <= minV) {
        maxV = minV + 1f
    }
    val niceMax = ceil(maxV * 1.05f)
    val count = max(2, tickCount)
    val step = (niceMax - minV) / (count - 1)
    val ticks = List(count) { i -> minV + step * i }
    return HChartBounds(minV, niceMax, ticks)
}

/** Pure bar vertical geometry anchored to the zero baseline within [canvasHeight]. */
data class HBarGeometry(
    val topY: Float,
    val height: Float,
    val zeroY: Float,
)

fun computeBarGeometry(
    value: Float,
    bounds: HChartBounds,
    canvasHeight: Float,
): HBarGeometry {
    if (canvasHeight <= 0f) return HBarGeometry(topY = 0f, height = 0f, zeroY = 0f)
    val span = (bounds.max - bounds.min).coerceAtLeast(0.0001f)
    val zeroY = (canvasHeight * (1f - (0f - bounds.min) / span)).coerceIn(0f, canvasHeight)
    val valueY = (canvasHeight * (1f - (value - bounds.min) / span)).coerceIn(0f, canvasHeight)
    return if (value >= 0f) {
        val top = min(valueY, zeroY)
        HBarGeometry(topY = top, height = (zeroY - top).coerceAtLeast(0f), zeroY = zeroY)
    } else {
        val bottom = max(valueY, zeroY)
        HBarGeometry(topY = zeroY, height = (bottom - zeroY).coerceAtLeast(0f), zeroY = zeroY)
    }
}

fun HanaColorScheme.dataColorAt(index: Int): Color = when (index % 8) {
    0 -> data1
    1 -> data2
    2 -> data3
    3 -> data4
    4 -> data5
    5 -> data6
    6 -> data7
    else -> data8
}

/** Unified chart entry point matching manifest component [HChart]. */
@Composable
fun HChart(
    labels: List<String>,
    series: List<HChartSeries>,
    modifier: Modifier = Modifier,
    kind: HChartKind = HChartKind.Bar,
    chartHeight: Dp? = null,
    showGrid: Boolean = true,
    showLegend: Boolean = series.size > 1,
    referenceLine: HChartReferenceLine? = null,
    selectedIndex: Int? = null,
    onSelectIndex: ((Int) -> Unit)? = null,
) {
    when (kind) {
        HChartKind.Bar -> HBarChart(
            labels = labels,
            series = series,
            modifier = modifier,
            chartHeight = chartHeight,
            showGrid = showGrid,
            showLegend = showLegend,
            referenceLine = referenceLine,
            selectedIndex = selectedIndex,
            onSelectIndex = onSelectIndex,
        )
        HChartKind.Line -> HLineChart(
            labels = labels,
            series = series,
            modifier = modifier,
            chartHeight = chartHeight,
            showGrid = showGrid,
            showLegend = showLegend,
            referenceLine = referenceLine,
            selectedIndex = selectedIndex,
            onSelectIndex = onSelectIndex,
        )
    }
}

@Composable
fun HBarChart(
    labels: List<String>,
    series: List<HChartSeries>,
    modifier: Modifier = Modifier,
    chartHeight: Dp? = null,
    showGrid: Boolean = true,
    showLegend: Boolean = series.size > 1,
    referenceLine: HChartReferenceLine? = null,
    selectedIndex: Int? = null,
    onSelectIndex: ((Int) -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val bounds = remember(series, referenceLine) {
        computeChartBounds(series, referenceLine?.value, includeZero = true)
    }
    var localSelected by remember { mutableIntStateOf(-1) }
    val activeIdx = selectedIndex ?: localSelected.takeIf { it >= 0 }
    val resolvedHeight = chartHeight ?: (space.s12 * 3)
    val resolvedSeriesColors = series.mapIndexed { i, s ->
        if (s.color != Color.Unspecified) s.color else colors.dataColorAt(i)
    }

    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(space.s3),
    ) {
        if (showLegend) {
            ChartLegend(series = series, colors = resolvedSeriesColors)
        }
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(space.s2),
        ) {
            // Y-axis tick labels
            Column(
                modifier = Modifier.height(resolvedHeight),
                verticalArrangement = Arrangement.SpaceBetween,
                horizontalAlignment = Alignment.End,
            ) {
                bounds.ticks.reversed().forEach { tick ->
                    HText(
                        text = tick.toInt().toString(),
                        variant = HTextVariant.Caption2,
                        tone = HTextTone.Tertiary,
                        tabularNums = true,
                    )
                }
            }
            Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(space.s2)) {
                Canvas(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(resolvedHeight)
                        .pointerInput(labels.size) {
                            detectTapGestures { offset ->
                                if (labels.isNotEmpty()) {
                                    val groupW = size.width / labels.size.toFloat()
                                    val idx = (offset.x / groupW).toInt().coerceIn(0, labels.lastIndex)
                                    localSelected = idx
                                    onSelectIndex?.invoke(idx)
                                }
                            }
                        },
                ) {
                    val span = (bounds.max - bounds.min).coerceAtLeast(0.0001f)
                    if (showGrid) {
                        bounds.ticks.forEach { tick ->
                            val y = size.height * (1f - (tick - bounds.min) / span)
                            drawLine(
                                color = colors.border,
                                start = Offset(0f, y),
                                end = Offset(size.width, y),
                                strokeWidth = 1f,
                            )
                        }
                    }

                    val groupCount = labels.size.coerceAtLeast(1)
                    val groupWidth = size.width / groupCount
                    val innerPad = groupWidth * 0.16f
                    val seriesCount = series.size.coerceAtLeast(1)
                    val barGap = 4f
                    val barWidth = ((groupWidth - innerPad * 2 - barGap * (seriesCount - 1)) / seriesCount)
                        .coerceAtLeast(4f)
                    val corner = CornerRadius(radius.xs.toPx(), radius.xs.toPx())

                    val zeroY = (size.height * (1f - (0f - bounds.min) / span)).coerceIn(0f, size.height)
                    if (bounds.min < 0f && bounds.max > 0f) {
                        drawLine(
                            color = colors.borderStrong,
                            start = Offset(0f, zeroY),
                            end = Offset(size.width, zeroY),
                            strokeWidth = 1f,
                        )
                    }

                    for (g in 0 until groupCount) {
                        val groupStartX = g * groupWidth + innerPad
                        val isMuted = activeIdx != null && activeIdx != g
                        series.forEachIndexed { sIdx, s ->
                            val v = s.values.getOrNull(g) ?: 0f
                            val barGeo = computeBarGeometry(v, bounds, size.height)
                            if (barGeo.height > 0f) {
                                val barX = groupStartX + sIdx * (barWidth + barGap)
                                val barColor = if (isMuted) colors.dataMuted else resolvedSeriesColors[sIdx]
                                drawRoundRect(
                                    color = barColor,
                                    topLeft = Offset(barX, barGeo.topY),
                                    size = Size(barWidth, barGeo.height),
                                    cornerRadius = corner,
                                )
                            }
                        }
                    }

                    if (referenceLine != null) {
                        val refY = size.height * (1f - (referenceLine.value - bounds.min) / span)
                        val refColor = if (referenceLine.color != Color.Unspecified) {
                            referenceLine.color
                        } else {
                            colors.textTertiary
                        }
                        drawLine(
                            color = refColor,
                            start = Offset(0f, refY),
                            end = Offset(size.width, refY),
                            strokeWidth = 2f,
                            pathEffect = PathEffect.dashPathEffect(floatArrayOf(8f, 6f)),
                        )
                    }
                }
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceAround,
                ) {
                    labels.forEachIndexed { idx, label ->
                        HText(
                            text = label,
                            variant = HTextVariant.Caption2,
                            tone = if (activeIdx == idx) HTextTone.Primary else HTextTone.Tertiary,
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun HLineChart(
    labels: List<String>,
    series: List<HChartSeries>,
    modifier: Modifier = Modifier,
    chartHeight: Dp? = null,
    showGrid: Boolean = true,
    showPoints: Boolean = true,
    showLegend: Boolean = series.size > 1,
    referenceLine: HChartReferenceLine? = null,
    selectedIndex: Int? = null,
    onSelectIndex: ((Int) -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val bounds = remember(series, referenceLine) {
        computeChartBounds(series, referenceLine?.value, includeZero = false)
    }
    var localSelected by remember { mutableIntStateOf(-1) }
    val activeIdx = selectedIndex ?: localSelected.takeIf { it >= 0 }
    val resolvedHeight = chartHeight ?: (space.s12 * 3)
    val resolvedSeriesColors = series.mapIndexed { i, s ->
        if (s.color != Color.Unspecified) s.color else colors.dataColorAt(i)
    }

    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(space.s3),
    ) {
        if (showLegend) {
            ChartLegend(series = series, colors = resolvedSeriesColors)
        }
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(space.s2),
        ) {
            Column(
                modifier = Modifier.height(resolvedHeight),
                verticalArrangement = Arrangement.SpaceBetween,
                horizontalAlignment = Alignment.End,
            ) {
                bounds.ticks.reversed().forEach { tick ->
                    HText(
                        text = tick.toInt().toString(),
                        variant = HTextVariant.Caption2,
                        tone = HTextTone.Tertiary,
                        tabularNums = true,
                    )
                }
            }
            Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(space.s2)) {
                Canvas(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(resolvedHeight)
                        .pointerInput(labels.size) {
                            detectTapGestures { offset ->
                                if (labels.size > 1) {
                                    val stepX = size.width / (labels.size - 1).toFloat()
                                    val idx = (offset.x / stepX).toInt().coerceIn(0, labels.lastIndex)
                                    localSelected = idx
                                    onSelectIndex?.invoke(idx)
                                }
                            }
                        },
                ) {
                    val span = (bounds.max - bounds.min).coerceAtLeast(0.0001f)
                    if (showGrid) {
                        bounds.ticks.forEach { tick ->
                            val y = size.height * (1f - (tick - bounds.min) / span)
                            drawLine(
                                color = colors.border,
                                start = Offset(0f, y),
                                end = Offset(size.width, y),
                                strokeWidth = 1f,
                            )
                        }
                    }

                    val pointCount = max(1, labels.size)
                    val stepX = if (pointCount > 1) size.width / (pointCount - 1) else size.width

                    if (activeIdx != null && activeIdx in 0 until pointCount) {
                        val x = activeIdx * stepX
                        drawLine(
                            color = colors.borderStrong,
                            start = Offset(x, 0f),
                            end = Offset(x, size.height),
                            strokeWidth = 1.5f,
                        )
                    }

                    series.forEachIndexed { sIdx, s ->
                        val strokeColor = resolvedSeriesColors[sIdx]
                        val path = Path()
                        s.values.forEachIndexed { idx, v ->
                            val x = if (pointCount > 1) idx * stepX else size.width / 2f
                            val y = size.height * (1f - ((v - bounds.min) / span).coerceIn(0f, 1f))
                            if (idx == 0) path.moveTo(x, y) else path.lineTo(x, y)
                        }
                        drawPath(
                            path = path,
                            color = strokeColor,
                            style = Stroke(width = space.s1.toPx() * 1.2f, cap = StrokeCap.Round, join = StrokeJoin.Round),
                        )
                        if (showPoints) {
                            s.values.forEachIndexed { idx, v ->
                                val x = if (pointCount > 1) idx * stepX else size.width / 2f
                                val y = size.height * (1f - ((v - bounds.min) / span).coerceIn(0f, 1f))
                                val r = if (activeIdx == idx) space.s2.toPx() else space.s1.toPx() * 1.5f
                                drawCircle(color = strokeColor, radius = r, center = Offset(x, y))
                            }
                        }
                    }

                    if (referenceLine != null) {
                        val refY = size.height * (1f - (referenceLine.value - bounds.min) / span)
                        val refColor = if (referenceLine.color != Color.Unspecified) {
                            referenceLine.color
                        } else {
                            colors.textTertiary
                        }
                        drawLine(
                            color = refColor,
                            start = Offset(0f, refY),
                            end = Offset(size.width, refY),
                            strokeWidth = 2f,
                            pathEffect = PathEffect.dashPathEffect(floatArrayOf(8f, 6f)),
                        )
                    }
                }
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                ) {
                    labels.forEachIndexed { idx, label ->
                        HText(
                            text = label,
                            variant = HTextVariant.Caption2,
                            tone = if (activeIdx == idx) HTextTone.Primary else HTextTone.Tertiary,
                        )
                    }
                }
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun ChartLegend(
    series: List<HChartSeries>,
    colors: List<Color>,
) {
    val space = HanaTheme.space
    FlowRow(
        horizontalArrangement = Arrangement.spacedBy(space.s5),
        verticalArrangement = Arrangement.spacedBy(space.s2),
    ) {
        series.forEachIndexed { idx, s ->
            Row(
                horizontalArrangement = Arrangement.spacedBy(space.s2),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Box(
                    modifier = Modifier
                        .size(space.s4)
                        .clip(CircleShape)
                        .background(colors[idx]),
                )
                HText(text = s.name, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
            }
        }
    }
}
