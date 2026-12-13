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
import org.jetbrains.uast.UNamedExpression

/**
 * Flags hardcoded `fontSize = N.sp` literals outside Hana UI modules.
 */
class HanaHardcodedFontSizeDetector : Detector(), SourceCodeScanner {

    override fun getApplicableUastTypes(): List<Class<out UElement>> =
        listOf(UCallExpression::class.java)

    override fun createUastHandler(context: JavaContext): UElementHandler = object : UElementHandler() {
        override fun visitCallExpression(node: UCallExpression) {
            if (HanaLintUtils.isHanaUiInternal(context)) return

            for (arg in node.valueArguments) {
                val isNamedFontSize = when (arg) {
                    is UNamedExpression -> arg.name == "fontSize"
                    else -> {
                        val parentText = arg.sourcePsi?.parent?.text.orEmpty()
                        NAMED_FONT_SIZE_REGEX.containsMatchIn(parentText)
                    }
                }
                if (isNamedFontSize && HanaHardcodedSpacingDetector.isUnitLiteral(arg, "sp")) {
                    context.report(
                        issue = ISSUE,
                        scope = arg,
                        location = context.getLocation(arg),
                        message = "Use HText(variant = ...) or HanaTheme.typography.* instead of hardcoded fontSize = N.sp.",
                    )
                }
            }
        }
    }

    companion object {
        private val NAMED_FONT_SIZE_REGEX = Regex("""^\s*fontSize\s*=""")

        val ISSUE: Issue = Issue.create(
            id = "HanaHardcodedFontSize",
            briefDescription = "Hardcoded fontSize sp literal",
            explanation = "Typography must use `HText(variant = ...)` or `HanaTheme.typography.*` tokens instead of raw `fontSize = N.sp`.",
            category = Category.CORRECTNESS,
            priority = 6,
            severity = Severity.ERROR,
            implementation = Implementation(
                HanaHardcodedFontSizeDetector::class.java,
                Scope.JAVA_FILE_SCOPE,
            ),
        )
    }
}
