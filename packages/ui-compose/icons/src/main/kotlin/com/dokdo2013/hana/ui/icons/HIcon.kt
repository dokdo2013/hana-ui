package com.dokdo2013.hana.ui.icons

import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.size
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.dokdo2013.hana.ui.tokens.LocalHanaContentColor

enum class HIconSize(val dp: Dp) {
    Sm(16.dp),
    Md(20.dp),
    Lg(24.dp),
}

@Composable
fun HIcon(
    name: HIconName,
    modifier: Modifier = Modifier,
    size: Dp = HIconSize.Md.dp,
    weight: HIconWeight = HIconWeight.Regular,
    tint: Color = LocalHanaContentColor.current,
    contentDescription: String? = null,
) {
    val semModifier = if (contentDescription != null) {
        modifier.semantics {
            this.contentDescription = contentDescription
            this.role = Role.Image
        }
    } else {
        modifier
    }
    Image(
        painter = painterResource(id = name.drawableRes(weight)),
        contentDescription = contentDescription,
        colorFilter = if (tint != Color.Unspecified) ColorFilter.tint(tint) else null,
        modifier = semModifier.size(size),
    )
}

@Composable
fun HIcon(
    name: HIconName,
    size: HIconSize,
    modifier: Modifier = Modifier,
    weight: HIconWeight = HIconWeight.Regular,
    tint: Color = LocalHanaContentColor.current,
    contentDescription: String? = null,
) {
    HIcon(
        name = name,
        modifier = modifier,
        size = size.dp,
        weight = weight,
        tint = tint,
        contentDescription = contentDescription,
    )
}
