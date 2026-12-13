/* Live code examples: the code string shown in the docs is the code that renders the preview. */
import * as React from 'react';
import { transform } from 'sucrase';
import * as Icons from './icons';
import * as UI from '@dokdo2013/hana-ui-react';

const SCOPE: Record<string, unknown> = { React, ...Icons, ...UI, useState: React.useState, useEffect: React.useEffect, useRef: React.useRef };
/** Thumbnails (All Components grid) must not grab global shortcuts such as ⌘K. */
const QUIET_SCOPE: Record<string, unknown> = {
  ...SCOPE,
  useCommandPalette: (o: Parameters<typeof UI.useCommandPalette>[0] = {}) => UI.useCommandPalette({ ...o, enabled: false }),
};
const cache = new Map<string, React.ComponentType | Error>();

function compile(code: string, quiet: boolean): React.ComponentType | Error {
  const id = (quiet ? 'q:' : 'l:') + code;
  const hit = cache.get(id);
  if (hit) return hit;
  let result: React.ComponentType | Error;
  try {
    const src = code.trim();
    const fn = src.match(/^function\s+([A-Z]\w*)/);
    const body = fn ? `${src}\nreturn ${fn[1]};` : `return function Example() { return (<>${src}</>); };`;
    const js = transform(body, { transforms: ['jsx', 'typescript'], jsxRuntime: 'classic', production: true }).code;
    // eslint-disable-next-line no-new-func
    const factory = new Function('__scope', `with (__scope) { ${js} }`);
    result = factory(quiet ? QUIET_SCOPE : SCOPE) as React.ComponentType;
  } catch (e) {
    result = e instanceof Error ? e : new Error(String(e));
  }
  cache.set(id, result);
  return result;
}

class Boundary extends React.Component<{ children: React.ReactNode }, { error?: Error }> {
  state: { error?: Error } = {};
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) return <pre className="docs-live-error">{this.state.error.message}</pre>;
    return this.props.children;
  }
}

/** quiet: render without global keyboard shortcuts (thumbnails). */
export function Live({ code, quiet = false }: { code: string; quiet?: boolean }) {
  const C = compile(code, quiet);
  if (C instanceof Error) return <pre className="docs-live-error">{C.message}</pre>;
  return (
    <Boundary key={code}>
      <C />
    </Boundary>
  );
}
