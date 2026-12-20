<!-- translated-from: packages/ui/guidelines/AGENTS.md sha1:4a3a5cfc9c54 -->
# AI working rules

These are the rules AI follows when writing UI code in an app. Point your app repository's `AGENTS.md` or `CLAUDE.md` at this file (or at `/llms.txt` at the root of the docs site). The same rules apply to humans.

## Summary

Build screens only from Hana UI components (Web `@dokdo2013/hana-ui-react`, Android `com.dokdo2013.hana:hana-ui-*`, Apple `HanaUI`) and semantic tokens. When writing mobile or macOS screens, do not mimic Web UI; choose the native component suited to that platform. If a component does not exist, do not build one: stop and report it.

## 4-Tier Platform Rules and Native Components

Each platform has its own screen grammar. Follow [Multi-platform](./multi-platform.md) for full details.

- **Tier 1 (Core Primitives)**: `HButton`, `HTextField`, `HCard`, `HListRow`, `HText`, `HIcon`, and chat core (`HConversation`, `HMessage`, `HPromptInput`) share the same names and tokens across Web, Android, iOS, and macOS.
- **Tier 2 (Mobile-First / Mobile-Only)**: On mobile screens, use native mobile components instead of Web patterns: `HSwipeActions`, `HBottomActionBar`, `HLargeHeader`, `HDatePicker`, `HTimePicker`, `HOTPInput`, `HKeyboardAccessoryBar`, `HFloatingActionButton` (Android), `HCarousel`, `HPermissionPrompt`, `HShareAction`, `HBottomSheet`, `HActionSheet`, `HTabBar`, `HDrawer`, `HPullToRefresh`, and `HSlideToConfirm`.
- **Tier 3 (Web & Desktop-Only / Mobile-Adapted)**: Do not force desktop layouts for `Table`, `Tooltip`, `Kbd`, `CommandPalette`, `SplitView`, `Popover`, `Pagination`, `Sidebar`, or `Combobox` onto mobile; use mobile-adapted patterns such as `HListRow`, `HBottomSheet`, `HInfiniteScroll`, and `HTabBar`.
- **Tier 4 (macOS-Native)**: On macOS apps, use `HWindowToolbar`, `HInspector`, `HanaMenuCommands` (`HCommandRegistry`), `HNativeTable`, and `NavigationSplitView`.
- **Apple Liquid Glass Coexistence**: Content cards (`HCard`, `role: .card`) always remain `.solid` to preserve hierarchy clarity. Floating chrome, top/bottom bars, `HBottomActionBar`, and overlays use `.hanaChromeSurface(in:role:tint:interactive:)` and `HanaSurfaceStyle` (`.adaptive` by default) to automatically follow Liquid Glass on iOS/macOS 26+, `.ultraThinMaterial` on earlier OS versions, and `.solid` when Reduce Transparency is enabled.
- **Locale, Insets, Decoupled Chat**: For built-in Korean/English strings, use `@Environment(\.hanaStrings)` (`HanaStrings`) on Apple and `LocalHanaStrings` on Android. Android `HAppShell` handles `LocalHanaShellManagesInsets`, `BackHandler`, and `HanaWindowPosture` by default. In chat `HModelSelector`, connect brand logos only when needed via the `providerIcon` slot or `HModelSelector.withBrandIcons(...)` from the umbrella package.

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
| Conversation (task thread) | Conversation, Message, PromptInput |
| One row of a conversation list | ConversationListItem |
| Conversation head in the centre of the top bar | ConversationHeader (AppShell.Bar center) |
| Head of a messenger conversation screen | PersonaHeader |
| Date divider, unread divider | Conversation.DateDivider, Conversation.UnreadDivider |
| Group consecutive messages, message time | Message.Root group and time, groupMessages() |
| Open and close the sidebar | AppShell.SidebarToggle |
| Icon, provider logo | Icon |

## Building a screen

When you combine several components into one screen, follow the screen patterns on the docs site (`#/patterns/<pattern>`): Settings, Dashboard, Search & Filter, Form Validation, Loading, Empty & Error, Destructive Actions, AI Conversation, Messenger, Responsive Navigation. Each pattern gives the order of components, spacing tokens, button positions, and Do/Don't.

- Use AI Conversation for an agent chat that opens a new thread per task, and Messenger for a room that lasts for days (people or agents). A messenger needs list previews and times, date dividers, and grouped messages with times.
- On conversation screens, use `AppShell barPlacement="main"` with `AppShell.Bar variant="overlay"` so the sidebar header and the bar share one 52px row. A messenger conversation screen uses PersonaHeader, floating over the conversation, instead of a top bar.
- Pick content width by screen type, not by number: lists, documents, chat and settings are `narrow` 720, dashboards are `wide` 1120, maps, tables and workspaces are `full`. Use `maxWidth` on AppShell and `Container` elsewhere, and never a px `max-width`. The sidebar is 240 and layouts change only at 600, 840 and 1200 ([Width and layout](./layout.md)).
- Before you ship a screen, check the 12 conditions in the [Quality Bar](./quality-bar.md).
- For a new screen or a change in screen structure, make the mockup before the code. Build mockups with `@dokdo2013/hana-ui-sian`, inside that repository, only from Hana UI components and the app's real parts. Do not make mockups as written descriptions, in drawing tools, or as hand-written HTML ([Mockups](./sian.md)).
- A design element the product owner approved comes before the patterns and the quality bar. AI never removes or reshapes an approved element on its own judgement or on the grounds of these rules. If it has a problem, keep the element and fix only the problem.

### Surface Hierarchy and Canvas Contrast (`AppShell` surface & `--color-surface-subtle`)

- **Do not paint every screen wall-to-wall with the warm beige canvas (`--color-background`).** Choose the contrast between chrome (top bar and sidebar) and the main area based on the product's character and information density.
- **Pick an `AppShell` `surface` preset or combine `chromeSurface` and `mainSurface` deliberately:**
  - `surface="workspace"` (warm `--color-background` chrome + crisp white `--color-surface` main): Use for high-density tools such as tables, master-detail `SplitView` workspaces, vaults, editors, and admin consoles. The main canvas stays crisp white (elevated surface in dark) while navigation chrome carries the warm Hana tint.
  - `surface="canvas"` (default, `--color-background` for both chrome and main): Use for card-grid dashboards and grouped settings where white `Card` surfaces float over the warm canvas.
  - `surface="editorial"` (light `--color-surface-subtle` chrome + warm `--color-background` main): Use for reading, documentation, or writing surfaces where chrome recedes and the main canvas holds the warm paper tone.
  - `surface="clean"` (light `--color-surface-subtle` chrome + white `--color-surface` main): Use for minimal, high-clarity utilities.
  - Override `chromeSurface` and `mainSurface` (`'canvas' | 'subtle' | 'surface'`) individually when a product needs a custom tonal balance.
- **Pair full-bleed `SplitView` workspaces with `flush` on `AppShell`** so the panes sit edge-to-edge without wasted outer padding.

### Page Header Rules (`PageHeader` vs Mobile `HLargeHeader`)

- **Web `PageHeader` (including screens inside `AppShell.Bar`) is a content header.** Keep the title (`h1`) and page actions (`actions`, such as refresh or add buttons) on the same horizontal row.
- **Do not import the iOS stacked navigation bar + large title pattern onto Web.** Placing a separate top row of action buttons above a large title only makes sense on standalone native mobile screens without an outer shell header (`AppShell.Bar`), which belongs to Tier 2 mobile-only `HLargeHeader`. On a Web screen that already has `AppShell.Bar`, stacking actions above the title creates a broken double header and pushes the title far down.
- **Render `leading` only when a breadcrumb or back link is actually present.** Never reserve an empty top bar above the title when `leading` is omitted.
- **Do not duplicate outer padding inside `AppShell`.** `.h-shell-content` already owns top and inline padding, so `PageHeader` inside `AppShell` zeroes its top/inline padding and app body containers do not need redundant horizontal padding to match it.

Pick the control size from how dense the screen is, not per component. Information-dense screens (admin, tables, developer tools) use `size="sm"` (32px), regular web screens use `md` (40px), and phone screens use `lg` (52px). Every input component (Button, TextField, SearchField, Select, Combobox, NumberField) has the same sm, md, and lg heights, so mixed controls in one row line up. Use one size per toolbar or form, and pair `Table density="sm"` with sm controls. There is no separate density setting.

## What not to do

- Don't use raw `button`, `input`, `select`, `textarea`, `dialog`, `table`, `progress`, `hr`, or `details` (inside a component's `render` slot is the exception).
- Don't import other UI libraries (`@mui`, `antd`, `@chakra-ui`, `@radix-ui`, `@headlessui`, shadcn copies) or `@base-ui/react` directly.
- Don't use icon libraries (`lucide-react`, `@phosphor-icons/react`, and so on) or raw `<svg>` icons. Use `Icon`.
- Don't use hex, `rgb()`, `hsl()`, Tailwind arbitrary colors (`bg-[#...]`), or the default palette (`bg-red-500`). Use `var(--color-*)` or the component's `tone`.
- Don't use px spacing (`padding: 12`, `p-[13px]`). Use `var(--space-*)`.
- Don't use primitive tokens (`--gray-12`, `--yellow-6`). Use semantic tokens only.
- Don't create app-specific wrappers that restyle a component.
- Don't float page actions (refresh, add buttons, etc.) in a separate row above the `PageHeader` title on Web, or replicate an iOS navigation bar underneath `AppShell.Bar`.
- Don't put explanatory text on screen (usage hints like "Press Z to undo"), an icon box on every row, middle-dot-joined meta text, or em dashes. Write copy as short verbs and nouns.
- Don't turn off lint with `eslint-disable`. If you must, add `-- reason` and report why a component can't do it.

## On top of photos and video

Text, buttons, and tags over an image use the same dark glass whether the image is light or dark, and whether the theme is Light or Dark. Use the components' media variants: `Tag variant="overlay"`, `Button tone="on-media"`, and the `duration` and `progress` slots of `MediaThumbnail`. When you style something yourself, use only the media tokens: background `--color-surface-on-media` (`-hover` on hover), text and icons `--color-text-on-media` (`-secondary` for weaker text), borders and progress tracks `--color-border-on-media`, `--color-media-scrim` to darken a whole image, and `--color-media-scrim-strong` behind a full-screen viewer. Don't add `data-theme="dark"` to borrow dark colors (the components inside switch to the dark theme too, and menu and tooltip colors go wrong). Keep one short overlay per corner.

## Check before you finish

- **Web**: `pnpm eslint .` passes and `pnpm hana-ui-audit src` has not grown.
- **Android (Compose)**: Use `HanaTheme.color/space/radius/typography` tokens and `H*` components, with no direct `androidx.compose.material3.*`, `Color(0x...)`, or numeric `.dp`/`.sp` outside the allowed structural primitives (`Scaffold`, `ModalBottomSheet`, `TopAppBar`, `SwipeToDismissBox`, `DatePicker`, `TimePicker`, `pulltorefresh`, `adaptive`), and `./gradlew lint detekt` passes.
- **Apple (iOS & macOS SwiftUI)**: Use `@Environment(\.hanaTheme)` tokens and `H*` components, with no raw controls (`Toggle`, `Stepper`, `ProgressView`, `TextEditor`), `Image(systemName:)`, `Color(red:/hex:)`, system colors (`.blue`, `.red`), `.font(.system(size:))`, or numeric padding outside the allowed native primitives (`NavigationSplitView`, `TabView`, `Picker`, `DatePicker`, `Slider`, `ShareLink`, `PhotosPicker`, `Table`, `.glassEffect`, `.ultraThinMaterial`), and `hana-swift-audit` has not grown.
- The screen uses token colors in both light and dark (this holds automatically if there are no hardcoded colors).

## Reference docs

- [API conventions](../../ui-react/CONVENTIONS.md): controlled and uncontrolled, triggerless, `render`, ReactNode slots, same names
- [Adopting in your app](./adoption.md): install, lint, CI, exception process
- [Lint rules](./lint-rules.md): `@dokdo2013/hana-ui-eslint` rules and options
- [Multi-platform](./multi-platform.md): Compose and SwiftUI names and guards
- [When to use Tabs](./tabs.md): how to choose between underline and pill
- [When to use Tag](./tag.md): how to choose between Tag, Badge, and StatusDot
- [Width and layout](./layout.md): content width steps, panel and sidebar widths, side gutters, widths where layouts change
- [Quality Bar](./quality-bar.md): measurable conditions a screen must pass before it ships
- [Mockups](./sian.md): build mockups only from Hana UI components and lock the implementation to the approved images
- Screen patterns: docs site `#/patterns/<pattern>`
- Per-component docs: docs site `#/components/<component>`
