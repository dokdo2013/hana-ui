package com.dokdo2013.hana.ui.lint

import com.android.tools.lint.detector.api.JavaContext

internal object HanaLintUtils {
    private val allowedPathSegments = listOf(
        "hana-ui-compose",
        "hana-ui-tokens",
        "hana-ui-core",
        "hana-ui-chat",
        "hana-ui-media",
        "hana-ui-charts",
        "hana-ui-icons",
        "packages/ui-compose",
    )

    fun isHanaUiInternal(context: JavaContext): Boolean {
        val normalizedPath = context.file.path.replace('\\', '/')
        if (allowedPathSegments.any { normalizedPath.contains(it) }) return true
        val pkg = context.uastFile?.packageName.orEmpty()
        return pkg == "com.dokdo2013.hana.ui" || pkg.startsWith("com.dokdo2013.hana.ui.")
    }
}
