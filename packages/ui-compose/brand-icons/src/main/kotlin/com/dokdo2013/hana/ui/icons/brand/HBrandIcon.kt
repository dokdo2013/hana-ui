package com.dokdo2013.hana.ui.icons.brand

import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.Dp
import com.dokdo2013.hana.ui.icons.HIconSize
import com.dokdo2013.hana.ui.tokens.LocalHanaContentColor

fun resolveBrandIcon(query: String): HBrandIconName? = HBrandIconName.resolve(query)

@Composable
fun HBrandIcon(
    name: HBrandIconName,
    modifier: Modifier = Modifier,
    size: Dp = HIconSize.Md.dp,
    color: Boolean = true,
    tint: Color = LocalHanaContentColor.current,
    contentDescription: String? = null,
) {
    val useColor = color && name.colorRes != null
    val resId = name.drawableRes(color = useColor)
    Image(
        painter = painterResource(id = resId),
        contentDescription = contentDescription,
        colorFilter = if (!useColor && tint != Color.Unspecified) ColorFilter.tint(tint) else null,
        modifier = modifier.size(size),
    )
}

@Composable
fun HBrandIcon(
    name: HBrandIconName,
    size: HIconSize,
    modifier: Modifier = Modifier,
    color: Boolean = true,
    tint: Color = LocalHanaContentColor.current,
    contentDescription: String? = null,
) {
    HBrandIcon(
        name = name,
        modifier = modifier,
        size = size.dp,
        color = color,
        tint = tint,
        contentDescription = contentDescription,
    )
}
