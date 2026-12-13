# 멀티 플랫폼

Hana UI는 단일 모노레포(`dokdo2013/hana-ui`)에서 **Web (React)**, **Android (Jetpack Compose)**, **Apple (iOS 17+, iPadOS 17+, macOS 14+ SwiftUI)** 세 플랫폼을 지원합니다. 모든 플랫폼에서 웹 UI를 1:1로 복제하는 대신, **4-Tier 플랫폼 다양성 원칙(4-Tier Platform Diversity Philosophy)**에 따라 핵심 프리미티브는 공통 계약으로 묶고, 각 OS 고유의 상호작용과 재질은 플랫폼 네이티브 관용구로 구현합니다.

## 4-Tier 플랫폼 다양성 원칙

토큰 원본(`packages/ui/tokens/*.json`, DTCG 2025.10)과 컴포넌트 매트릭스(`packages/ui/specs/platform-matrix.json` 84개 + `packages/ui/specs/native-components.json` 네이티브 전용 컴포넌트)를 기준으로, 모든 컴포넌트를 4개 계층으로 나눕니다.

### Tier 1 · Cross-Platform Core Primitives (전 플랫폼 공통 프리미티브)

디자인 시스템의 정체성을 이루는 기본 부품입니다. Web, Android Compose, iOS, macOS 네 곳 모두에서 동일한 이름, variant, tone, size, token을 공유하고 각 플랫폼 네이티브로 구현합니다.

- **토큰 · 타이포그래피 · 아이콘**: `HanaTheme`, `HText`, `HIcon`, `HBrandIcon`
- **버튼 · 입력**: `HButton`, `HIconButton`, `HLink`, `HTextField`, `HTextarea`, `HNumberField`, `HSearchField`, `HSelect`, `HCheckbox`, `HSwitch`, `HRadioGroup`, `HSlider`, `HSegmentedControl`, `HTagInput`, `HField`
- **레이아웃 · 데이터 · 피드백**: `HCard`, `HListRow`, `HDivider`, `HSectionTitle`, `HAppShell`, `HPageHeader`, `HTabs`, `HAvatar`, `HBadge`, `HTag`, `HStatusDot`, `HStat`, `HDescriptionList`, `HEmptyState`, `HAccordion`, `HCollapsible`, `HProgress`, `HSpinner`, `HSkeleton`, `HBanner`, `HToast`, `HDialog`
- **채팅 코어 · 미디어 · 차트**: `HConversation`, `HMessage`, `HMessageActions`, `HPromptInput`, `HMarkdown`, `HCodeBlock`, `HAttachment`, `HModelSelector`, `HReasoning`, `HToolSteps`, `HConfirmation`, `HSuggestions`, `HSlashMenu`, `HTypingIndicator`, `HWorkingLine`, `HShimmer`, `HMediaCard`, `HMediaGrid`, `HMediaThumbnail`, `HBarChart`, `HLineChart`, `HMeter`

### Tier 2 · Mobile-First / Mobile-Only (모바일 우선 · 모바일 전용)

터치 제스처, 소프트 키보드, 안전 영역(Safe Area), OS 권한 흐름에서 출발한 패턴입니다. `HBottomSheet`, `HDrawer`, `HTabBar`, `HPullToRefresh`, `HSlideToConfirm`처럼 Web/macOS가 포인터 어댑테이션으로 함께 제공하는 모바일 우선 컴포넌트와, 웹 대응 없이 네이티브 전용(`packages/ui/specs/native-components.json`)으로 제공하는 모바일 컴포넌트로 구성됩니다.

- **제스처 · 내비게이션 · 액션**: `HSwipeActions`(`hanaSwipeActions`), `HBottomActionBar`, `HLargeHeader`, `HFloatingActionButton`(Android Compose 전용), `HCarousel`, `HBottomSheet`, `HActionSheet`
- **네이티브 입력 · 피커**: `HDatePicker`, `HTimePicker`, `HOTPInput`(iOS `.oneTimeCode` / Android `SmsOtpCode` 자동완성, macOS 단일 숫자 필드), `HKeyboardAccessoryBar`(iOS/Compose 소프트 키보드 툴바)
- **OS 연동**: `HPermissionPrompt`(카메라·알림·위치 등 런타임 권한 사전 안내 카드), `HShareAction`(Apple `ShareLink` / Android `Intent.ACTION_SEND`)

### Tier 3 · Web & Desktop-Only / Mobile-Adapted (웹 · 데스크톱 중심, 모바일 적응)

포인터 호버, 물리 키보드 단축키, 넓은 다중 칼럼 화면을 전제로 설계한 컴포넌트입니다. 모바일에서는 그대로 축소하지 않고 터치에 맞는 패턴으로 자동 적응합니다.

| 컴포넌트 | Web · macOS 기본 동작 | 모바일(Compose · iOS) 적응 패턴 |
| --- | --- | --- |
| `Table` | 다중 칼럼 그리드, sticky header, 가로 스크롤 | 좁은 화면에서 `HListRow` 또는 `HDescriptionList` 카드로 전환 |
| `Tooltip` | 포인터 호버 및 포커스 툴팁 | 롱프레스 힌트 및 접근성 레이블(`accessibilityLabel` / `contentDescription`)로 매핑 |
| `Kbd` | 물리 키보드 단축키 키캡 표시 | 물리 키보드 부재 시 커맨드·메뉴 힌트 내부 보조 표기로만 사용 |
| `CommandPalette` | `Cmd+K` / `Ctrl+K` 검색 오버레이 | 전체 화면 시트(`HBottomSheet` / 검색 시트)로 표시 |
| `SplitView` | 크기 조절 가능한 2패널 분할 뷰 | 컴팩트 폭에서 단일 스택(목록 -> 상세 전환 + `BackHandler`)으로 축소 |
| `Popover` | 앵커 기준 플로팅 패널과 가장자리 반전 | 모바일에서 `HBottomSheet` 시트로 표시 |
| `Pagination` | 페이지 번호 버튼 스트립 | `HInfiniteScroll` 또는 `HLoadMore` 버튼으로 대체 |
| `Sidebar` | 데스크톱 상시 좌측 사이드바 | 컴팩트 폭에서 `HTabBar` 또는 `HDrawer`로 전환 |
| `Combobox` | 인라인 필터 드롭다운 패널 | 검색 필드 아래 인라인 확장 목록 또는 시트 선택으로 적응 |

### Tier 4 · macOS-Native (macOS 네이티브)

macOS 윈도우 크롬, 메뉴 바, 다중 칼럼 도구 창에 특화된 컴포넌트입니다.

- `HWindowToolbar` (`.hanaWindowToolbar`): 네이티브 SwiftUI 윈도우 타이틀바, 부제, 툴바 크롬 래퍼
- `HInspector` (`.hanaInspector`): SwiftUI `.inspector(isPresented:)` 기반 우측 인스펙터 패널
- `HanaMenuCommands` / `HCommandRegistry` (`.hanaCommandRegistry`): `@FocusedValue(\.hanaCommandRegistry)`로 macOS 메뉴 바 `Commands`와 `HCommandPalette`를 단일 레지스트리로 연결
- `HNativeTable`: SwiftUI 네이티브 다중 칼럼 정렬·선택 `Table` 래퍼 (macOS · iPadOS)
- `NavigationSplitView`: `HAppShell`이 macOS/iPadOS 넓은 폭에서 사용하는 네이티브 사이드바-상세 분할 구조

## 페이지 헤더 계약 (`PageHeader` / `HPageHeader` vs `HLargeHeader`)

페이지 상단 제목과 액션 배치는 **바깥 셸 헤더의 유무**에 따라 플랫폼 간 구조가 명확히 갈립니다.

| 구분 | 컴포넌트 | 적용 맥락 | 레이아웃 규칙 |
| --- | --- | --- | --- |
| Tier 1 공통 | `PageHeader` (Web), `HPageHeader` (Compose · SwiftUI) | `AppShell.Bar`가 있는 웹/데스크톱 본문 헤더 및 인라인 네이티브 헤더 | **제목(`h1`)과 페이지 액션(`actions`/`trailing`)을 반드시 같은 가로 행에 배치합니다.** `leading`(브레드크럼·뒤로 가기)은 값이 있을 때만 콤팩트하게 표시하며, 빈 상단 줄로 제목을 아래로 밀지 않습니다. |
| Tier 2 모바일 전용 | `HLargeHeader` (Compose `LargeTopAppBar`, iOS `.navigationBarTitleDisplayMode(.large)`) | 바깥 셸 헤더(`AppShell.Bar`)가 없는 독립형 모바일 네비게이션 스택 | OS 네이티브 상단 내비게이션 바(뒤로 가기·우측 툴바 버튼) 아래에 큰 제목을 두고 스크롤 시 상단 바로 축소합니다. |

- **금지 패턴**: 이미 상단 `AppShell.Bar`가 있는 웹 화면에 iOS Large Title의 "상단 버튼 행 + 하단 제목 행" 2단 구조를 이식하지 않습니다. 버튼이 본문 위 허공에 따로 뜨고 제목이 과도하게 내려가는 이중 헤더 장애를 만듭니다.
- **여백 소유권**: 웹 `AppShell`의 `.h-shell-content`가 상단·좌우 여백을 소유하므로, `AppShell` 안의 `PageHeader`는 위·좌우 패딩을 중복 추가하지 않습니다(Android Compose의 `LocalHanaShellManagesInsets`와 같은 단일 소유 원칙).

## Apple Liquid Glass & 네이티브 재질 공존

Apple 패키지(`platforms: [.iOS(.v17), .macOS(.v14)]`)는 Mac Catalyst가 아닌 **순수 SwiftUI 멀티플랫폼**입니다. 콘텐츠 계층은 선명하게 유지하면서, OS 버전과 접근성 설정에 따라 Liquid Glass와 네이티브 Material이 공존하도록 `HanaGlass.swift` 계층을 제공합니다.

### `HanaSurfaceStyle`과 `HanaGlassPolicy`

- **`HanaSurfaceStyle`**: `.adaptive`(기본값), `.liquidGlass`, `.material`, `.solid` 네 가지 스타일을 `.hanaSurfaceStyle(...)` 환경 수정자로 하위 뷰에 전달합니다.
- **`HanaGlassPolicy`**: 크롬 역할(`HanaChromeRole`: `.bar`, `.floating`, `.overlay`, `.card`)과 `accessibilityReduceTransparency` 값을 함께 평가합니다.
- **콘텐츠 카드 우선 원칙**: `.adaptive` 모드에서도 `role == .card`인 콘텐츠 카드는 항상 `.solid`를 유지해 텍스트·데이터 위계를 선명하게 지킵니다. 플로팅 크롬, 상·하단 바(`.bar`), `HBottomActionBar`, 오버레이(`.overlay`)에만 유리/반투명 재질을 적용합니다.
- **OS 버전별 폴백 사다리**: `accessibilityReduceTransparency == true` 또는 `.solid`이면 `theme.color.surfaceOverlay` 불투명 배경과 테두리를, iOS 26.0+ / macOS 26.0+(`#if compiler(>=6.2)` + `#available(iOS 26.0, macOS 26.0, *)`)에서는 네이티브 `.glassEffect(...)`를, iOS 17-25 / macOS 14-25 또는 `.material`에서는 `.ultraThinMaterial` + `theme.color.border`를 사용합니다.

### 주요 Apple 네이티브 API

- `HanaGlassContainer`: iOS/macOS 26+에서 형제 유리 요소를 `GlassEffectContainer`로 묶고, 이전 OS에서는 그대로 통과시킵니다.
- `.hanaChromeSurface(in:role:tint:interactive:)`: 지정한 `InsettableShape`에 `HanaGlassPolicy` 결과를 적용하는 공용 수정자입니다.
- `.hanaBottomSheet(...)` · `.hanaActionSheet(..., style: .nativeConfirmationDialog)`: `HBottomSheet`와 시스템 확인 다이얼로그(`.confirmationDialog`)를 일관된 토큰으로 감쌉니다.
- `NavigationSplitView` + `TabView`: `HAppShell`이 화면 폭에 따라 네이티브 분할 내비게이션과 하단 탭 바를 전환합니다.
- `HanaStrings`: `@Environment(\.hanaStrings)`로 `Locale.current`에 맞는 한국어/영어 내장 문자열(`HanaStrings.forLocale`)을 제공합니다.
- **컨트롤 밀도 · UIKit/AppKit 격리**: `HanaControlSize.platformDefault`는 macOS `.sm`(32pt), iOS/iPadOS `.md`(40pt)를 기본값으로 반환합니다. 플랫폼 전용 변환(색상, 햅틱, 클립보드, CoreText 폰트 등록)은 `HanaUITokens` 내부에만 격리합니다.

## Android Compose 네이티브 관용구 & Edge-to-Edge

Android Compose(`hana-ui-core`)는 웹 레이아웃을 모방하지 않고 최신 Edge-to-Edge Compose 관용구를 따릅니다.

- **`WindowInsets` 소유권 (`LocalHanaShellManagesInsets`)**: `HAppShell`이 최상위에서 `LocalHanaShellManagesInsets provides true`를 설정해 시스템 바 인셋을 한 번만 소비합니다. 내부의 `HPageHeader`나 `HTabBar`는 이 값을 읽어 중복 패딩을 피합니다.
- **시스템 뒤로 가기 (`BackHandler`)**: `HAppShell` 드로어, `HSplitView` 컴팩트 상세 화면, `HPersistentSheet`가 `androidx.activity.compose.BackHandler`를 연결해 시스템 백 제스처를 자연스럽게 처리합니다.
- **폴더블 힌트 (`HanaWindowPosture`)**: `LocalHanaWindowPosture`로 `Flat`, `Book`, `Tabletop` 자세 힌트를 전달하면 `HAppShell`과 `HSplitView`가 힌지/접힘 기준에 맞춰 목록·상세 패인을 나눕니다.
- **시트 상태 모델**: 네이티브 `ModalBottomSheet`를 감싼 `HBottomSheet`, 호이스팅 가능한 `HBottomSheetState`(`rememberHBottomSheetState`), 인라인 비모달 시트 `HPersistentSheet`를 제공합니다.
- **터치 영역과 TalkBack 시맨틱**: 모든 인터랙티브 컨트롤은 최소 48dp 터치 영역(`HanaMinTouchTargetSize = 48.dp`)을 보장하고, 탭·라디오·토글·스와이프 행은 `selectableGroup()`, `selectable()`, `toggleable()`, `CustomAccessibilityAction` 시맨틱을 노출합니다.
- **동적 로케일 문자열 (`LocalHanaStrings`)**: `compositionLocalWithComputedDefaultOf`를 사용해 앱 로케일 변경 시 별도 재시작 없이 한국어/영어 기본 문자열을 동적으로 추적합니다.

## 모듈형 의존성 & 에셋 메타데이터

### 채팅 · 브랜드 아이콘 분리 (Decoupled Chat)

`HanaUIChat`(Apple)과 `hana-ui-chat`(Android)는 더 이상 600종 브랜드 아이콘 패키지(`HanaUIBrandIcons` / `hana-ui-brand-icons`)를 강제 의존하지 않습니다.

- `HModelSelector`는 `providerIcon` 슬롯을 통해 아이콘 뷰를 주입받습니다.
- 브랜드 로고가 필요한 앱은 통합 우산 패키지(`HanaUI`)의 `HModelSelector.withBrandIcons(...)` 또는 `HanaBrandModelIcon.view(for:size:)`를 호출해 연결합니다.
- 채팅 UI만 쓰고 브랜드 로고가 필요 없는 앱은 600개 벡터 에셋 번들 없이 바이너리 크기와 빌드 시간을 줄일 수 있습니다.

### 브랜드 컬러 아이콘 가용 수량과 라이선스 고지

브랜드 아이콘(`HBrandIcon`)은 플랫폼별 렌더 제약(SVG 그라데이션·마스크 등)을 감안해 실제 번들된 컬러 에셋 수량을 있는 그대로 문서화합니다.

- **컬러 변형 제공 수량**: Web **598개** / Apple **597개** / Android **569개** (컬러 에셋이 없는 브랜드는 모노크롬 에셋으로 자동 폴백)
- **라이선스 고지 파일**: 각 패키지에 제3자 브랜드 로고 출처 및 라이선스 고지를 함께 배포합니다(`packages/ui/icons/brand/LICENSES.md`, Apple `HanaUIBrandIcons/Resources/LICENSES.md`, Android `META-INF/HANA_BRAND_ICONS_NOTICE.md`).

## 패키지 · 모듈 구성

| 역할 | Web (npm) | Android (Gradle, `com.dokdo2013.hana`) | Apple (SwiftPM, iOS 17+ · macOS 14+) |
| --- | --- | --- | --- |
| 토큰 · 테마 · 폰트 | `@dokdo2013/hana-ui` | `hana-ui-tokens` | `HanaUITokens` |
| UI 아이콘 (204 x 3) | `@dokdo2013/hana-ui` | `hana-ui-icons` | `HanaUIIcons` |
| 브랜드 로고 (600) | `@dokdo2013/hana-ui` | `hana-ui-brand-icons` | `HanaUIBrandIcons` |
| 핵심 컴포넌트 | `@dokdo2013/hana-ui-react` | `hana-ui-core` | `HanaUICore` |
| 채팅 · Markdown (16) | `@dokdo2013/hana-ui-react` | `hana-ui-chat` | `HanaUIChat` |
| 미디어 (7) | `@dokdo2013/hana-ui-react` | `hana-ui-media` | `HanaUIMedia` |
| 차트 · 미터 (2) | `@dokdo2013/hana-ui-react` | `hana-ui-charts` | `HanaUICharts` |
| 전체 통합 | `@dokdo2013/hana-ui-react` | 필요 모듈 조합 | `HanaUI` (umbrella) |
| 린트 · 감사 | `@dokdo2013/hana-ui-eslint` | `hana-ui-lint` + `detekt-hana.yml` | `.swiftlint.yml` + `hana-swift-audit` |

## 토큰 매핑

`pnpm --filter @dokdo2013/hana-ui build`가 `packages/ui/tokens/*.json`에서 세 플랫폼 코드를 동시에 생성합니다.

| 원본 경로 | Web (CSS) | Android (Compose) | Apple (SwiftUI) |
| --- | --- | --- | --- |
| `color.text-primary` | `var(--color-text-primary)` | `HanaTheme.color.textPrimary` | `theme.color.textPrimary` |
| `color.accent` | `var(--color-accent)` | `HanaTheme.color.accent` | `theme.color.accent` |
| `space.6` | `var(--space-6)` | `HanaTheme.space.s6` | `theme.space.s6` |
| `radius.md` | `var(--radius-md)` | `HanaTheme.radius.md` | `theme.radius.md` |
| `shadow.lg` | `var(--shadow-lg)` | `HanaTheme.shadow.lg` | `theme.shadow.lg` |
| `size.control-md` | `var(--size-control-md)` | `HanaTheme.size.controlMd` | `theme.size.controlMd` |
| `duration.base` | `var(--duration-base)` | `HanaTheme.motion.baseMs` | `theme.motion.base` |
| `easing.out` | `var(--easing-out)` | `HanaTheme.motion.easingOut` | `theme.motion.easingOut` |
| `text.body` | `.h-text-body` | `HanaTheme.typography.body` | `theme.typography.body` |
| `breakpoint.medium` | `840px` | `HanaTheme.layout.medium` | `theme.layout.medium` |

프리미티브 토큰(`HanaPrimitives.*`)은 테마 정의 안에서만 쓰고, 앱 코드는 시맨틱 토큰만 씁니다.

## 네이티브 린트 가드 요약

Web(`@dokdo2013/hana-ui-eslint`), Android(`hana-ui-lint` + `detekt-hana.yml`), Apple(`.swiftlint.yml` + `hana-swift-audit.mjs`) 모두 디자인 우회(원시 색상, 숫자 간격, raw 폰트, 브랜드 우회 기본 컨트롤)를 차단하되, **OS 구조적 프리미티브(`Scaffold`, `ModalBottomSheet`, `NavigationSplitView`, `TabView`, `.glassEffect` 등)는 허용 목록(Allowlist)으로 열어 둡니다**. 자세한 규칙과 허용 목록은 [린트 규칙](./lint-rules.md)을 봅니다.

## 관련 문서

- [앱에 적용하기](./adoption.md)
- [린트 규칙](./lint-rules.md)
- [AI 작업 규칙](./AGENTS.md)
- [API 규칙](../../ui-react/CONVENTIONS.md)
