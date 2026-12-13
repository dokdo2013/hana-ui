<!-- translated-from: packages/ui/guidelines/multi-platform.md sha1:c589ce0ff8b4 -->
# Multi-Platform

Hana UI supports three platforms in a single monorepo (`dokdo2013/hana-ui`): **Web (React)**, **Android (Jetpack Compose)**, and **Apple (iOS 17+, iPadOS 17+, macOS 14+ SwiftUI)**. Instead of forcing 1:1 Web UI parity everywhere, Hana UI follows a **4-Tier Platform Diversity Philosophy**: core primitives share a common contract, while OS-specific interactions and materials are built with platform-native idioms.

## 4-Tier Platform Diversity Philosophy

Based on the token source (`packages/ui/tokens/*.json`, DTCG 2025.10) and component matrices (`packages/ui/specs/platform-matrix.json` with 84 components + `packages/ui/specs/native-components.json` for native-only components), every component belongs to one of four tiers.

### Tier 1: Cross-Platform Core Primitives

These are the foundational building blocks that define the design system's identity. They share the same names, variants, tones, sizes, and tokens across Web, Android Compose, iOS, and macOS, and are implemented natively on each platform.

- **Tokens, Typography, Icons**: `HanaTheme`, `HText`, `HIcon`, `HBrandIcon`
- **Buttons, Inputs**: `HButton`, `HIconButton`, `HLink`, `HTextField`, `HTextarea`, `HNumberField`, `HSearchField`, `HSelect`, `HCheckbox`, `HSwitch`, `HRadioGroup`, `HSlider`, `HSegmentedControl`, `HTagInput`, `HField`
- **Layout, Data, Feedback**: `HCard`, `HListRow`, `HDivider`, `HSectionTitle`, `HAppShell`, `HPageHeader`, `HTabs`, `HAvatar`, `HBadge`, `HTag`, `HStatusDot`, `HStat`, `HDescriptionList`, `HEmptyState`, `HAccordion`, `HCollapsible`, `HProgress`, `HSpinner`, `HSkeleton`, `HBanner`, `HToast`, `HDialog`
- **Chat Core, Media, Charts**: `HConversation`, `HMessage`, `HMessageActions`, `HPromptInput`, `HMarkdown`, `HCodeBlock`, `HAttachment`, `HModelSelector`, `HReasoning`, `HToolSteps`, `HConfirmation`, `HSuggestions`, `HSlashMenu`, `HTypingIndicator`, `HWorkingLine`, `HShimmer`, `HMediaCard`, `HMediaGrid`, `HMediaThumbnail`, `HBarChart`, `HLineChart`, `HMeter`

### Tier 2: Mobile-First / Mobile-Only

Patterns rooted in touch gestures, soft keyboards, safe areas, and OS permission flows. This tier includes mobile-first components that Web and macOS also provide with pointer adaptations (`HBottomSheet`, `HDrawer`, `HTabBar`, `HPullToRefresh`, `HSlideToConfirm`) as well as mobile-only native components (`packages/ui/specs/native-components.json`) with no Web counterpart.

- **Gestures, Navigation, Actions**: `HSwipeActions` (`hanaSwipeActions`), `HBottomActionBar`, `HLargeHeader`, `HFloatingActionButton` (Android Compose only), `HCarousel`, `HBottomSheet`, `HActionSheet`
- **Native Inputs, Pickers**: `HDatePicker`, `HTimePicker`, `HOTPInput` (iOS `.oneTimeCode` / Android `SmsOtpCode` autofill, single-digit fields on macOS), `HKeyboardAccessoryBar` (iOS/Compose soft keyboard toolbar)
- **OS Integration**: `HPermissionPrompt` (pre-permission rationale card for camera, notifications, location, and more), `HShareAction` (Apple `ShareLink` / Android `Intent.ACTION_SEND`)

### Tier 3: Web & Desktop-Only / Mobile-Adapted

Components designed around pointer hover, physical keyboard shortcuts, and wide multi-column layouts. On mobile, they automatically adapt to touch-friendly patterns instead of shrinking desktop UIs down.

| Component | Web & macOS Default Behavior | Mobile (Compose & iOS) Adaptation |
| --- | --- | --- |
| `Table` | Multi-column grid, sticky header, horizontal scroll | Converts to `HListRow` or `HDescriptionList` cards on narrow screens |
| `Tooltip` | Pointer hover and focus tooltip | Maps to long-press hints and accessibility labels (`accessibilityLabel` / `contentDescription`) |
| `Kbd` | Physical keyboard shortcut keycap display | Used only as inline hint annotations inside commands/menus when no physical keyboard is present |
| `CommandPalette` | `Cmd+K` / `Ctrl+K` search overlay | Presented as a full-screen sheet (`HBottomSheet` / search sheet) |
| `SplitView` | Resizable two-pane split view | Collapses to a single stack (list -> detail transition + `BackHandler`) at compact widths |
| `Popover` | Anchor-positioned floating panel with edge flipping | Presented as an `HBottomSheet` on mobile |
| `Pagination` | Page number button strip | Replaced with `HInfiniteScroll` or an `HLoadMore` button |
| `Sidebar` | Persistent desktop left sidebar | Switches to `HTabBar` or `HDrawer` at compact widths |
| `Combobox` | Inline filter dropdown panel | Adapts to an inline expanding list below the search field or sheet selection |

### Tier 4: macOS-Native

Components specialized for macOS window chrome, menu bars, and multi-column tool windows.

- `HWindowToolbar` (`.hanaWindowToolbar`): Native SwiftUI window titlebar, subtitle, and toolbar chrome wrapper
- `HInspector` (`.hanaInspector`): Right-hand inspector panel backed by SwiftUI `.inspector(isPresented:)`
- `HanaMenuCommands` / `HCommandRegistry` (`.hanaCommandRegistry`): Connects macOS menu bar `Commands` and `HCommandPalette` through a single registry via `@FocusedValue(\.hanaCommandRegistry)`
- `HNativeTable`: Native SwiftUI multi-column sortable and selectable `Table` wrapper (macOS and iPadOS)
- `NavigationSplitView`: Native sidebar-detail split structure used by `HAppShell` at wide macOS/iPadOS widths

## Page Header Contract (`PageHeader` / `HPageHeader` vs `HLargeHeader`)

Top-of-screen title and action layout depends on **whether an outer shell header already exists**:

| Tier | Component | Context | Layout Rule |
| --- | --- | --- | --- |
| Tier 1 Core | `PageHeader` (Web), `HPageHeader` (Compose, SwiftUI) | Web/desktop content header inside `AppShell.Bar`, and inline native headers | **Always place the title (`h1`) and page actions (`actions`/`trailing`) on the same horizontal row.** Render `leading` (breadcrumb or back link) compactly only when provided, with zero empty top-row reservation. |
| Tier 2 Mobile-Only | `HLargeHeader` (Compose `LargeTopAppBar`, iOS `.navigationBarTitleDisplayMode(.large)`) | Standalone mobile navigation stacks without an outer `AppShell.Bar` | Uses the OS-native top navigation bar (back button and trailing toolbar items) above a large title that collapses into the bar on scroll. |

- **Forbidden pattern**: Never replicate iOS Large Title's stacked "top action row + large title below" layout inside a Web screen that already has `AppShell.Bar`. Doing so floats page actions in an empty row above the title and pushes the title excessively far down.
- **Padding ownership**: Because Web `AppShell`'s `.h-shell-content` owns top and inline padding, `PageHeader` inside `AppShell` adds zero top/inline padding (mirroring Android Compose's `LocalHanaShellManagesInsets` single-owner contract).

## Apple Liquid Glass & Native Material Coexistence

The Apple package (`platforms: [.iOS(.v17), .macOS(.v14)]`) is **pure multiplatform SwiftUI**, not Mac Catalyst. The `HanaGlass.swift` layer keeps content surfaces crisp while allowing Liquid Glass and native Materials to coexist depending on OS version and accessibility settings.

### `HanaSurfaceStyle` and `HanaGlassPolicy`

- **`HanaSurfaceStyle`**: Propagates four styles down the view hierarchy via `.hanaSurfaceStyle(...)`: `.adaptive` (default), `.liquidGlass`, `.material`, and `.solid`.
- **`HanaGlassPolicy`**: Evaluates both the chrome role (`HanaChromeRole`: `.bar`, `.floating`, `.overlay`, `.card`) and `accessibilityReduceTransparency`.
- **Content-Card Clarity First**: Even in `.adaptive` mode, content cards with `role == .card` always stay `.solid` to preserve text and data hierarchy. Glass and translucent materials apply only to floating chrome, top/bottom bars (`.bar`), `HBottomActionBar`, and overlays (`.overlay`).
- **OS Version Fallback Ladder**: Uses opaque `theme.color.surfaceOverlay` with a border when `accessibilityReduceTransparency == true` or `.solid` is active; uses native `.glassEffect(...)` on iOS 26.0+ / macOS 26.0+ (`#if compiler(>=6.2)` + `#available(iOS 26.0, macOS 26.0, *)`); and falls back to `.ultraThinMaterial` + `theme.color.border` on iOS 17-25 / macOS 14-25 or `.material`.

### Key Apple Native APIs

- `HanaGlassContainer`: Groups sibling glass elements into `GlassEffectContainer` on iOS/macOS 26+ and passes them through unchanged on earlier OS versions.
- `.hanaChromeSurface(in:role:tint:interactive:)`: Shared modifier applying `HanaGlassPolicy` to any `InsettableShape`.
- `.hanaBottomSheet(...)` and `.hanaActionSheet(..., style: .nativeConfirmationDialog)`: Wrap `HBottomSheet` and system confirmation dialogs (`.confirmationDialog`) with consistent tokens.
- `NavigationSplitView` + `TabView`: `HAppShell` switches between native split navigation and a bottom tab bar based on available width.
- `HanaStrings`: Provides built-in Korean/English strings matching `Locale.current` (`HanaStrings.forLocale`) via `@Environment(\.hanaStrings)`.
- **Control Density & UIKit/AppKit Isolation**: `HanaControlSize.platformDefault` resolves to `.sm` (32pt) on macOS and `.md` (40pt) on iOS/iPadOS. Platform-specific bridges (colors, haptics, pasteboard, CoreText font registration) are isolated inside `HanaUITokens`.

## Android Compose Native Idioms & Edge-to-Edge

Android Compose (`hana-ui-core`) follows modern Edge-to-Edge Compose idioms rather than mimicking web layouts.

- **`WindowInsets` Ownership (`LocalHanaShellManagesInsets`)**: `HAppShell` sets `LocalHanaShellManagesInsets provides true` at the top level so system bar insets are consumed once. Nested `HPageHeader` and `HTabBar` components read this value to avoid duplicate padding.
- **System Back Navigation (`BackHandler`)**: `HAppShell` drawers, `HSplitView` compact detail screens, and `HPersistentSheet` wire up `androidx.activity.compose.BackHandler` for natural system back gestures.
- **Foldable Posture Hints (`HanaWindowPosture`)**: Passing `Flat`, `Book`, or `Tabletop` posture hints via `LocalHanaWindowPosture` lets `HAppShell` and `HSplitView` split list and detail panes around hinges or folds.
- **Sheet State Model**: Provides `HBottomSheet` wrapping native `ModalBottomSheet`, hoistable `HBottomSheetState` (`rememberHBottomSheetState`), and inline non-modal `HPersistentSheet`.
- **Touch Targets & TalkBack Semantics**: Every interactive control enforces a 48dp minimum touch target (`HanaMinTouchTargetSize = 48.dp`), and tabs, radios, toggles, and swipe rows expose `selectableGroup()`, `selectable()`, `toggleable()`, and `CustomAccessibilityAction` semantics.
- **Dynamic Locale Strings (`LocalHanaStrings`)**: Uses `compositionLocalWithComputedDefaultOf` so built-in Korean/English strings update dynamically on app locale changes without restarting.

## Modular Dependencies & Asset Metadata

### Decoupled Chat & Brand Icons

`HanaUIChat` (Apple) and `hana-ui-chat` (Android) no longer force-depend on the 600-brand icon packages (`HanaUIBrandIcons` / `hana-ui-brand-icons`).

- `HModelSelector` accepts an icon view through its `providerIcon` slot.
- Apps that want brand logos connect them via the umbrella package (`HanaUI`) using `HModelSelector.withBrandIcons(...)` or `HanaBrandModelIcon.view(for:size:)`.
- Apps that only need chat UI without brand logos save binary size and build time by omitting the 600 vector asset bundle.

### Color Brand Icon Counts & License Notices

Because of platform rendering constraints (such as SVG gradients and masks), `HBrandIcon` documents the exact number of bundled color assets per platform.

- **Available Color Variants**: **598 Web** / **597 Apple** / **569 Android** (brands without a color asset automatically fall back to monochrome assets)
- **License Notices**: Each package ships third-party brand logo attribution and license notices (`packages/ui/icons/brand/LICENSES.md`, Apple `HanaUIBrandIcons/Resources/LICENSES.md`, Android `META-INF/HANA_BRAND_ICONS_NOTICE.md`).

## Packages and Modules

| Role | Web (npm) | Android (Gradle, `com.dokdo2013.hana`) | Apple (SwiftPM, iOS 17+ / macOS 14+) |
| --- | --- | --- | --- |
| Tokens, Theme, Fonts | `@dokdo2013/hana-ui` | `hana-ui-tokens` | `HanaUITokens` |
| UI Icons (204 x 3) | `@dokdo2013/hana-ui` | `hana-ui-icons` | `HanaUIIcons` |
| Brand Marks (600) | `@dokdo2013/hana-ui` | `hana-ui-brand-icons` | `HanaUIBrandIcons` |
| Core Components | `@dokdo2013/hana-ui-react` | `hana-ui-core` | `HanaUICore` |
| Chat & Markdown (16) | `@dokdo2013/hana-ui-react` | `hana-ui-chat` | `HanaUIChat` |
| Media (7) | `@dokdo2013/hana-ui-react` | `hana-ui-media` | `HanaUIMedia` |
| Charts & Meter (2) | `@dokdo2013/hana-ui-react` | `hana-ui-charts` | `HanaUICharts` |
| Umbrella / Integration | `@dokdo2013/hana-ui-react` | Pick modules as needed | `HanaUI` (umbrella) |
| Lint & Audit | `@dokdo2013/hana-ui-eslint` | `hana-ui-lint` + `detekt-hana.yml` | `.swiftlint.yml` + `hana-swift-audit` |

## Token Mapping

`pnpm --filter @dokdo2013/hana-ui build` generates all three platform targets simultaneously from `packages/ui/tokens/*.json`.

| Source Path | Web (CSS) | Android (Compose) | Apple (SwiftUI) |
| --- | --- | --- | --- |
| `color.text-primary` | `var(--color-text-primary)` | `HanaTheme.color.textPrimary` | `theme.color.textPrimary` |
| `color.accent` | `var(--color-accent)` | `HanaTheme.color.accent` | `theme.color.accent` |
| `space.6` | `var(--space-6)` | `HanaTheme.space.s6` | `theme.space.s6` |
| `radius.md` | `var(--radius-md)` | `HanaTheme.radius.md` | `theme.radius.md` |
| `shadow.lg` | `var(--shadow-lg)` | `HanaTheme.shadow.lg` | `theme.shadow.lg` |
| `size.control-md` | `var(--size-control-md)` | `HanaTheme.size.controlMd` | `theme.size.controlMd` |
| `duration.base` | `var(--duration-base)` | `HanaTheme.motion.baseMs` | `theme.motion.base` |
| `easing.out` | `var(--easing-out)` | `HanaTheme.motion.easingOut` | `theme.motion.easingOut` |
| `text.body` | `.h-text-body` | `HanaTheme.typography.body` | `theme.typography.body` |
| `breakpoint.medium` | `840px` | `HanaTheme.layout.medium` | `theme.layout.medium` |

Primitive tokens (`HanaPrimitives.*`) are restricted to theme definitions; app code uses semantic tokens only.

## Native Lint Guards Summary

Web (`@dokdo2013/hana-ui-eslint`), Android (`hana-ui-lint` + `detekt-hana.yml`), and Apple (`.swiftlint.yml` + `hana-swift-audit.mjs`) all block design bypasses (raw colors, numeric spacing, raw fonts, and unstyled brand-bypassing controls), while **opening an allowlist for structural OS primitives (`Scaffold`, `ModalBottomSheet`, `NavigationSplitView`, `TabView`, `.glassEffect`, and similar)**. See [Lint rules](./lint-rules.md) for full rules and allowlists.

## Related Docs

- [Adopting in your app](./adoption.md)
- [Lint rules](./lint-rules.md)
- [AI working rules](./AGENTS.md)
- [API conventions](../../ui-react/CONVENTIONS.md)
