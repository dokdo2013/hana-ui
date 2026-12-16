import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { PNG } from 'pngjs';
import { boardName, buildApproval, comparePng, lintCss, lintSianDir, lintSource, pngName, verifyApprovals } from '../lib/core.mjs';

test('파일 이름', () => {
  assert.equal(pngName('home', 'dark', '390'), 'home.dark.390.png');
  assert.equal(boardName('light'), '_board.light.png');
});

test('CSS: 배치·간격 토큰은 통과', () => {
  const css = `
    .grid { display: grid; grid-template-columns: 280px 1fr; gap: var(--space-4); padding: 0 var(--space-6); }
    @media (max-width: 600px) { .grid { grid-template-columns: 1fr; margin: calc(-1 * var(--space-2)) auto; } }
    .col { min-width: 0; overflow: hidden; }`;
  assert.deepEqual(lintCss(css), []);
});

test('CSS: 모습·px 간격·내부 클래스·토큰 정의는 막는다', () => {
  const p = lintCss(`
    .a { color: var(--color-text-primary); }
    .b { padding: 12px; }
    .c { background: #fff; }
    .h-button { display: flex; }
    :root { --brand: red; }
    .d { width: 10px !important; }
    @font-face { font-family: x; }`);
  assert.equal(p.length, 7, p.join('\n'));
  assert.match(p[0], /배치 속성이 아니다.*color/);
  assert.match(p[1], /간격은 var\(--space-\*\)/);
  assert.match(p[2], /색 값/);
  assert.match(p[3], /Hana UI 내부 클래스/);
  assert.match(p[4], /사용자 정의 속성/);
  assert.match(p[5], /!important/);
  assert.match(p[6], /@font-face/);
});

test('TSX: style·HTML 문자열·iframe·내부 클래스 금지', () => {
  const src = ['<style>{x}</style>', '<div dangerouslySetInnerHTML={{ __html: s }} />', '<iframe src="a" />', '<div className="h-card" />', "import x from '@dokdo2013/hana-ui-react/src/button';", '<Card title="ok" />'].join('\n');
  const p = lintSource(src, 'a.tsx');
  assert.equal(p.length, 5, p.join('\n'));
  assert.match(p[0], /a\.tsx:1/);
});

test('폴더 린트: HTML 시안 파일은 막는다(index.html만)', () => {
  const root = mkdtempSync(join(tmpdir(), 'sian-'));
  mkdirSync(join(root, 'feed'));
  writeFileSync(join(root, 'index.html'), '<div id="root"></div>');
  writeFileSync(join(root, 'feed', 'mock.html'), '<div></div>');
  writeFileSync(join(root, 'feed', 'feed.sian.tsx'), 'export default 1');
  const p = lintSianDir(root);
  assert.equal(p.length, 1);
  assert.match(p[0], /mock\.html/);
});

function png(w, h, rgb) {
  const p = new PNG({ width: w, height: h });
  for (let i = 0; i < w * h; i++) p.data.set([...rgb, 255], i * 4);
  return PNG.sync.write(p);
}

test('PNG 비교: 같으면 통과, 다르면 비율과 diff, 크기 차이', () => {
  const a = png(100, 100, [10, 10, 10]);
  assert.equal(comparePng(a, a).ok, true);
  const bImg = PNG.sync.read(a);
  for (let i = 0; i < 50; i++) bImg.data.set([250, 250, 250, 255], i * 4);
  const r = comparePng(a, PNG.sync.write(bImg));
  assert.equal(r.ok, false);
  assert.equal(r.diffPixels, 50);
  assert.ok(r.diff);
  assert.equal(comparePng(a, PNG.sync.write(bImg), { maxDiffRatio: 0.01 }).ok, true);
  const s = comparePng(a, png(100, 90, [10, 10, 10]));
  assert.equal(s.sizeMismatch, true);
});

test('승인 잠금: 근거 필수, 이미지를 바꾸거나 더하면 잡는다', () => {
  const root = mkdtempSync(join(tmpdir(), 'sian-'));
  const dir = join(root, 'feed', 'approved');
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(root, 'feed', 'feed.sian.tsx'), 'export default 1');
  writeFileSync(join(dir, 'home.light.1440.png'), png(4, 4, [1, 2, 3]));
  assert.throws(() => buildApproval({ slug: 'feed', quote: ' ', dir }), /승인 근거/);
  const rec = buildApproval({ slug: 'feed', quote: '이대로 가자', dir, now: new Date('2026-12-16T00:00:00Z') });
  writeFileSync(join(dir, 'approval.json'), JSON.stringify(rec));
  assert.deepEqual(verifyApprovals(root), { problems: [], approved: ['feed'] });
  writeFileSync(join(dir, 'home.light.1440.png'), png(4, 4, [9, 9, 9]));
  writeFileSync(join(dir, 'extra.light.1440.png'), png(4, 4, [9, 9, 9]));
  const { problems } = verifyApprovals(root);
  assert.equal(problems.length, 2, problems.join('\n'));
  assert.match(problems.join('\n'), /승인 뒤 이미지가 바뀌었다/);
  assert.match(problems.join('\n'), /승인 기록에 없는 이미지/);
});
