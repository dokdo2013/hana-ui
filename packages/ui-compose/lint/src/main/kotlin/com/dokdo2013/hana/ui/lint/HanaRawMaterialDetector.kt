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
 * Flags direct `androidx.compose.material3.*` brand-bypass imports in consumer app code,
 * while allowing structural/native platform primitives (e.g. `Scaffold`, `ModalBottomSheet`,
 * `TopAppBar`, `SwipeToDismissBox`, `DatePicker`, `TimePicker`, `pulltorefresh`, `adaptive`).
 */
class HanaRawMaterialDetector : Detector(), SourceCodeScanner {

    override fun getApplicableUastTypes(): List<Class<out UElement>> =
        listOf(UImportStatement::class.java)

    override fun createUastHandler(context: JavaContext): UElementHandler = object : UElementHandler() {
        override fun visitImportStatement(node: UImportStatement) {
            if (HanaLintUtils.isHanaUiInternal(context)) return
            val target = (node.importReference?.asRenderString() ?: node.asSourceString()).trim()
            if (!target.contains(MATERIAL3_PACKAGE)) return

            if (isAllowedMaterial3Import(target, node.isOnDemand)) return

            context.report(
                issue = ISSUE,
                scope = node,
                location = context.getLocation(node),
                message = "Avoid raw Material3 component `$target`; use Hana UI components (`HButton`, `HText`, `HDialog`, etc.) or allowed structural primitives.",
            )
        }
    }

    companion object {
        private const val MATERIAL3_PACKAGE = "androidx.compose.material3"
        private const val MATERIAL3_PREFIX = "androidx.compose.material3."

        internal val ALLOWED_PRIMITIVES = setOf(
            "Scaffold",
            "ModalBottomSheet",
            "SheetState",
            "SheetValue",
            "rememberModalBottomSheetState",
            "TopAppBar",
            "LargeTopAppBar",
            "MediumTopAppBar",
            "TopAppBarDefaults",
            "TopAppBarScrollBehavior",
            "SwipeToDismissBox",
            "SwipeToDismissBoxValue",
            "rememberSwipeToDismissBoxState",
            "DatePicker",
            "DatePickerDialog",
            "DatePickerState",
            "rememberDatePickerState",
            "TimePicker",
            "TimePickerState",
            "rememberTimePickerState",
            "NavigationSuiteScaffold",
            "ModalNavigationDrawer",
            "DismissibleNavigationDrawer",
            "PermanentNavigationDrawer",
            "DrawerState",
            "DrawerValue",
            "rememberDrawerState",
            "Slider",
            "RangeSlider",
            "ExperimentalMaterial3Api",
            "WindowWidthSizeClass",
        )

        internal val ALLOWED_SUBPACKAGES = setOf(
            "pulltorefresh",
            "adaptive",
            "windowsizeclass",
        )

        internal fun isAllowedMaterial3Import(rawTarget: String, isOnDemand: Boolean): Boolean {
            if (rawTarget == MATERIAL3_PACKAGE) return false
            if (!rawTarget.startsWith(MATERIAL3_PREFIX)) return false
            val suffix = rawTarget.removePrefix(MATERIAL3_PREFIX)
            if (suffix == "*" || suffix.isEmpty()) return false
            val firstSegment = suffix.substringBefore('.')
            if (firstSegment in ALLOWED_SUBPACKAGES) return true
            if (isOnDemand) return false
            return suffix in ALLOWED_PRIMITIVES || firstSegment in ALLOWED_PRIMITIVES
        }

        val ISSUE: Issue = Issue.create(
            id = "HanaRawMaterial",
            briefDescription = "Direct Material3 component import in Hana UI app",
            explanation = "Consumer apps should import Hana UI Compose components (`com.dokdo2013.hana.ui.*`) instead of raw `androidx.compose.material3.*` components (structural primitives like `Scaffold`, `ModalBottomSheet`, `TopAppBar`, `DatePicker`, `pulltorefresh`, and `adaptive` are allowed).",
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
