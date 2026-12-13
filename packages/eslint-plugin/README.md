# @dokdo2013/hana-ui-eslint

<p>
  <a href="https://www.npmjs.com/package/@dokdo2013/hana-ui-eslint"><img src="https://img.shields.io/npm/v/@dokdo2013/hana-ui-eslint?style=flat-square&color=18181b&label=npm" alt="npm version" /></a>
  <a href="https://ui.hanalabs.kr"><img src="https://img.shields.io/badge/docs-ui.hanalabs.kr-18181b?style=flat-square" alt="Docs" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-52525b?style=flat-square" alt="MIT License" /></a>
</p>

ESLint 9+ flat config plugin and `hana-ui-audit` CLI that keep React apps on `@dokdo2013/hana-ui-react` components and semantic tokens.

## Install

```sh
pnpm add -D @dokdo2013/hana-ui-eslint
```

## ESLint 9 Flat Config

Use `hana.configs.recommended` for gradual adoption or `hana.configs.strict` for full enforcement:

```js
// eslint.config.js
import hana from '@dokdo2013/hana-ui-eslint';

export default [hana.configs.recommended];
```

## Rules

| Rule | `recommended` | `strict` | Purpose |
| --- | --- | --- | --- |
| `@hana/no-foreign-ui` | `error` | `error` | Blocks third-party UI libraries outside Hana UI |
| `@hana/no-raw-element` | `error` | `error` (includes `a`, `label`, `fieldset`) | Enforces Hana components over raw HTML form/action elements |
| `@hana/no-hardcoded-color` | `error` | `error` (+ Tailwind palette) | Disallows hex, `rgb()`, `hsl()`, and raw color literals |
| `@hana/no-inline-style-tokens` | `warn` | `error` | Enforces semantic spacing, radius, and typography tokens |
| `@hana/prefer-hana-icon` | `warn` | `error` | Guides icon imports toward Hana `Icon` / `BrandIcon` |
| `@hana/require-disable-reason` | `error` | `error` (`scope: 'all'`) | Requires an inline explanation when disabling `@hana/*` rules |

## `hana-ui-audit` CLI

Count remaining violations across your codebase and enforce budgets or baselines in CI:

```sh
pnpm hana-ui-audit src --json
pnpm hana-ui-audit src --config strict --max 0
pnpm hana-ui-audit src --baseline .hana-audit.json
```

Options: `--config <strict|recommended>`, `--json`, `--max <N>`, `--baseline <file>`, `--write <file>`, `--parser <module>`, `--cwd <dir>`.

## Guidelines & Testing

- **Rule Reference**: [packages/ui/guidelines/lint-rules.md](../ui/guidelines/lint-rules.md)
- **Adoption Guide**: [packages/ui/guidelines/adoption.md](../ui/guidelines/adoption.md)
- **Tests**: `pnpm --filter @dokdo2013/hana-ui-eslint test`
