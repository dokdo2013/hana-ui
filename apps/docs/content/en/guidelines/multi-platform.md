<!-- translated-from: packages/ui/guidelines/multi-platform.md sha1:5660af8362b2 -->
# Multi-platform

The source of truth is Web (React). Android (Jetpack Compose) and iOS (SwiftUI) follow the web with the same token values, the same component names, and the same prop and variant words. For now the web comes first, and this document's structure applies when you extend to apps.

## Principles

- **One source of truth**: A component's look and behavior are defined by the web `@dokdo2013/hana-ui-react` and the docs site. Apps read the web docs and produce the same result.
- **Shared tokens, separate code**: Token values are generated from one source (DTCG JSON) into CSS, Kotlin, and Swift. Component code is written per platform with that platform's UI (web code isn't ported).
- **Same names**: Component names, prop names, and variant, tone, and size values are the same words on all three platforms (section 8 of `packages/ui-react/CONVENTIONS.md`). Don't create a name that exists on only one platform.
- **Same guards**: Like `@dokdo2013/hana-ui-eslint` on the web, apps use lint to block platform default components and hardcoded values.

## Tokens: shared with DTCG

Keep the token source as JSON in the [Design Tokens Community Group](https://tr.designtokens.org/format/) format in `packages/ui/tokens/` (today `packages/ui/css/tokens.css` is the source, and moving to the DTCG source is the next step).

```json
{
  "color": {
    "text": {
      "primary": { "$type": "color", "$value": { "light": "{gray.12}", "dark": "{gray.1}" } }
    },
    "accent": { "$type": "color", "$value": { "light": "{yellow.6}", "dark": "{yellow.5}" } }
  },
  "space": {
    "4": { "$type": "dimension", "$value": { "value": 16, "unit": "px" } }
  },
  "duration": {
    "base": { "$type": "duration", "$value": { "value": 200, "unit": "ms" } }
  }
}
```

A build (for example, Style Dictionary 4's DTCG support) produces all three. Names follow the source path exactly and change only to match each platform's conventions.

| Source path | Web (CSS) | Compose (Kotlin) | SwiftUI (Swift) |
| --- | --- | --- | --- |
| `color.text.primary` | `var(--color-text-primary)` | `HanaTheme.color.textPrimary` | `HanaTheme.color.textPrimary` |
| `color.accent` | `var(--color-accent)` | `HanaTheme.color.accent` | `HanaTheme.color.accent` |
| `space.4` | `var(--space-4)` | `HanaTheme.space.s4` | `HanaTheme.space.s4` |
| `radius.lg` | `var(--radius-lg)` | `HanaTheme.radius.lg` | `HanaTheme.radius.lg` |
| `duration.base` | `var(--duration-base)` | `HanaTheme.duration.base` | `HanaTheme.duration.base` |

Use primitive tokens (`gray.12`) only inside theme definitions. App code uses semantic tokens only. Light and dark values live together in one place in the source.

## Component names

Prefix the web name with `H` to get the Compose and SwiftUI component name. Values like variant are the same word: an enum in Compose and a lowercase case in SwiftUI.

```kotlin
// Compose
HButton(onClick = ::save, variant = HButtonVariant.Outline, size = HSize.Md) { Text("Save") }
```

```swift
// SwiftUI
HButton("Save", variant: .outline, size: .md, action: save)
```

| Web | Compose, SwiftUI | Compose default it replaces | SwiftUI default it replaces |
| --- | --- | --- | --- |
| Button | HButton | `Button`, `OutlinedButton`, `TextButton` | `Button` default style |
| IconButton | HIconButton | `IconButton` |  |
| TextField | HTextField | `TextField`, `OutlinedTextField` | `TextField` |
| Textarea | HTextarea | `TextField(minLines)` | `TextEditor` |
| NumberField | HNumberField |  | `Stepper` |
| SearchField | HSearchField | `SearchBar` | `.searchable` |
| Select | HSelect | `ExposedDropdownMenuBox` | `Picker` |
| Checkbox | HCheckbox | `Checkbox` | `Toggle(.checkbox)` |
| Switch | HSwitch | `Switch` | `Toggle` |
| RadioGroup | HRadioGroup | `RadioButton` | `Picker(.radioGroup)` |
| Slider | HSlider | `Slider` | `Slider` |
| SegmentedControl | HSegmentedControl | `SegmentedButton` | `Picker(.segmented)` |
| Tabs | HTabs | `TabRow` |  |
| TabBar | HTabBar | `NavigationBar` | `TabView` |
| Dialog | HDialog | `AlertDialog` | `.alert` |
| BottomSheet | HBottomSheet | `ModalBottomSheet` | `.sheet` |
| Menu | HMenu | `DropdownMenu` | `Menu` |
| Popover | HPopover | `Popup` | `.popover` |
| Toast | HToast | `Snackbar` |  |
| Banner | HBanner |  |  |
| Card | HCard | `Card` |  |
| ListRow | HListRow | `ListItem` | `List` default row |
| Divider | HDivider | `HorizontalDivider` | `Divider` |
| Avatar | HAvatar |  |  |
| Badge | HBadge | `Badge` | `.badge` |
| Tag | HTag | `AssistChip` |  |
| Progress | HProgress | `LinearProgressIndicator` | `ProgressView(value:)` |
| Spinner | HSpinner | `CircularProgressIndicator` | `ProgressView()` |
| Skeleton | HSkeleton |  | `.redacted` |
| EmptyState | HEmptyState |  | `ContentUnavailableView` |
| PageHeader | HPageHeader | `TopAppBar` | `.navigationTitle` |
| Message, PromptInput | HMessage, HPromptInput |  |  |
| Icon | HIcon | `Icons.*` | `Image(systemName:)` |

Components that only make sense on the web (Sidebar, Tooltip, Kbd, CodeBlock, Table) may have no app counterpart. If you build one, use the same name, and never use the same name for a different meaning.

Beyond names, match these:

- Controlled state: web `value`/`onValueChange` and `open`/`onOpenChange` mean the same as `value`/`onValueChange` in Compose and `Binding` (`value:`, `isOpen:`) in SwiftUI.
- Slots: `leading`, `trailing`, `action`, `meta`, `title`, and `description` keep the same names as Compose `@Composable` lambdas and SwiftUI `@ViewBuilder`.
- Long press: `onLongPress` is the same name on all three platforms, and apps give haptic feedback.
- Reduced motion: the same components stop under web `prefers-reduced-motion`, Android "Remove animations", and iOS `accessibilityReduceMotion`.

## Android: block with lint

In app modules outside the Hana UI Compose module (`hana-ui-compose`), block direct material3 use and hardcoded colors and spacing. The Hana UI module itself may wrap material3, so exclude it from checks.

### detekt

The built-in rules `ForbiddenImport` and `ForbiddenMethodCall` block most of it.

```yaml
# config/detekt/hana.yml (app module)
style:
  ForbiddenImport:
    active: true
    excludes: ['**/hana-ui-compose/**']
    imports:
      - value: 'androidx.compose.material3.*'
        reason: 'Use Hana UI components (HButton, HTextField, HDialog, and so on)'
      - value: 'androidx.compose.material.*'
        reason: 'Use Hana UI components'
      - value: 'androidx.compose.material.icons.*'
        reason: 'Use HIcon'
  ForbiddenMethodCall:
    active: true
    excludes: ['**/hana-ui-compose/**']
    methods:
      - value: 'androidx.compose.ui.graphics.Color(kotlin.Long)'
        reason: 'Use HanaTheme.color.* tokens'
      - value: 'androidx.compose.ui.graphics.Color(kotlin.Int, kotlin.Int, kotlin.Int, kotlin.Int)'
        reason: 'Use HanaTheme.color.* tokens'
```

`ForbiddenMethodCall` needs type resolution, so run it with the `detektMain` task.

### Android Lint custom rules

Block what detekt struggles to catch (for example, spacing with a hardcoded dp number like `Modifier.padding(16.dp)`) with an Android Lint `Detector`.

```kotlin
class HanaHardcodedSpacingDetector : Detector(), SourceCodeScanner {
    override fun getApplicableMethodNames() = listOf("padding", "spacedBy", "size")

    override fun visitMethodCall(context: JavaContext, node: UCallExpression, method: PsiMethod) {
        if (!context.evaluator.isMemberInClass(method, "androidx.compose.foundation.layout.PaddingKt") &&
            !context.evaluator.isMemberInClass(method, "androidx.compose.foundation.layout.Arrangement")) return
        if (context.file.path.contains("hana-ui-compose")) return
        node.valueArguments.filter { it.asSourceString().matches(Regex("""\d+(\.\d+)?\.dp""")) }.forEach {
            context.report(ISSUE, it, context.getLocation(it), "Use HanaTheme.space.* tokens for spacing")
        }
    }

    companion object {
        val ISSUE = Issue.create(
            id = "HanaHardcodedSpacing",
            briefDescription = "Hardcoded spacing",
            explanation = "Use the Hana UI spacing tokens (HanaTheme.space).",
            category = Category.CORRECTNESS, priority = 6, severity = Severity.ERROR,
            implementation = Implementation(HanaHardcodedSpacingDetector::class.java, Scope.JAVA_FILE_SCOPE),
        )
    }
}
```

In CI, run `./gradlew detekt lint` on every PR. Like the web's `hana-ui-audit`, compare the violation count from the detekt SARIF against a baseline (`detekt-baseline.xml`) so it doesn't grow.

## iOS: block with SwiftLint

Use SwiftLint `custom_rules` to block hardcoded colors, fonts, and spacing and direct use of SwiftUI default components. Exclude the Hana UI Swift package (`HanaUI/`).

```yaml
# .swiftlint.yml
excluded:
  - HanaUI
custom_rules:
  hana_no_raw_color:
    name: 'Hana: direct color'
    regex: '(Color|UIColor)\s*\(\s*(red|hue|white|displayP3|\.sRGB|\.displayP3)\s*:|#colorLiteral|Color\(hex:'
    message: 'Use HanaTheme.color.* tokens'
    severity: error
  hana_no_system_color:
    name: 'Hana: direct system color'
    regex: '\.(foregroundColor|foregroundStyle|background|tint|fill|stroke)\(\s*(Color)?\.(red|orange|yellow|green|mint|teal|cyan|blue|indigo|purple|pink|brown|gray|black|white)\b'
    message: 'Use HanaTheme.color.* tokens'
    severity: error
  hana_no_raw_font:
    name: 'Hana: direct font size'
    regex: '\.font\(\s*\.system\(\s*size:'
    message: 'Use HText and HanaTheme.font.* tokens'
    severity: warning
  hana_no_raw_spacing:
    name: 'Hana: direct spacing'
    regex: '\.padding\(\s*(\.\w+\s*,\s*)?\d+(\.\d+)?\s*\)|spacing:\s*\d+'
    message: 'Use HanaTheme.space.* tokens'
    severity: warning
  hana_no_system_controls:
    name: 'Hana: SwiftUI default components'
    regex: '^\s*(Toggle|Picker|Slider|Stepper|ProgressView|TextEditor)\s*\('
    message: 'Use HSwitch, HSelect, HSlider, HNumberField, HProgress, HTextarea'
    severity: error
```

## Order

1. Finish the web components and docs first (the current stage).
2. Move `tokens.css` to the DTCG source and regenerate the CSS from it. The resulting CSS must be identical.
3. Generate the Kotlin and Swift tokens from the same source and build the `hana-ui-compose` and `HanaUI` packages.
4. Turn on the detekt, Android Lint, and SwiftLint guards in app modules (from warn to error, as on the web).
5. For each component, put the docs for all three platforms side by side on one page.

## Related docs

- [Adopting in your app](./adoption.md)
- [API conventions](../../ui-react/CONVENTIONS.md)
