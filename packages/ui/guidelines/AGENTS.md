# AI 작업 규칙

앱에서 AI가 UI 코드를 짤 때 따르는 규칙입니다. 앱 저장소의 `AGENTS.md`나 `CLAUDE.md`에서 이 파일(또는 문서 사이트 루트의 `/llms.txt`)을 가리키게 하면 됩니다. 사람이 읽어도 같은 규칙입니다.

## 한 줄 요약

화면은 Hana UI 컴포넌트(Web `@dokdo2013/hana-ui-react`, Android `com.dokdo2013.hana:hana-ui-*`, Apple `HanaUI`)와 시맨틱 토큰으로만 만든다. 모바일·macOS 화면을 짤 때는 웹 UI를 그대로 흉내 내지 말고 플랫폼에 맞는 네이티브 컴포넌트를 고른다. 컴포넌트가 없으면 만들지 말고 멈춰서 알린다.

## 4-Tier 플랫폼 규칙과 네이티브 컴포넌트

플랫폼마다 화면 문법이 다르다. 상세 기준은 [멀티 플랫폼](./multi-platform.md)을 따른다.

- **Tier 1 (공통 프리미티브)**: `HButton`, `HTextField`, `HCard`, `HListRow`, `HText`, `HIcon`, 채팅 코어(`HConversation`, `HMessage`, `HPromptInput`) 등은 Web·Android·iOS·macOS에서 같은 이름과 토큰을 쓴다.
- **Tier 2 (모바일 우선 · 모바일 전용)**: 모바일 화면에서는 웹 패턴 대신 네이티브 모바일 컴포넌트를 직접 쓴다: `HSwipeActions`, `HBottomActionBar`, `HLargeHeader`, `HDatePicker`, `HTimePicker`, `HOTPInput`, `HKeyboardAccessoryBar`, `HFloatingActionButton`(Android), `HCarousel`, `HPermissionPrompt`, `HShareAction`, `HBottomSheet`, `HActionSheet`, `HTabBar`, `HDrawer`, `HPullToRefresh`, `HSlideToConfirm`.
- **Tier 3 (웹 · 데스크톱 중심, 모바일 적응)**: `Table`, `Tooltip`, `Kbd`, `CommandPalette`, `SplitView`, `Popover`, `Pagination`, `Sidebar`, `Combobox`는 데스크톱 전용 레이아웃을 모바일에 억지로 욱여넣지 않고 `HListRow`, `HBottomSheet`, `HInfiniteScroll`, `HTabBar` 등 모바일 적응 패턴을 쓴다.
- **Tier 4 (macOS 네이티브)**: macOS 앱에서는 `HWindowToolbar`, `HInspector`, `HanaMenuCommands`(`HCommandRegistry`), `HNativeTable`, `NavigationSplitView`를 쓴다.
- **Apple Liquid Glass 공존 규칙**: 콘텐츠 카드(`HCard`, `role: .card`)는 위계 선명도를 위해 항상 `.solid`를 유지한다. 플로팅 크롬·상하단 바·`HBottomActionBar`·오버레이는 `.hanaChromeSurface(in:role:tint:interactive:)`와 `HanaSurfaceStyle`(`.adaptive` 기본값)을 써서 iOS/macOS 26+ Liquid Glass, 이전 OS `.ultraThinMaterial`, 투명도 감소 설정 시 `.solid` 폴백을 자동으로 따른다.
- **로케일 · 인셋 · 채팅 분리**: 한국어/영어 내장 문자열은 Apple `@Environment(\.hanaStrings)`(`HanaStrings`), Android `LocalHanaStrings`를 쓴다. Android `HAppShell`은 `LocalHanaShellManagesInsets`, `BackHandler`, `HanaWindowPosture`를 기본 처리한다. 채팅 `HModelSelector`에서 브랜드 로고가 필요할 때만 `providerIcon` 슬롯이나 우산 패키지의 `HModelSelector.withBrandIcons(...)`를 연결한다.

## 컴포넌트 선택 순서

1. **이미 있는 컴포넌트를 찾는다.** 문서 사이트의 Components 목록과 이 파일의 [컴포넌트 선택](#컴포넌트-선택)을 본다. 이름이 비슷한 컴포넌트가 여럿이면 각 컴포넌트 문서의 "언제 쓰고 언제 쓰지 않는지"를 따른다.
2. **컴포넌트의 슬롯과 합성으로 해결한다.** `leading`, `trailing`, `action`, `meta`, `title`, `description` 슬롯에 다른 컴포넌트를 넣고, 링크는 `render={<a href />}`(Next.js는 `render={<Link href />}`), 열고 닫기와 값은 제어형 prop(`open`/`onOpenChange`, `value`/`onValueChange`)으로 다룬다. compound API(`Dialog.Root`, `Dialog.Content` 등)가 있으면 그것을 쓴다.
3. **variant, tone, size로 모습을 선택한다.** `className`이나 `style`로 컴포넌트 모습을 바꾸지 않는다.
4. **배치는 레이아웃만 짠다.** 컴포넌트 사이 배치용 `div`와 `display: flex`, `grid`는 괜찮다. 간격은 `var(--space-*)`만 쓴다.
5. **그래도 안 되면 멈춘다.** 네이티브 요소나 다른 라이브러리로 흉내 내지 않는다. 무엇이 모자란지(컴포넌트, prop, variant) 한 줄로 알리고, 꼭 임시로 만들어야 하면 [예외 절차](./adoption.md#예외-절차)를 따른다.

## 컴포넌트 선택

| 하려는 것 | 컴포넌트 |
| --- | --- |
| 동작 실행 | Button (아이콘만 있으면 IconButton) |
| 페이지 이동 | Link, 또는 Button `render={<a href />}` |
| 텍스트 입력 | TextField, 여러 줄은 Textarea |
| 숫자 입력 | NumberField |
| 검색 | SearchField |
| 여러 개 중 하나(목록이 길다) | Select |
| 여러 개 중 하나(2~5개, 한눈에) | SegmentedControl 또는 RadioGroup |
| 켜고 끄기(즉시 적용) | Switch |
| 동의, 여러 개 선택 | Checkbox |
| 범위 값 | Slider |
| 같은 화면의 내용 나누기 | Tabs ([Tabs 쓰는 기준](./tabs.md)) |
| 앱의 주요 영역 간 이동 | TabBar (모바일), Sidebar (데스크톱) |
| 확인을 받아야 하는 일 | Dialog (모바일 아래에서 올라오면 BottomSheet) |
| 몇 가지 동작 중 선택 | Menu |
| 짧은 결과 알림 | Toast |
| 화면 위쪽의 지속 알림 | Banner |
| 관련 내용을 담는 박스 | Card |
| 목록 한 행 | ListRow |
| 분류 표시 | Tag ([Tag 쓰는 기준](./tag.md)) |
| 개수, 새 소식 표시 | Badge |
| 상태 점 | StatusDot |
| 진행률 | Progress, 끝을 모르면 Spinner |
| 로딩 중 플레이스홀더 | Skeleton |
| 빈 화면, 오류와 다시 시도 | EmptyState |
| 숫자 하나 강조 | Stat |
| 키와 값 목록 | DescriptionList |
| 표 | Table |
| 페이지 제목 | PageHeader, 섹션 제목은 SectionTitle |
| 대화(작업 스레드) | Conversation, Message, PromptInput |
| 대화 목록 한 행 | ConversationListItem |
| 대화 화면 위 바 가운데 머리 | ConversationHeader (AppShell.Bar center) |
| 메신저 대화 화면 머리 | PersonaHeader |
| 날짜 구분, 안 읽음 구분 | Conversation.DateDivider, Conversation.UnreadDivider |
| 연속 메시지 묶기, 시각 | Message.Root group·time, groupMessages() |
| 사이드바 열고 닫기 | AppShell.SidebarToggle |
| 아이콘, 브랜드 로고 | Icon |

## 화면 짜기

여러 컴포넌트를 한 화면으로 조합할 때는 문서 사이트의 화면 패턴(`#/patterns/<패턴>`)을 따른다: Settings, Dashboard, Search & Filter, Form Validation, Loading, Empty & Error, Destructive Actions, AI Conversation, Messenger, Responsive Navigation. 패턴마다 컴포넌트 순서, 간격 토큰, 버튼 위치, Do/Don't가 있다.

- 작업마다 새 스레드를 여는 에이전트 대화는 AI Conversation, 며칠씩 이어지는 방(사람·에이전트 메신저)은 Messenger를 쓴다. 메신저는 목록 미리보기·시각, 날짜 구분, 메시지 묶음·시각이 있어야 한다.
- 대화 화면은 `AppShell barPlacement="main"` + `AppShell.Bar variant="overlay"`로 사이드바 머리와 바를 52px 한 줄에 맞춘다. 메신저 대화 화면은 위 바 대신 대화 위에 떠 있는 PersonaHeader를 쓴다.
- 본문 폭은 숫자가 아니라 화면 종류로 고른다: 목록·문서·대화·설정은 `narrow` 720, 대시보드는 `wide` 1120, 지도·표·작업 화면은 `full`. AppShell은 `maxWidth`, 그 밖은 `Container`를 쓰고 px `max-width`를 쓰지 않는다. 사이드바는 240, 화면이 바뀌는 폭은 600·840·1200만 쓴다([너비와 레이아웃](./layout.md)).
- 화면을 내보내기 전에 [기준 수준](./quality-bar.md)의 12개 조건을 확인한다.
- 새 화면이나 화면 구성 변경은 코드보다 시안을 먼저 만든다. 시안은 `@dokdo2013/hana-ui-sian`으로, 그 레포 안에서 Hana UI 컴포넌트와 실제 부품으로만 그린다. 글 설명·그림 도구·손 HTML 시안은 만들지 않는다([시안](./sian.md)).
- 제품 주인이 승인한 디자인 요소는 패턴·기준 수준보다 우선한다. AI는 자기 판단이나 이 문서의 규칙을 근거로 승인된 요소를 지우거나 모양을 바꾸지 않고, 문제가 있으면 요소를 둔 채 문제만 고친다.

### 표면 위계와 캔버스 배색 (`AppShell` surface · `--color-surface-subtle`)

- **모든 화면을 따뜻한 베이지(`--color-background`)로 일괄 도배하지 않는다.** 제품 성격과 정보 밀도에 따라 크롬(상단 바·사이드바)과 본문 영역의 표면 톤을 유연하게 조합한다.
- **`AppShell`의 `surface` 프리셋이나 `chromeSurface`/`mainSurface` 조합을 제품 특성에 맞게 고른다:**
  - `surface="workspace"` (크롬 `--color-background` + 본문 `--color-surface` 화이트): 표, 목록-상세(`SplitView`), 자격증명·보관함, 관리자 도구, 편집기처럼 정보 밀도가 높은 작업 공간에 쓴다. 본문을 선명한 화이트(다크는 elevated surface)로 두고 크롬으로만 따뜻한 톤을 유지한다.
  - `surface="canvas"` (기본값, 크롬·본문 모두 `--color-background`): 흰 `Card` 블록이 바탕 위에 떠 있는 대시보드나 설정 화면에 쓴다.
  - `surface="editorial"` (크롬 `--color-surface-subtle` 연한 톤 + 본문 `--color-background` 따뜻한 톤): 읽기·문서·대화처럼 주변 크롬을 연하게 빼고 본문에 따뜻한 종이감을 집중할 때 쓴다.
  - `surface="clean"` (크롬 `--color-surface-subtle` + 본문 `--color-surface` 화이트): 대비가 가장 정갈한 경량 유틸리티 화면에 쓴다.
  - 필요하면 `chromeSurface`와 `mainSurface`(`'canvas' | 'subtle' | 'surface'`)를 직접 조합해 영역별 대비를 맞춘다.
- **목록-상세 분할(`SplitView`)처럼 본문 전체를 채우는 작업 공간은 `AppShell`에 `flush`를 함께 써서 불필요한 바깥 여백을 없앤다.**

### 페이지 헤더 규칙 (`PageHeader` vs 모바일 `HLargeHeader`)

- **웹(`AppShell.Bar`가 있는 화면 포함)의 `PageHeader`는 본문 헤더다.** 제목(`h1`)과 페이지 액션(`actions`, 예: 새로고침·추가 버튼)은 반드시 같은 가로 행에 둔다.
- **iOS식 상단 버튼 바 + 하단 Large Title 2단 구조를 웹에 가져오지 않는다.** 상단에 액션 버튼 줄을 따로 띄우고 그 아래에 큰 제목을 배치하는 구조는 바깥 앱 헤더(`AppShell.Bar`)가 없는 네이티브 모바일 화면에서만 성립하며, Hana UI에서는 Tier 2 모바일 전용 `HLargeHeader`의 영역이다. 이미 `AppShell.Bar`가 있는 웹 화면에서 액션 버튼을 제목 위 별도 줄에 두면 이중 헤더가 생기고 제목이 과도하게 아래로 밀린다.
- **`leading` 슬롯은 브레드크럼이나 뒤로 가기 링크가 실제로 있을 때만 쓴다.** `leading`이 없을 때 빈 상단 줄을 확보해 제목을 아래로 밀지 않는다.
- **`AppShell` 안의 `PageHeader`는 바깥 여백을 중복 적용하지 않는다.** `.h-shell-content`가 이미 상단·좌우 여백을 소유하므로, 앱 CSS에서 본문 컨테이너에 중복 좌우 여백을 덧붙여 헤더와 억지로 맞추지 않는다.

컨트롤 크기는 컴포넌트마다 정하지 않고 화면의 정보 밀도로 선택한다. 정보가 많은 화면(관리자, 표, 개발 도구)은 `size="sm"`(32px), 일반 웹 화면은 `md`(40px), 휴대폰 화면은 `lg`(52px)를 쓴다. 모든 입력 컴포넌트(Button, TextField, SearchField, Select, Combobox, NumberField)에 sm, md, lg가 같은 높이로 있어 한 줄에 섞어도 맞는다. 툴바나 폼 하나에는 한 크기만 쓰고, `Table density="sm"`은 sm 컨트롤과 함께 쓴다. 따로 밀도 설정은 없다.

## 하지 않는 것

- 네이티브 `button`, `input`, `select`, `textarea`, `dialog`, `table`, `progress`, `hr`, `details`를 쓰지 않는다(컴포넌트의 `render` 슬롯 안은 예외).
- 다른 UI 라이브러리(`@mui`, `antd`, `@chakra-ui`, `@radix-ui`, `@headlessui`, shadcn 복사본)와 `@base-ui/react`를 직접 가져오지 않는다.
- 아이콘 라이브러리(`lucide-react`, `@phosphor-icons/react` 등)와 네이티브 `<svg>` 아이콘을 쓰지 않는다. `Icon`을 쓴다.
- hex, `rgb()`, `hsl()`, Tailwind 임의 색(`bg-[#...]`), 기본 팔레트(`bg-red-500`)를 쓰지 않는다. `var(--color-*)`나 컴포넌트의 `tone`을 쓴다.
- px 간격(`padding: 12`, `p-[13px]`)을 쓰지 않는다. `var(--space-*)`를 쓴다.
- 프리미티브 토큰(`--gray-12`, `--yellow-6`)을 쓰지 않는다. 시맨틱 토큰만 쓴다.
- 컴포넌트를 감싸서 모습을 바꾸는 앱 전용 래퍼를 만들지 않는다.
- 웹 `PageHeader`에서 페이지 액션(새로고침·추가 버튼 등)을 제목(`h1`) 위 별도 줄에 띄우거나, iOS 네비게이션 바 구조를 `AppShell.Bar` 아래에 중복 배치하지 않는다.
- 화면에 설명 텍스트("Z 키로 되돌릴 수 있습니다" 같은 사용법 안내), 행마다 아이콘 박스, 가운뎃점으로 이어 붙인 메타 텍스트, em dash를 넣지 않는다. 문구는 짧은 동사와 명사로 쓴다.
- 린트를 `eslint-disable`로 끄지 않는다. 꼭 꺼야 하면 `-- 사유`를 적고 왜 컴포넌트로 안 되는지 알린다.

## 사진·영상 위에 얹기

이미지 위의 텍스트·버튼·태그는 이미지가 밝든 어둡든, 화면이 라이트 테마든 다크 테마든 같은 어두운 유리로 렌더링한다. 컴포넌트의 미디어 변형을 쓴다: `Tag variant="overlay"`, `Button tone="on-media"`, `MediaThumbnail`의 `duration`·`progress` 슬롯. 직접 꾸밀 때는 미디어 토큰만 쓴다: 배경 `--color-surface-on-media`(호버하면 `-hover`), 텍스트·아이콘 `--color-text-on-media`(약하게 `-secondary`), 테두리·진행 바 배경 `--color-border-on-media`, 이미지 전체를 어둡게 덮을 때 `--color-media-scrim`, 전체 화면 보기 배경 `--color-media-scrim-strong`. 어두운 색을 빌리려고 `data-theme="dark"`를 붙이지 않는다(안의 컴포넌트까지 다크 테마가 되어 메뉴·툴팁 색이 틀어진다). 이미지 위 오버레이는 모서리마다 하나, 짧게 둔다.

## 끝내기 전에 확인

- **Web**: `pnpm eslint .` 통과 및 `pnpm hana-ui-audit src` 위반 수 증가 없음.
- **Android (Compose)**: `HanaTheme.color/space/radius/typography` 토큰과 `H*` 컴포넌트 사용, 허용된 구조적 프리미티브(`Scaffold`, `ModalBottomSheet`, `TopAppBar`, `SwipeToDismissBox`, `DatePicker`, `TimePicker`, `pulltorefresh`, `adaptive`) 외 `androidx.compose.material3.*`·`Color(0x...)`·숫자 `.dp`/`.sp` 직접 사용 없음, `./gradlew lint detekt` 통과.
- **Apple (iOS · macOS SwiftUI)**: `@Environment(\.hanaTheme)` 토큰과 `H*` 컴포넌트 사용, 허용된 네이티브 프리미티브(`NavigationSplitView`, `TabView`, `Picker`, `DatePicker`, `Slider`, `ShareLink`, `PhotosPicker`, `Table`, `.glassEffect`, `.ultraThinMaterial`) 외 원시 컨트롤(`Toggle`, `Stepper`, `ProgressView`, `TextEditor`)·`Image(systemName:)`·`Color(red:/hex:)`·시스템 색(`.blue`, `.red`)·`.font(.system(size:))`·숫자 패딩 직접 사용 없음, `hana-swift-audit` 위반 수 증가 없음.
- 라이트 테마와 다크 테마 둘 다에서 토큰 색으로 보인다(하드코딩 색이 없으면 자동으로 맞다).

## 기준 문서

- [API 규칙](../../ui-react/CONVENTIONS.md): 제어형과 비제어형, 트리거 없이, `render`, ReactNode 슬롯, 같은 이름
- [앱에 적용하기](./adoption.md): 설치, 린트, CI, 예외 절차
- [린트 규칙](./lint-rules.md): `@dokdo2013/hana-ui-eslint` 규칙과 옵션
- [멀티 플랫폼](./multi-platform.md): Compose, SwiftUI 이름과 가드
- [Tabs 쓰는 기준](./tabs.md): 밑줄과 pill 모양 중 선택하는 기준
- [Tag 쓰는 기준](./tag.md): Tag와 Badge, StatusDot 중 선택하는 기준
- [너비와 레이아웃](./layout.md): 본문 폭 단계, 패널·사이드바 폭, 좌우 여백, 화면이 바뀌는 폭
- [기준 수준](./quality-bar.md): 화면을 내보내기 전 통과해야 하는 측정 가능한 조건
- [시안](./sian.md): Hana UI 컴포넌트로만 시안을 만들고 승인 이미지로 구현을 잠그는 절차
- 화면 패턴: 문서 사이트 `#/patterns/<패턴>`
- 컴포넌트별 문서: 문서 사이트 `#/components/<컴포넌트>`
