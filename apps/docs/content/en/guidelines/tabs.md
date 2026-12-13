<!-- translated-from: packages/ui/guidelines/tabs.md sha1:ed682242eeb4 -->
# Tabs: choosing underline or pill

These are decision rules, written so AI and people reach the same answer. Read from the top and follow the first line that matches.

## 1. Is a tab the right component?
- You move between the app's top-level destinations (Chat, Today, Home, All) → not tabs. Use `TabBar` on phones and `Sidebar` on wide screens.
- You pick a single value (a setting, a period, a sort order, light/dark, day/week/month) → not tabs. Use `SegmentedControl`.
- You turn several on together, tap again to turn off, or filter in a way that wraps to new lines → not tabs. Use a `Chip` group (ToggleGroup).
- You collapse and expand one block → not tabs. Use `Collapsible`.
- You switch between two or more sections or views at the same level, one at a time → tabs. Go to 2 below.

## 2. Underline or pill?
- It switches the content area of the whole screen (page), at the very top just below the title → `underline`.
- Each tab has its own address (link tabs, `href` or `render`, the address changes) → `underline`.
- There are more than 5 tabs, or the names are long enough to overflow horizontally → `underline`.
- It sits inside a card, a sheet (BottomSheet or Dialog), a toolbar, or a side panel → `pill`.
- It only changes the view of the one list right below it (recordings, clips, trash; all, unread) → `pill`.
- It goes in a narrow spot such as the right side of a card header (`Card action`) → `pill` + `size="sm"`.
- If none of the above fits → `underline`.

## 3. Using them together
- If a screen has two layers of tabs, the outer one is `underline` and the inner one is `pill`. Never the reverse.
- Don't put `underline` and `pill` side by side at the same level.
- Don't put `pill` tabs and a `SegmentedControl` in the same row (they look alike and cause confusion).

## 4. Shape
- If the content differs per tab, add `Tabs.Panel` (the simple form uses `content`).
- If you only filter the same list, use the list alone with no panels (leave `content` empty), and change the list below directly with `value` and `onValueChange`.
- If the address changes, control `value` with the current address and draw tabs with `render={<Link href />}` (router) or `href`.
- Pass counts with `count`. Don't append them to the name in parentheses (not `Chat (12)`).
- Use `leading` for an icon only when it's truly needed. Don't put an icon on every tab by default.
- Tab names are one or two short nouns. Don't write descriptive sentences.

## 5. The line with SegmentedControl
- What you pick is "what to look at next" → Tabs.
- What you pick is a "value" (it is saved or used in a calculation) → SegmentedControl.
- The segments must fill the width at equal sizes (`block`) → SegmentedControl.
- It carries counts and sits above a list → Tabs `pill`.
