// Slider 레이아웃·정렬·밀도·톤 계약 시험
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Slider } from '../dist/index.js';

const css = readFileSync(new URL('../styles/slider.css', import.meta.url), 'utf8');

test('Slider defaults to md size and accent tone', () => {
  const html = renderToStaticMarkup(React.createElement(Slider, { 'aria-label': 'Volume', defaultValue: 50 }));
  assert.match(html, /data-size="md"/);
  assert.match(html, /data-tone="accent"/);
  assert.match(html, /data-variant="default"/);
});

test('Slider supports compact sm size and neutral tone for auto/default-following states', () => {
  const html = renderToStaticMarkup(
    React.createElement(Slider, {
      'aria-label': 'Effort',
      size: 'sm',
      tone: 'neutral',
      min: 0,
      max: 3,
      step: 1,
      value: 2,
      marks: [
        { value: 0, label: 'low' },
        { value: 1, label: 'medium' },
        { value: 2, label: 'high' },
        { value: 3, label: 'xhigh' },
      ],
    }),
  );

  assert.match(html, /data-size="sm"/);
  assert.match(html, /data-tone="neutral"/);
  assert.match(html, /data-marks="true"/);
  assert.match(html, /data-edge="start"[^>]*>low</);
  assert.match(html, /data-edge="end"[^>]*>xhigh</);
  assert.match(html, /data-active="true"[^>]*>high</);
});

test('Slider does not mark a single-stop mark as start or end edge', () => {
  const html = renderToStaticMarkup(
    React.createElement(Slider, {
      'aria-label': 'Single',
      min: 0,
      max: 0,
      value: 0,
      marks: [{ value: 0, label: 'only' }],
    }),
  );

  assert.doesNotMatch(html, /data-edge=/);
});

test('slider.css layers thumb above ticks, removes inline mark padding, and avoids hardcoded colors', () => {
  assert.match(css, /\.h-slider-ind\s*\{[^}]*z-index:\s*1;/);
  assert.match(css, /\.h-slider-tick\s*\{[^}]*z-index:\s*2;/);
  assert.match(css, /\.h-slider-thumb\s*\{[^}]*z-index:\s*3;/);
  assert.match(css, /\.h-slider-mark\s*\{[^}]*padding:\s*var\(--space-1\)\s+0;/);
  assert.match(css, /\.h-slider-mark\s*\{[^}]*outline:\s*none;/);
  assert.match(css, /\.h-slider\[data-size='sm'\]\s*\{\s*--h-thumb:\s*16px;\s*\}/);
  assert.match(css, /\.h-slider\[data-tone='neutral'\]\s+\.h-slider-ind\s*\{\s*background:\s*var\(--color-text-tertiary\);/);
  assert.doesNotMatch(css, /#[0-9a-fA-F]{3,8}|rgba?\(/, 'slider.css must use semantic tokens only');
});
