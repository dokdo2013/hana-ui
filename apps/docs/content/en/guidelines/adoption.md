<!-- translated-from: packages/ui/guidelines/adoption.md sha1:25b6585060e3 -->
# Adopting in your app

Build app screens from 100% Hana UI components and semantic tokens wherever you can. This document walks through the pieces to add to your app repository, in order: install, lint, CI, review, the exception process, and phased migration.

## Goals

- Draw every tappable, input, floating element, list, and table on screen with `@dokdo2013/hana-ui-react` components.
- Use only semantic tokens (`--color-*`, `--space-*`, `--radius-*`, `--font-*`, `--duration-*`) for color, spacing, radius, type, and motion.
- If a component is missing or falls short, don't build a new one in the app. Add it to the design system ([exception process](#exception-process)).
- Lint and CI enforce these rules. People don't have to remember them.

## Install

```bash
pnpm add @dokdo2013/hana-ui @dokdo2013/hana-ui-react
pnpm add -D @dokdo2013/hana-ui-eslint eslint
```

## Styles and Provider

Load the tokens and component styles once at the app entry point, and wrap the root in the Providers.

```tsx
import '@dokdo2013/hana-ui/tokens.css';
import '@dokdo2013/hana-ui-react/styles.css';
import { ToastProvider, TooltipProvider } from '@dokdo2013/hana-ui-react';

export function Root() {
  return (
    <TooltipProvider delay={400}>
      <ToastProvider>
        <App />
      </ToastProvider>
    </TooltipProvider>
  );
}
```

Set `<html data-theme="light">` or `"dark"` with an inline script before the first render. Load your app CSS after `@dokdo2013/hana-ui-react/styles.css`, and don't override a component's internal classes (`h-*`).

## ESLint config

Add the plugin's config preset to `eslint.config.js` (an ESLint 9+ flat config). Start with `recommended`, and switch to `strict` when migration is done. Each rule is described in [Lint rules](./lint-rules.md).

```js
// eslint.config.js
import tseslint from 'typescript-eslint';
import hana from '@dokdo2013/hana-ui-eslint';

export default [
  { ignores: ['dist', '.next', 'node_modules'] },
  ...tseslint.configs.recommended,
  hana.configs.recommended,
  {
    // Open only the narrow exceptions you truly need outside the design system
    files: ['src/features/payment/**'],
    rules: {
      '@hana/no-foreign-ui': ['error', { allow: ['@tosspayments/payment-widget-sdk'] }],
    },
  },
];
```

| Preset | When | What differs |
| --- | --- | --- |
| `recommended` | When you first adopt | Other UI libraries, raw elements, and hardcoded colors are errors. px spacing and raw svg are warnings |
| `strict` | Apps that finished migrating, new apps | Everything is an error. Also blocks `<a>`, `<label>`, `<fieldset>`, and the Tailwind default palette (`bg-red-500`). Every eslint-disable needs a reason |

When you turn off a rule, always write a reason after `--`. `@hana/require-disable-reason` blocks comments without one.

```tsx
// eslint-disable-next-line @hana/no-raw-element -- The payment PG widget requires an input inside a raw form
<input name="cardNumber" />
```

## Restricting import paths

The plugin's `no-foreign-ui` blocks known UI libraries. Add per-app paths with ESLint's built-in `no-restricted-imports` (`@typescript-eslint/no-restricted-imports` for TS). The key targets are folders where the app keeps copies of components, and old shared component folders.

```js
{
  rules: {
    '@typescript-eslint/no-restricted-imports': ['error', {
      patterns: [
        { group: ['**/components/common/*'], message: 'This is an old shared component. Use an @dokdo2013/hana-ui-react component.' },
        { group: ['@dokdo2013/hana-ui-react/src/*'], message: 'Do not import internal files directly. Import from @dokdo2013/hana-ui-react.' },
        { group: ['@dokdo2013/hana-ui/css/*'], message: 'Load only @dokdo2013/hana-ui/tokens.css.' },
      ],
      allowTypeImports: true,
    }],
  },
}
```

Don't create a component folder with a TS path alias. If `paths` in `tsconfig.json` has an alias like `@/components/ui/*`, remove it, and move the remaining files with [phased migration](#phased-migration).

## Stylelint

Block hardcoded values in `.css`, `.scss`, and CSS Modules too. The base rules alone block color functions and hex. `stylelint-declaration-strict-value` allows only `var()` on color and spacing properties.

```js
// stylelint.config.mjs
export default {
  plugins: ['stylelint-declaration-strict-value'],
  rules: {
    'color-no-hex': true,
    'color-named': 'never',
    'function-disallowed-list': ['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch'],
    'scale-unlimited/declaration-strict-value': [
      ['/color$/', 'fill', 'stroke', 'background', '/^(margin|padding|gap|row-gap|column-gap|inset)/', 'border-radius', 'font-size', 'transition-duration'],
      { ignoreValues: ['0', 'auto', 'inherit', 'transparent', 'currentColor', 'none', '100%'] },
    ],
    // Primitive tokens (--gray-12, --yellow-6) are used only in theme definitions
    'declaration-property-value-disallowed-list': {
      '/.*/': ['/var\\(--(gray|yellow|red|green|blue|violet)-\\d+\\)/'],
    },
  },
};
```

## CI

Check lint and the violation budget on every PR. `hana-ui-audit` is a CLI that ships in `@dokdo2013/hana-ui-eslint`. It counts remaining violations per file and suggests replacement components.

```yaml
# .github/workflows/ui.yml
name: ui
on: pull_request
jobs:
  hana-ui:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with: { node-version: 24, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm eslint . --max-warnings 0
      - run: pnpm stylelint "src/**/*.css"
      # fail when content width, sidebar width or width conditions leave the Hana UI scale (layout.md)
      - run: pnpm exec hana-ui-check-layout src
      # Fail if the violation count is higher than main
      - run: pnpm hana-ui-audit src --baseline .hana-ui-audit.json --json > audit.json
      - uses: actions/upload-artifact@v4
        with: { name: hana-ui-audit, path: audit.json }
```

`hana-ui-audit` options:

| Option | Meaning |
| --- | --- |
| `[path...]` | Folders or files to check (default `src`) |
| `--json` | Output per-file violation counts, per-rule counts, and replacement suggestions as JSON |
| `--config strict` | The rule preset to use (default `strict`, counts every rule as a warning so you see only the number) |
| `--max N` | Exit 1 if there are more than N violations |
| `--baseline file` | Exit 1 if the count is higher than the saved result |
| `--write file` | Save this result (run on main and commit it as the baseline) |
| `--parser module` | TS parser. Defaults to the app's `@typescript-eslint/parser` or `typescript-eslint` |

`suppressed` in the JSON is the number of violations turned off with a reason. Watch it to see whether exceptions are growing.

## PR review checklist

- New screens have no raw `button`, `input`, `select`, `dialog`, or `table` (lint passes).
- `style` and `className` have no hex, `rgb()`, or px spacing. Any value you need exists as a token.
- There are no imports of other UI libraries or icon libraries. Icons use `Icon`.
- Every `eslint-disable` has a reason, and if the reason is "not in the design system yet", it links a design system issue.
- There are no app-specific wrappers that restyle a component. If you need a change, add a variant to the design system.
- There is no explanatory text on screen, no icon box on every row, no middle-dot-joined meta text, and no em dashes.
- The `hana-ui-audit` violation count is lower than or equal to before.

## Exception process

This is how you add a missing or insufficient component to the design system instead of building it in the app.

1. First check whether composition of existing components works (compound API, `render`, `leading` and `trailing` slots). Most cases end here.
2. If not, open an issue in `dokdo2013/hana-ui`. Describe the screen you're building, the look you need, and why similar components don't work.
3. If it's urgent, build a temporary version in the app, keep it in one file, and put the issue number in the reason, as in `// eslint-disable-next-line @hana/no-raw-element -- hana-ui#issue-number temporary`. `hana-ui-audit` counts it under `suppressed`.
4. Design system PRs follow `packages/ui-react/CONVENTIONS.md` (controlled and uncontrolled, triggerless, `render`, ReactNode slots, same names as other platforms). Include the component doc and examples.
5. When the new version ships, delete the temporary implementation and the comment. You're done only when both the violation count and `suppressed` go down.

## Phased migration

Don't change an existing app all at once. Stop the numbers from growing, then bring them down.

1. **Measure**: Save the current violation count with `hana-ui-audit src --write .hana-ui-audit.json` and commit it.
2. **Block new code**: Turn on `recommended`. If there are many existing files, start the rules at `warn` and have CI watch only the number with `--baseline`. Split with `files` so new files get `error` right away.
3. **Reduce**: Replace files with the most violations first (in order of `hana-ui-audit` output), then rewrite the baseline. Once you set a budget, enforce it with `--max` (for example, 300 or fewer this month).
4. **Raise to error**: When a rule's violations reach 0, raise that rule to `error`. The usual easy order is `no-foreign-ui`, `no-hardcoded-color`, `no-raw-element`.
5. **strict**: When everything is 0, switch to `strict` and remove the baseline step.

```js
// App mid-migration: old folder is warn, new folder is error
export default [
  hana.configs.recommended,
  {
    files: ['src/legacy/**'],
    rules: {
      '@hana/no-raw-element': 'warn',
      '@hana/no-hardcoded-color': 'warn',
    },
  },
];
```

## Related docs

- [Lint rules](./lint-rules.md)
- [Multi-platform](./multi-platform.md)
- [AI working rules](./AGENTS.md)
- [API conventions](../../ui-react/CONVENTIONS.md)
