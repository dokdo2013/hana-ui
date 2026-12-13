// AppShell 표면 위계(surface preset + chromeSurface/mainSurface + flush) 계약 시험
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { AppShell } from '../dist/index.js';

const css = readFileSync(new URL('../styles/app-shell.css', import.meta.url), 'utf8');

test('AppShell defaults to canvas surface (backward compatible)', () => {
  const html = renderToStaticMarkup(React.createElement(AppShell, null, 'body'));
  assert.match(html, /data-chrome-surface="canvas"/);
  assert.match(html, /data-main-surface="canvas"/);
  assert.doesNotMatch(html, /data-surface-split/);
  assert.doesNotMatch(html, /data-flush/);
});

test('AppShell workspace preset pairs warm chrome with white main surface', () => {
  const html = renderToStaticMarkup(React.createElement(AppShell, { surface: 'workspace', flush: true }, 'body'));
  assert.match(html, /data-chrome-surface="canvas"/);
  assert.match(html, /data-main-surface="surface"/);
  assert.match(html, /data-surface-split=""/);
  assert.match(html, /data-flush=""/);
});

test('AppShell editorial and clean presets invert or lighten chrome surface', () => {
  const editorial = renderToStaticMarkup(React.createElement(AppShell, { surface: 'editorial' }, 'body'));
  assert.match(editorial, /data-chrome-surface="subtle"/);
  assert.match(editorial, /data-main-surface="canvas"/);
  assert.match(editorial, /data-surface-split=""/);

  const clean = renderToStaticMarkup(React.createElement(AppShell, { surface: 'clean' }, 'body'));
  assert.match(clean, /data-chrome-surface="subtle"/);
  assert.match(clean, /data-main-surface="surface"/);
  assert.match(clean, /data-surface-split=""/);
});

test('AppShell explicit chromeSurface and mainSurface override preset', () => {
  const html = renderToStaticMarkup(
    React.createElement(AppShell, { surface: 'workspace', chromeSurface: 'surface', mainSurface: 'subtle' }, 'body'),
  );
  assert.match(html, /data-chrome-surface="surface"/);
  assert.match(html, /data-main-surface="subtle"/);
  assert.match(html, /data-surface-split=""/);
});

test('app-shell.css maps all surface tones to semantic tokens', () => {
  assert.match(css, /--shell-chrome-bg:\s*var\(--color-surface-subtle\)/);
  assert.match(css, /--shell-main-bg:\s*var\(--color-surface\)/);
  assert.match(css, /\.h-shell\[data-surface-split\]\s+\.h-shell-bar\s*\{\s*border-bottom-color:\s*var\(--color-border\);/);
  assert.match(css, /\.h-shell\[data-flush\]\s+\.h-shell-content/);
});
