package com.dokdo2013.hana.ui.lint

import com.android.tools.lint.client.api.UElementHandler
import com.android.tools.lint.detector.api.Category
import com.android.tools.lint.detector.api.Detector
import com.android.tools.lint.detector.api.Implementation
import com.android.tools.lint.detector.api.Issue
import com.android.tools.lint.detector.api.JavaContext
import com.android.tools.lint.detector.api.Scope
import com.android.tools.lint.detector.api.Severity
import com.android.tools.lint.detector.api.SourceCodeScanner
import org.jetbrains.uast.UCallExpression
import org.jetbrains.uast.UElement

/**
 * Flags hardcoded `Color(0x...)` hex/literal calls outside Hana UI modules.
 */
class HanaHardcodedColorDetector : Detector(), SourceCodeScanner {

    override fun getApplicableUastTypes(): List<Class<out UElement>> =
        listOf(UCallExpression::class.java)

    override fun createUastHandler(context: JavaContext): UElementHandler = object : UElementHandler() {
        override fun visitCallExpression(node: UCallExpression) {
            if (HanaLintUtils.isHanaUiInternal(context)) return
            val name = node.methodName ?: node.classReference?.resolvedName ?: return
            if (name != "Color") return

            val args = node.valueArguments
            if (args.isEmpty()) return
            val raw = node.asSourceString()
            val hasHex = HEX_COLOR_REGEX.containsMatchIn(raw)
            val hasNumericRgb = args.size >= 3 && args.all { NUMERIC_ARG_REGEX.matches(it.asSourceString().trim()) }
            if (hasHex || hasNumericRgb) {
                context.report(
                    issue = ISSUE,
                    scope = node,
                    location = context.getLocation(node),
                    message = "Use HanaTheme.color.* semantic tokens instead of hardcoded Color(...).",
                )
            }
        }
    }

    companion object {
        private val HEX_COLOR_REGEX = Regex("""0[xX][0-9a-fA-F]{6,8}""")
        private val NUMERIC_ARG_REGEX = Regex("""^\d+(\.\d+)?[fFL]?$""")

        val ISSUE: Issue = Issue.create(
            id = "HanaHardcodedColor",
            briefDescription = "Hardcoded Compose Color literal",
            explanation = "Colors in app code must come from `HanaTheme.color.*` semantic tokens so light/dark mode and product accents stay consistent.",
            category = Category.CORRECTNESS,
            priority = 7,
            severity = Severity.ERROR,
            implementation = Implementation(
                HanaHardcodedColorDetector::class.java,
                Scope.JAVA_FILE_SCOPE,
            ),
        )
    }
}
