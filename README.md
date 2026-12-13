# Hana UI

A design system for web, Android and iOS: platform-neutral design tokens and icons, React components built on [Base UI](https://base-ui.com), and an ESLint plugin that keeps apps on the system.

Docs: https://ui.hanalabs.kr (English, 한국어)

## Packages

| Package | What it is |
| --- | --- |
| [`@dokdo2013/hana-ui`](packages/ui) | Design tokens (DTCG source → CSS, Jetpack Compose, SwiftUI), fonts, UI icons and brand marks |
| [`@dokdo2013/hana-ui-react`](packages/ui-react) | React 19 components |
| [`@dokdo2013/hana-ui-eslint`](packages/eslint-plugin) | ESLint rules and the `hana-ui-audit` CLI |

```sh
pnpm add @dokdo2013/hana-ui @dokdo2013/hana-ui-react
```

```tsx
import '@dokdo2013/hana-ui/tokens.css';
import '@dokdo2013/hana-ui-react/styles.css';
import { Button } from '@dokdo2013/hana-ui-react';

export function App() {
  return <Button>Save</Button>;
}
```

## Development

```sh
pnpm install
pnpm dev     # docs site at http://127.0.0.1:5181
pnpm build   # tokens, icons, React package, type check, docs site
```

- `packages/ui/tokens`: token source. `pnpm gen` regenerates `css/tokens.css` and the native outputs.
- `packages/ui-react/src`: components.
- `apps/docs`: documentation site. Writing rules for both languages: `apps/docs/I18N.md`.

## License

Code is [MIT](LICENSE). Fonts (Pretendard, Geist) are under the SIL Open Font License 1.1, UI icons come from Phosphor (MIT), and brand marks remain trademarks of their owners (see [`packages/ui/icons/brand/LICENSES.md`](packages/ui/icons/brand/LICENSES.md)).
