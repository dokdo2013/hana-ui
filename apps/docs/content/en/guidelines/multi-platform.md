<!-- translated-from: packages/ui/guidelines/multi-platform.md sha1:4870b5af90a0 -->
# Multi-Platform

Hana UI ships **Web (React)**, **Android (Jetpack Compose)**, and **Apple (iOS 17+, iPadOS 17+, macOS 14+ SwiftUI)** as first-class platforms in a single monorepo (`dokdo2013/hana-ui`). One DTCG 2025.10 token source and one 84-component contract (`packages/ui/specs/components.json`) drive native implementations on every platform.

## Principles

- **Single Token Source**: `packages/ui/tokens/*.json` compiles simultaneously to Web CSS (`css/tokens.css`), Android Kotlin (`packages/ui-compose/tokens`), and Apple Swift (`packages/ui-apple/Sources/HanaUITokens`), with CI drift checks.
- **Shared Vocabulary, Native UI**: Component names, prop/parameter names, variants, tones, sizes, and slots match across all three platforms (`packages/ui-react/CONVENTIONS.md` section 8). Every component is built natively with React + Base UI, Jetpack Compose Foundation, and native multiplatform SwiftUI.
- **Respect Platform Idioms**: Navigation chrome (`HAppShell`), overlays (`HBottomSheet` on mobile vs adaptive sheet/popover on macOS), interaction feedback (touch haptics vs macOS hover and focus rings), and text scaling (`sp` / Dynamic Type `@ScaledMetric`) follow each OS natively.
- **Uniform Lint Guards**: Web (`@dokdo2013/hana-ui-eslint`), Android (`hana-ui-lint` + detekt), and Apple (`SwiftLint` + `hana-swift-audit`) all block raw platform controls and hardcoded values in CI.

## Packages and Modules

| Role | Web (npm) | Android (Gradle, `com.dokdo2013.hana`) | Apple (SwiftPM, iOS 17+ / macOS 14+) |
| --- | --- | --- | --- |
| Tokens, Theme, Fonts | `@dokdo2013/hana-ui` | `hana-ui-tokens` | `HanaUITokens` |
| UI Icons (204 x 3) | `@dokdo2013/hana-ui` | `hana-ui-icons` | `HanaUIIcons` |
| Brand Marks (600) | `@dokdo2013/hana-ui` | `hana-ui-brand-icons` | `HanaUIBrandIcons` |
| Core Components (57) | `@dokdo2013/hana-ui-react` | `hana-ui-core` | `HanaUICore` |
| Chat & Markdown (16) | `@dokdo2013/hana-ui-react` | `hana-ui-chat` | `HanaUIChat` |
| Media (7) | `@dokdo2013/hana-ui-react` | `hana-ui-media` | `HanaUIMedia` |
| Charts & Meter (2) | `@dokdo2013/hana-ui-react` | `hana-ui-charts` | `HanaUICharts` |
| Umbrella | `@dokdo2013/hana-ui-react` | Pick modules as needed | `HanaUI` |
| Lint & Audit | `@dokdo2013/hana-ui-eslint` | `hana-ui-lint` + `detekt-hana.yml` | `.swiftlint.yml` + `hana-swift-audit` |

Splitting UI icons (204) from brand marks (600) keeps APK size and Xcode `actool` build times lean for apps that do not need brand logos.

## Token Mapping

`pnpm --filter @dokdo2013/hana-ui build` generates all three targets from `packages/ui/tokens/*.json`.

| Source Path | Web (CSS) | Android (Compose) | Apple (SwiftUI) |
| --- | --- | --- | --- |
| `color.text-primary` | `var(--color-text-primary)` | `HanaTheme.color.textPrimary` | `theme.color.textPrimary` |
| `color.accent` | `var(--color-accent)` | `HanaTheme.color.accent` | `theme.color.accent` |
| `space.6` | `var(--space-6)` | `HanaTheme.space.s6` | `HanaTheme.space.s6` |
| `radius.md` | `var(--radius-md)` | `HanaTheme.radius.md` | `HanaTheme.radius.md` |
| `shadow.lg` | `var(--shadow-lg)` | `HanaTheme.shadow.lg` | `theme.shadow.lg` |
| `size.control-md` | `var(--size-control-md)` | `HanaTheme.size.controlMd` | `HanaTheme.size.controlMd` |
| `duration.base` | `var(--duration-base)` | `HanaTheme.motion.baseMs` | `HanaTheme.motion.base` |
| `easing.out` | `var(--easing-out)` | `HanaTheme.motion.easingOut` | `HanaTheme.motion.easingOut` |
| `text.body` | `.h-text-body` | `HanaTheme.typography.body` | `HanaTheme.typography.body` |
| `breakpoint.medium` | `840px` | `HanaTheme.layout.medium` | `HanaTheme.layout.medium` |

Use semantic tokens only in app code (`HanaPrimitives.*` is restricted to theme definitions). Both Android (`HanaTheme`) and Apple (`HanaThemeProvider` + `@Environment(\.hanaTheme)`) support scoped sub-tree themes and automatic contrast custom accents (`HanaAccent`).

## Fonts and Typography

- **Web**: Variable WOFF2 for `Geist`, `Geist Mono`, and `Pretendard`.
- **Android**: Bundled variable TTFs (`pretendard_variable.ttf`, `geist_variable.ttf`, `geist_mono_variable.ttf`) in `hana-ui-tokens`, exposed as `HanaFonts.sans` and `HanaFonts.mono`.
- **Apple**: Identical variable TTFs bundled in `HanaUITokens` (`Bundle.module`) and registered automatically via `HanaFonts.register()`. CoreText `kCTFontCascadeListAttribute` cascades `Geist -> Pretendard Variable` to match Web's Latin/Hangul pairing. iOS scales with Dynamic Type (`@ScaledMetric`); macOS preserves exact point sizes.

## Apple Multiplatform (iOS, iPadOS, macOS)

The Apple package targets **native multiplatform SwiftUI (`platforms: [.iOS(.v17), .macOS(.v14)]`)**, not Mac Catalyst.

- **Control Density Default**: `HanaControlSize.platformDefault` resolves to `.sm` (32pt) on macOS and `.md` (40pt) on iOS/iPadOS. Explicit `size` arguments always win.
- **Input & Feedback**: macOS ships hover states (`stateHover`), keyboard focus rings (`focusRing`), `HKbd` shortcut hints, and `NavigationSplitView`-backed `HAppShell`. iOS ships 44pt minimum touch targets, `scalePressed` (0.97), haptics (`HanaHaptics`), and bottom `HTabBar`.
- **Platform Isolation**: UIKit/AppKit differences (dynamic color, haptics, pasteboard, CoreText font loading) are isolated inside `HanaUITokens`, keeping all components clean across iOS and macOS.

## Component Naming and Mapping

Prefix web component names with `H` in Compose and SwiftUI. Enum cases keep identical words.

```kotlin
// Android (Compose)
HButton(
    onClick = ::save,
    variant = HButtonVariant.Outline,
    size = HanaControlSize.Md,
) {
    HText("Save")
}
```

```swift
// Apple (iOS & macOS SwiftUI)
HButton("Save", variant: .outline, size: .md, action: save)
```

| Web | Compose & SwiftUI | Replaces in Compose | Replaces in SwiftUI |
| --- | --- | --- | --- |
| Button | HButton | `Button`, `OutlinedButton`, `TextButton` | default `Button` |
| IconButton | HIconButton | `IconButton` | |
| TextField / Textarea | HTextField / HTextarea | `TextField`, `OutlinedTextField` | `TextField`, `TextEditor` |
| NumberField / SearchField | HNumberField / HSearchField | `SearchBar` | `Stepper`, `.searchable` |
| Select / Combobox | HSelect / HCombobox | `ExposedDropdownMenuBox` | `Picker` |
| Checkbox / Switch / RadioGroup | HCheckbox / HSwitch / HRadioGroup | `Checkbox`, `Switch`, `RadioButton` | `Toggle`, `Picker` |
| Slider / SegmentedControl | HSlider / HSegmentedControl | `Slider`, `SegmentedButton` | `Slider`, `Picker(.segmented)` |
| Tabs / TabBar / Sidebar / AppShell | HTabs / HTabBar / HSidebar / HAppShell | `TabRow`, `NavigationBar` | `TabView`, `NavigationSplitView` |
| Dialog / BottomSheet / Drawer | HDialog / HBottomSheet / HDrawer | `AlertDialog`, `ModalBottomSheet` | `.alert`, `.sheet` |
| Menu / ContextMenu / Popover | HMenu / HContextMenu / HPopover | `DropdownMenu`, `Popup` | `Menu`, `.popover` |
| Toast / Banner | HToast / HBanner | `Snackbar` | |
| Card / ListRow / Divider | HCard / HListRow / HDivider | `Card`, `ListItem`, `HorizontalDivider` | `List`, `Divider` |
| Avatar / Badge / Tag / StatusDot | HAvatar / HBadge / HTag / HStatusDot | `Badge`, `AssistChip` | `.badge` |
| Progress / Spinner / Skeleton | HProgress / HSpinner / HSkeleton | `LinearProgressIndicator`, `CircularProgressIndicator` | `ProgressView`, `.redacted` |
| EmptyState / PageHeader | HEmptyState / HPageHeader | `TopAppBar` | `ContentUnavailableView`, `.navigationTitle` |
| Conversation / Message / PromptInput / Markdown | HConversation / HMessage / HPromptInput / HMarkdown | | |
| MediaThumbnail / MediaCard / Lightbox | HMediaThumbnail / HMediaCard / HLightbox | | |
| BarChart / LineChart / Meter | HBarChart / HLineChart / HMeter | | |
| Icon / BrandIcon | HIcon / HBrandIcon | `Icons.*` | `Image(systemName:)` |

## Native Lint Guards

### Android (`hana-ui-lint` + `detekt-hana.yml`)

`hana-ui-core` bundles custom Android Lint checks via `lintPublish(project(":lint"))`:

- `HanaHardcodedColor`: blocks raw `Color(0x...)` literals in app code
- `HanaHardcodedSpacing`: blocks raw `padding(16.dp)` and `spacedBy(8.dp)` literals
- `HanaHardcodedFontSize`: blocks raw `fontSize = 14.sp`
- `HanaRawMaterial`: blocks direct `androidx.compose.material3.*` imports
- Pair with `packages/ui-compose/lint/config/detekt-hana.yml` for detekt baseline enforcement in CI.

### Apple (`.swiftlint.yml` + `hana-swift-audit`)

- `packages/ui-apple/Lint/.swiftlint.yml`: blocks raw `Color(red:/hex:)`, system colors (`.red`, `.blue`), raw `.font(.system(size:))`, numeric `.padding(16)`, and raw SwiftUI controls (`Toggle`, `Picker`, `Slider`, `Stepper`, `ProgressView`, `TextEditor`).
- `packages/ui-apple/Lint/hana-swift-audit.mjs`: baseline-capable CLI (`--baseline`, `--write`, `--max`, `--json`) mirroring Web's `hana-ui-audit`.

## Related

- [Adoption](./adoption.md)
- [Lint Rules](./lint-rules.md)
- [AI Coding Rules](./AGENTS.md)
- [API Conventions](../../ui-react/CONVENTIONS.md)
