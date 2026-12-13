<!-- translated-from: packages/ui/guidelines/tag.md sha1:8590619ec2cf -->
# When to use Tag

This decides which component to use for a short marker on screen and, if it's a Tag, how to pick tone, variant, and size. Read from the top and follow the first line that matches. Web (`Tag`), Compose (`HTag`), and SwiftUI (`HTag`) use the same names and values.

## 1. Choosing the component

- If pressing it changes something (turning a filter on and off, removing, an action) → `Chip`. A Tag can't be pressed.
- If it reports an amount to handle as a number (3 unread, 128 pending) or reports only "new" without a number → `Badge` (if it overlaps an icon or avatar, use `Badge` children or `IconButton badge`).
- If it's a live progress state (agent running, waiting, done, failed, stopped; connected or disconnected, small at the start of a row) → `StatusDot` + text. Don't use a Tag for a state that moves.
- If it attaches a named state or category in one or two words (Done, Pending, Failed, Private, KB, Due today) → `Tag`.
- If it's a sentence (a reason, a hint, an explanation) → not a Tag. Use `Text` or `Banner`, or leave it out.

## 2. Choosing a tone (by meaning only, never for decoration)

- If it's finished, connected, or succeeded → `success`.
- If it's waiting, about to expire, or needs attention → `warning`.
- If it failed, disconnected, was rejected, or will be deleted → `danger`.
- If it's in progress or informational (the state is changing but needs no motion) → `info`.
- If it's recommended, new, or chosen by Hana → `accent`.
- If it's off, closed, archived, a default, or a category that needs no meaning color → `neutral` (default).
- If it's a category, not a state (Private, grade S2, Log, Personal) → `violet`. Never use violet for a state such as success, failure, or pending.
- If you want a different tone on different screens for the same meaning → don't. The same word has the same tone everywhere (for example, "Pending" is always warning).

## 3. Choosing a variant (check in this order)

- If it sits on top of a thumbnail, video, or photo → `overlay` (dark glass, `--color-surface-on-media`, in both light and dark). Meaning colors show only as a dot (`dot`); only `danger` (LIVE, REC) and `accent` (NEW) get a solid fill. The caller decides the position.
- Else if it's a state (Done, Pending, Failed) → `subtle` (default).
- Else if it's weaker information than a state, such as a deadline, type, or source, and a subtle Tag is already on the same row → `outline`.
- Else → `subtle`.

## 4. Size and leading marker

- If the space is narrow, such as beside a row title, in a table cell, or on a thumbnail → `size="sm"` (18px). Otherwise `md` (22px).
- If you want one Tag to show connected or live status → `dot`. The dot follows the tone color.
- If the word alone is too weak in meaning (lock, clock) → one `leading` icon. Don't use `dot` and `leading` together.
- If the icon only repeats the meaning of the word → leave the icon out.

## 5. Limits on count

- At most 2 Tags per row (one list cell, one card header): one state and one category.
- If you need 3 or more → keep only the 2 most important, and move the rest to the detail screen or lower them to `Text` (tertiary).
- At most 2 tones per row. The default shape is a neutral or violet category plus one state tone.
- Overlay Tags on one thumbnail: one per corner, at most 3 (for example, REC at top left, platform at bottom left, duration at bottom right).

## 6. Text

- One or two words, a noun or a short state word (Done, Pending, 3 days left). No periods, no sentences.
- Don't join several pieces of information in one Tag with a middle dot (·). Split into separate Tags if needed, within the limit in 5.
- Don't use a Tag that holds only a number (use Badge for counts and Text for values).

## 7. Examples

- One row of a decision list: `<Tag tone="violet" size="sm">Private</Tag> <Tag tone="warning" size="sm">Pending</Tag>`
- Device connection: `<Tag tone="success" dot>Connected</Tag>`
- Deadline: `<Tag variant="outline">Due today</Tag>`
- Video thumbnail: `<Tag variant="overlay" tone="danger" size="sm" dot>REC</Tag>`, `<Tag variant="overlay" size="sm">12:34</Tag>`
- Agent row: `<StatusDot state="running" /> Running` (not a Tag)
- Notification icon: `<IconButton label="Notifications" badge={3}>…</IconButton>` (not a Tag)
- Filtering: `<ChipGroup><Chip value="open">Open</Chip></ChipGroup>` (not a Tag)
