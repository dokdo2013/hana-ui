// Meter·Progress 원형 링 및 Meter.Rings 경과 표시선(marker) 렌더링 계약 시험
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Meter, Progress } from '../dist/index.js';

const css = readFileSync(new URL('../styles/progress.css', import.meta.url), 'utf8');

test('progress.css defines .h-ring-marker using --color-text-primary', () => {
  assert.match(css, /\.h-ring-marker\s*\{[^}]*stroke:\s*var\(--color-text-primary\)/);
});

test('Meter shape="ring" renders radial .h-ring-marker when marker is provided', () => {
  const html = renderToStaticMarkup(
    React.createElement(Meter, {
      shape: 'ring',
      value: 81,
      max: 100,
      marker: { value: 59, label: '경과 59%' },
      valueText: '81%',
      'aria-label': 'Claude Max',
    }),
  );
  assert.match(html, /class="h-ring-marker"/);
  assert.match(html, /<title>경과 59%<\/title>/);
});

test('Meter shape="ring" omits .h-ring-marker when marker is not provided', () => {
  const html = renderToStaticMarkup(
    React.createElement(Meter, {
      shape: 'ring',
      value: 36,
      max: 100,
      valueText: '36%',
      'aria-label': 'SuperGrok',
    }),
  );
  assert.doesNotMatch(html, /class="h-ring-marker"/);
});

test('Progress shape="ring" supports numeric marker', () => {
  const html = renderToStaticMarkup(
    React.createElement(Progress, {
      shape: 'ring',
      value: 40,
      max: 100,
      marker: 50,
      'aria-label': 'Sync',
    }),
  );
  assert.match(html, /class="h-ring-marker"/);
});

test('Meter.Rings renders per-ring radial markers independently', () => {
  const html = renderToStaticMarkup(
    React.createElement(Meter.Rings, {
      'aria-label': 'OpenCode Go 1',
      size: 'sm',
      rings: [
        { value: 22, max: 100, marker: 19, tone: 'accent', label: '월' },
        { value: 42, max: 100, marker: { value: 81, label: '주 경과 81%' }, tone: 'info', label: '주' },
        { value: 1, max: 100, tone: 'success', label: '5시간' },
      ],
    }),
  );
  const matches = html.match(/class="h-ring-marker"/g) ?? [];
  assert.equal(matches.length, 2);
  assert.match(html, /<title>주 경과 81%<\/title>/);
});
