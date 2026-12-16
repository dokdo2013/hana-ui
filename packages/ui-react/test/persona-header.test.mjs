// PersonaHeader 계약 시험: 톡모아 승인 머리(AgentHead, styles.css .chat-head·.chat-cap·.agent-mark)와 같은 마크업·값
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PersonaHeader } from '../dist/index.js';

const h = React.createElement;
const css = readFileSync(new URL('../styles/persona-header.css', import.meta.url), 'utf8');
/** 선택자 하나의 선언 블록(주석 뺌) */
const block = (sel) => {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const i = clean.indexOf(`${sel} {`);
  assert.ok(i >= 0, `missing rule ${sel}`);
  const body = clean.slice(i + sel.length + 2, clean.indexOf('}', i));
  return body.replace(/\s+/g, ' ').trim();
};

test('PersonaHeader: talkmoa markup (header, start, centre circle + capsule, end)', () => {
  const html = renderToStaticMarkup(h(PersonaHeader, { title: '하나', status: '답하는 중', start: h('button', null, 's'), end: h('button', null, 'e') }));
  assert.match(html, /^<header class="h-persona-header"><div class="h-persona-header-start"><button>s<\/button><\/div><div class="h-persona-header-center"><span class="h-persona-header-avatar">/);
  assert.match(html, /<span class="h-persona-header-cap" data-status="active"><h1 class="h-text-label h-persona-header-title" style="margin:0;font-weight:var\(--font-weight-semibold\);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">하나<\/h1>/);
  assert.match(html, /<span class="h-text-caption h-persona-header-status" style="margin:0;color:var\(--color-text-tertiary\);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">답하는 중<\/span><\/span><\/div><div class="h-persona-header-end"><button>e<\/button><\/div><\/header>$/);
  assert.doesNotMatch(html, /data-scrim/);
});

test('PersonaHeader: no status tightens the capsule (no data-status, no status line)', () => {
  const html = renderToStaticMarkup(h(PersonaHeader, { title: '듀엣' }));
  assert.match(html, /<span class="h-persona-header-cap"><h1 /);
  assert.doesNotMatch(html, /data-status|h-persona-header-status/);
  assert.match(html, /<div class="h-persona-header-start"><\/div>[\s\S]*<div class="h-persona-header-end"><\/div><\/header>$/);
});

test('PersonaHeader: default avatar is an initials Avatar 48, avatar prop replaces it, titleAs and scrim', () => {
  const html = renderToStaticMarkup(h(PersonaHeader, { title: '하나' }));
  assert.match(html, /h-persona-header-avatar"><span [^>]*class="h-avatar[^"]*"[^>]*--h-avatar-size:48px/);
  const custom = renderToStaticMarkup(h(PersonaHeader, { title: '하나', avatar: h('img', { alt: '', src: 'x.png' }) }));
  assert.match(custom, /h-persona-header-avatar"><img alt="" src="x.png"\/><\/span>/);
  assert.match(renderToStaticMarkup(h(PersonaHeader, { title: h('b', null, 'x') })), /h-persona-header-avatar"><\/span>/);
  assert.match(renderToStaticMarkup(h(PersonaHeader, { title: 'x', titleAs: 'div' })), /<div class="h-text-label h-persona-header-title"/);
  assert.match(renderToStaticMarkup(h(PersonaHeader, { title: 'x', scrim: true })), /^<header class="h-persona-header" data-scrim="">/);
  assert.match(renderToStaticMarkup(h(PersonaHeader, { title: 'x', className: 'mine', 'aria-label': '대화' })), /^<header class="h-persona-header mine" aria-label="대화">/);
});

test('persona-header.css: same values as the approved talkmoa head', () => {
  assert.equal(
    block('.h-persona-header'),
    'position: absolute; inset: var(--space-5) var(--space-4) auto; z-index: var(--z-index-sticky); display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: start; gap: var(--space-2); pointer-events: none;',
  );
  assert.equal(block('.h-persona-header > *'), 'pointer-events: auto;');
  assert.equal(block('.h-persona-header-start'), 'justify-self: start; display: flex;');
  assert.equal(block('.h-persona-header-end'), 'justify-self: end; display: flex;');
  assert.equal(block('.h-persona-header-center'), 'justify-self: center; display: flex; flex-direction: column; align-items: center;');
  assert.equal(block('.h-persona-header-end .h-iconbtn'), 'border-radius: var(--radius-full);');
  assert.doesNotMatch(css, /\.h-persona-header-start \.h-iconbtn/);
  assert.equal(
    block('.h-persona-header-avatar'),
    'position: relative; z-index: 1; display: inline-grid; place-items: center; flex: none; box-sizing: border-box; width: 56px; height: 56px; padding: var(--space-1); border-radius: var(--radius-full); background: var(--color-surface); box-shadow: 0 0 0 var(--border-width-thin) var(--color-border), var(--shadow-sm);',
  );
  assert.equal(
    block('.h-persona-header-cap'),
    'position: relative; z-index: 0; display: grid; justify-items: center; box-sizing: border-box; min-width: calc(var(--space-12) + var(--space-8)); margin-top: calc(var(--space-5) * -1); padding: var(--space-2) var(--space-5); padding-top: calc(var(--space-2) + var(--space-4)); border-radius: var(--radius-md); background: color-mix(in srgb, var(--color-surface) 72%, transparent); -webkit-backdrop-filter: saturate(1.5) blur(16px); backdrop-filter: saturate(1.5) blur(16px); box-shadow: var(--shadow-sm), inset 0 0 0 var(--border-width-thin) var(--color-border); transition: padding var(--duration-base) var(--easing-standard);',
  );
  assert.equal(block(".h-persona-header-cap[data-status='active']"), 'border-radius: var(--radius-lg);');
  assert.equal(
    block('.h-persona-header-cap > .h-persona-header-title'),
    'margin: 0; font-size: var(--text-body-size); font-weight: var(--font-weight-semibold); line-height: var(--text-label-lh);',
  );
  assert.equal(block('.h-persona-header-status'), 'font-size: var(--text-caption-size); line-height: var(--text-caption-lh);');
  assert.equal(block('.h-persona-header + * .h-convo-content'), 'padding-top: calc(var(--space-12) + var(--space-10) + var(--space-5));');
  // scrim은 data-scrim일 때만(기본 모양은 그대로)
  assert.match(block('.h-persona-header[data-scrim]::before'), /z-index: -1; pointer-events: none; left: calc\(var\(--space-4\) \* -1\); right: calc\(var\(--space-4\) \* -1\); top: calc\(var\(--space-5\) \* -1\); bottom: calc\(var\(--space-6\) \* -1\); background: linear-gradient\( to bottom, var\(--shell-main-bg, var\(--color-surface\)\) 0%, var\(--shell-main-bg, var\(--color-surface\)\) 45%, transparent 100% \);/);
  assert.doesNotMatch(css.replace(/\/\*[\s\S]*?\*\//g, ''), /\.h-persona-header::before/);
});
