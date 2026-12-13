<!-- translated-from: packages/ui-react/CONVENTIONS.md sha1:c7e2f5b90185 -->
# @dokdo2013/hana-ui-react API conventions

Every component follows these. They prevent the biggest problem found when auditing real apps: components you can't drive from outside.

## 1. Accept both controlled and uncontrolled
- Value: `value` / `defaultValue` / `onValueChange(value, details?)`
- Open: `open` / `defaultOpen` / `onOpenChange(open, details?)`
- Pressed: `pressed` / `defaultPressed` / `onPressedChange`
- Expanded: `open` (Collapsible). Use `open` instead of `expanded` everywhere
- When you wrap a Base UI component, pass Base UI's props of the same name straight through. For components you build yourself, use `useControllableState` (`src/internal.tsx`).

## 2. Usable without a trigger
- Floating components (Dialog, BottomSheet, Drawer, Menu, Popover, ContextMenu) open with `open` alone, with no `trigger` prop. The trigger is optional.
- Make the compound API the default: `Dialog.Root`, `Dialog.Trigger`, `Dialog.Content`, and so on. Provide common shapes separately as presets (`ConfirmDialog`, `ActionSheet`).

## 3. Can render as a link
- Pressable components (Button, IconButton, ListRow, Card, Tabs items, TabBar items, Sidebar items, Menu items, Chip) accept a `render` prop (Base UI `useRender`). Example: `<Button render={<a href="/kb" />}>KB</Button>`, and in Next.js `render={<Link href="/kb" />}`.
- For convenience, passing `href` renders an `<a>`. Pass router links through `render`.

## 4. Slots take ReactNode
- Slots that change, such as beside the title, the right-side action, the leading graphic, and cell content, take `React.ReactNode`, not a string.
- Names: `leading`, `trailing`, `action`(s), `meta`, `title`, `description`. Don't use a different name for the same meaning.

## 5. Long press and right click
- Receive it as `onLongPress`. On the web it fires for both `contextmenu` and a 500ms long press (canceled if the pointer moves more than 10px). Apps (Compose, SwiftUI) give haptic feedback under the same name.

## 6. Reduced motion
- Under `prefers-reduced-motion: reduce`, stop spinning indicators, breathing dots, and shimmering text. The meaning must still come through when stopped (a label or an accessible name).

## 7. Other
- Pass `ref` to the outer DOM element (the React 19 `ref` prop).
- `className` and `style` attach to the outer element. For color and spacing, use only semantic tokens (`--color-*`, `--space-*`). Don't use primitive tokens or hardcoded colors.
- Expose state through `data-*` attributes (`data-state`, `data-variant`, `data-size`, `data-tone`). Style CSS with those attributes.
- The class prefix is `h-`. Each component has one CSS file (`styles/<component>.css`), gathered in `styles.css`.
- Don't add explanatory text on screen. No usage hints like "Press Z to undo", no icon box on every row, and no meta text joined with middle dots (·). Default copy is short verbs and nouns.
- For a new component, if Base UI has a matching primitive, wrap it (dialog, drawer, menu, context-menu, popover, collapsible, number-field, combobox, autocomplete, toggle, toggle-group, scroll-area, tabs, toast, select, slider, and so on).

## 8. Same names as other platforms
- Component names, prop names, and variant, tone, and size values use the same words in Compose (`HButton(variant = HButtonVariant.Outline)`) and SwiftUI (`HButton(.outline)`). Don't create a name that exists only on the web.
