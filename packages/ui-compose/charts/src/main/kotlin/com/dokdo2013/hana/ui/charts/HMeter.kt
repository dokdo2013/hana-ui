package com.dokdo2013.hana.ui.charts

import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.unit.Dp
import com.dokdo2013.hana.ui.core.HText
import com.dokdo2013.hana.ui.core.HTextTone
import com.dokdo2013.hana.ui.core.HTextVariant
import com.dokdo2013.hana.ui.core.HTone
import com.dokdo2013.hana.ui.core.toneColors
import com.dokdo2013.hana.ui.tokens.HanaTheme

@Immutable
data class HMeterSegment(
    val label: String,
    val value: Float,
    val color: Color = Color.Unspecified,
)

@Immutable
data class HMeterRing(
    val label: String,
    val value: Float,
    val max: Float = 100f,
    val color: Color = Color.Unspecified,
    val marker: Float? = null,
)

/** Normalizes a meter value to [0f, 1f]. */
fun normalizeMeterFraction(value: Float, min: Float = 0f, max: Float = 100f): Float {
    val span = max - min
    if (span <= 0f) return 0f
    return ((value - min) / span).coerceIn(0f, 1f)
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun HMeter(
    value: Float,
    modifier: Modifier = Modifier,
    min: Float = 0f,
    max: Float = 100f,
    label: String? = null,
    valueLabel: String? = null,
    tone: HTone = HTone.Accent,
    marker: Float? = null,
    segments: List<HMeterSegment>? = null,
    showLegend: Boolean = false,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val radius = HanaTheme.radius
    val fraction = normalizeMeterFraction(value, min, max)
    val toneColors = colors.toneColors(tone)
    val trackShape = RoundedCornerShape(radius.full)

    Column(
        modifier = modifier.fillMaxWidth(),
        verticalArrangement = Arrangement.spacedBy(space.s2),
    ) {
        if (label != null || valueLabel != null) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically,
            ) {
                HText(text = label.orEmpty(), variant = HTextVariant.Label)
                HText(
                    text = valueLabel ?: "${(fraction * 100).toInt()}%",
                    variant = HTextVariant.Caption,
                    tone = HTextTone.Secondary,
                    tabularNums = true,
                )
            }
        }

        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(space.s4 + space.s1),
        ) {
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(space.s4)
                    .align(Alignment.Center)
                    .clip(trackShape)
                    .background(colors.surfaceTertiary),
            ) {
                if (!segments.isNullOrEmpty()) {
                    val span = (max - min).coerceAtLeast(0.0001f)
                    Row(modifier = Modifier.fillMaxWidth().fillMaxHeight()) {
                        segments.forEachIndexed { idx, seg ->
                            val w = (seg.value / span).coerceIn(0f, 1f)
                            if (w > 0f) {
                                val segColor = if (seg.color != Color.Unspecified) {
                                    seg.color
                                } else {
                                    colors.dataColorAt(idx)
                                }
                                Box(
                                    modifier = Modifier
                                        .weight(w)
                                        .fillMaxHeight()
                                        .background(segColor),
                                )
                            }
                        }
                        val total = segments.sumOf { it.value.toDouble() }.toFloat()
                        val rem = ((span - total) / span).coerceAtLeast(0f)
                        if (rem > 0f) Spacer(Modifier.weight(rem))
                    }
                } else {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth(fraction)
                            .fillMaxHeight()
                            .clip(trackShape)
                            .background(toneColors.solid),
                    )
                }
            }
            if (marker != null) {
                val markerFrac = normalizeMeterFraction(marker, min, max)
                Canvas(modifier = Modifier.fillMaxWidth().fillMaxHeight()) {
                    val x = markerFrac * size.width
                    drawLine(
                        color = colors.textPrimary,
                        start = Offset(x, 0f),
                        end = Offset(x, size.height),
                        strokeWidth = space.s1.toPx(),
                        cap = StrokeCap.Round,
                    )
                }
            }
        }

        if (showLegend && !segments.isNullOrEmpty()) {
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(space.s5),
                verticalArrangement = Arrangement.spacedBy(space.s2),
            ) {
                segments.forEachIndexed { idx, seg ->
                    val segColor = if (seg.color != Color.Unspecified) seg.color else colors.dataColorAt(idx)
                    Row(
                        horizontalArrangement = Arrangement.spacedBy(space.s2),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Box(
                            modifier = Modifier
                                .size(space.s4)
                                .clip(CircleShape)
                                .background(segColor),
                        )
                        HText(text = seg.label, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
                    }
                }
            }
        }
    }
}

@Composable
fun HMeterRings(
    rings: List<HMeterRing>,
    modifier: Modifier = Modifier,
    diameter: Dp? = null,
    showLegend: Boolean = true,
    centerContent: (@Composable () -> Unit)? = null,
) {
    val colors = HanaTheme.color
    val space = HanaTheme.space
    val resolvedDiameter = diameter ?: (space.s12 * 2)
    val ringColors = rings.mapIndexed { idx, r ->
        if (r.color != Color.Unspecified) r.color else colors.dataColorAt(idx)
    }

    Row(
        modifier = modifier,
        horizontalArrangement = Arrangement.spacedBy(space.s6),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(modifier = Modifier.size(resolvedDiameter), contentAlignment = Alignment.Center) {
            Canvas(modifier = Modifier.size(resolvedDiameter)) {
                val strokePx = space.s4.toPx()
                val gapPx = space.s2.toPx()
                rings.forEachIndexed { idx, ring ->
                    val inset = strokePx / 2f + idx * (strokePx + gapPx)
                    val side = size.minDimension - inset * 2
                    if (side > strokePx) {
                        val arcSize = Size(side, side)
                        val topLeft = Offset((size.width - side) / 2f, (size.height - side) / 2f)
                        val stroke = Stroke(width = strokePx, cap = StrokeCap.Round)
                        drawArc(
                            color = colors.surfaceTertiary,
                            startAngle = 0f,
                            sweepAngle = 360f,
                            useCenter = false,
                            topLeft = topLeft,
                            size = arcSize,
                            style = stroke,
                        )
                        val frac = normalizeMeterFraction(ring.value, 0f, ring.max)
                        drawArc(
                            color = ringColors[idx],
                            startAngle = -90f,
                            sweepAngle = frac * 360f,
                            useCenter = false,
                            topLeft = topLeft,
                            size = arcSize,
                            style = stroke,
                        )
                        if (ring.marker != null) {
                            val markerFrac = normalizeMeterFraction(ring.marker, 0f, ring.max)
                            val rad = (-90.0 + markerFrac * 360.0) * PI / 180.0
                            val cx = size.width / 2f
                            val cy = size.height / 2f
                            val radius = side / 2f
                            val halfTick = strokePx / 2f
                            val cosA = cos(rad).toFloat()
                            val sinA = sin(rad).toFloat()
                            drawLine(
                                color = colors.textPrimary,
                                start = Offset(cx + (radius - halfTick) * cosA, cy + (radius - halfTick) * sinA),
                                end = Offset(cx + (radius + halfTick) * cosA, cy + (radius + halfTick) * sinA),
                                strokeWidth = space.s1.toPx(),
                                cap = StrokeCap.Round,
                            )
                        }
                    }
                }
            }
            centerContent?.invoke()
        }
        if (showLegend) {
            Column(verticalArrangement = Arrangement.spacedBy(space.s3)) {
                rings.forEachIndexed { idx, ring ->
                    Row(
                        horizontalArrangement = Arrangement.spacedBy(space.s2),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Box(
                            modifier = Modifier
                                .size(space.s4)
                                .clip(CircleShape)
                                .background(ringColors[idx]),
                        )
                        HText(text = ring.label, variant = HTextVariant.Caption, tone = HTextTone.Secondary)
                        HText(
                            text = "${(normalizeMeterFraction(ring.value, 0f, ring.max) * 100).toInt()}%",
                            variant = HTextVariant.Caption,
                            tabularNums = true,
                        )
                    }
                }
            }
        }
    }
}
