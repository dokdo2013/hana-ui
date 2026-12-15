// 0.6.0 메신저·대화 품질 계약 시험: groupMessages, 날짜·시각 서식, 아바타 톤, 새 부품 마크업, 전역 CSS 기본값
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  AppShell,
  Avatar,
  Conversation,
  ConversationHeader,
  ConversationListItem,
  Message,
  avatarTone,
  formatDateDivider,
  formatListTime,
  formatMessageTime,
  groupMessages,
  isSameDay,
} from '../dist/index.js';

const h = React.createElement;
const css = (name) => readFileSync(new URL(`../styles/${name}.css`, import.meta.url), 'utf8');
// 로컬 시간대 기준으로 만든다(서식 함수도 로컬 시간대를 쓴다)
const at = (y, mo, d, hh = 0, mi = 0) => new Date(y, mo - 1, d, hh, mi);
const NOW = at(2026, 12, 16, 15, 0);

/* ── groupMessages ── */
test('groupMessages groups the same sender within 5 minutes and inserts date dividers', () => {
  const items = [
    { id: 'a', sender: 'hana', time: at(2026, 12, 15, 23, 58) },
    { id: 'b', sender: 'hana', time: at(2026, 12, 15, 23, 59) },
    { id: 'c', sender: 'hana', time: at(2026, 12, 16, 0, 1) },
    { id: 'd', sender: 'me', time: at(2026, 12, 16, 0, 2) },
    { id: 'e', sender: 'me', time: at(2026, 12, 16, 0, 3) },
    { id: 'f', sender: 'me', time: at(2026, 12, 16, 0, 5) },
    { id: 'g', sender: 'me', time: at(2026, 12, 16, 0, 11) },
    { id: 'h', sender: 'hana', time: at(2026, 12, 16, 0, 12) },
  ];
  const out = groupMessages(items);
  assert.deepEqual(
    out.map((e) => (e.type === 'date' ? `date:${e.key}` : `${e.item.id}:${e.group}`)),
    ['date:date-2026-12-15', 'a:first', 'b:last', 'date:date-2026-12-16', 'c:single', 'd:first', 'e:middle', 'f:last', 'g:single', 'h:single'],
  );
  const ends = out.filter((e) => e.type === 'message' && e.isGroupEnd).map((e) => e.item.id);
  assert.deepEqual(ends, ['b', 'c', 'f', 'g', 'h']);
  assert.equal(out[0].date.getHours(), 0);
});

test('groupMessages honours gapMinutes, accessors, system messages and missing times', () => {
  const items = [
    { key: 1, from: 'x', ts: at(2026, 1, 2, 10, 0).getTime() },
    { key: 2, from: 'x', ts: at(2026, 1, 2, 10, 9).getTime() },
    { key: 3, from: 'x', ts: at(2026, 1, 2, 10, 11).getTime() },
  ];
  const opts = { getSender: (m) => m.from, getTime: (m) => m.ts, getKey: (m) => m.key };
  assert.deepEqual(groupMessages(items, opts).filter((e) => e.type === 'message').map((e) => e.group), ['single', 'first', 'last']);
  assert.deepEqual(groupMessages(items, { ...opts, gapMinutes: 10 }).filter((e) => e.type === 'message').map((e) => e.group), ['first', 'middle', 'last']);
  assert.deepEqual(groupMessages(items, opts).map((e) => e.key), ['date-2026-01-02', 1, 2, 3]);

  const sys = [
    { role: 'assistant', time: '2026-12-16T01:00:00Z' },
    { role: 'system', time: '2026-12-16T01:00:30Z' },
    { role: 'assistant', time: '2026-12-16T01:01:00Z' },
  ];
  assert.deepEqual(groupMessages(sys).filter((e) => e.type === 'message').map((e) => e.group), ['single', 'single', 'single']);

  const untimed = [{ sender: 'a' }, { sender: 'a' }, { sender: 'b' }];
  const g = groupMessages(untimed);
  assert.equal(g.some((e) => e.type === 'date'), false);
  assert.deepEqual(g.map((e) => `${e.key}:${e.group}`), ['0:first', '1:last', '2:single']);
  assert.deepEqual(groupMessages([]), []);
});

/* ── 서식 ── */
test('formatDateDivider: today, yesterday, this year with weekday, other years', () => {
  assert.equal(formatDateDivider(at(2026, 12, 16, 9), { now: NOW }), '오늘');
  assert.equal(formatDateDivider(at(2026, 12, 15, 23, 59), { now: NOW }), '어제');
  assert.equal(formatDateDivider(at(2026, 12, 14), { now: NOW }), '12월 14일 (월)');
  assert.equal(formatDateDivider(at(2025, 11, 6), { now: NOW }), '2025년 11월 6일');
  assert.equal(formatDateDivider(at(2026, 12, 16), { now: NOW, locale: 'en' }), 'Today');
  assert.equal(formatDateDivider(at(2026, 12, 15), { now: NOW, locale: 'en' }), 'Yesterday');
  assert.equal(formatDateDivider(at(2026, 12, 14), { now: NOW, locale: 'en-US' }), 'Mon, Dec 14');
  assert.equal(formatDateDivider(at(2025, 11, 6), { now: NOW, locale: 'en-US' }), 'Nov 6, 2025');
  assert.equal(formatDateDivider('not a date', { now: NOW }), '');
});

test('formatMessageTime and formatListTime', () => {
  assert.equal(formatMessageTime(at(2026, 12, 16, 15, 12)), '오후 3:12');
  assert.equal(formatMessageTime(at(2026, 12, 16, 9, 5)), '오전 9:05');
  assert.equal(formatMessageTime(at(2026, 12, 16, 15, 12), { locale: 'en-US' }), '3:12 PM');
  assert.equal(formatListTime(at(2026, 12, 16, 15, 12), { now: NOW }), '오후 3:12');
  assert.equal(formatListTime(at(2026, 12, 15, 8, 0), { now: NOW }), '12/15');
  assert.equal(formatListTime(at(2025, 11, 6), { now: NOW }), '2025. 11. 6.');
  assert.equal(formatListTime(at(2026, 12, 15), { now: NOW, locale: 'en-US' }), 'Dec 15');
  assert.equal(formatListTime(at(2025, 11, 6), { now: NOW, locale: 'en-US' }), '11/6/2025');
  assert.equal(isSameDay(at(2026, 12, 16, 0, 0), at(2026, 12, 16, 23, 59)), true);
  assert.equal(isSameDay(at(2026, 12, 16), at(2026, 12, 17)), false);
});

/* ── 아바타 ── */
test('avatarTone is a stable 31-hash over UTF-16 units, 1..8', () => {
  const ref = (s) => {
    let x = 0;
    for (const c of s.trim()) for (let i = 0; i < c.length; i++) x = (x * 31 + c.charCodeAt(i)) % 2 ** 32;
    return (x % 8) + 1;
  };
  for (const name of ['하나', 'Hyeonwoo Kim', '톡톡박사', '이음큐브', 'a', ' 닷 ']) {
    assert.equal(avatarTone(name), ref(name), name);
    assert.ok(avatarTone(name) >= 1 && avatarTone(name) <= 8);
  }
  const tones = new Set(['닷', '듀엣', '이음큐브', '에이닷올', '톡톡박사', '하나', 'Claude', 'Gemini'].map(avatarTone));
  assert.ok(tones.size >= 4, 'names spread across tones');
});

test('Avatar colours initials by name, keeps logos and decorative avatars neutral', () => {
  assert.match(renderToStaticMarkup(h(Avatar, { name: '하나' })), new RegExp(`data-tone="${avatarTone('하나')}"`));
  assert.doesNotMatch(renderToStaticMarkup(h(Avatar, { name: '하나', tone: 'neutral' })), /data-tone/);
  assert.match(renderToStaticMarkup(h(Avatar, { name: '하나', tone: 3 })), /data-tone="3"/);
  assert.doesNotMatch(renderToStaticMarkup(h(Avatar, { name: '집', fallback: h('svg') })), /data-tone/);
  assert.doesNotMatch(renderToStaticMarkup(h(Avatar, {})), /data-tone/);
  const a = css('avatar');
  for (let i = 1; i <= 8; i++) assert.match(a, new RegExp(`data-tone='${i}'\\] \\{ background: var\\(--color-avatar-${i}-bg\\); color: var\\(--color-avatar-${i}-fg\\)`));
  const tokens = readFileSync(new URL('../../ui/css/tokens.css', import.meta.url), 'utf8');
  for (let i = 1; i <= 8; i++) assert.equal(tokens.match(new RegExp(`--color-avatar-${i}-(bg|fg):`, 'g')).length, 4, `avatar-${i} light+dark`);
});

/* ── 대화 부품 ── */
test('Conversation.DateDivider and UnreadDivider render a short caption', () => {
  const html = renderToStaticMarkup(h(Conversation.DateDivider, { date: at(2025, 11, 6), now: NOW }));
  assert.match(html, /class="h-convo-date"/);
  assert.match(html, /role="separator"/);
  assert.match(html, />2025년 11월 6일<\/time>/);
  assert.match(renderToStaticMarkup(h(Conversation.DateDivider, { date: NOW, now: NOW, locale: 'en' })), />Today</);
  assert.match(renderToStaticMarkup(h(Conversation.UnreadDivider)), /h-convo-unread[\s\S]*>새 메시지</);
  assert.match(renderToStaticMarkup(h(Conversation.UnreadDivider, { locale: 'en' })), />New messages</);
});

test('Message.Root group, time and timeDisplay', () => {
  const t = at(2026, 12, 16, 15, 12);
  const last = renderToStaticMarkup(h(Message.Root, { role: 'user', group: 'last', time: t }, h(Message.Content, null, 'hi')));
  assert.match(last, /data-group="last"/);
  assert.match(last, /<time class="h-msg-time"[^>]*>오후 3:12<\/time>/);
  const mid = renderToStaticMarkup(h(Message.Root, { role: 'user', group: 'middle', time: t }, 'x'));
  assert.doesNotMatch(mid, /h-msg-time/);
  assert.match(renderToStaticMarkup(h(Message.Root, { role: 'user', group: 'middle', time: t, timeDisplay: 'always' }, 'x')), /h-msg-time/);
  assert.match(renderToStaticMarkup(h(Message.Root, { role: 'user', group: 'first', time: t, timeDisplay: 'hover' }, 'x')), /data-time-display="hover"/);
  // 기존 사용(시각 없음)은 그대로
  const plain = renderToStaticMarkup(h(Message.Root, { role: 'assistant' }, 'x'));
  assert.doesNotMatch(plain, /data-group|h-msg-time|data-time-display/);
  assert.match(renderToStaticMarkup(h(Message.Footer, null, 'a')), /data-visibility="auto"/);
  const m = css('message');
  assert.match(m, /\.h-msg-content \{[^}]*line-height: 1\.7;/);
  assert.match(m, /\.h-msg-content \.h-code-inline \{[^}]*background: var\(--color-background\)/);
  assert.match(m, /data-group='middle'\], \.h-msg\[data-group='last'\] \{ margin-top: calc\(var\(--space-3\) - var\(--h-convo-gap/);
  assert.match(m, /@media \(hover: hover\) and \(pointer: fine\)[\s\S]*:has\(~ \.h-msg\[data-role='assistant'\]\) > \.h-msg-footer/);
  assert.match(css('conversation'), /--h-convo-gap: var\(--space-9\)/);
  assert.match(css('conversation'), /padding: var\(--space-6\) var\(--space-6\) var\(--space-7\)/);
});

test('ConversationListItem keeps one anatomy: avatar, title, time, preview or empty word, badge, dot', () => {
  const full = renderToStaticMarkup(h(ConversationListItem, { title: '하나', preview: '보일러를 켰습니다', time: at(2026, 12, 16, 15, 12), now: NOW, unread: 3, running: true }));
  assert.match(full, /class="h-avatar"/);
  assert.match(full, /h-convo-item-title">하나</);
  assert.match(full, />오후 3:12<\/time>/);
  assert.match(full, /h-convo-item-preview">보일러를 켰습니다</);
  assert.match(full, /h-status-dot|h-dot/);
  assert.match(full, /h-count[^>]*>3</);
  const bare = renderToStaticMarkup(h(ConversationListItem, { title: '듀엣' }));
  assert.match(bare, /h-convo-item-preview" data-empty="">대화 없음</);
  assert.match(renderToStaticMarkup(h(ConversationListItem, { title: 'Duet', locale: 'en' })), />No messages</);
  assert.match(renderToStaticMarkup(h(ConversationListItem, { title: 'x', time: at(2026, 12, 1), now: NOW })), />12\/1</);
  assert.match(renderToStaticMarkup(h(ConversationListItem, { title: 'x', active: true })), /data-active="true"[\s\S]*aria-current="page"/);
  assert.match(css('conversation-list-item'), /height: 64px/);
});

test('ConversationHeader: title only without status, button when clickable', () => {
  const only = renderToStaticMarkup(h(ConversationHeader, { title: '하나' }));
  assert.match(only, /^<div class="h-convo-header"/);
  assert.doesNotMatch(only, /h-convo-header-status|data-has-status/);
  const full = renderToStaticMarkup(h(ConversationHeader, { title: '하나', status: '입력 중', onClick: () => {} }));
  assert.match(full, /^<button [^>]*class="h-convo-header"/);
  assert.match(full, /^<button [^>]*type="button"/);
  assert.match(full, /h-convo-header-status">입력 중</);
  assert.match(css('conversation-header'), /height: var\(--size-control-md\)/);
});

/* ── 셸 ── */
test('AppShell.Bar: true centre, overlay variant, main bar placement and SidebarToggle', () => {
  const bar = renderToStaticMarkup(h(AppShell.Bar, { center: h(ConversationHeader, { title: '하나' }), variant: 'overlay' }));
  assert.match(bar, /data-variant="overlay"/);
  assert.match(bar, /data-layout="center"/);
  assert.match(bar, /h-shell-bar-start"><\/div><div class="h-shell-bar-center">[\s\S]*<\/div><div class="h-shell-bar-end"><\/div><\/header>$/);
  // 기존(가운데 없음)은 그대로
  const plain = renderToStaticMarkup(h(AppShell.Bar, { start: 'a', end: 'b' }));
  assert.doesNotMatch(plain, /data-layout|data-variant/);

  const shell = renderToStaticMarkup(h(AppShell, { barPlacement: 'main', bar: h(AppShell.Bar, { center: 'x' }), sidebar: h('nav', null, 's') }, 'body'));
  assert.match(shell, /data-bar-placement="main"/);
  assert.match(shell, /<aside class="h-shell-sidebar">[\s\S]*<\/aside><div class="h-shell-column"><header class="h-shell-bar"/);
  assert.doesNotMatch(renderToStaticMarkup(h(AppShell, { bar: h(AppShell.Bar) }, 'b')), /h-shell-column|data-bar-placement/);

  const toggle = renderToStaticMarkup(h(AppShell, { sidebar: 's', bar: h(AppShell.Bar, { start: h(AppShell.SidebarToggle, { placement: 'bar' }) }) }, 'b'));
  assert.match(toggle, /class="h-iconbtn h-shell-toggle"[^>]*|class="h-shell-toggle/);
  assert.match(toggle, /data-placement="bar"/);
  assert.match(toggle, /aria-label="Toggle sidebar"/);
  assert.match(toggle, /data-size="sm"/);

  const shellCss = css('app-shell');
  assert.doesNotMatch(shellCss, /--shell-bar-height:\s*56px/);
  assert.match(shellCss, /grid-template-columns: minmax\(max-content, 1fr\) minmax\(0, 560px\) minmax\(max-content, 1fr\)/);
  assert.match(shellCss, /\[data-variant='overlay'\]::after \{[^}]*height: var\(--space-6\)[^}]*opacity: 0/);
  assert.match(shellCss, /\[data-variant='overlay'\]\[data-scrolled\]::after \{ opacity: 1; \}/);
  assert.match(css('sidebar'), /\.h-sidebar-header \{[^}]*min-height: var\(--shell-bar-height\); padding: 0 var\(--space-4\)/);
  assert.match(readFileSync(new URL('../../ui/css/tokens.css', import.meta.url), 'utf8'), /--shell-bar-height: 52px;/);
});

/* ── 전역 기본값 ── */
test('base.css: thin scrollbars with native opt-out, chrome user-select, focus ring only on keyboard', () => {
  const base = css('base');
  assert.match(base, /\[data-scrollbar='native'\][^{]*::-webkit-scrollbar \{ width: 6px; height: 6px; \}/);
  assert.match(base, /::-webkit-scrollbar-thumb \{ background: var\(--color-border-strong\)/);
  assert.match(base, /::-webkit-scrollbar-track \{ background: transparent; \}/);
  assert.match(base, /scrollbar-width: thin/);
  assert.match(base, /:focus:not\(:focus-visible\) \{ outline: none; \}/);
  assert.match(base, /user-select: none/);
  assert.match(base, /:where\(input, textarea, \[contenteditable='true'\]\) \{ -webkit-user-select: text; user-select: text; \}/);
});

test('every focus ring in component styles is keyboard-only (:focus-visible)', () => {
  const dir = new URL('../styles/', import.meta.url);
  const offenders = [];
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.css'))) {
    const text = readFileSync(new URL(f, dir), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    for (const m of text.matchAll(/([^{}]+)\{([^}]*)\}/g)) {
      const [sel, body] = [m[1], m[2]];
      // :focus 그대로(visible·within 아님)에 링을 그리는 규칙
      if (/:focus(?![-\w])(?!:not\(:focus-visible\))/.test(sel) && /(outline\s*:\s*(?!none)[^;]*solid|box-shadow\s*:[^;]*focus-ring)/.test(body)) offenders.push(`${f}: ${sel.trim()}`);
    }
  }
  assert.deepEqual(offenders, []);
  for (const [file, sel] of [['sidebar', '.h-sidebar-item-button:focus-visible'], ['list-row', ':focus-visible'], ['base', '.h-btn:focus-visible'], ['base', '.h-iconbtn:focus-visible'], ['conversation-list-item', '.h-convo-item-button:focus-visible']]) {
    assert.ok(css(file).includes(sel), `${file} ${sel}`);
  }
});
