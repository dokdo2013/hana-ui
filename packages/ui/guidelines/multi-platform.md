# 멀티 플랫폼

Hana UI는 단일 모노레포(`dokdo2013/hana-ui`)에서 **Web (React)**, **Android (Jetpack Compose)**, **Apple (iOS 17+, iPadOS 17+, macOS 14+ SwiftUI)** 세 플랫폼을 동급으로 제공합니다. 토큰 원본(DTCG 2025.10)과 컴포넌트 계약(`packages/ui/specs/components.json`, 84개 컴포넌트)은 하나이고, 구현은 각 플랫폼 네이티브 UI로 작성합니다.

## 원칙

- **단일 토큰 원장**: `packages/ui/tokens/*.json`(DTCG 2025.10)에서 Web CSS(`css/tokens.css`), Android Kotlin(`packages/ui-compose/tokens`), Apple Swift(`packages/ui-apple/Sources/HanaUITokens`)를 한 번에 생성하고 CI에서 드리프트를 검사합니다.
- **토큰·이름은 공유, 구현은 네이티브**: 컴포넌트 이름, prop·파라미터 이름, variant, tone, size, slot 값은 세 플랫폼에서 같은 단어를 씁니다(`packages/ui-react/CONVENTIONS.md` 8절). UI 자체는 각 플랫폼 네이티브(React+Base UI, Jetpack Compose Foundation, 멀티플랫폼 SwiftUI)로 구현합니다.
- **플랫폼 관용 존중**: 내비게이션 셸(`HAppShell`), 오버레이(`HBottomSheet`는 모바일에서 시트·macOS에서 적응형 시트/팝오버), 입력 피드백(터치 햅틱 vs macOS 호버·키보드 포커스 링), 동적 글자 크기(`sp` / Dynamic Type `@ScaledMetric`)는 각 OS에 맞게 동작합니다.
- **동일한 가드**: Web(`@dokdo2013/hana-ui-eslint`), Android(`hana-ui-lint` + detekt), Apple(`SwiftLint` + `hana-swift-audit`) 모두 플랫폼 기본 부품과 하드코딩 값을 CI에서 막습니다.

## 패키지 · 모듈 구성

| 역할 | Web (npm) | Android (Gradle, `com.dokdo2013.hana`) | Apple (SwiftPM, iOS 17+ · macOS 14+) |
| --- | --- | --- | --- |
| 토큰 · 테마 · 폰트 | `@dokdo2013/hana-ui` | `hana-ui-tokens` | `HanaUITokens` |
| UI 아이콘 (204 × 3) | `@dokdo2013/hana-ui` | `hana-ui-icons` | `HanaUIIcons` |
| 브랜드 로고 (600) | `@dokdo2013/hana-ui` | `hana-ui-brand-icons` | `HanaUIBrandIcons` |
| 핵심 컴포넌트 (57) | `@dokdo2013/hana-ui-react` | `hana-ui-core` | `HanaUICore` |
| 채팅 · Markdown (16) | `@dokdo2013/hana-ui-react` | `hana-ui-chat` | `HanaUIChat` |
| 미디어 (7) | `@dokdo2013/hana-ui-react` | `hana-ui-media` | `HanaUIMedia` |
| 차트 · 미터 (2) | `@dokdo2013/hana-ui-react` | `hana-ui-charts` | `HanaUICharts` |
| 전체 통합 | `@dokdo2013/hana-ui-react` | 필요 모듈 조합 | `HanaUI` (umbrella) |
| 린트 · 감사 | `@dokdo2013/hana-ui-eslint` | `hana-ui-lint` + `detekt-hana.yml` | `.swiftlint.yml` + `hana-swift-audit` |

UI 아이콘(204종)과 브랜드 로고(600종)를 별도 모듈로 분리해, 브랜드 로고가 필요 없는 앱은 APK 크기와 Xcode `actool` 빌드 시간을 줄일 수 있습니다.

## 토큰 매핑

`pnpm --filter @dokdo2013/hana-ui build`가 `packages/ui/tokens/*.json`에서 세 플랫폼 코드를 동시에 생성합니다.

| 원본 경로 | Web (CSS) | Android (Compose) | Apple (SwiftUI) |
| --- | --- | --- | --- |
| `color.text-primary` | `var(--color-text-primary)` | `HanaTheme.color.textPrimary` | `theme.color.textPrimary` |
| `color.accent` | `var(--color-accent)` | `HanaTheme.color.accent` | `theme.color.accent` |
| `space.6` | `var(--space-6)` | `HanaTheme.space.s6` | `HanaTheme.space.s6` |
| `radius.md` | `var(--radius-md)` | `HanaTheme.radius.md` | `HanaTheme.radius.md` |
| `shadow.lg` | `var(--shadow-lg)` | `HanaTheme.shadow.lg` | `theme.shadow.lg` |
| `size.control-md` | `var(--size-control-md)` | `HanaTheme.size.controlMd` | `HanaTheme.size.controlMd` |
| `duration.base` | `var(--duration-base)` | `HanaTheme.motion.baseMs` | `HanaTheme.motion.base` |
| `easing.out` | `var(--easing-out)` | `HanaTheme.motion.easingOut` | `HanaTheme.motion.easingOut` |
| `text.body` | `.h-text-body` | `HanaTheme.typography.body` | `HanaTheme.typography.body` |
| `breakpoint.medium` | `840px` | `HanaTheme.layout.medium` | `HanaTheme.layout.medium` |

프리미티브 토큰(`HanaPrimitives.*`)은 테마 정의 안에서만 쓰고, 앱 코드는 시맨틱 토큰만 씁니다. Android는 `HanaTheme(...)` 컴포저블(`CompositionLocalProvider`), Apple은 `HanaThemeProvider(...)`와 `@Environment(\.hanaTheme)`으로 부분 테마(Scoped Theme)와 커스텀 액센트(`HanaAccent`)를 지원합니다.

## 폰트와 타이포그래피

- **Web**: `Geist`, `Geist Mono`, `Pretendard` Variable WOFF2.
- **Android**: `hana-ui-tokens`에 `pretendard_variable.ttf`, `geist_variable.ttf`, `geist_mono_variable.ttf`가 내장되어 있으며, `HanaFonts.sans`(Pretendard Variable)와 `HanaFonts.mono`(Geist Mono Variable)로 자동 로드됩니다.
- **Apple**: `HanaUITokens`에 동일 Variable TTF 3종이 `Bundle.module`로 번들되어 있으며 `HanaThemeProvider` 초기화 시 `HanaFonts.register()`가 CoreText로 자동 등록합니다. CoreText `kCTFontCascadeListAttribute`로 `Geist -> Pretendard Variable` 폴백 체인을 구성해 웹과 동일한 영문·숫자/한글 조합을 구현합니다. iOS는 `@ScaledMetric`으로 Dynamic Type을 존중하고, macOS는 정확한 pt 스케일을 유지합니다.

## Apple 멀티플랫폼 (iOS · iPadOS · macOS)

Apple 패키지는 Mac Catalyst가 아니라 **순수 SwiftUI 멀티플랫폼(`platforms: [.iOS(.v17), .macOS(.v14)]`)**으로 설계했습니다.

- **컨트롤 밀도 기본값**: `HanaControlSize.platformDefault`가 macOS에서는 `.sm`(32pt), iOS/iPadOS에서는 `.md`(40pt)를 반환합니다. 호출부에서 `size`를 명시하면 항상 명시값이 우선합니다.
- **입력과 피드백**: macOS는 호버(`stateHover`), 키보드 포커스 링(`focusRing`), 단축키 뱃지(`HKbd`), `NavigationSplitView` 기반 `HAppShell`을 기본 제공합니다. iOS는 최소 44pt 터치 영역, `scalePressed`(0.97), 햅틱(`HanaHaptics`), 하단 `HTabBar`를 제공합니다.
- **UIKit/AppKit 격리**: 색상 변환, 햅틱, 클립보드, 폰트 등록은 `HanaUITokens` 내부 플랫폼 추상화 계층에만 격리되어 있어 모든 컴포넌트가 iOS와 macOS에서 경고 없이 컴파일됩니다.

## 컴포넌트 이름과 매핑

웹 이름 앞에 `H`를 붙여 Compose와 SwiftUI 컴포넌트 이름으로 씁니다. variant, tone, size는 Compose에서 enum, SwiftUI에서 소문자 case로 같은 단어입니다.

```kotlin
// Android (Compose)
HButton(
    onClick = ::save,
    variant = HButtonVariant.Outline,
    size = HanaControlSize.Md,
) {
    HText("Save")
}
```

```swift
// Apple (iOS & macOS SwiftUI)
HButton("Save", variant: .outline, size: .md, action: save)
```

| Web | Compose · SwiftUI | 대신하는 Compose 기본 부품 | 대신하는 SwiftUI 기본 부품 |
| --- | --- | --- | --- |
| Button | HButton | `Button`, `OutlinedButton`, `TextButton` | `Button` 기본 스타일 |
| IconButton | HIconButton | `IconButton` | |
| TextField / Textarea | HTextField / HTextarea | `TextField`, `OutlinedTextField` | `TextField`, `TextEditor` |
| NumberField / SearchField | HNumberField / HSearchField | `SearchBar` | `Stepper`, `.searchable` |
| Select / Combobox | HSelect / HCombobox | `ExposedDropdownMenuBox` | `Picker` |
| Checkbox / Switch / RadioGroup | HCheckbox / HSwitch / HRadioGroup | `Checkbox`, `Switch`, `RadioButton` | `Toggle`, `Picker` |
| Slider / SegmentedControl | HSlider / HSegmentedControl | `Slider`, `SegmentedButton` | `Slider`, `Picker(.segmented)` |
| Tabs / TabBar / Sidebar / AppShell | HTabs / HTabBar / HSidebar / HAppShell | `TabRow`, `NavigationBar` | `TabView`, `NavigationSplitView` |
| Dialog / BottomSheet / Drawer | HDialog / HBottomSheet / HDrawer | `AlertDialog`, `ModalBottomSheet` | `.alert`, `.sheet` |
| Menu / ContextMenu / Popover | HMenu / HContextMenu / HPopover | `DropdownMenu`, `Popup` | `Menu`, `.popover` |
| Toast / Banner | HToast / HBanner | `Snackbar` | |
| Card / ListRow / Divider | HCard / HListRow / HDivider | `Card`, `ListItem`, `HorizontalDivider` | `List`, `Divider` |
| Avatar / Badge / Tag / StatusDot | HAvatar / HBadge / HTag / HStatusDot | `Badge`, `AssistChip` | `.badge` |
| Progress / Spinner / Skeleton | HProgress / HSpinner / HSkeleton | `LinearProgressIndicator`, `CircularProgressIndicator` | `ProgressView`, `.redacted` |
| EmptyState / PageHeader | HEmptyState / HPageHeader | `TopAppBar` | `ContentUnavailableView`, `.navigationTitle` |
| Conversation / Message / PromptInput / Markdown | HConversation / HMessage / HPromptInput / HMarkdown | | |
| MediaThumbnail / MediaCard / Lightbox | HMediaThumbnail / HMediaCard / HLightbox | | |
| BarChart / LineChart / Meter | HBarChart / HLineChart / HMeter | | |
| Icon / BrandIcon | HIcon / HBrandIcon | `Icons.*` | `Image(systemName:)` |

## 네이티브 린트 가드

### Android (`hana-ui-lint` + `detekt-hana.yml`)

`hana-ui-core`가 `lintPublish(project(":lint"))`로 커스텀 Android Lint 규칙을 함께 배포하므로, 앱 모듈에 의존성만 추가하면 다음 검사가 자동으로 활성화됩니다.

- `HanaHardcodedColor`: 앱 코드에서 `Color(0x...)` 직접 생성 차단
- `HanaHardcodedSpacing`: `padding(16.dp)`, `spacedBy(8.dp)` 등 숫자 리터럴 간격 차단
- `HanaHardcodedFontSize`: `fontSize = 14.sp` 직접 지정 차단
- `HanaRawMaterial`: `androidx.compose.material3.*` 직접 import 차단
- 추가로 `packages/ui-compose/lint/config/detekt-hana.yml`을 앱의 `detekt` 설정에 연결해 CI에서 baseline 비교를 수행합니다.

### Apple (`.swiftlint.yml` + `hana-swift-audit`)

- `packages/ui-apple/Lint/.swiftlint.yml`: 원시 `Color(red:/hex:)`, 시스템 색(`.red`, `.blue`), `.font(.system(size:))`, 숫자 `.padding(16)`, 기본 컨트롤(`Toggle`, `Picker`, `Slider`, `Stepper`, `ProgressView`, `TextEditor`) 직접 사용 차단.
- `packages/ui-apple/Lint/hana-swift-audit.mjs`: 웹의 `hana-ui-audit`과 같은 CLI 계약(`--baseline`, `--write`, `--max`, `--json`)으로 위반 수 증가를 CI에서 차단합니다.

## 관련 문서

- [앱에 적용하기](./adoption.md)
- [린트 규칙](./lint-rules.md)
- [AI 작업 규칙](./AGENTS.md)
- [API 규칙](../../ui-react/CONVENTIONS.md)
