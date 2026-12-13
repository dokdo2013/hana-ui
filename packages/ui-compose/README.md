# Hana UI for Android (Jetpack Compose)

<p>
  <a href="https://github.com/dokdo2013/hana-ui/releases/tag/v0.5.0"><img src="https://img.shields.io/badge/release-v0.5.0-d97706?style=flat-square" alt="Release v0.5.0" /></a>
  <a href="https://ui.hanalabs.kr"><img src="https://img.shields.io/badge/docs-ui.hanalabs.kr-18181b?style=flat-square" alt="Docs" /></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/badge/license-MIT-52525b?style=flat-square" alt="MIT License" /></a>
</p>

Native Jetpack Compose implementation of [Hana UI](https://ui.hanalabs.kr) (`com.dokdo2013.hana`, `0.5.0`). Built with Edge-to-Edge `WindowInsets` ownership, Material 3 `ModalBottomSheet`, system `BackHandler` integration, and Foldable `HanaWindowPosture` (`Flat`, `Book`, `Tabletop`) support.

## Gradle Modules (8 Modules)

| Gradle Project | Maven Artifact (`com.dokdo2013.hana:*:0.5.0`) | Purpose |
| --- | --- | --- |
| `:tokens` | `hana-ui-tokens` | `HanaTheme`, `HanaAccent` (auto WCAG AA contrast), `HanaAppearance`, `HanaFonts` (Geist + Pretendard) |
| `:icons` | `hana-ui-icons` | 204 Phosphor-derived UI icons in 3 weights (`regular`, `bold`, `fill`) as `VectorDrawable` |
| `:brand-icons` | `hana-ui-brand-icons` | 600 brand marks (569 color variants + monochrome fallback) |
| `:core` | `hana-ui-core` | Core primitives, mobile-first components, `HToastHost`, and bundled `hana-ui-lint` via `lintPublish` |
| `:chat` | `hana-ui-chat` | `HConversation`, `HMessage`, `HPromptInput`, `HModelSelector`, `HReasoning`, `HToolSteps`, `HMarkdown`, `HCodeBlock` |
| `:media` | `hana-ui-media` | `HMediaCard`, `HMediaGrid`, `HMediaThumbnail`, `HMediaFeed` |
| `:charts` | `hana-ui-charts` | `HBarChart`, `HLineChart`, `HMeter` |
| `:lint` | `hana-ui-lint` | Custom Android Lint checks (published automatically with `hana-ui-core`) + `detekt-hana.yml` |

## Installation (`0.5.0`)

### Option A: GitHub Packages Maven

Add the repository in `settings.gradle.kts`:

```kotlin
dependencyResolutionManagement {
    repositories {
        google()
        mavenCentral()
        maven {
            url = uri("https://maven.pkg.github.com/dokdo2013/hana-ui")
            credentials {
                username = providers.gradleProperty("gpr.user").orNull ?: System.getenv("GITHUB_ACTOR")
                password = providers.gradleProperty("gpr.key").orNull ?: System.getenv("GITHUB_TOKEN")
            }
        }
    }
}
```

Add only the modules your app needs in `build.gradle.kts`:

```kotlin
dependencies {
    implementation("com.dokdo2013.hana:hana-ui-tokens:0.5.0")
    implementation("com.dokdo2013.hana:hana-ui-icons:0.5.0")
    implementation("com.dokdo2013.hana:hana-ui-core:0.5.0")

    // Optional domain modules
    implementation("com.dokdo2013.hana:hana-ui-chat:0.5.0")
    implementation("com.dokdo2013.hana:hana-ui-brand-icons:0.5.0")
    implementation("com.dokdo2013.hana:hana-ui-media:0.5.0")
    implementation("com.dokdo2013.hana:hana-ui-charts:0.5.0")
}
```

### Option B: Local Composite Build

```kotlin
includeBuild("../hana-ui/packages/ui-compose") {
    dependencySubstitution {
        substitute(module("com.dokdo2013.hana:hana-ui-tokens")).using(project(":tokens"))
        substitute(module("com.dokdo2013.hana:hana-ui-icons")).using(project(":icons"))
        substitute(module("com.dokdo2013.hana:hana-ui-core")).using(project(":core"))
        substitute(module("com.dokdo2013.hana:hana-ui-brand-icons")).using(project(":brand-icons"))
        substitute(module("com.dokdo2013.hana:hana-ui-chat")).using(project(":chat"))
        substitute(module("com.dokdo2013.hana:hana-ui-media")).using(project(":media"))
        substitute(module("com.dokdo2013.hana:hana-ui-charts")).using(project(":charts"))
    }
}
```

## `HanaTheme` & `HanaAccent`

Wrap your root composable in `HanaTheme`. Variable Geist and Pretendard TTF fonts load automatically, and `HanaAccent` computes an accessible `textOnAccent` (`>= 4.5:1` contrast) when omitted:

```kotlin
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import com.dokdo2013.hana.ui.core.HToastHost
import com.dokdo2013.hana.ui.core.rememberHToastState
import com.dokdo2013.hana.ui.tokens.HanaAccent
import com.dokdo2013.hana.ui.tokens.HanaAppearance
import com.dokdo2013.hana.ui.tokens.HanaTheme

@Composable
fun Root() {
    val toastState = rememberHToastState()
    HanaTheme(
        appearance = HanaAppearance.System,
        accent = HanaAccent(Color(0xFF2563EB)),
    ) {
        Box(modifier = Modifier.fillMaxSize()) {
            App(toastState = toastState)
            HToastHost(
                state = toastState,
                modifier = Modifier.align(Alignment.BottomCenter),
            )
        }
    }
}
```

## Decoupled Chat & Brand Icons

`hana-ui-chat` does **not** force a dependency on `hana-ui-brand-icons`. `HModelSelector` accepts an optional `providerIcon: (@Composable (HModelOption) -> Unit)? = null` slot:

- Chat-only apps omit `hana-ui-brand-icons` to avoid bundling 600 brand vector drawables.
- Apps that want provider logos add `hana-ui-brand-icons` and pass `HBrandIcon` into `providerIcon`.

## Mobile-Native Components & Craft

- **Safe-Area & Insets**: `HAppShell` sets `LocalHanaShellManagesInsets provides true` so `HPageHeader` and `HTabBar` never double-pad system bars.
- **Mobile Actions & Sheets**: `HBottomActionBar` (navigation bar + IME insets), `HBottomSheet` (`ModalBottomSheet` + `rememberHBottomSheetState`), `HPersistentSheet`, `HSwipeActions`, `HLargeHeader`, `HFloatingActionButton`, `HCarousel` (`HorizontalPager`).
- **Inputs & OS Flows**: `HDatePicker`, `HTimePicker`, `HOTPInput` (`SmsOtpCode` autofill), `HKeyboardAccessoryBar`, `HPermissionPrompt`, `HShareAction` (`Intent.ACTION_SEND`).
- **Accessibility & Locale**: Minimum `48.dp` touch targets (`HanaMinTouchTargetSize`), TalkBack semantics, and `LocalHanaStrings` (`compositionLocalWithComputedDefaultOf` for dynamic Korean/English updates).

## Android Lint & Detekt

`hana-ui-core` automatically ships `hana-ui-lint` checks via `lintPublish`, catching hardcoded colors, raw dimensions, and non-system primitives while allowlisting structural Compose APIs (`Scaffold`, `ModalBottomSheet`, `WindowInsets`). Pair with `lint/config/detekt-hana.yml` for Detekt enforcement.
