<div align="center">
  <img src="apps/docs/public/hana-mark-color-transparent.svg" alt="Hana UI" width="64" height="64" />
  <h1 align="center">Hana UI</h1>
  <p align="center"><strong>One design language. Native on every platform.</strong></p>
  <p align="center">React 19 (Base UI) · Android Jetpack Compose · Apple iOS &amp; macOS SwiftUI (Liquid Glass)</p>
  <p align="center">
    <a href="https://www.npmjs.com/package/@dokdo2013/hana-ui-react"><img src="https://img.shields.io/npm/v/@dokdo2013/hana-ui-react?style=flat-square&color=18181b&label=npm" alt="npm version" /></a>
    <a href="https://github.com/dokdo2013/hana-ui/releases/tag/v0.5.0"><img src="https://img.shields.io/badge/release-v0.5.0-d97706?style=flat-square" alt="Release v0.5.0" /></a>
    <a href="https://github.com/dokdo2013/hana-ui/actions/workflows/ci.yml"><img src="https://github.com/dokdo2013/hana-ui/actions/workflows/ci.yml/badge.svg" alt="CI status" /></a>
    <a href="https://ui.hanalabs.kr"><img src="https://img.shields.io/badge/docs-ui.hanalabs.kr-18181b?style=flat-square" alt="Live Docs" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-52525b?style=flat-square" alt="MIT License" /></a>
  </p>
  <p align="center">
    <a href="https://ui.hanalabs.kr"><strong>Live Docs</strong></a> ·
    <a href="https://ui.hanalabs.kr/#/components"><strong>99 Components</strong></a> ·
    <a href="https://ui.hanalabs.kr/#/themes"><strong>Theme Customizer</strong></a> ·
    <a href="https://ui.hanalabs.kr/llms.txt"><strong>llms.txt</strong></a> ·
    <a href="README.ko.md"><strong>한국어</strong></a>
  </p>
</div>

<p align="center">
  <a href="https://ui.hanalabs.kr">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/assets/hero-dark.png" />
      <source media="(prefers-color-scheme: light)" srcset="docs/assets/hero-light.png" />
      <img src="docs/assets/hero-light.png" alt="Hana UI Showcase: Dashboard, AI Chat, and Controls" width="100%" />
    </picture>
  </a>
</p>

---

## Why Hana UI?

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>4-Tier Platform Diversity (99 Components)</h3>
      <p>67 shared Core Primitives, 16 Mobile-First/Mobile-Only, 11 Web &amp; Desktop Adapted, and 5 macOS-Native components. Respects each OS idiom instead of forcing web clones onto mobile.</p>
    </td>
    <td width="50%" valign="top">
      <h3>Apple Liquid Glass &amp; Native OS Craft</h3>
      <p>SwiftUI <code>.hanaChromeSurface</code> auto-enables iOS/macOS 26 <code>.glassEffect</code> with <code>.ultraThinMaterial</code> and Reduce Transparency fallbacks. Compose owns <code>WindowInsets</code>, Material 3 <code>ModalBottomSheet</code>, and Foldable Book/Tabletop posture. React 19 builds on Base UI with <code>workspace</code>, <code>editorial</code>, and <code>clean</code> AppShell surfaces (<code>v0.5.0</code>).</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>First-Class AI &amp; Chat Primitives</h3>
      <p><code>Conversation</code>, <code>Message</code>, <code>PromptInput</code>, <code>ModelSelector</code>, <code>Reasoning</code>, <code>ToolSteps</code>, <code>SlashMenu</code>, <code>Suggestions</code>, <code>Markdown</code>, <code>CodeBlock</code>, and <code>Confirmation</code>. Brand icon packs are decoupled so chat-only apps stay lightweight.</p>
    </td>
    <td width="50%" valign="top">
      <h3>One Token &amp; Icon Pipeline + Guardrails</h3>
      <p>209 DTCG base tokens, WCAG AA (&gt;= 4.5:1) auto-contrast accent generation, 204 UI icons (3 weights) + 600 brand marks, bundled Geist + Pretendard Variable fonts, ESLint / Android Lint / Detekt / SwiftLint, and <code>llms.txt</code> for AI agents.</p>
    </td>
  </tr>
</table>

---

## Quick Start (`0.5.0`)

### Web (React 19 + Base UI)

```sh
pnpm add @dokdo2013/hana-ui @dokdo2013/hana-ui-react
```

Set `<html data-theme="light">` (or `"dark"`) before the first render, import the stylesheets once at your entry point, and wrap your app in `ToastProvider`:

```tsx
import '@dokdo2013/hana-ui/tokens.css';
import '@dokdo2013/hana-ui-react/styles.css';
import { Button, Card, ToastProvider, toast } from '@dokdo2013/hana-ui-react';

export function App() {
  return (
    <ToastProvider>
      <Card title="Deployments" description="Production cluster healthy">
        <Button onClick={() => toast.success('Deployment queued')}>
          Deploy
        </Button>
      </Card>
    </ToastProvider>
  );
}
```

### Android (Jetpack Compose)

Add GitHub Packages Maven in `settings.gradle.kts` (`https://maven.pkg.github.com/dokdo2013/hana-ui`), then add the core artifacts in `build.gradle.kts`:

```kotlin
dependencies {
    implementation("com.dokdo2013.hana:hana-ui-tokens:0.5.0")
    implementation("com.dokdo2013.hana:hana-ui-icons:0.5.0")
    implementation("com.dokdo2013.hana:hana-ui-core:0.5.0")

    // Optional domain modules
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
                HText("Save")
            }
            Spacer(modifier = Modifier.weight(1f))
            HBottomActionBar(
                primaryLabel = "Continue",
                onPrimaryClick = { /* action */ },
            )
        }
    }
}
```

### Apple (iOS 17+ / macOS 14+ SwiftUI)

Add the Swift Package in `Package.swift` and pick the `HanaUI` umbrella (or granular products like `HanaUICore` and `HanaUIChat`):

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
            HButton("Save") {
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

## Live Themes & Patterns

<p align="center">
  <a href="https://ui.hanalabs.kr/#/themes">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/assets/themes-dark.png" />
      <source media="(prefers-color-scheme: light)" srcset="docs/assets/themes-light.png" />
      <img src="docs/assets/themes-light.png" alt="Hana UI Live Theme Customizer" width="100%" />
    </picture>
  </a>
</p>

Explore light/dark surfaces, custom `HanaAccent` palettes with automatic WCAG AA contrast (`>= 4.5:1`), radius scales, and AppShell presets (`canvas`, `workspace`, `editorial`, `clean`) at **[ui.hanalabs.kr/#/themes](https://ui.hanalabs.kr/#/themes)**.

---

## 4-Tier Component Matrix (99 Components)

| Tier | Count | Philosophy | Examples |
| --- | --- | --- | --- |
| **Core Primitives** | 67 | Shared design language implemented natively across Web, Compose, iOS, and macOS | `Button`, `Card`, `TextField`, `Select`, `Dialog`, `Toast`, `AppShell`, `PageHeader`, `Conversation`, `PromptInput`, `ModelSelector`, `BarChart`, `LineChart` |
| **Mobile-First / Mobile-Only** | 16 | Touch gestures, soft keyboard accessories, safe-area bars, and OS permission flows | `BottomSheet`, `Drawer`, `TabBar`, `PullToRefresh`, `SlideToConfirm`, `SwipeActions`, `BottomActionBar`, `LargeHeader`, `DatePicker`, `TimePicker`, `OTPInput`, `KeyboardAccessoryBar`, `FloatingActionButton`, `Carousel`, `PermissionPrompt`, `ShareAction` |
| **Web & Desktop Adapted** | 11 | Pointer hover, keyboard shortcuts, and multi-column layouts with touch fallbacks on mobile | `Table`, `Tooltip`, `Kbd`, `CommandPalette`, `ContextMenu`, `Combobox`, `Popover`, `SplitView`, `Sidebar`, `ScrollArea`, `Lightbox` |
| **macOS-Native** | 5 | Desktop window chrome, menu bar commands, trailing inspectors, and native sortable tables | `Menu`, `HWindowToolbar`, `HInspector`, `HanaMenuCommands`, `HNativeTable` |

---

## Packages

| Package | Platform | Version | Description | Docs |
| --- | --- | --- | --- | --- |
| [`@dokdo2013/hana-ui`](packages/ui/README.md) | Tokens & Icons | `0.5.0` | 209 DTCG base tokens (CSS, JSON, Compose, SwiftUI), 204 UI icons (3 weights), 600 brand marks, Geist + Pretendard fonts | [README](packages/ui/README.md) |
| [`@dokdo2013/hana-ui-react`](packages/ui-react/README.md) | Web (React 19) | `0.5.0` | React 19 components built on Base UI, AppShell surface hierarchy, AI Chat & Markdown suite | [README](packages/ui-react/README.md) |
| [`@dokdo2013/hana-ui-eslint`](packages/eslint-plugin/README.md) | Web Lint Guard | `0.5.0` | ESLint 9 flat config rules (`recommended`, `strict`) and `hana-ui-audit` CLI | [README](packages/eslint-plugin/README.md) |
| [`hana-ui-compose`](packages/ui-compose/README.md) | Android (Compose) | `0.5.0` | 8 Gradle modules (`tokens`, `icons`, `brand-icons`, `core`, `chat`, `media`, `charts`, `lint`) + Detekt | [README](packages/ui-compose/README.md) |
| [`HanaUI`](packages/ui-apple/README.md) | Apple (SwiftUI) | `0.5.0` | 8 SwiftPM products for iOS 17+ / macOS 14+ with Liquid Glass `.hanaChromeSurface` and CoreText fonts | [README](packages/ui-apple/README.md) |

---

## AI Agent Ready (`llms.txt` & Lint Guards)

Hana UI ships machine-readable specs and automated guardrails so both humans and AI coding agents stay on the design system:

- **Agent Specs**: [`llms.txt`](https://ui.hanalabs.kr/llms.txt) · [`llms.ko.txt`](https://ui.hanalabs.kr/llms.ko.txt) · [`platform-matrix.json`](packages/ui/specs/platform-matrix.json) · [`native-components.json`](packages/ui/specs/native-components.json)
- **Web**: `@dokdo2013/hana-ui-eslint` (`no-foreign-ui`, `no-raw-element`, `no-hardcoded-color`, `no-inline-style-tokens`, `prefer-hana-icon`, `require-disable-reason`) + `hana-ui-audit`
- **Android**: `hana-ui-lint` (published via `hana-ui-core`) + `detekt-hana.yml`
- **Apple**: `.swiftlint.yml` + `hana-swift-audit`

---

## Development

```sh
pnpm install
pnpm dev     # Docs site at http://127.0.0.1:5181
pnpm build   # Tokens, icons, React package, typecheck, and docs site
```

- `packages/ui/tokens`: DTCG token source. `pnpm gen` regenerates `css/tokens.css` and native Kotlin/Swift outputs.
- `packages/ui-react/src`: React 19 components and styles.
- `packages/ui-compose`: Android Jetpack Compose multi-module Gradle build.
- `packages/ui-apple`: SwiftPM package (`Package.swift`) for iOS 17+ and macOS 14+.
- `apps/docs`: Bilingual documentation site (`apps/docs/I18N.md`).

---

## License

Code is licensed under [MIT](LICENSE). Bundled fonts (Geist, Geist Mono, Pretendard) use the SIL Open Font License 1.1, UI icons derive from Phosphor (MIT), and brand marks remain trademarks of their respective owners (see [`packages/ui/icons/brand/LICENSES.md`](packages/ui/icons/brand/LICENSES.md)).
