# 린트 규칙

`@dokdo2013/hana-ui-eslint`은 앱이 Hana UI 컴포넌트와 시맨틱 토큰만 쓰게 하는 ESLint 9 이상 flat config 플러그인입니다. 규칙 여섯 개와 규칙 세트 두 개(`recommended`, `strict`), 위반 수를 세는 `hana-ui-audit` CLI가 들어 있습니다.

## 규칙 목록

| 규칙 | recommended | strict | 막는 것 |
| --- | --- | --- | --- |
| `@hana/no-foreign-ui` | error | error | 다른 UI 라이브러리, Base UI 직접 사용, shadcn 복사본, 아이콘 라이브러리 import |
| `@hana/no-raw-element` | error | error | `button`, `input`, `select`, `textarea`, `dialog`, `table` 같은 네이티브 요소 (strict는 `a`, `label`, `fieldset`도) |
| `@hana/no-hardcoded-color` | error | error | `style`, `className`의 hex, `rgb()`, `hsl()`, `oklch()`, Tailwind 임의 색 `[#...]` (strict는 `bg-red-500` 같은 기본 팔레트도) |
| `@hana/no-inline-style-tokens` | warn | error | `style`의 px 간격(`padding: 12`), Tailwind 임의 간격 `p-[13px]` |
| `@hana/prefer-hana-icon` | warn | error | 네이티브 `<svg>`, `.svg` 이미지 아이콘 |
| `@hana/require-disable-reason` | error | error (모든 규칙) | 사유 없는 `eslint-disable` 주석 |

모든 메시지는 `→ 대체 컴포넌트`로 끝납니다. `hana-ui-audit`은 이 부분을 모아 파일별 제안으로 보여 줍니다.

## no-foreign-ui

앱에서 직접 쓰지 않는 라이브러리 import를 막습니다. `import`, `export ... from`, `import()`, `require()`를 모두 봅니다. 타입만 가져오는 `import type`은 기본으로 허용합니다.

| 막는 경로 | 대체 |
| --- | --- |
| `@mui/*`, `antd`, `@ant-design/*`, `@chakra-ui/*`, `@mantine/*`, `@heroui/*`, `react-bootstrap` 등 | @dokdo2013/hana-ui-react 컴포넌트 |
| `@radix-ui/*`, `@headlessui/*`, `@ark-ui/*`, `react-aria-components` | @dokdo2013/hana-ui-react 컴포넌트 |
| `@base-ui/react` | @dokdo2013/hana-ui-react 컴포넌트 (Base UI는 Hana UI 안에서만 씁니다) |
| `@/components/ui/*`, `../components/ui/*` (shadcn 복사본) | @dokdo2013/hana-ui-react 컴포넌트 |
| `lucide-react`, `@phosphor-icons/*`, `react-icons`, `@heroicons/*`, `@tabler/icons-react`, `@fortawesome/*` | Icon |
| `sonner`, `react-hot-toast`, `react-toastify` | Toast |
| `vaul` | BottomSheet |
| `cmdk` | Menu |
| `react-select` | Select |

옵션:

```js
'@hana/no-foreign-ui': ['error', {
  allow: ['@tosspayments/*'],                                 // 허용할 경로(* 가능, "/정규식/" 가능)
  extra: [{ pattern: 'old-design-kit', replacement: 'Card' }], // 더 막을 경로와 대체 컴포넌트
  allowTypeImports: true,                                     // import type 허용(기본 true)
}]
```

## no-raw-element

네이티브 HTML 요소 대신 컴포넌트를 쓰게 합니다. `input`은 `type`에 따라 대체 컴포넌트를 다르게 알립니다.

| 요소 | 대체 |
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

컴포넌트의 `render` 슬롯에 넘기는 요소는 막지 않습니다. `<Button render={<a href="/kb" />}>`는 맞는 사용입니다. `input type="hidden"`과 `type="file"`도 기본으로 허용합니다.

```js
'@hana/no-raw-element': ['error', {
  allow: ['table'],                       // 이 요소는 검사하지 않음
  elements: { img: 'Avatar', table: false }, // 대체 이름을 더하거나(false면 끔) 바꿈
  allowInputTypes: ['hidden', 'file'],
  allowInRender: true,
}]
```

## no-hardcoded-color

`style` 객체와 `className` 문자열, `cx`, `clsx`, `cn`, `classNames`, `twMerge`, `cva`, `tv` 호출 안의 색 값을 막습니다. `var(--color-*)`와 `color-mix(...)` 안의 토큰, `currentColor`, `transparent`는 허용합니다. `var(--x, #fff)`처럼 대체값으로 넣은 색은 막습니다.

```tsx
// 안 됨
<div style={{ color: '#333', boxShadow: '0 1px 2px rgba(0,0,0,.2)' }} className="bg-[#fafafa]" />
// 됨
<div style={{ color: 'var(--color-text-secondary)' }} />
```

옵션: `allow`(허용할 값), `styleAttributes`(기본 `['style']`), `classAttributes`(기본 `['className', 'class']`), `classFunctions`, `tailwindPalette`(기본 false, strict는 true), `namedColors`(색 속성의 `white`, `red` 같은 이름, 기본 true).

## no-inline-style-tokens

`style`의 간격 속성(`margin*`, `padding*`, `gap`, `rowGap`, `columnGap`, `inset*`, `top`, `right`, `bottom`, `left`)에 숫자나 px, rem을 박으면 알립니다. 크기(`width`, `height`)와 폰트 크기는 보지 않습니다. `0`과 `1px`(헤어라인)은 기본 허용입니다.

```tsx
// 안 됨
<div style={{ padding: 12, gap: '8px' }} className="mt-[10px]" />
// 됨
<div style={{ padding: 'var(--space-3)', gap: 'var(--space-2)' }} />
```

옵션: `allow`(허용 값, 기본 `[0, '0', '0px', 1, '1px']`), `properties`(더 볼 속성), `tailwind`(Tailwind 임의 간격 검사, 기본 true).

## prefer-hana-icon

네이티브 `<svg>`와 `.svg` 파일을 `<img>`로 쓰는 아이콘을 `Icon`으로 바꾸게 합니다. 브랜드 로고도 `Icon`의 로고 변형으로 씁니다. 차트나 일러스트처럼 아이콘이 아닌 svg는 그 줄만 사유를 적고 끕니다.

옵션: `svg`(기본 true), `img`(기본 true), `allowAriaHidden`(장식용 `aria-hidden="true"` svg 허용, 기본 false).

## require-disable-reason

Hana 규칙을 끄는 `eslint-disable`, `eslint-disable-line`, `eslint-disable-next-line` 주석에 `-- 사유`를 요구합니다. 규칙 이름 없는 `eslint-disable-next-line`도 Hana 규칙을 끄므로 잡습니다.

```tsx
// 안 됨
// eslint-disable-next-line @hana/no-raw-element
// 됨
// eslint-disable-next-line @hana/no-raw-element -- 결제 PG 위젯이 네이티브 input을 요구함
```

옵션: `scope`(`hana` 기본, `all`이면 모든 규칙의 disable에 사유 요구, strict는 `all`), `prefixes`(기본 `['@hana/']`), `minLength`(사유 최소 문자 수, 기본 4).

파일 전체를 끄는 `/* eslint-disable */`(규칙 이름 없음)는 그 아래의 모든 보고를 끄므로 이 규칙도 꺼집니다. 파일 전체를 끄는 주석은 리뷰에서 막고, ESLint 설정에 `linterOptions: { reportUnusedDisableDirectives: 'error' }`를 두어 쓸모없어진 예외 주석을 지우게 합니다. `hana-ui-audit`의 `suppressed` 수로 예외가 늘어나는지 봅니다.

## hana-ui-audit

```bash
pnpm hana-ui-audit src              # 파일별 위반 수와 대체 컴포넌트
pnpm hana-ui-audit src --json       # CI용 JSON
pnpm hana-ui-audit src --max 300    # 예산을 넘으면 exit 1
pnpm hana-ui-audit src --baseline .hana-ui-audit.json   # 늘면 exit 1
```

JSON 형식:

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
      "suggestions": ["Button, IconButton", "Checkbox, Switch", "@dokdo2013/hana-ui-react의 Icon"],
      "messages": [{ "rule": "@hana/no-raw-element", "line": 9, "column": 7, "message": "..." }]
    }
  ]
}
```

## 네이티브 린트 규칙 (Android · Apple)

웹 `@dokdo2013/hana-ui-eslint`과 동일한 원칙을 Android와 Apple 앱에도 강제합니다. 단, 4-Tier 플랫폼 다양성 원칙에 따라 **OS 구조적 네이티브 프리미티브는 허용 목록(Allowlist)으로 열어 두고**, 브랜드 디자인을 우회하는 원시 컨트롤과 하드코딩된 색상·간격·폰트만 차단합니다.

### Android (`hana-ui-lint` · `detekt-hana.yml`)

| 규칙 ID | 심각도 | 막는 것 | 대체 |
| --- | --- | --- | --- |
| `HanaHardcodedColor` | error | `Color(0x...)`, `Color(r, g, b)` 직접 생성 | `HanaTheme.color.*` |
| `HanaHardcodedSpacing` | error | `padding(16.dp)`, `spacedBy(8.dp)` 숫자 리터럴 | `HanaTheme.space.*` |
| `HanaHardcodedFontSize` | error | `fontSize = 14.sp` 직접 지정 | `HanaTheme.typography.*`, `HText` |
| `HanaRawMaterial` | error | `androidx.compose.material3.*` 와일드카드, `Button`/`TextField`/`Card` 등 브랜드 우회 import, `material.icons.*` | `com.dokdo2013.hana.ui.*` |

`HanaRawMaterialDetector`와 `packages/ui-compose/lint/config/detekt-hana.yml`이 허용하는 구조적 Material3 프리미티브:

- **구조 · 시트 · 앱 바**: `Scaffold`, `ModalBottomSheet` (`SheetState`, `SheetValue`, `rememberModalBottomSheetState`), `TopAppBar`, `LargeTopAppBar`, `MediumTopAppBar`, `TopAppBarDefaults`, `TopAppBarScrollBehavior`, `NavigationSuiteScaffold`, `ModalNavigationDrawer`, `DismissibleNavigationDrawer`, `PermanentNavigationDrawer`, `DrawerState`, `DrawerValue`, `rememberDrawerState`
- **제스처 · 피커 · 슬라이더**: `SwipeToDismissBox` (`SwipeToDismissBoxValue`, `rememberSwipeToDismissBoxState`), `DatePicker`, `DatePickerDialog`, `DatePickerState`, `rememberDatePickerState`, `TimePicker`, `TimePickerState`, `rememberTimePickerState`, `Slider`, `RangeSlider`
- **서브패키지 · 창 크기**: `androidx.compose.material3.pulltorefresh.*`, `androidx.compose.material3.adaptive.*`, `androidx.compose.material3.windowsizeclass.*`, `WindowWidthSizeClass`, `ExperimentalMaterial3Api`

### Apple (`.swiftlint.yml` · `hana-swift-audit`)

| 규칙 ID | 심각도 | 막는 것 | 대체 |
| --- | --- | --- | --- |
| `@hana-swift/no-raw-color` (`hana_no_raw_color`) | error | `Color(red:/hue:/hex:/hanaRGB:)`, `UIColor(...)`, `NSColor(...)`, `#colorLiteral` | `theme.color.*` |
| `@hana-swift/no-system-color` (`hana_no_system_color`) | error | `.foregroundStyle(.red)` 등 시스템 기본 색 직접 사용 | `theme.color.*` |
| `@hana-swift/no-raw-font` (`hana_no_raw_font`) | warning | `.font(.system(size: ...))` 직접 지정 | `HText`, `.hanaText(theme.typography.*)` |
| `@hana-swift/no-raw-spacing` (`hana_no_raw_spacing`) | warning | `.padding(16)`, `spacing: 12` 숫자 리터럴 | `theme.space.*` |
| `@hana-swift/no-system-controls` (`hana_no_system_controls`) | warning | `Toggle(`, `Stepper(`, `ProgressView(`, `TextEditor(` | `HSwitch`, `HNumberField`, `HProgress`, `HSpinner`, `HTextarea` |
| `@hana-swift/prefer-hana-icon` (`hana_prefer_hana_icon`) | warning | `Image(systemName:)` | `HIcon(.name)` |

`hana-swift-audit.mjs`와 `packages/ui-apple/Lint/.swiftlint.yml`이 허용하는 네이티브 Apple 프리미티브:

- **구조 · 내비게이션**: `NavigationSplitView`, `TabView`, `Table`
- **시스템 피커 · 공유**: `Picker`, `DatePicker`, `Slider`, `ShareLink`, `PhotosPicker`
- **재질 · Liquid Glass**: `.glassEffect(...)` (iOS/macOS 26+), `.ultraThinMaterial` (이전 OS 및 `.material` 폴백)

```bash
node packages/ui-apple/Lint/hana-swift-audit.mjs Sources --baseline .hana-swift-audit.json
```

## 관련 문서

- [앱에 적용하기](./adoption.md)
- [멀티 플랫폼](./multi-platform.md)
- [AI 작업 규칙](./AGENTS.md)
