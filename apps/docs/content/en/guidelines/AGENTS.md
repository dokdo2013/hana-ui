<!-- translated-from: packages/ui/guidelines/AGENTS.md sha1:6ee71b79e687 -->
# AI working rules

These are the rules AI follows when it writes UI code in an app. Point your app repository's `AGENTS.md` or `CLAUDE.md` at this file (or at `/llms.txt` at the root of the docs site). The same rules apply to humans.

## Summary

Build screens only from `@dokdo2013/hana-ui-react` components and semantic tokens. If a component doesn't exist, don't build one: stop and report it.

## How to choose a component

1. **Find an existing component.** Check the Components list on the docs site and [Choosing a component](#choosing-a-component) in this file. If several components have similar names, follow the "When to use and when not to use" section of each component's doc.
2. **Solve it with slots and composition.** Put other components in the `leading`, `trailing`, `action`, `meta`, `title`, and `description` slots. Use `render={<a href />}` for links (`render={<Link href />}` in Next.js), and controlled props for open state and values (`open`/`onOpenChange`, `value`/`onValueChange`). If a compound API exists (`Dialog.Root`, `Dialog.Content`, and so on), use it.
3. **Pick the look with variant, tone, and size.** Don't change a component's appearance with `className` or `style`.
4. **For placement, write layout only.** A `div` with `display: flex` or `grid` to arrange components is fine. Use only `var(--space-*)` for spacing.
5. **If it still doesn't work, stop.** Don't imitate it with a raw element or another library. Report what is missing (component, prop, or variant) in one line. If you must build a temporary version, follow the [exception process](./adoption.md#exception-process).

## Choosing a component

| To do this | Use |
| --- | --- |
| Run an action | Button (IconButton if it has only an icon) |
| Navigate to a page | Link, or Button `render={<a href />}` |
| Enter text | TextField, or Textarea for multiple lines |
| Enter a number | NumberField |
| Search | SearchField |
| Pick one of many (long list) | Select |
| Pick one of a few (2 to 5, visible at a glance) | SegmentedControl or RadioGroup |
| Turn on and off (applies immediately) | Switch |
| Agree, or pick several | Checkbox |
| Pick a range value | Slider |
| Split content on the same screen | Tabs ([When to use Tabs](./tabs.md)) |
| Move between the app's major areas | TabBar (mobile), Sidebar (desktop) |
| Get confirmation | Dialog (BottomSheet when it rises from the bottom on mobile) |
| Pick from a few actions | Menu |
| Short result notice | Toast |
| Persistent notice at the top of the screen | Banner |
| Group in a box | Card |
| One row of a list | ListRow |
| Show a category | Tag ([When to use Tag](./tag.md)) |
| Show a count or new activity | Badge |
| Status dot | StatusDot |
| Progress | Progress, or Spinner when the end is unknown |
| Loading placeholder | Skeleton |
| Empty screen, error, and retry | EmptyState |
| Emphasize one number | Stat |
| List of keys and values | DescriptionList |
| Table | Table |
| Page title | PageHeader, or SectionTitle for a section title |
| Conversation | Message, PromptInput |
| Icon, provider logo | Icon |

## Building a screen

When you combine several components into one screen, follow the screen patterns on the docs site (`#/patterns/<pattern>`): Settings, Dashboard, Search & Filter, Form Validation, Loading, Empty & Error, Destructive Actions, AI Conversation, Responsive Navigation. Each pattern gives the order of components, spacing tokens, button positions and Do/Don't.

Pick the control size from how dense the screen is, not per component. Information-dense screens (admin, tables, developer tools) use `size="sm"` (32px), regular web screens use `md` (40px) and phone screens use `lg` (52px). Every input component (Button, TextField, SearchField, Select, Combobox, NumberField) has the same sm, md and lg heights, so mixed controls in one row line up. Use one size per toolbar or form, and pair `Table density="sm"` with sm controls. There is no separate density setting.

## What not to do

- Don't use raw `button`, `input`, `select`, `textarea`, `dialog`, `table`, `progress`, `hr`, or `details` (inside a component's `render` slot is the exception).
- Don't import other UI libraries (`@mui`, `antd`, `@chakra-ui`, `@radix-ui`, `@headlessui`, shadcn copies) or `@base-ui/react` directly.
- Don't use icon libraries (`lucide-react`, `@phosphor-icons/react`, and so on) or raw `<svg>` icons. Use `Icon`.
- Don't use hex, `rgb()`, `hsl()`, Tailwind arbitrary colors (`bg-[#...]`), or the default palette (`bg-red-500`). Use `var(--color-*)` or the component's `tone`.
- Don't use px spacing (`padding: 12`, `p-[13px]`). Use `var(--space-*)`.
- Don't use primitive tokens (`--gray-12`, `--yellow-6`). Use semantic tokens only.
- Don't create app-specific wrappers that restyle a component.
- Don't put explanatory text on screen (usage hints like "Press Z to undo"), an icon box on every row, middle-dot-joined meta text, or em dashes. Write copy as short verbs and nouns.
- Don't turn off lint with `eslint-disable`. If you must, add `-- reason` and report why a component can't do it.

## On top of photos and video

Text, buttons and tags over an image use the same dark glass whether the image is light or dark, and whether the theme is Light or Dark. Use the components' media variants: `Tag variant="overlay"`, `Button tone="on-media"`, and the `duration` and `progress` slots of `MediaThumbnail`. When you style something yourself, use only the media tokens: background `--color-surface-on-media` (`-hover` on hover), text and icons `--color-text-on-media` (`-secondary` for weaker text), borders and progress tracks `--color-border-on-media`, `--color-media-scrim` to darken a whole image, and `--color-media-scrim-strong` behind a full-screen viewer. Don't add `data-theme="dark"` to borrow dark colors (the components inside switch to the dark theme too, and menu and tooltip colors go wrong). Keep one short overlay per corner.

## Check before you finish

- **Web**: `pnpm eslint .` passes with no `@hana/*` violations and `pnpm hana-ui-audit src` has not grown.
- **Android (Compose)**: use only `HanaTheme.color/space/radius/typography` and `H*` components, with no direct `androidx.compose.material3.*`, `Color(0x...)`, or numeric `.dp`/`.sp`; `./gradlew lint detekt` passes.
- **Apple (iOS / macOS SwiftUI)**: use only `@Environment(\.hanaTheme)` and `H*` components, with no `Color(red:/hex:)`, system colors (`.blue`, `.red`), `.font(.system(size:))`, or raw controls (`Toggle`, `Picker`, `Slider`, `TextEditor`); `hana-swift-audit` has not grown.
- The screen uses token colors in both light and dark (this holds automatically if there are no hardcoded colors).

## Reference docs

- [API conventions](../../ui-react/CONVENTIONS.md): controlled and uncontrolled, triggerless, `render`, ReactNode slots, same names
- [Adopting in your app](./adoption.md): install, lint, CI, exception process
- [Lint rules](./lint-rules.md): `@dokdo2013/hana-ui-eslint` rules and options
- [Multi-platform](./multi-platform.md): Compose and SwiftUI names and guards
- [When to use Tabs](./tabs.md): how to choose between underline and pill
- [When to use Tag](./tag.md): how to choose between Tag, Badge, and StatusDot
- Screen patterns: docs site `#/patterns/<pattern>`
- Per-component docs: docs site `#/components/<component>`
