# @dokdo2013/hana-ui-react

<p>
  <a href="https://www.npmjs.com/package/@dokdo2013/hana-ui-react"><img src="https://img.shields.io/npm/v/@dokdo2013/hana-ui-react?style=flat-square&color=18181b&label=npm" alt="npm version" /></a>
  <a href="https://ui.hanalabs.kr"><img src="https://img.shields.io/badge/docs-ui.hanalabs.kr-18181b?style=flat-square" alt="Docs" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-52525b?style=flat-square" alt="MIT License" /></a>
</p>

React 19 components for [Hana UI](https://ui.hanalabs.kr), built on [Base UI](https://base-ui.com).

## Install

```sh
pnpm add @dokdo2013/hana-ui @dokdo2013/hana-ui-react
```

## Quick Start

Import the token and component stylesheets once at your app entry point, then wrap your root with `TooltipProvider` and `ToastProvider`:

```tsx
import '@dokdo2013/hana-ui/tokens.css';
import '@dokdo2013/hana-ui-react/styles.css';
import { Button, Card, ToastProvider, TooltipProvider, toast } from '@dokdo2013/hana-ui-react';

export function Root() {
  return (
    <TooltipProvider delay={400}>
      <ToastProvider>
        <Card title="Hana UI" description="Ready for production">
          <Button onClick={() => toast.success('Saved')}>Save</Button>
        </Card>
      </ToastProvider>
    </TooltipProvider>
  );
}
```

## Theming, Dark Mode & Scoped Themes

Set `data-theme="light"` or `data-theme="dark"` on `<html>` before the first render. You can also scope a theme to any subtree by setting `data-theme="dark"` (or `"light"`) on a container element, or override `--color-accent` and `--color-accent-hover` for custom brand accents.

Component default strings (`aria-label`, placeholders) are English; pass your own props for localized UI.

## AppShell Surface Hierarchy (`v0.5.0`)

`AppShell` provides built-in `surface` presets so chrome and main content areas maintain clear visual separation:

| Preset | Chrome (`AppShell.Bar` / Sidebar) | Main Content | Best For |
| --- | --- | --- | --- |
| `canvas` (default) | `canvas` | `canvas` | Simple single-surface layouts |
| `workspace` | `subtle` | `surface` | Dashboards, editors, and SaaS workspaces |
| `editorial` | `canvas` | `subtle` | Documentation, reading, and long-form content |
| `clean` | `surface` | `surface` | Elevated minimal tools |

You can also set `chromeSurface` and `mainSurface` (`'canvas' | 'subtle' | 'surface'`) independently on `<AppShell>`.

## AI & Chat Suite

Includes first-class primitives for AI interfaces: `Conversation`, `Message`, `MessageActions`, `PromptInput`, `ModelSelector`, `Reasoning`, `ToolSteps`, `SlashMenu`, `Suggestions`, `Confirmation`, `Markdown` (GFM, math via KaTeX, Mermaid diagrams, Shiki syntax highlighting), `CodeBlock`, `TypingIndicator`, and `WorkingLine`.

## Lint Guard

Keep your React codebase aligned with Hana UI components and semantic tokens using [`@dokdo2013/hana-ui-eslint`](../eslint-plugin/README.md).

## Links

- **Live Docs & Interactive Examples**: [ui.hanalabs.kr](https://ui.hanalabs.kr)
- **Component Conventions**: [CONVENTIONS.md](CONVENTIONS.md)
- **License**: [MIT](LICENSE)
