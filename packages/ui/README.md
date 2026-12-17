# @dokdo2013/hana-ui

<p>
  <a href="https://www.npmjs.com/package/@dokdo2013/hana-ui"><img src="https://img.shields.io/npm/v/@dokdo2013/hana-ui?style=flat-square&color=18181b&label=npm" alt="npm version" /></a>
  <a href="https://ui.hanalabs.kr"><img src="https://img.shields.io/badge/docs-ui.hanalabs.kr-18181b?style=flat-square" alt="Docs" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-52525b?style=flat-square" alt="MIT License" /></a>
</p>

Platform-neutral core of [Hana UI](https://ui.hanalabs.kr): **209 DTCG base tokens**, **Geist + Pretendard Variable fonts**, **206 UI icons (3 weights)**, and **600 brand marks** compiled from a single source of truth into Web CSS/JS, Android Jetpack Compose, and Apple SwiftUI.

## Install

```sh
pnpm add @dokdo2013/hana-ui
```

```ts
import '@dokdo2013/hana-ui/tokens.css';
import { uiIcons, brandIcons } from '@dokdo2013/hana-ui/icons';
```

## Design Tokens

Token sources live in `tokens/*.json` following the DTCG 2025.10 format (primitives, typography, spacing, radii, borders, sizes, motion, z-index, layout, and semantic light/dark themes).

Running `pnpm --filter @dokdo2013/hana-ui build` generates all platform outputs simultaneously:

| Output | Target | Contents |
| --- | --- | --- |
| `css/tokens.css` | Web (CSS) | CSS custom properties (`--color-*`, `--space-*`, `--radius-*`, `--text-*`) and `.h-text-*` utility classes |
| `dist/tokens.json` | Tooling & Docs | Flattened, theme-resolved token dictionary |
| `dist/compose/HanaTokens.kt` | Android Compose | `HanaTokens`, `HanaPrimitives`, `HanaLightColorScheme`, `HanaDarkColorScheme` |
| `dist/swiftui/HanaTokens.swift` | Apple SwiftUI | `HanaTokens`, `HanaPrimitives`, adaptive `Color.hana*` tokens |

## Fonts

Bundled under `fonts/` and exposed via `@dokdo2013/hana-ui/fonts/*` (SIL Open Font License 1.1):

- **Geist** & **Geist Mono** (Variable)
- **Pretendard** (Variable)

## Icons & Brand Marks

| Set | Count | Weights / Variants | Output |
| --- | --- | --- | --- |
| **UI Icons** (Phosphor, MIT) | 206 | `regular`, `bold`, `fill` | `@dokdo2013/hana-ui/icons`, Android `VectorDrawable`, Apple `Icons.xcassets` |
| **Brand Marks** | 600 | `mono`, `color` | `@dokdo2013/hana-ui/icons/brands`(옛 경로 `/icons`도 됨), Android `VectorDrawable`, Apple `Icons.xcassets` |

### Brand Color Variant Availability

Because some brand SVGs rely on CSS masks or filters that native vector renderers do not support, color variants are tracked honestly per platform (brands without a color asset fall back automatically to their monochrome mark):

- **Web**: 598 color marks
- **Apple (iOS / macOS)**: 597 color marks
- **Android (Compose)**: 569 color marks

Third-party brand mark sources and license notices are documented in [`icons/brand/LICENSES.md`](icons/brand/LICENSES.md).

## Links

- **Live Documentation**: [ui.hanalabs.kr](https://ui.hanalabs.kr)
- **React Components**: [`@dokdo2013/hana-ui-react`](../ui-react/README.md)
- **ESLint Guard**: [`@dokdo2013/hana-ui-eslint`](../eslint-plugin/README.md)
- **License**: [MIT](LICENSE)
