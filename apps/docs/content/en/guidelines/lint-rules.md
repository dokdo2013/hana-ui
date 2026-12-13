<!-- translated-from: packages/ui/guidelines/lint-rules.md sha1:b12191ab8432 -->
# Lint rules

`@dokdo2013/hana-ui-eslint` is an ESLint 9+ flat config plugin that keeps an app on Hana UI components and semantic tokens only. It includes six rules, two config presets (`recommended` and `strict`), and the `hana-ui-audit` CLI that counts violations.

## Rule list

| Rule | recommended | strict | Blocks |
| --- | --- | --- | --- |
| `@hana/no-foreign-ui` | error | error | Imports of other UI libraries, direct Base UI use, shadcn copies, and icon libraries |
| `@hana/no-raw-element` | error | error | Raw elements such as `button`, `input`, `select`, `textarea`, `dialog`, and `table` (strict also blocks `a`, `label`, and `fieldset`) |
| `@hana/no-hardcoded-color` | error | error | Hex, `rgb()`, `hsl()`, `oklch()`, and Tailwind arbitrary colors `[#...]` in `style` and `className` (strict also blocks default palette colors like `bg-red-500`) |
| `@hana/no-inline-style-tokens` | warn | error | px spacing in `style` (`padding: 12`) and Tailwind arbitrary spacing `p-[13px]` |
| `@hana/prefer-hana-icon` | warn | error | Raw `<svg>` and `.svg` image icons |
| `@hana/require-disable-reason` | error | error (all rules) | `eslint-disable` comments without a reason |

Every message ends with `→ replacement component`. `hana-ui-audit` collects these and shows them as per-file suggestions.

## no-foreign-ui

Blocks imports of libraries the app shouldn't use directly. It checks `import`, `export ... from`, `import()`, and `require()`. Type-only `import type` is allowed by default.

| Blocked path | Replacement |
| --- | --- |
| `@mui/*`, `antd`, `@ant-design/*`, `@chakra-ui/*`, `@mantine/*`, `@heroui/*`, `react-bootstrap`, and others | @dokdo2013/hana-ui-react components |
| `@radix-ui/*`, `@headlessui/*`, `@ark-ui/*`, `react-aria-components` | @dokdo2013/hana-ui-react components |
| `@base-ui/react` | @dokdo2013/hana-ui-react components (Base UI is used only inside Hana UI) |
| `@/components/ui/*`, `../components/ui/*` (shadcn copies) | @dokdo2013/hana-ui-react components |
| `lucide-react`, `@phosphor-icons/*`, `react-icons`, `@heroicons/*`, `@tabler/icons-react`, `@fortawesome/*` | Icon |
| `sonner`, `react-hot-toast`, `react-toastify` | Toast |
| `vaul` | BottomSheet |
| `cmdk` | Menu |
| `react-select` | Select |

Options:

```js
'@hana/no-foreign-ui': ['error', {
  allow: ['@tosspayments/*'],                                 // paths to allow (* supported, "/regex/" supported)
  extra: [{ pattern: 'old-design-kit', replacement: 'Card' }], // more paths to block, with a replacement component
  allowTypeImports: true,                                     // allow import type (default true)
}]
```

## no-raw-element

Requires components instead of raw HTML elements. For `input`, the suggested replacement depends on `type`.

| Element | Replacement |
| --- | --- |
| `button` | Button, IconButton |
| `input` | TextField (`checkbox` → Checkbox, Switch / `radio` → RadioGroup / `range` → Slider / `search` → SearchField / `number` → NumberField) |
| `select` | Select |
| `textarea` | Textarea |
| `dialog` | Dialog, BottomSheet |
| `table` | Table |
| `progress`, `meter` | Progress, Meter |
| `hr` | Divider |
| `details` | Accordion |
| `a` (strict) | Link, Button href |
| `label` (strict) | Field |
| `fieldset` (strict) | Fieldset |

Elements passed to a component's `render` slot aren't blocked. `<Button render={<a href="/kb" />}>` is correct usage. `input type="hidden"` and `type="file"` are also allowed by default.

```js
'@hana/no-raw-element': ['error', {
  allow: ['table'],                       // don't check this element
  elements: { img: 'Avatar', table: false }, // add (or turn off with false) or change a replacement name
  allowInputTypes: ['hidden', 'file'],
  allowInRender: true,
}]
```

## no-hardcoded-color

Blocks color values in `style` objects, in `className` strings, and inside calls to `cx`, `clsx`, `cn`, `classNames`, `twMerge`, `cva`, and `tv`. Tokens inside `var(--color-*)` and `color-mix(...)`, `currentColor`, and `transparent` are allowed. A color used as a fallback, as in `var(--x, #fff)`, is blocked.

```tsx
// Not allowed
<div style={{ color: '#333', boxShadow: '0 1px 2px rgba(0,0,0,.2)' }} className="bg-[#fafafa]" />
// Allowed
<div style={{ color: 'var(--color-text-secondary)' }} />
```

Options: `allow` (values to allow), `styleAttributes` (default `['style']`), `classAttributes` (default `['className', 'class']`), `classFunctions`, `tailwindPalette` (default false, true in strict), `namedColors` (names like `white` and `red` in color properties, default true).

## no-inline-style-tokens

Reports numbers, px, or rem in `style` spacing properties (`margin*`, `padding*`, `gap`, `rowGap`, `columnGap`, `inset*`, `top`, `right`, `bottom`, and `left`). It doesn't check sizes (`width`, `height`) or font size. `0` and `1px` (a hairline) are allowed by default.

```tsx
// Not allowed
<div style={{ padding: 12, gap: '8px' }} className="mt-[10px]" />
// Allowed
<div style={{ padding: 'var(--space-3)', gap: 'var(--space-2)' }} />
```

Options: `allow` (allowed values, default `[0, '0', '0px', 1, '1px']`), `properties` (more properties to check), `tailwind` (check Tailwind arbitrary spacing, default true).

## prefer-hana-icon

Requires `Icon` in place of a raw `<svg>` or an `.svg` file used through `<img>`. Use the logo variants of `Icon` for provider logos. For an svg that isn't an icon, such as a chart or an illustration, disable the rule on that line only and give a reason.

Options: `svg` (default true), `img` (default true), `allowAriaHidden` (allow decorative `aria-hidden="true"` svgs, default false).

## require-disable-reason

Requires `-- reason` on `eslint-disable`, `eslint-disable-line`, and `eslint-disable-next-line` comments that turn off a Hana rule. An `eslint-disable-next-line` with no rule name also turns off Hana rules, so it is caught too.

```tsx
// Not allowed
// eslint-disable-next-line @hana/no-raw-element
// Allowed
// eslint-disable-next-line @hana/no-raw-element -- The payment PG widget requires a raw input
```

Options: `scope` (`hana` by default, `all` requires a reason on every rule's disable, strict uses `all`), `prefixes` (default `['@hana/']`), `minLength` (minimum reason length in characters, default 4).

A file-wide `/* eslint-disable */` (no rule name) turns off every report below it, including this rule. Block file-wide disable comments in review, and set `linterOptions: { reportUnusedDisableDirectives: 'error' }` in your ESLint config so stale exception comments get removed. Watch the `suppressed` count from `hana-ui-audit` to see whether exceptions are growing.

## hana-ui-audit

```bash
pnpm hana-ui-audit src              # violation count and replacements per file
pnpm hana-ui-audit src --json       # JSON for CI
pnpm hana-ui-audit src --max 300    # exit 1 if over budget
pnpm hana-ui-audit src --baseline .hana-ui-audit.json   # exit 1 if violations grow
```

JSON format:

```json
{
  "version": 1,
  "config": "strict",
  "total": 9,
  "filesScanned": 3,
  "filesWithViolations": 2,
  "byRule": { "@hana/no-raw-element": 3, "@hana/no-foreign-ui": 2 },
  "suppressed": 1,
  "files": [
    {
      "file": "src/settings.tsx",
      "count": 6,
      "byRule": { "@hana/no-raw-element": 2 },
      "suggestions": ["Button, IconButton", "Checkbox, Switch", "Icon from @dokdo2013/hana-ui-react"],
      "messages": [{ "rule": "@hana/no-raw-element", "line": 9, "column": 7, "message": "..." }]
    }
  ]
}
```

## Native Lint Rules (Android & Apple)

The same principles as Web `@dokdo2013/hana-ui-eslint` are enforced on Android and Apple apps. Following the 4-Tier Platform Diversity Philosophy, **structural native OS primitives are opened via an allowlist**, while raw controls that bypass the brand design and hardcoded colors, spacing, and fonts are blocked.

### Android (`hana-ui-lint` & `detekt-hana.yml`)

| Rule ID | Severity | Blocks | Replacement |
| --- | --- | --- | --- |
| `HanaHardcodedColor` | error | Direct `Color(0x...)`, `Color(r, g, b)` construction | `HanaTheme.color.*` |
| `HanaHardcodedSpacing` | error | Numeric literals like `padding(16.dp)`, `spacedBy(8.dp)` | `HanaTheme.space.*` |
| `HanaHardcodedFontSize` | error | Direct `fontSize = 14.sp` | `HanaTheme.typography.*`, `HText` |
| `HanaRawMaterial` | error | `androidx.compose.material3.*` wildcards, brand-bypassing imports (`Button`, `TextField`, `Card`, etc.), `material.icons.*` | `com.dokdo2013.hana.ui.*` |

Structural Material3 primitives allowed by `HanaRawMaterialDetector` and `packages/ui-compose/lint/config/detekt-hana.yml`:

- **Structure, Sheets, App Bars**: `Scaffold`, `ModalBottomSheet` (`SheetState`, `SheetValue`, `rememberModalBottomSheetState`), `TopAppBar`, `LargeTopAppBar`, `MediumTopAppBar`, `TopAppBarDefaults`, `TopAppBarScrollBehavior`, `NavigationSuiteScaffold`, `ModalNavigationDrawer`, `DismissibleNavigationDrawer`, `PermanentNavigationDrawer`, `DrawerState`, `DrawerValue`, `rememberDrawerState`
- **Gestures, Pickers, Sliders**: `SwipeToDismissBox` (`SwipeToDismissBoxValue`, `rememberSwipeToDismissBoxState`), `DatePicker`, `DatePickerDialog`, `DatePickerState`, `rememberDatePickerState`, `TimePicker`, `TimePickerState`, `rememberTimePickerState`, `Slider`, `RangeSlider`
- **Subpackages, Window Size**: `androidx.compose.material3.pulltorefresh.*`, `androidx.compose.material3.adaptive.*`, `androidx.compose.material3.windowsizeclass.*`, `WindowWidthSizeClass`, `ExperimentalMaterial3Api`

### Apple (`.swiftlint.yml` & `hana-swift-audit`)

| Rule ID | Severity | Blocks | Replacement |
| --- | --- | --- | --- |
| `@hana-swift/no-raw-color` (`hana_no_raw_color`) | error | `Color(red:/hue:/hex:/hanaRGB:)`, `UIColor(...)`, `NSColor(...)`, `#colorLiteral` | `theme.color.*` |
| `@hana-swift/no-system-color` (`hana_no_system_color`) | error | Direct system colors such as `.foregroundStyle(.red)` | `theme.color.*` |
| `@hana-swift/no-raw-font` (`hana_no_raw_font`) | warning | Direct `.font(.system(size: ...))` | `HText`, `.hanaText(theme.typography.*)` |
| `@hana-swift/no-raw-spacing` (`hana_no_raw_spacing`) | warning | Numeric literals like `.padding(16)`, `spacing: 12` | `theme.space.*` |
| `@hana-swift/no-system-controls` (`hana_no_system_controls`) | warning | `Toggle(`, `Stepper(`, `ProgressView(`, `TextEditor(` | `HSwitch`, `HNumberField`, `HProgress`, `HSpinner`, `HTextarea` |
| `@hana-swift/prefer-hana-icon` (`hana_prefer_hana_icon`) | warning | `Image(systemName:)` | `HIcon(.name)` |

Native Apple primitives allowed by `hana-swift-audit.mjs` and `packages/ui-apple/Lint/.swiftlint.yml`:

- **Structure, Navigation**: `NavigationSplitView`, `TabView`, `Table`
- **System Pickers, Sharing**: `Picker`, `DatePicker`, `Slider`, `ShareLink`, `PhotosPicker`
- **Materials, Liquid Glass**: `.glassEffect(...)` (iOS/macOS 26+), `.ultraThinMaterial` (earlier OS and `.material` fallback)

```bash
node packages/ui-apple/Lint/hana-swift-audit.mjs Sources --baseline .hana-swift-audit.json
```

## Related Docs

- [Adopting in your app](./adoption.md)
- [Multi-platform](./multi-platform.md)
- [AI working rules](./AGENTS.md)
