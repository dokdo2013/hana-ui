<!-- translated-from: packages/ui/guidelines/quality-bar.md sha1:296f50e63f58 -->
# Quality Bar

Measurable conditions a screen must pass before it ships. Reviewers and AI agents use the same list. If one fails, the screen does not ship.

A design the product owner approved comes before this list and the patterns. When an approved element (head shape, avatar size, placement and so on) differs from a condition or a pattern, keep the element and meet the condition outside it. AI never removes or changes an approved element on the grounds of this list.

## Conditions

1. **First screen**: an empty body is shown for 0ms. Before data arrives, show `Skeleton` in the shape of the pattern (a conversation shows three message shapes).
2. **Alignment**: at most two left start lines per screen (the sidebar content line and the body column). Group labels, rows and fields never get different indents.
3. **52px bar**: the sidebar header (`Sidebar.Header`) and `AppShell.Bar` share height (`--shell-bar-height`) and baseline. A centred title sits within ±1px of the real centre (`AppShell.Bar center`).
4. **One app, one composer**: the `PromptInput` anatomy (rows, button positions) is the same for every conversation partner. A button for a feature that is not available is removed, not disabled. The row count stays.
5. **List anatomy**: rows in one group share height and slots (`ConversationListItem` 64px). Missing data is fixed in the data, not in the screen.
6. **Identity**: different entities never share an image. Without a brand, use an initials `Avatar` (tone from a name hash).
7. **Time**: a lasting conversation (messenger) has date dividers (`Conversation.DateDivider`) and times (`Message.Root time`).
8. **No overlap**: floating elements never cover body text. The only exception is the fade below an overlay Bar (`--space-6`).
9. **Focus ring on keyboard only**: no ring stays on a row or button after a mouse click (`:focus-visible`).
10. **Four combinations**: light and dark, 1440px and 390px wide; every combination passes the conditions above.
11. **Screenshot tests**: every pattern and key app screen has baseline images for the four combinations in CI, and a difference above 0.1% fails. A PR that changes baselines attaches before and after images.

## How to check

- 1 to 9: open the screen and go through the list. Measure bar height and centring in the developer tools.
- 10 and 11: in this repository the Playwright tests in `apps/docs/visual/` compare the docs pattern pages (Messenger, AI Conversation, Settings, Loading) in the four combinations. They run in the official Playwright container in CI, and the baselines are made with the same container.
- App repositories compare fixed-data screens in the same four combinations, on CI runners rather than a Mac workstation.

## Related

- Screen patterns: docs site `#/patterns/messenger`, `#/patterns/ai-conversation`, `#/patterns/loading-empty-error`
- [AI working rules](./AGENTS.md)
