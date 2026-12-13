# 멀티 플랫폼

기준은 Web(React)입니다. Android(Jetpack Compose)와 iOS(SwiftUI)는 웹을 따라 같은 토큰 값, 같은 컴포넌트 이름, 같은 prop과 variant 단어를 씁니다. 지금은 웹을 먼저 만들고, 앱으로 넓힐 때 이 문서의 구조를 따릅니다.

## 원칙

- **한 기준**: 컴포넌트의 모습과 동작은 웹 `@dokdo2013/hana-ui-react`와 문서 사이트가 기준입니다. 앱은 웹 문서를 보고 같은 결과를 냅니다.
- **토큰은 공유, 코드는 각자**: 토큰 값은 한 원본(DTCG JSON)에서 CSS, Kotlin, Swift로 뽑습니다. 컴포넌트 코드는 플랫폼마다 그 플랫폼 UI로 짭니다(웹 코드를 옮기지 않음).
- **같은 이름**: 컴포넌트 이름, prop 이름, variant, tone, size 값은 세 플랫폼에서 같은 단어입니다(`packages/ui-react/CONVENTIONS.md` 8절). 한 플랫폼에만 있는 이름을 만들지 않습니다.
- **같은 가드**: 웹의 `@dokdo2013/hana-ui-eslint`처럼 앱도 린트로 플랫폼 기본 컴포넌트와 하드코딩 값을 막습니다.

## 토큰: DTCG로 공유

토큰 원본은 [Design Tokens Community Group](https://tr.designtokens.org/format/) 형식 JSON으로 `packages/ui/tokens/`에 둡니다(지금은 `packages/ui/css/tokens.css`가 원본이고, DTCG 원본으로 옮기는 것이 다음 단계입니다).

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

빌드(예: Style Dictionary 4의 DTCG 지원)로 세 가지를 만듭니다. 이름은 원본 경로를 그대로 따라 플랫폼 관례로만 바꿉니다.

| 원본 경로 | Web (CSS) | Compose (Kotlin) | SwiftUI (Swift) |
| --- | --- | --- | --- |
| `color.text.primary` | `var(--color-text-primary)` | `HanaTheme.color.textPrimary` | `HanaTheme.color.textPrimary` |
| `color.accent` | `var(--color-accent)` | `HanaTheme.color.accent` | `HanaTheme.color.accent` |
| `space.4` | `var(--space-4)` | `HanaTheme.space.s4` | `HanaTheme.space.s4` |
| `radius.lg` | `var(--radius-lg)` | `HanaTheme.radius.lg` | `HanaTheme.radius.lg` |
| `duration.base` | `var(--duration-base)` | `HanaTheme.duration.base` | `HanaTheme.duration.base` |

프리미티브 토큰(`gray.12`)은 테마 정의 안에서만 쓰고, 앱 코드는 시맨틱 토큰만 씁니다. 라이트 테마와 다크 테마 값은 원본 한 곳에 같이 둡니다.

## 컴포넌트 이름

웹 이름 앞에 `H`를 붙여 Compose와 SwiftUI 컴포넌트 이름으로 씁니다. variant 같은 값은 Compose에서 enum, SwiftUI에서 소문자 case로 같은 단어입니다.

```kotlin
// Compose
HButton(onClick = ::save, variant = HButtonVariant.Outline, size = HSize.Md) { Text("저장") }
```

```swift
// SwiftUI
HButton("저장", variant: .outline, size: .md, action: save)
```

| Web | Compose, SwiftUI | 대신하는 Compose 기본 컴포넌트 | 대신하는 SwiftUI 기본 컴포넌트 |
| --- | --- | --- | --- |
| Button | HButton | `Button`, `OutlinedButton`, `TextButton` | `Button` 기본 스타일 |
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
| ListRow | HListRow | `ListItem` | `List` 기본 행 |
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

웹에만 의미가 있는 컴포넌트(Sidebar, Tooltip, Kbd, CodeBlock, Table)는 앱 대응을 만들지 않을 수 있습니다. 만들면 같은 이름을 쓰고, 같은 이름을 다른 뜻으로 쓰지 않습니다.

이름 외에 맞출 것:

- 제어형 상태: 웹 `value`/`onValueChange`, `open`/`onOpenChange`는 Compose에서 `value`/`onValueChange`, SwiftUI에서 `Binding`(`value:`, `isOpen:`)으로 같은 뜻입니다.
- 슬롯: `leading`, `trailing`, `action`, `meta`, `title`, `description`은 Compose `@Composable` 람다, SwiftUI `@ViewBuilder`로 같은 이름입니다.
- 길게 누르기: `onLongPress`는 세 플랫폼에서 같은 이름이고, 앱은 햅틱을 냅니다.
- 움직임 줄이기: 웹 `prefers-reduced-motion`, Android "애니메이션 제거", iOS `accessibilityReduceMotion`에서 같은 컴포넌트가 멈춥니다.

## Android: 린트로 막기

Hana UI Compose 모듈(`hana-ui-compose`) 밖의 앱 모듈에서 material3 직접 사용과 하드코딩 색, 간격을 막습니다. Hana UI 모듈 자체는 material3를 감싸 쓸 수 있으니 검사에서 뺍니다.

### detekt

기본 규칙 `ForbiddenImport`, `ForbiddenMethodCall`로 대부분 막힙니다.

```yaml
# config/detekt/hana.yml (앱 모듈)
style:
  ForbiddenImport:
    active: true
    excludes: ['**/hana-ui-compose/**']
    imports:
      - value: 'androidx.compose.material3.*'
        reason: 'Hana UI 컴포넌트(HButton, HTextField, HDialog 등)를 씁니다'
      - value: 'androidx.compose.material.*'
        reason: 'Hana UI 컴포넌트를 씁니다'
      - value: 'androidx.compose.material.icons.*'
        reason: 'HIcon을 씁니다'
  ForbiddenMethodCall:
    active: true
    excludes: ['**/hana-ui-compose/**']
    methods:
      - value: 'androidx.compose.ui.graphics.Color(kotlin.Long)'
        reason: 'HanaTheme.color.* 토큰을 씁니다'
      - value: 'androidx.compose.ui.graphics.Color(kotlin.Int, kotlin.Int, kotlin.Int, kotlin.Int)'
        reason: 'HanaTheme.color.* 토큰을 씁니다'
```

`ForbiddenMethodCall`은 type resolution이 필요하므로 `detektMain` 작업으로 돌립니다.

### Android Lint 커스텀 규칙

detekt로 잡기 어려운 것(예: `Modifier.padding(16.dp)`처럼 dp 숫자를 박은 간격)은 Android Lint `Detector`로 막습니다.

```kotlin
class HanaHardcodedSpacingDetector : Detector(), SourceCodeScanner {
    override fun getApplicableMethodNames() = listOf("padding", "spacedBy", "size")

    override fun visitMethodCall(context: JavaContext, node: UCallExpression, method: PsiMethod) {
        if (!context.evaluator.isMemberInClass(method, "androidx.compose.foundation.layout.PaddingKt") &&
            !context.evaluator.isMemberInClass(method, "androidx.compose.foundation.layout.Arrangement")) return
        if (context.file.path.contains("hana-ui-compose")) return
        node.valueArguments.filter { it.asSourceString().matches(Regex("""\d+(\.\d+)?\.dp""")) }.forEach {
            context.report(ISSUE, it, context.getLocation(it), "간격은 HanaTheme.space.* 토큰을 씁니다")
        }
    }

    companion object {
        val ISSUE = Issue.create(
            id = "HanaHardcodedSpacing",
            briefDescription = "하드코딩 간격",
            explanation = "Hana UI 간격 토큰(HanaTheme.space)을 씁니다.",
            category = Category.CORRECTNESS, priority = 6, severity = Severity.ERROR,
            implementation = Implementation(HanaHardcodedSpacingDetector::class.java, Scope.JAVA_FILE_SCOPE),
        )
    }
}
```

CI에서는 `./gradlew detekt lint`를 PR마다 돌리고, 웹의 `hana-ui-audit`처럼 detekt SARIF의 위반 수를 baseline(`detekt-baseline.xml`)과 비교해 늘지 않게 합니다.

## iOS: SwiftLint로 막기

SwiftLint `custom_rules`로 색, 폰트, 간격 하드코딩과 SwiftUI 기본 컴포넌트 직접 사용을 막습니다. Hana UI Swift 패키지(`HanaUI/`)는 뺍니다.

```yaml
# .swiftlint.yml
excluded:
  - HanaUI
custom_rules:
  hana_no_raw_color:
    name: 'Hana: 색 직접 지정'
    regex: '(Color|UIColor)\s*\(\s*(red|hue|white|displayP3|\.sRGB|\.displayP3)\s*:|#colorLiteral|Color\(hex:'
    message: 'HanaTheme.color.* 토큰을 씁니다'
    severity: error
  hana_no_system_color:
    name: 'Hana: 시스템 색 직접 사용'
    regex: '\.(foregroundColor|foregroundStyle|background|tint|fill|stroke)\(\s*(Color)?\.(red|orange|yellow|green|mint|teal|cyan|blue|indigo|purple|pink|brown|gray|black|white)\b'
    message: 'HanaTheme.color.* 토큰을 씁니다'
    severity: error
  hana_no_raw_font:
    name: 'Hana: 폰트 크기 직접 지정'
    regex: '\.font\(\s*\.system\(\s*size:'
    message: 'HText와 HanaTheme.font.* 토큰을 씁니다'
    severity: warning
  hana_no_raw_spacing:
    name: 'Hana: 간격 직접 지정'
    regex: '\.padding\(\s*(\.\w+\s*,\s*)?\d+(\.\d+)?\s*\)|spacing:\s*\d+'
    message: 'HanaTheme.space.* 토큰을 씁니다'
    severity: warning
  hana_no_system_controls:
    name: 'Hana: SwiftUI 기본 컴포넌트'
    regex: '^\s*(Toggle|Picker|Slider|Stepper|ProgressView|TextEditor)\s*\('
    message: 'HSwitch, HSelect, HSlider, HNumberField, HProgress, HTextarea를 씁니다'
    severity: error
```

## 순서

1. 웹 컴포넌트와 문서를 먼저 완성합니다(지금 단계).
2. `tokens.css`를 DTCG 원본으로 옮기고 CSS를 그 원본에서 다시 만듭니다. 결과 CSS가 같아야 합니다.
3. 같은 원본에서 Kotlin, Swift 토큰을 뽑아 `hana-ui-compose`, `HanaUI` 패키지를 만듭니다.
4. 앱 모듈에 detekt, Android Lint, SwiftLint 가드를 켭니다(웹과 같이 warn에서 error로).
5. 컴포넌트마다 세 플랫폼 문서를 한 페이지에 나란히 둡니다.

## 관련 문서

- [앱에 적용하기](./adoption.md)
- [API 규칙](../../ui-react/CONVENTIONS.md)
