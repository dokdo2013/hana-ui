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
import org.jetbrains.uast.UExpression
import org.jetbrains.uast.ULiteralExpression
import org.jetbrains.uast.UNamedExpression
import org.jetbrains.uast.UQualifiedReferenceExpression
import org.jetbrains.uast.UUnaryExpression
import org.jetbrains.uast.skipParenthesizedExprDown

/**
 * Flags hardcoded `.padding(N.dp)` and `spacedBy(N.dp)` literals outside Hana UI modules.
 */
class HanaHardcodedSpacingDetector : Detector(), SourceCodeScanner {

    override fun getApplicableUastTypes(): List<Class<out UElement>> =
        listOf(UCallExpression::class.java)

    override fun createUastHandler(context: JavaContext): UElementHandler = object : UElementHandler() {
        override fun visitCallExpression(node: UCallExpression) {
            if (HanaLintUtils.isHanaUiInternal(context)) return
            val name = node.methodName ?: return
            if (name != "padding" && name != "spacedBy") return

            for (arg in node.valueArguments) {
                if (isUnitLiteral(arg, "dp")) {
                    context.report(
                        issue = ISSUE,
                        scope = arg,
                        location = context.getLocation(arg),
                        message = "Use HanaTheme.space.* tokens instead of hardcoded dp literal.",
                    )
                }
            }
        }
    }

    companion object {
        internal fun isUnitLiteral(expr: UExpression, unit: String): Boolean {
            val unwrapped = when (val inner = expr.skipParenthesizedExprDown()) {
                is UNamedExpression -> inner.expression.skipParenthesizedExprDown()
                else -> inner
            } ?: return false
            val qualified = unwrapped as? UQualifiedReferenceExpression ?: return false
            val selectorName = qualified.selector.asRenderString().trim()
            if (selectorName != unit) return false
            val receiver = qualified.receiver.skipParenthesizedExprDown() ?: return false
            return when (receiver) {
                is ULiteralExpression -> receiver.value is Number
                is UUnaryExpression -> (receiver.operand.skipParenthesizedExprDown() as? ULiteralExpression)?.value is Number
                else -> false
            }
        }

        val ISSUE: Issue = Issue.create(
            id = "HanaHardcodedSpacing",
            briefDescription = "Hardcoded spacing dp literal",
            explanation = "Use `HanaTheme.space.*` tokens for `.padding(...)` and `Arrangement.spacedBy(...)` instead of raw `.dp` literals.",
            category = Category.CORRECTNESS,
            priority = 6,
            severity = Severity.ERROR,
            implementation = Implementation(
                HanaHardcodedSpacingDetector::class.java,
                Scope.JAVA_FILE_SCOPE,
            ),
        )
    }
}
