package com.dokdo2013.hana.ui.lint

import com.android.tools.lint.checks.infrastructure.TestFiles.kotlin
import com.android.tools.lint.checks.infrastructure.TestLintTask.lint
import com.android.tools.lint.checks.infrastructure.TestMode
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import java.io.File

class HanaLintTest {

    private val composeStubs = kotlin(
        """
        package androidx.compose.ui.graphics
        fun Color(value: Long): Int = value.toInt()
        """.trimIndent(),
    )

    private val dpStubs = kotlin(
        """
        package androidx.compose.ui.unit
        val Int.dp: Float get() = this.toFloat()
        val Int.sp: Float get() = this.toFloat()
        """.trimIndent(),
    )

    private val modifierStubs = kotlin(
        """
        package androidx.compose.foundation.layout
        object Modifier {
            fun padding(all: Float): Modifier = this
        }
        object Arrangement {
            fun spacedBy(space: Float): Int = space.toInt()
        }
        """.trimIndent(),
    )

    private val textStyleStubs = kotlin(
        """
        package androidx.compose.ui.text
        class TextStyle(val fontSize: Float = 0f)
        """.trimIndent(),
    )

    private val material3Stubs = kotlin(
        """
        package androidx.compose.material3
        fun Button() {}
        fun Text() {}
        fun Card() {}
        fun AlertDialog() {}
        fun Scaffold() {}
        fun ModalBottomSheet() {}
        fun TopAppBar() {}
        """.trimIndent(),
    )

    private val material3PullToRefreshStubs = kotlin(
        """
        package androidx.compose.material3.pulltorefresh
        fun PullToRefreshBox() {}
        """.trimIndent(),
    )

    private val material3AdaptiveStubs = kotlin(
        """
        package androidx.compose.material3.adaptive
        fun currentWindowAdaptiveInfo() {}
        """.trimIndent(),
    )

    @Test
    fun issueRegistryContainsAllFourIssues() {
        val registry = HanaIssueRegistry()
        assertEquals(
            setOf(
                "HanaHardcodedColor",
                "HanaHardcodedSpacing",
                "HanaHardcodedFontSize",
                "HanaRawMaterial",
            ),
            registry.issues.map { it.id }.toSet(),
        )
    }

    @Test
    fun hardcodedColorReportsInAppCodeAndAllowsSemanticTokens() {
        lint()
            .allowMissingSdk()
            .files(
                composeStubs,
                kotlin(
                    "src/com/example/app/BadScreen.kt",
                    """
                    package com.example.app
                    import androidx.compose.ui.graphics.Color
                    fun bad() = Color(0xFFF2C230)
                    """.trimIndent(),
                ),
            )
            .issues(HanaHardcodedColorDetector.ISSUE)
            .run()
            .expectErrorCount(1)
            .expectContains("HanaHardcodedColor")

        lint()
            .allowMissingSdk()
            .files(
                composeStubs,
                kotlin(
                    "src/com/dokdo2013/hana/ui/tokens/InternalTokens.kt",
                    """
                    package com.dokdo2013.hana.ui.tokens
                    import androidx.compose.ui.graphics.Color
                    fun okInternal() = Color(0xFFF2C230)
                    """.trimIndent(),
                ),
            )
            .issues(HanaHardcodedColorDetector.ISSUE)
            .run()
            .expectClean()
    }

    @Test
    fun hardcodedSpacingReportsDpLiteralsAndAllowsTokens() {
        lint()
            .allowMissingSdk()
            .files(
                dpStubs,
                modifierStubs,
                kotlin(
                    "src/com/example/app/BadSpacing.kt",
                    """
                    package com.example.app
                    import androidx.compose.foundation.layout.Arrangement
                    import androidx.compose.foundation.layout.Modifier
                    import androidx.compose.ui.unit.dp
                    fun bad() {
                        Modifier.padding(16.dp)
                        Arrangement.spacedBy(8.dp)
                    }
                    """.trimIndent(),
                ),
            )
            .issues(HanaHardcodedSpacingDetector.ISSUE)
            .run()
            .expectErrorCount(2)
            .expectContains("HanaHardcodedSpacing")

        lint()
            .allowMissingSdk()
            .files(
                dpStubs,
                modifierStubs,
                kotlin(
                    "src/com/example/app/GoodSpacing.kt",
                    """
                    package com.example.app
                    import androidx.compose.foundation.layout.Arrangement
                    import androidx.compose.foundation.layout.Modifier
                    object Space { val s6 = 16f; val s4 = 8f }
                    fun good() {
                        Modifier.padding(Space.s6)
                        Arrangement.spacedBy(Space.s4)
                    }
                    """.trimIndent(),
                ),
            )
            .issues(HanaHardcodedSpacingDetector.ISSUE)
            .run()
            .expectClean()
    }

    @Test
    fun hardcodedFontSizeReportsSpLiteralsAndAllowsTypographyTokens() {
        lint()
            .allowMissingSdk()
            .files(
                dpStubs,
                textStyleStubs,
                kotlin(
                    "src/com/example/app/BadFont.kt",
                    """
                    package com.example.app
                    import androidx.compose.ui.text.TextStyle
                    import androidx.compose.ui.unit.sp
                    fun bad() = TextStyle(fontSize = 14.sp)
                    """.trimIndent(),
                ),
            )
            .issues(HanaHardcodedFontSizeDetector.ISSUE)
            .run()
            .expectErrorCount(1)
            .expectContains("HanaHardcodedFontSize")

        lint()
            .allowMissingSdk()
            .files(
                dpStubs,
                textStyleStubs,
                kotlin(
                    "src/com/example/app/GoodFont.kt",
                    """
                    package com.example.app
                    import androidx.compose.ui.text.TextStyle
                    object Typo { val body = 14f }
                    fun good() = TextStyle(fontSize = Typo.body)
                    """.trimIndent(),
                ),
            )
            .issues(HanaHardcodedFontSizeDetector.ISSUE)
            .run()
            .expectClean()
    }

    @Test
    fun rawMaterialReportsBrandBypassComponentsAndAllowsPlatformPrimitives() {
        lint()
            .allowMissingSdk()
            .skipTestModes(TestMode.IMPORT_ALIAS, TestMode.FULLY_QUALIFIED)
            .files(
                material3Stubs,
                kotlin(
                    "src/com/example/app/BadMaterial.kt",
                    """
                    package com.example.app
                    import androidx.compose.material3.Button
                    import androidx.compose.material3.Text
                    fun bad() {
                        Button()
                        Text()
                    }
                    """.trimIndent(),
                ),
            )
            .issues(HanaRawMaterialDetector.ISSUE)
            .run()
            .expectErrorCount(2)
            .expectContains("HanaRawMaterial")

        lint()
            .allowMissingSdk()
            .skipTestModes(TestMode.IMPORT_ALIAS, TestMode.FULLY_QUALIFIED)
            .files(
                material3Stubs,
                material3PullToRefreshStubs,
                material3AdaptiveStubs,
                kotlin(
                    "src/com/example/app/AllowedPrimitives.kt",
                    """
                    package com.example.app
                    import androidx.compose.material3.Scaffold
                    import androidx.compose.material3.ModalBottomSheet
                    import androidx.compose.material3.TopAppBar
                    import androidx.compose.material3.pulltorefresh.PullToRefreshBox
                    import androidx.compose.material3.adaptive.currentWindowAdaptiveInfo
                    fun okPrimitives() {
                        Scaffold()
                        ModalBottomSheet()
                        TopAppBar()
                        PullToRefreshBox()
                        currentWindowAdaptiveInfo()
                    }
                    """.trimIndent(),
                ),
            )
            .issues(HanaRawMaterialDetector.ISSUE)
            .run()
            .expectClean()

        lint()
            .allowMissingSdk()
            .files(
                material3Stubs,
                kotlin(
                    "src/com/dokdo2013/hana/ui/core/InternalBridge.kt",
                    """
                    package com.dokdo2013.hana.ui.core
                    import androidx.compose.material3.Button
                    fun okInternal() = Button()
                    """.trimIndent(),
                ),
            )
            .issues(HanaRawMaterialDetector.ISSUE)
            .run()
            .expectClean()
    }

    @Test
    fun rawMaterialHelperDistinguishesAllowedPrimitivesFromBrandBypass() {
        val blocked = listOf(
            "androidx.compose.material3.Button",
            "androidx.compose.material3.Text",
            "androidx.compose.material3.TextField",
            "androidx.compose.material3.OutlinedTextField",
            "androidx.compose.material3.Card",
            "androidx.compose.material3.AlertDialog",
            "androidx.compose.material3.Checkbox",
            "androidx.compose.material3.Switch",
            "androidx.compose.material3.RadioButton",
            "androidx.compose.material3.MaterialTheme",
            "androidx.compose.material3.Surface",
            "androidx.compose.material3.Badge",
            "androidx.compose.material3.Tab",
            "androidx.compose.material3.NavigationBar",
        )
        for (target in blocked) {
            assertFalse("Expected blocked: $target", HanaRawMaterialDetector.isAllowedMaterial3Import(target, isOnDemand = false))
        }
        assertFalse(HanaRawMaterialDetector.isAllowedMaterial3Import("androidx.compose.material3", isOnDemand = true))

        val allowed = listOf(
            "androidx.compose.material3.Scaffold",
            "androidx.compose.material3.ModalBottomSheet",
            "androidx.compose.material3.SheetState",
            "androidx.compose.material3.rememberModalBottomSheetState",
            "androidx.compose.material3.TopAppBar",
            "androidx.compose.material3.TopAppBarDefaults.pinnedScrollBehavior",
            "androidx.compose.material3.SwipeToDismissBox",
            "androidx.compose.material3.DatePicker",
            "androidx.compose.material3.TimePicker",
            "androidx.compose.material3.NavigationSuiteScaffold",
            "androidx.compose.material3.ModalNavigationDrawer",
            "androidx.compose.material3.Slider",
            "androidx.compose.material3.ExperimentalMaterial3Api",
            "androidx.compose.material3.pulltorefresh.PullToRefreshBox",
            "androidx.compose.material3.adaptive.currentWindowAdaptiveInfo",
        )
        for (target in allowed) {
            assertTrue("Expected allowed: $target", HanaRawMaterialDetector.isAllowedMaterial3Import(target, isOnDemand = false))
        }
        assertTrue(HanaRawMaterialDetector.isAllowedMaterial3Import("androidx.compose.material3.pulltorefresh", isOnDemand = true))
    }

    @Test
    fun detektConfigSyncsMaterial3AllowlistWithDetector() {
        val configFile = listOf(
            File("config/detekt-hana.yml"),
            File("packages/ui-compose/lint/config/detekt-hana.yml"),
        ).firstOrNull { it.exists() } ?: error("detekt-hana.yml not found")

        val patternLine = configFile.readLines().firstOrNull { it.trimStart().startsWith("forbiddenPatterns:") }
            ?: error("forbiddenPatterns not found in ${configFile.path}")
        val rawPattern = patternLine.substringAfter("forbiddenPatterns:").trim().removeSurrounding("'")
        val regex = Regex(rawPattern)

        for (primitive in HanaRawMaterialDetector.ALLOWED_PRIMITIVES) {
            assertFalse(
                "Expected detekt config to allow $primitive",
                regex.containsMatchIn("androidx.compose.material3.$primitive"),
            )
        }
        for (subpackage in HanaRawMaterialDetector.ALLOWED_SUBPACKAGES) {
            assertFalse(
                "Expected detekt config to allow subpackage $subpackage",
                regex.containsMatchIn("androidx.compose.material3.$subpackage.AnySymbol"),
            )
        }
        for (blocked in listOf(
            "androidx.compose.material3",
            "androidx.compose.material3.*",
            "androidx.compose.material3.Button",
            "androidx.compose.material3.Text",
            "androidx.compose.material3.ScaffoldDefaults",
            "androidx.compose.material3.TopAppBarDefaults.*",
        )) {
            assertTrue(
                "Expected detekt config to block $blocked",
                regex.containsMatchIn(blocked),
            )
        }
    }
}
