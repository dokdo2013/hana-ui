<!-- translated-from: packages/ui/guidelines/layout.md sha1:342258efbe22 -->
# Width and layout

Rules for page content width, side panel width, sidebar width and the widths where layouts change. Pick a step by screen type instead of picking a number, and every product starts its content on the same line.

## 1. Content width: pick by screen type

Read from the top and follow the first line that matches.

- Maps, tables, code or log workbenches, screens with two or more panes side by side → `full` (no limit)
- Card grids, metric dashboards, overviews split into two or more columns → `wide` 1120
- Lists, documents, chat, settings, forms, panels stacked in one column → `narrow` 720
- A small standalone form such as a sign-in card → panel `md` 420 (section 2)

| Step | Token | Value | Screens |
| --- | --- | --- | --- |
| `narrow` | `--container-narrow` | 720 | Lists, documents, chat, settings, forms |
| `wide` | `--container-wide` | 1120 | Dashboards, card grids |
| `full` | none | no limit | Maps, tables, workspaces |

- Widths include the side gutters (border-box). On wide screens the text width of `narrow` is 720 - 24 × 2 = 672.
- Do not create values between steps (680, 760, 1040, 1240 and so on). Take the nearer step.
- Screens of the same kind in one product use the same step, so the width does not change when you move from a list to its detail.

## 2. Side panel and sheet width

| Step | Token | Value | Use |
| --- | --- | --- | --- |
| `sm` | `--panel-sm` | 360 | Filters, inspectors, info panel over a map |
| `md` | `--panel-md` | 420 | Detail panel, sign-in card |

Do not size panels as a share of the screen (such as 29%). On narrow screens use BottomSheet or Drawer instead of a panel.

## 3. Sidebar width

- The expanded sidebar is `--sidebar-width` 240, one value for every product. Do not change it to 232 or 260.
- The icon-only rail is `--sidebar-rail-width` 64.

## 4. Side gutters

- Below 840 (medium) the gutter is `--page-gutter-compact` 16; from 840 up it is `--page-gutter` 24.
- AppShell content and Container already follow this rule. Do not add side padding per screen.
- Vertical padding is 16 on top (`--space-6`) and 32 at the bottom (`--space-9`).

## 5. Widths where layouts change

- Use only three width conditions: 600 (compact), 840 (medium) and 1200 (expanded).
- For `max-width` conditions use the value just below the boundary (`599.98px`, `839.98px`, `1199.98px`).
- `@media` and `@container` cannot read CSS variables, so write the number, but only one of these three.
- The width where the sidebar becomes fixed is one of these three too (AppShell `sidebarBreakpoint`).

## 6. Components

| Situation | Use |
| --- | --- |
| A screen inside AppShell | `AppShell maxWidth="narrow" \| "wide" \| "full"` |
| A custom shell, a band inside a page, outside AppShell | `Container size="narrow" \| "wide" \| "full"` |
| Android | `HContainer(size = HContainerSize.Narrow)` |
| iOS and macOS | `HContainer(size: .narrow)` |

`Container` `inset` is `page` (side and vertical padding, default), `inline` (side only) or `none`. Inside AppShell content, which already has padding, use `inset="none"`.

## 7. Check

`hana-ui-check-layout`, shipped in `@dokdo2013/hana-ui`, checks CSS.

```bash
pnpm exec hana-ui-check-layout src            # exit 1 on violations
pnpm exec hana-ui-check-layout --warn src     # while migrating, only count
```

- A `max-width` or `max-inline-size` of 480 or more that is not a `--container-*` value fails. Values below 480 count as component sizes and are not checked.
- A px width condition in `@media` or `@container` other than 600, 840 or 1200 (or just below) fails.
- A sidebar width other than 240 or 64 fails.
- For a necessary exception, write `hana-layout-ignore: reason` in a comment on the same or previous line. Use it only for a component's own size, such as a message bubble or a dialog. Never for page content width.
