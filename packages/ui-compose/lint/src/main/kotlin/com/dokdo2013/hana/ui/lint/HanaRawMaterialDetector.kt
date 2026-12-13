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
import org.jetbrains.uast.UElement
import org.jetbrains.uast.UImportStatement

/**
 * Flags direct `androidx.compose.material3.*` imports in consumer app code.
 */
class HanaRawMaterialDetector : Detector(), SourceCodeScanner {

    override fun getApplicableUastTypes(): List<Class<out UElement>> =
        listOf(UImportStatement::class.java)

    override fun createUastHandler(context: JavaContext): UElementHandler = object : UElementHandler() {
        override fun visitImportStatement(node: UImportStatement) {
            if (HanaLintUtils.isHanaUiInternal(context)) return
            val target = node.importReference?.asRenderString() ?: node.asSourceString()
            if (target.contains("androidx.compose.material3")) {
                context.report(
                    issue = ISSUE,
                    scope = node,
                    location = context.getLocation(node),
                    message = "Avoid direct `androidx.compose.material3.*` imports; use Hana UI components (`HButton`, `HText`, `HDialog`, etc.).",
                )
            }
        }
    }

    companion object {
        val ISSUE: Issue = Issue.create(
            id = "HanaRawMaterial",
            briefDescription = "Direct Material3 import in Hana UI app",
            explanation = "Consumer apps should import Hana UI Compose components (`com.dokdo2013.hana.ui.*`) instead of `androidx.compose.material3.*`.",
            category = Category.CORRECTNESS,
            priority = 7,
            severity = Severity.ERROR,
            implementation = Implementation(
                HanaRawMaterialDetector::class.java,
                Scope.JAVA_FILE_SCOPE,
            ),
        )
    }
}
