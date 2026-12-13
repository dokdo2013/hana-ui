<div align="center">
  <img src="apps/docs/public/hana-mark-color-transparent.svg" alt="Hana UI" width="64" height="64" />
  <h1 align="center">Hana UI</h1>
  <p align="center"><strong>하나의 디자인 언어. 모든 플랫폼에서 네이티브로.</strong></p>
  <p align="center">React 19 (Base UI) · Android Jetpack Compose · Apple iOS &amp; macOS SwiftUI (Liquid Glass)</p>
  <p align="center">
    <a href="https://www.npmjs.com/package/@dokdo2013/hana-ui-react"><img src="https://img.shields.io/npm/v/@dokdo2013/hana-ui-react?style=flat-square&color=18181b&label=npm" alt="npm version" /></a>
    <a href="https://github.com/dokdo2013/hana-ui/releases/tag/v0.5.0"><img src="https://img.shields.io/badge/release-v0.5.0-d97706?style=flat-square" alt="Release v0.5.0" /></a>
    <a href="https://github.com/dokdo2013/hana-ui/actions/workflows/ci.yml"><img src="https://github.com/dokdo2013/hana-ui/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
    <a href="https://ui.hanalabs.kr"><img src="https://img.shields.io/badge/docs-ui.hanalabs.kr-18181b?style=flat-square" alt="Live Docs" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-52525b?style=flat-square" alt="MIT License" /></a>
  </p>
  <p align="center">
    <a href="https://ui.hanalabs.kr"><strong>라이브 문서</strong></a> ·
    <a href="https://ui.hanalabs.kr/#/components"><strong>99개 컴포넌트</strong></a> ·
    <a href="https://ui.hanalabs.kr/#/themes"><strong>테마 커스터마이저</strong></a> ·
    <a href="https://ui.hanalabs.kr/llms.ko.txt"><strong>llms.ko.txt</strong></a> ·
    <a href="README.md"><strong>English</strong></a>
  </p>
</div>

<p align="center">
  <a href="https://ui.hanalabs.kr">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/assets/hero-dark.png" />
      <source media="(prefers-color-scheme: light)" srcset="docs/assets/hero-light.png" />
      <img src="docs/assets/hero-light.png" alt="Hana UI 쇼케이스: 대시보드, AI 채팅, 컨트롤" width="100%" />
    </picture>
  </a>
</p>

---

## 왜 Hana UI인가요?

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>4-Tier 플랫폼 다양성 (99개 컴포넌트)</h3>
      <p>공통 Core Primitives 67종, 모바일 우선·전용 16종, 웹·데스크톱 적응형 11종, macOS 네이티브 5종으로 구성됩니다. 웹 UI를 모바일에 그대로 복제하지 않고 각 OS 고유의 관용구를 존중합니다.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Apple Liquid Glass &amp; 네이티브 OS 완성도</h3>
      <p>SwiftUI <code>.hanaChromeSurface</code>는 iOS/macOS 26에서 <code>.glassEffect</code>를 자동 활성화하고, 이전 OS와 투명도 줄이기 설정에서는 <code>.ultraThinMaterial</code>과 불투명 서피스로 폴백합니다. Compose는 <code>WindowInsets</code> 소유권, Material 3 <code>ModalBottomSheet</code>, 폴더블 Book/Tabletop 자세를 지원하며, React 19는 Base UI 기반으로 <code>workspace</code>·<code>editorial</code>·<code>clean</code> AppShell 서피스 계층을 제공합니다(<code>v0.5.0</code>).</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>1급 AI · 채팅 프리미티브</h3>
      <p><code>Conversation</code>, <code>Message</code>, <code>PromptInput</code>, <code>ModelSelector</code>, <code>Reasoning</code>, <code>ToolSteps</code>, <code>SlashMenu</code>, <code>Suggestions</code>, <code>Markdown</code>, <code>CodeBlock</code>, <code>Confirmation</code>을 기본 제공합니다. 브랜드 아이콘 번들을 분리해 채팅 전용 앱을 가볍게 유지할 수 있습니다.</p>
    </td>
    <td width="50%" valign="top">
      <h3>단일 토큰·아이콘 파이프라인 + 자동 가드</h3>
      <p>DTCG 기본 토큰 209개, WCAG AA(&gt;= 4.5:1) 자동 대비 액센트 생성, UI 아이콘 204종(3가지 굵기) + 브랜드 마크 600종, Geist + Pretendard Variable 폰트 번들, ESLint / Android Lint / Detekt / SwiftLint와 AI 에이전트용 <code>llms.ko.txt</code>를 제공합니다.</p>
    </td>
  </tr>
</table>

---

## 빠른 시작 (`0.5.0`)

### Web (React 19 + Base UI)

```sh
pnpm add @dokdo2013/hana-ui @dokdo2013/hana-ui-react
```

첫 렌더링 전에 `<html data-theme="light">` (또는 `"dark"`)를 지정하고, 진입점에서 스타일시트를 불러온 뒤 `ToastProvider`로 앱을 감쌉니다:

```tsx
import '@dokdo2013/hana-ui/tokens.css';
import '@dokdo2013/hana-ui-react/styles.css';
import { Button, Card, ToastProvider, toast } from '@dokdo2013/hana-ui-react';

export function App() {
  return (
    <ToastProvider>
      <Card title="배포" description="운영 클러스터 정상">
        <Button onClick={() => toast.success('배포를 대기열에 추가했습니다')}>
          배포
        </Button>
      </Card>
    </ToastProvider>
  );
}
```

### Android (Jetpack Compose)

`settings.gradle.kts`에 GitHub Packages Maven(`https://maven.pkg.github.com/dokdo2013/hana-ui`)을 등록하고, `build.gradle.kts`에 필요한 모듈을 추가합니다:

```kotlin
dependencies {
    implementation("com.dokdo2013.hana:hana-ui-tokens:0.5.0")
    implementation("com.dokdo2013.hana:hana-ui-icons:0.5.0")
    implementation("com.dokdo2013.hana:hana-ui-core:0.5.0")

    // 선택 도메인 모듈
    implementation("com.dokdo2013.hana:hana-ui-chat:0.5.0")
    implementation("com.dokdo2013.hana:hana-ui-brand-icons:0.5.0")
}
```

```kotlin
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import com.dokdo2013.hana.ui.core.HBottomActionBar
import com.dokdo2013.hana.ui.core.HButton
import com.dokdo2013.hana.ui.core.HText
import com.dokdo2013.hana.ui.tokens.HanaAppearance
import com.dokdo2013.hana.ui.tokens.HanaTheme

@Composable
fun App() {
    HanaTheme(appearance = HanaAppearance.System) {
        Column(modifier = Modifier.fillMaxSize()) {
            HButton(onClick = { /* action */ }) {
                HText("저장")
            }
            Spacer(modifier = Modifier.weight(1f))
            HBottomActionBar(
                primaryLabel = "계속하기",
                onPrimaryClick = { /* action */ },
            )
        }
    }
}
```

### Apple (iOS 17+ / macOS 14+ SwiftUI)

`Package.swift`에 Swift Package를 추가하고 통합 `HanaUI` 또는 개별 제품(`HanaUICore`, `HanaUIChat` 등)을 연결합니다:

```swift
dependencies: [
    .package(url: "https://github.com/dokdo2013/hana-ui.git", from: "0.5.0"),
],
targets: [
    .target(
        name: "MyApp",
        dependencies: [
            .product(name: "HanaUI", package: "hana-ui"),
        ]
    ),
]
```

```swift
import SwiftUI
import HanaUI

struct ContentView: View {
    var body: some View {
        VStack(spacing: 16) {
            HButton("저장") {
                // action
            }
        }
        .padding(24)
        .hanaChromeSurface(in: RoundedRectangle(cornerRadius: 16), role: .card)
        .hanaTheme(appearance: .system)
    }
}
```

---

## 라이브 테마 & 패턴

<p align="center">
  <a href="https://ui.hanalabs.kr/#/themes">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/assets/themes-dark.png" />
      <source media="(prefers-color-scheme: light)" srcset="docs/assets/themes-light.png" />
      <img src="docs/assets/themes-light.png" alt="Hana UI 라이브 테마 커스터마이저" width="100%" />
    </picture>
  </a>
</p>

라이트·다크 서피스, WCAG AA 대비(`>= 4.5:1`)를 자동 계산하는 커스텀 `HanaAccent` 팔레트, 곡률 스케일, AppShell 프리셋(`canvas`, `workspace`, `editorial`, `clean`)을 **[ui.hanalabs.kr/#/themes](https://ui.hanalabs.kr/#/themes)** 에서 바로 확인할 수 있습니다.

---

## 4-Tier 컴포넌트 매트릭스 (99개)

| 계층 | 수량 | 설계 원칙 | 대표 컴포넌트 |
| --- | --- | --- | --- |
| **Core Primitives** | 67 | Web, Compose, iOS, macOS 네 플랫폼 모두에서 동일한 디자인 언어로 네이티브 구현 | `Button`, `Card`, `TextField`, `Select`, `Dialog`, `Toast`, `AppShell`, `PageHeader`, `Conversation`, `PromptInput`, `ModelSelector`, `BarChart`, `LineChart` |
| **Mobile-First / Mobile-Only** | 16 | 터치 제스처, 소프트 키보드 액세서리, 안전 영역 액션 바, OS 권한 흐름 | `BottomSheet`, `Drawer`, `TabBar`, `PullToRefresh`, `SlideToConfirm`, `SwipeActions`, `BottomActionBar`, `LargeHeader`, `DatePicker`, `TimePicker`, `OTPInput`, `KeyboardAccessoryBar`, `FloatingActionButton`, `Carousel`, `PermissionPrompt`, `ShareAction` |
| **Web & Desktop Adapted** | 11 | 포인터 호버, 키보드 단축키, 다중 칼럼 레이아웃과 모바일 터치 폴백 | `Table`, `Tooltip`, `Kbd`, `CommandPalette`, `ContextMenu`, `Combobox`, `Popover`, `SplitView`, `Sidebar`, `ScrollArea`, `Lightbox` |
| **macOS-Native** | 5 | 데스크톱 윈도우 크롬, 메뉴 바 커맨드, 인스펙터, 네이티브 정렬 테이블 | `Menu`, `HWindowToolbar`, `HInspector`, `HanaMenuCommands`, `HNativeTable` |

---

## 패키지 구성

| 패키지 | 플랫폼 | 버전 | 설명 | 문서 |
| --- | --- | --- | --- | --- |
| [`@dokdo2013/hana-ui`](packages/ui/README.md) | 토큰 & 아이콘 | `0.5.0` | DTCG 기본 토큰 209개(CSS, JSON, Compose, SwiftUI), UI 아이콘 204종(3가지 굵기), 브랜드 마크 600종, Geist + Pretendard 폰트 | [README](packages/ui/README.md) |
| [`@dokdo2013/hana-ui-react`](packages/ui-react/README.md) | Web (React 19) | `0.5.0` | Base UI 기반 React 19 컴포넌트, AppShell 서피스 계층, AI 채팅·Markdown 스위트 | [README](packages/ui-react/README.md) |
| [`@dokdo2013/hana-ui-eslint`](packages/eslint-plugin/README.md) | Web 린트 가드 | `0.5.0` | ESLint 9 flat config 규칙(`recommended`, `strict`) 및 `hana-ui-audit` CLI | [README](packages/eslint-plugin/README.md) |
| [`hana-ui-compose`](packages/ui-compose/README.md) | Android (Compose) | `0.5.0` | 8개 Gradle 모듈(`tokens`, `icons`, `brand-icons`, `core`, `chat`, `media`, `charts`, `lint`) + Detekt | [README](packages/ui-compose/README.md) |
| [`HanaUI`](packages/ui-apple/README.md) | Apple (SwiftUI) | `0.5.0` | iOS 17+ / macOS 14+용 8개 SwiftPM 제품, Liquid Glass `.hanaChromeSurface`, CoreText 폰트 | [README](packages/ui-apple/README.md) |

---

## AI 에이전트 지원 (`llms.txt` & 린트 가드)

사람과 AI 코딩 에이전트 모두가 디자인 시스템을 우회하지 않도록 기계 가독 스펙과 자동 가드를 함께 제공합니다:

- **에이전트 스펙**: [`llms.ko.txt`](https://ui.hanalabs.kr/llms.ko.txt) · [`llms.txt`](https://ui.hanalabs.kr/llms.txt) · [`platform-matrix.json`](packages/ui/specs/platform-matrix.json) · [`native-components.json`](packages/ui/specs/native-components.json)
- **Web**: `@dokdo2013/hana-ui-eslint` (`no-foreign-ui`, `no-raw-element`, `no-hardcoded-color`, `no-inline-style-tokens`, `prefer-hana-icon`, `require-disable-reason`) + `hana-ui-audit`
- **Android**: `hana-ui-lint` (`hana-ui-core`에 자동 포함) + `detekt-hana.yml`
- **Apple**: `.swiftlint.yml` + `hana-swift-audit`

---

## 개발

```sh
pnpm install
pnpm dev     # 문서 사이트 (http://127.0.0.1:5181)
pnpm build   # 토큰, 아이콘, React 패키지, 타입 검사, 문서 사이트 빌드
```

- `packages/ui/tokens`: DTCG 토큰 원본. `pnpm gen`으로 `css/tokens.css`와 네이티브 Kotlin/Swift 코드를 재생성합니다.
- `packages/ui-react/src`: React 19 컴포넌트 및 스타일.
- `packages/ui-compose`: Android Jetpack Compose 멀티 모듈 Gradle 빌드.
- `packages/ui-apple`: iOS 17+ / macOS 14+용 SwiftPM 패키지(`Package.swift`).
- `apps/docs`: 한국어·영어 문서 사이트(`apps/docs/I18N.md`).

---

## 라이선스

코드는 [MIT](LICENSE) 라이선스를 따릅니다. 포함된 폰트(Geist, Geist Mono, Pretendard)는 SIL Open Font License 1.1, UI 아이콘은 Phosphor(MIT)를 따르며, 브랜드 마크는 각 소유자의 상표입니다([`packages/ui/icons/brand/LICENSES.md`](packages/ui/icons/brand/LICENSES.md)).
