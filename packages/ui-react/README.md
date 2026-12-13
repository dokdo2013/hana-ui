# @dokdo2013/hana-ui-react

React 19 components of [Hana UI](https://ui.hanalabs.kr), built on [Base UI](https://base-ui.com).

```sh
pnpm add @dokdo2013/hana-ui @dokdo2013/hana-ui-react
```

Import the styles once at your app entry, then use the components:

```tsx
import '@dokdo2013/hana-ui/tokens.css';
import '@dokdo2013/hana-ui-react/styles.css';
import { Button, ToastProvider, TooltipProvider } from '@dokdo2013/hana-ui-react';

export function Root() {
  return (
    <TooltipProvider delay={400}>
      <ToastProvider>
        <Button>Save</Button>
      </ToastProvider>
    </TooltipProvider>
  );
}
```

Set `<html data-theme="light">` or `"dark"` before the first render. Component default text (labels, aria-labels) is English; pass your own `label` props for other languages.

- Docs and examples: https://ui.hanalabs.kr
- Component conventions: [CONVENTIONS.md](CONVENTIONS.md)
- Lint your app against the system: [`@dokdo2013/hana-ui-eslint`](https://www.npmjs.com/package/@dokdo2013/hana-ui-eslint)

MIT License.
