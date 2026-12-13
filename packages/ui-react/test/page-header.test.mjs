// PageHeader 레이아웃 계약 시험: Web PageHeader(large)는 제목과 액션을 같은 행에 두고 빈 상단 줄을 만들지 않는다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PageHeader } from '../dist/index.js';

const css = readFileSync(new URL('../styles/page-header.css', import.meta.url), 'utf8');

test('PageHeader large: puts title and actions on the same row with no empty top bar', () => {
  const html = renderToStaticMarkup(
    React.createElement(PageHeader, {
      title: '도메인',
      actions: React.createElement('button', { type: 'button' }, '새로고침'),
    }),
  );

  assert.doesNotMatch(html, /h-header-top/, 'must not render an iOS-style top action row above the title');
  assert.doesNotMatch(html, /h-header-leading/, 'must not reserve a leading row when leading is omitted');
  assert.match(
    html,
    /<div class="h-header-row"><h1[^>]*class="h-text-title-1 h-header-title-large"[^>]*>도메인<\/h1><div class="h-header-actions"><button type="button">새로고침<\/button><\/div><\/div>/,
  );
});

test('PageHeader large: renders compact leading row only when leading is provided and keeps actions inline with title', () => {
  const html = renderToStaticMarkup(
    React.createElement(PageHeader, {
      leading: React.createElement('span', null, '도메인 > hanana.kr'),
      title: '레코드',
      subtitle: '11개 레코드',
      actions: React.createElement('button', { type: 'button' }, '레코드 추가'),
    }),
  );

  const leadingIdx = html.indexOf('class="h-header-leading"');
  const rowIdx = html.indexOf('class="h-header-row"');
  const h1Idx = html.indexOf('<h1');
  const actionsIdx = html.indexOf('class="h-header-actions"');
  const subtitleIdx = html.indexOf('class="h-header-subtitle');

  assert.ok(leadingIdx > 0 && rowIdx > leadingIdx, 'leading sits above the main title row');
  assert.ok(h1Idx > rowIdx && actionsIdx > h1Idx, 'title and actions share the same .h-header-row');
  assert.ok(subtitleIdx > actionsIdx, 'subtitle sits below the title+actions row');
});

test('PageHeader small: renders compact 3-slot centered navigation bar', () => {
  const html = renderToStaticMarkup(
    React.createElement(PageHeader, {
      variant: 'small',
      title: '알림',
      leading: React.createElement('span', null, '뒤로'),
      actions: React.createElement('span', null, '편집'),
    }),
  );

  assert.match(html, /data-variant="small"/);
  assert.match(html, /class="h-header-title">알림<\/div>/);
});

test('page-header.css: removes AppShell double padding and bans iOS stacked .h-header-top', () => {
  assert.doesNotMatch(css, /\.h-header-top\b/, 'legacy stacked top action row CSS must not exist');
  assert.match(css, /\.h-shell-content\s+\.h-header\[data-variant='large'\]\s*\{\s*padding:\s*0 0 var\(--space-6\);/, 'PageHeader inside AppShell must not add duplicate top/inline padding');
  assert.match(css, /\.h-header-row\s*\{[^}]*display:\s*flex;[^}]*align-items:\s*center;[^}]*justify-content:\s*space-between;/);
});
