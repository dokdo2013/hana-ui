import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkCss, readScale } from '../bin/hana-ui-check-layout.mjs';

const scale = readScale();
const msgs = (css) => checkCss(css, 't.css', scale).map((p) => `${p.line}:${p.message.split(' ').slice(0, 2).join(' ')}`);

test('scale is read from tokens.css', () => {
  assert.deepEqual(Object.values(scale.containers), [720, 1120]);
  assert.deepEqual(Object.values(scale.breakpoints), [600, 840, 1200]);
  assert.equal(scale.sidebar['sidebar-width'], 240);
});

test('page max-width must be a container step', () => {
  assert.deepEqual(msgs('.page { max-width: 680px; }'), ['1:max-width 680px']);
  assert.deepEqual(msgs('.page { max-width: 1040px; margin: 0 auto; }'), ['1:max-width 1040px']);
  assert.deepEqual(msgs('.page { max-width: 720px; }\n.w { max-width: 1120px; }'), []);
  assert.deepEqual(msgs('.page { max-width: var(--container-narrow); }'), []);
  assert.deepEqual(msgs('.page {\n  max-width: min(780px, calc(100vw - 32px));\n}'), ['2:max-width 780px']);
});

test('small component widths are not page widths', () => {
  assert.deepEqual(msgs('.search { max-width: 360px; }\n.crumb { max-width: 200px; }'), []);
});

test('media and container queries must sit on breakpoints', () => {
  assert.deepEqual(msgs('@media (max-width: 720px) { .a { display: none; } }'), ['1:@media 720px']);
  assert.deepEqual(msgs('@media (min-width: 820px) {}'), ['1:@media 820px']);
  assert.deepEqual(msgs('@container feed (max-width: 1040px) {}'), ['1:@container 1040px']);
  assert.deepEqual(msgs('@media (min-width: 600px) {}\n@media (max-width: 839.98px) {}\n@media (width >= 1200px) {}\n@media (max-width: 599px) {}'), []);
});

test('sidebar widths must use the sidebar tokens', () => {
  assert.deepEqual(msgs('.p-sidebar { width: 232px; }'), ['1:sidebar width']);
  assert.deepEqual(msgs('.app { --shell-sidebar-width: 232px; }'), ['1:sidebar width']);
  assert.deepEqual(msgs('.p-sidebar { width: var(--sidebar-width); }\n.p-sidebar-item { width: 200px; }'), []);
});

test('hana-layout-ignore allows one exception', () => {
  assert.deepEqual(msgs('/* hana-layout-ignore: lightbox frame */\n.lb { max-width: 820px; }'), []);
  assert.deepEqual(msgs('.lb { max-width: 820px; } /* hana-layout-ignore: lightbox */'), []);
});

test('comments are not checked', () => {
  assert.deepEqual(msgs('/* old: max-width: 680px; */\n.a { color: red; }'), []);
});
