# Hana UI for Apple (SwiftUI + Liquid Glass)

<p>
  <a href="https://github.com/dokdo2013/hana-ui/releases/tag/v0.5.0"><img src="https://img.shields.io/badge/release-v0.5.0-d97706?style=flat-square" alt="Release v0.5.0" /></a>
  <a href="https://ui.hanalabs.kr"><img src="https://img.shields.io/badge/docs-ui.hanalabs.kr-18181b?style=flat-square" alt="Docs" /></a>
  <a href="../../LICENSE"><img src="https://img.shields.io/badge/license-MIT-52525b?style=flat-square" alt="MIT License" /></a>
</p>

Pure SwiftUI multiplatform implementation of [Hana UI](https://ui.hanalabs.kr) (`0.5.0`) supporting **iOS 17+**, **iPadOS 17+**, and **macOS 14+** (not Mac Catalyst). Features native Apple Liquid Glass on iOS/macOS 26+, automatic `.ultraThinMaterial` and Reduce Transparency fallbacks, bundled CoreText variable fonts, and native macOS window/menu/inspector primitives.

## SwiftPM Products (8 Products)

| Product | Purpose |
| --- | --- |
| `HanaUI` | Umbrella module re-exporting all 7 sub-modules plus `HModelSelector.withBrandIcons(...)` and `HanaBrandModelIcon` |
| `HanaUITokens` | `HanaTheme`, `HanaThemeProvider`, `.hanaTheme(...)`, `HanaSurfaceStyle`, `.hanaChromeSurface`, `HanaGlassContainer`, `HanaFonts` |
| `HanaUIIcons` | 204 Phosphor-derived UI icons in 3 weights (`regular`, `bold`, `fill`) |
| `HanaUIBrandIcons` | 600 brand marks (597 color variants + monochrome fallback) |
| `HanaUICore` | Core primitives, mobile sheets/actions, and macOS-native components |
| `HanaUIChat` | `HConversation`, `HMessage`, `HPromptInput`, `HModelSelector`, `HReasoning`, `HToolSteps`, `HMarkdown`, `HCodeBlock` |
| `HanaUIMedia` | `HMediaCard`, `HMediaGrid`, `HMediaThumbnail` |
| `HanaUICharts` | `HBarChart`, `HLineChart`, `HMeter` |

## Installation (`0.5.0`)

Add `hana-ui` in `Package.swift` and choose either the `HanaUI` umbrella or granular products:

```swift
dependencies: [
    .package(url: "https://github.com/dokdo2013/hana-ui.git", from: "0.5.0"),
],
targets: [
    .target(
        name: "MyApp",
        dependencies: [
            .product(name: "HanaUI", package: "hana-ui"),
            // Or pick only what you need:
            // .product(name: "HanaUICore", package: "hana-ui"),
            // .product(name: "HanaUIChat", package: "hana-ui"),
        ]
    ),
]
```

## Root Setup & `HanaFonts.registerIfNeeded()`

Wrap your root scene in `HanaThemeProvider` (or apply `.hanaTheme(...)` to a scoped view). `HanaThemeProvider` automatically calls `HanaFonts.registerIfNeeded()` to register bundled Geist, Geist Mono, and Pretendard Variable fonts via CoreText:

```swift
import SwiftUI
import HanaUI

@main
struct MyApp: App {
    @State private var toastManager = HToastManager()

    var body: some Scene {
        WindowGroup {
            HanaThemeProvider(appearance: .system) {
                ContentView()
                    .hanaToastHost(toastManager)
            }
        }
    }
}
```

## Decoupled `HanaUIChat` vs `HanaUI` Umbrella

`HanaUIChat` has **no** dependency on `HanaUIBrandIcons`. `HModelSelector` exposes a `providerIcon` closure so chat-only apps stay lightweight without bundling 600 brand assets. When using the `HanaUI` umbrella, use `HModelSelector.withBrandIcons(...)` to wire `HanaBrandModelIcon.view(for:size:)` automatically:

```swift
HModelSelector.withBrandIcons(
    models: models,
    selectedModelId: $selectedModelId
)
```

## Apple Liquid Glass & Native Surfaces

`HanaSurfaceStyle` (`.adaptive`, `.liquidGlass`, `.material`, `.solid`) and `.hanaChromeSurface(in:role:tint:interactive:)` balance native OS glass with legible content hierarchy:

- **iOS 26.0+ / macOS 26.0+**: Uses native `.glassEffect(...)` for `.bar`, `.floating`, and `.overlay` chrome roles, and groups sibling glass elements inside `HanaGlassContainer` (`GlassEffectContainer`).
- **Content Cards First**: In `.adaptive` mode, `role == .card` stays `.solid` (`theme.color.surfaceOverlay` / `surface`) so text and data remain crisp.
- **Fallbacks**: Automatically falls back to `.ultraThinMaterial` on iOS 17-25 / macOS 14-25, and to opaque `theme.color.surfaceOverlay` when `accessibilityReduceTransparency` is enabled.

## macOS-Native Components

- `HWindowToolbar` (`.hanaWindowToolbar`): Unified window titlebar, subtitle, and SwiftUI toolbar chrome.
- `HInspector` (`.hanaInspector`): Native trailing inspector column via `.inspector(isPresented:)`.
- `HanaMenuCommands` & `HCommandRegistry` (`.hanaCommandRegistry`): Connects macOS Menu Bar `Commands` and `HCommandPalette` through a single `@FocusedValue` registry.
- `HNativeTable`: Multi-column sortable and selectable SwiftUI `Table` wrapper for macOS and iPadOS.
