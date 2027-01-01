import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { PNG } from 'pngjs';
import {
  approveSlug,
  boardName,
  buildApproval,
  checkCoverage,
  comparePng,
  duplicateScreenHashes,
  guardApprovals,
  lintCss,
  lintSianDir,
  lintSource,
  pngName,
  sha256,
  sourceTreeHash,
  verifyApprovals,
} from '../lib/core.mjs';
import { expectSian } from '../lib/playwright.mjs';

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

/* ── Phase A 안전장치 ─────────────────────────────────────────── */

const sh = (cwd, ...args) => execFileSync('git', args, { cwd, stdio: 'pipe', encoding: 'utf8' });
function repo() {
  const top = mkdtempSync(join(tmpdir(), 'sian-git-'));
  sh(top, 'init', '-q', '-b', 'main');
  sh(top, 'config', 'user.email', 't@t');
  sh(top, 'config', 'user.name', 't');
  sh(top, 'config', 'commit.gpgsign', 'false');
  const root = join(top, 'sian');
  mkdirSync(root);
  return { top, root };
}
const commit = (top, msg = 'c') => {
  sh(top, 'add', '-A');
  sh(top, 'commit', '-q', '--allow-empty', '-m', msg);
  return sh(top, 'rev-parse', 'HEAD').trim();
};
/** slug 폴더(시안 소스 + shots)를 만든다. colors는 화면 이름 → 색. */
function slugWithShots(root, slug, colors = { home: [1, 2, 3], list: [4, 5, 6] }) {
  mkdirSync(join(root, slug, 'shots'), { recursive: true });
  writeFileSync(join(root, slug, `${slug}.sian.tsx`), `export default '${slug}'`);
  for (const [screen, rgb] of Object.entries(colors)) writeFileSync(join(root, slug, 'shots', `${screen}.light.1440.png`), png(4, 4, rgb));
}
const recPath = (root, slug) => join(root, slug, 'approved', 'approval.json');
const readRec = (root, slug) => JSON.parse(readFileSync(recPath(root, slug), 'utf8'));
const recHash = (root, slug) => sha256(readFileSync(recPath(root, slug)));

test('approve: 커밋 안 된 변경·커밋 없음·slug 여러 개를 거부한다', () => {
  const { top, root } = repo();
  slugWithShots(root, 'feed');
  // 커밋이 하나도 없다 → commit을 못 얻는다
  assert.throws(() => approveSlug({ root, slug: 'feed', quote: '좋다' }), /커밋을 얻지 못했다/);
  commit(top, 'init');
  // 시안 소스를 고친 채 커밋하지 않음
  writeFileSync(join(root, 'feed', 'feed.sian.tsx'), 'export default "changed"');
  assert.throws(() => approveSlug({ root, slug: 'feed', quote: '좋다' }), /커밋 안 된 변경/);
  commit(top, 'src');
  // git 저장소가 아닌 임시 폴더: skipGit 없이는 거부
  const plain = mkdtempSync(join(tmpdir(), 'sian-plain-'));
  slugWithShots(plain, 'feed');
  assert.throws(() => approveSlug({ root: plain, slug: 'feed', quote: '좋다' }), /커밋을 얻지 못했다/);
  const ok = approveSlug({ root: plain, slug: 'feed', quote: '좋다', skipGit: true });
  assert.equal(ok.rec.version, 2);
  assert.equal(ok.rec.commit, null);
  // slug 여러 개
  assert.throws(() => approveSlug({ root, slug: 'feed,list', quote: '좋다' }), /slug 하나만/);
  assert.throws(() => approveSlug({ root, slug: 'a b', quote: '좋다' }), /slug 하나만/);
  // 정상
  const good = approveSlug({ root, slug: 'feed', quote: '이대로 가자', approvalRef: ' https://example.com/thread/1 ' });
  assert.equal(good.rec.version, 2);
  assert.match(good.rec.commit, /^[0-9a-f]{40}$/);
  assert.equal(good.rec.prevApprovalHash, null);
  assert.equal(good.rec.approvalRef, 'https://example.com/thread/1');
  assert.equal(good.rec.sourceTreeHash, sourceTreeHash(join(root, 'feed')));
  assert.match(good.rec.sourceTreeHash, /^[0-9a-f]{64}$/);
  assert.deepEqual(verifyApprovals(root), { problems: [], approved: ['feed'] });
});

test('approve: 재승인은 --force-reapprove + 맞는 prev-hash여야 하고 기록이 사슬로 이어진다', () => {
  const { top, root } = repo();
  slugWithShots(root, 'feed');
  commit(top, 'init');
  const first = approveSlug({ root, slug: 'feed', quote: '1차 승인' });
  commit(top, 'approved');
  const h1 = recHash(root, 'feed');
  // 새로 찍은 화면(색이 다름)
  writeFileSync(join(root, 'feed', 'shots', 'home.light.1440.png'), png(4, 4, [200, 1, 1]));
  // 플래그 없이 덮어쓰기 거부(자가 재승인 금지)
  assert.throws(() => approveSlug({ root, slug: 'feed', quote: '다시' }), /이미 승인돼 있다/);
  // --force-reapprove만, prev-hash 없음
  assert.throws(() => approveSlug({ root, slug: 'feed', quote: '다시', forceReapprove: true }), /--prev-hash/);
  // 틀린 해시
  assert.throws(() => approveSlug({ root, slug: 'feed', quote: '다시', forceReapprove: true, prevHash: sha256('x') }), /다르다/);
  // 거부했으니 기록은 그대로
  assert.equal(recHash(root, 'feed'), h1);
  assert.equal(first.rec.files['home.light.1440.png'], readRec(root, 'feed').files['home.light.1440.png']);
  // 맞는 해시
  const again = approveSlug({ root, slug: 'feed', quote: '현우님 재승인', forceReapprove: true, prevHash: h1 });
  assert.equal(again.rec.prevApprovalHash, h1);
  assert.notEqual(again.rec.files['home.light.1440.png'], first.rec.files['home.light.1440.png']);
  // 처음 승인에 force를 쓰면 거부
  slugWithShots(root, 'other');
  commit(top, 'again');
  assert.throws(() => approveSlug({ root, slug: 'other', quote: 'q', forceReapprove: true, prevHash: h1 }), /처음 승인/);
});

test('verify: version 2 기록은 commit·해시 형식을 본다, version 1은 그대로 통과', () => {
  const root = mkdtempSync(join(tmpdir(), 'sian-'));
  slugWithShots(root, 'feed');
  const { rec } = approveSlug({ root, slug: 'feed', quote: 'q', skipGit: true });
  // commit null(skipGit) → verify가 잡는다
  assert.match(verifyApprovals(root).problems.join('\n'), /commit이 비었다/);
  writeFileSync(recPath(root, 'feed'), JSON.stringify({ ...rec, commit: 'a'.repeat(40), sourceTreeHash: 'zz', prevApprovalHash: 'nope' }));
  const p = verifyApprovals(root).problems.join('\n');
  assert.match(p, /sourceTreeHash 형식/);
  assert.match(p, /prevApprovalHash 형식/);
  writeFileSync(recPath(root, 'feed'), JSON.stringify({ ...rec, commit: 'a'.repeat(40) }));
  assert.deepEqual(verifyApprovals(root).problems, []);
  // version 1(commit null)은 예전처럼 통과
  const { version, sourceTreeHash: _s, prevApprovalHash: _p, approvalRef: _r, ...v1 } = rec;
  writeFileSync(recPath(root, 'feed'), JSON.stringify({ ...v1, version: 1 }));
  assert.equal(version, 2);
  assert.deepEqual(verifyApprovals(root).problems, []);
});

test('verify: 서로 다른 화면의 이미지가 같으면 경고(보드·같은 화면의 테마 차이는 제외)', () => {
  const root = mkdtempSync(join(tmpdir(), 'sian-'));
  slugWithShots(root, 'feed', { home: [7, 7, 7], list: [7, 7, 7], detail: [8, 8, 8] });
  writeFileSync(join(root, 'feed', 'shots', '_board.light.png'), png(4, 4, [7, 7, 7]));
  writeFileSync(join(root, 'feed', 'shots', 'home.dark.1440.png'), png(4, 4, [7, 7, 7]));
  approveSlug({ root, slug: 'feed', quote: 'q', skipGit: true });
  const r = verifyApprovals(root);
  assert.equal(r.warnings.length, 1, r.warnings.join('\n'));
  assert.match(r.warnings[0], /home\.dark\.1440\.png = home\.light\.1440\.png = list\.light\.1440\.png|list\.light\.1440\.png/);
  assert.ok(!r.warnings[0].includes('_board'));
  assert.ok(!r.warnings[0].includes('detail'));
  assert.deepEqual(duplicateScreenHashes({ 'a.light.1.png': 'h', 'a.dark.1.png': 'h' }), []);
  assert.deepEqual(duplicateScreenHashes({ 'a.light.1.png': 'h', 'b.light.1.png': 'h', '_board.light.png': 'h' }), [['a.light.1.png', 'b.light.1.png']]);
});

test('guard: 삭제·무단 변경·옛 승인으로 되돌림·commit 없음을 막고, 이어진 재승인은 통과', () => {
  const { top, root } = repo();
  slugWithShots(root, 'feed');
  commit(top, 'init');
  approveSlug({ root, slug: 'feed', quote: '1차' });
  const base = commit(top, 'base approved');
  const baseRef = base;
  assert.deepEqual(guardApprovals({ root, baseRef }).problems, []);
  const oldRecord = readFileSync(recPath(root, 'feed'));
  const oldImage = readFileSync(join(root, 'feed', 'approved', 'home.light.1440.png'));

  // 무단 변경: 이미지와 기록을 손으로 바꿔 끼움(prevApprovalHash 없음)
  const rec = readRec(root, 'feed');
  const fakeImage = png(4, 4, [99, 99, 99]);
  writeFileSync(join(root, 'feed', 'approved', 'home.light.1440.png'), fakeImage);
  writeFileSync(recPath(root, 'feed'), JSON.stringify({ ...rec, files: { ...rec.files, 'home.light.1440.png': sha256(fakeImage) } }));
  assert.match(guardApprovals({ root, baseRef }).problems.join('\n'), /이어지지 않는다/);
  // 다른 해시로 이어 붙여도 거부
  writeFileSync(recPath(root, 'feed'), JSON.stringify({ ...rec, prevApprovalHash: sha256('other'), files: { ...rec.files, 'home.light.1440.png': sha256(fakeImage) } }));
  assert.match(guardApprovals({ root, baseRef }).problems.join('\n'), /이어지지 않는다/);
  // base 기록 해시로 이어 붙이면 통과(의도한 재승인)
  writeFileSync(recPath(root, 'feed'), JSON.stringify({ ...rec, prevApprovalHash: sha256(oldRecord), files: { ...rec.files, 'home.light.1440.png': sha256(fakeImage) } }));
  const okRun = guardApprovals({ root, baseRef });
  assert.deepEqual(okRun.problems, []);
  assert.deepEqual(okRun.changed, ['feed']);

  // CLI 경로로 재승인한 기록도 통과
  writeFileSync(recPath(root, 'feed'), oldRecord);
  writeFileSync(join(root, 'feed', 'approved', 'home.light.1440.png'), oldImage);
  writeFileSync(join(root, 'feed', 'shots', 'home.light.1440.png'), png(4, 4, [50, 60, 70]));
  approveSlug({ root, slug: 'feed', quote: '2차', forceReapprove: true, prevHash: sha256(oldRecord), approvalRef: 'thread#2' });
  assert.deepEqual(guardApprovals({ root, baseRef, requireApprovalRef: true }).problems, []);
  const second = commit(top, 'reapproved');

  // 되돌림: base가 2차 승인일 때 1차 기록·이미지로 되돌린 작업 트리
  writeFileSync(recPath(root, 'feed'), oldRecord);
  writeFileSync(join(root, 'feed', 'approved', 'home.light.1440.png'), oldImage);
  assert.match(guardApprovals({ root, baseRef: second }).problems.join('\n'), /되돌린/);
  sh(top, 'checkout', '--', '.');

  // 삭제
  rmSync(join(root, 'feed'), { recursive: true });
  assert.match(guardApprovals({ root, baseRef: second }).problems.join('\n'), /사라졌다/);
  sh(top, 'checkout', '--', '.');
  rmSync(join(root, 'feed', 'approved'), { recursive: true });
  assert.match(guardApprovals({ root, baseRef: second }).problems.join('\n'), /사라졌다/);
  sh(top, 'checkout', '--', '.');

  // 없는 ref
  assert.throws(() => guardApprovals({ root, baseRef: 'no-such-ref' }), /base ref/);
});

test('guard: version 2 commit null 거부, --require-approval-ref는 새·바뀐 승인에만', () => {
  const { top, root } = repo();
  slugWithShots(root, 'feed');
  commit(top, 'init');
  const base = commit(top, 'empty base');
  // 기록 없는 base → 새 승인
  approveSlug({ root, slug: 'feed', quote: 'q' });
  assert.deepEqual(guardApprovals({ root, baseRef: base }).problems, []);
  assert.match(guardApprovals({ root, baseRef: base, requireApprovalRef: true }).problems.join('\n'), /approvalRef/);
  // commit null(skipGit로 만든 기록)
  rmSync(join(root, 'feed', 'approved'), { recursive: true });
  approveSlug({ root, slug: 'feed', quote: 'q', skipGit: true, approvalRef: 'ref' });
  assert.match(guardApprovals({ root, baseRef: base, requireApprovalRef: true }).problems.join('\n'), /commit이 null/);
  // 바뀌지 않은 옛 승인에는 approvalRef를 요구하지 않는다
  rmSync(join(root, 'feed', 'approved'), { recursive: true });
  approveSlug({ root, slug: 'feed', quote: 'q' });
  const withApproval = commit(top, 'approved');
  assert.deepEqual(guardApprovals({ root, baseRef: withApproval, requireApprovalRef: true }).problems, []);
});

test('coverage: 누락·빈 기록·빚 통과·빚 밖 누락을 가른다', () => {
  const root = mkdtempSync(join(tmpdir(), 'sian-'));
  slugWithShots(root, 'feed', { home: [1, 1, 1], list: [2, 2, 2] });
  slugWithShots(root, 'old', { a: [3, 3, 3] });
  writeFileSync(join(root, 'feed', 'shots', '_board.light.png'), png(4, 4, [9, 9, 9]));
  approveSlug({ root, slug: 'feed', quote: 'q', skipGit: true });
  approveSlug({ root, slug: 'old', quote: 'q', skipGit: true });
  const line = (slug, file, ok = true) => JSON.stringify({ slug, file, ok, ratio: ok ? 0 : 0.5, baseRef: null, ts: '2027-01-01T00:00:00Z' });

  // 빈 기록
  assert.match(checkCoverage({ root, reportText: '' }).problems.join('\n'), /coverage 기록이 비었다/);
  // 일부 누락(_board는 요구하지 않는다) + 빚 없음
  let r = checkCoverage({ root, reportText: [line('feed', 'home.light.1440.png')].join('\n') });
  assert.deepEqual(r.problems.map((p) => p.split(':')[0]), ['feed/list.light.1440.png', 'old/a.light.1440.png']);
  // ok:false는 통과로 치지 않는다
  r = checkCoverage({ root, reportText: [line('feed', 'home.light.1440.png'), line('feed', 'list.light.1440.png', false), line('old', 'a.light.1440.png')].join('\n') });
  assert.deepEqual(r.problems.map((p) => p.split(':')[0]), ['feed/list.light.1440.png']);
  // 같은 파일이 실패 뒤 통과로 다시 찍히면 통과
  r = checkCoverage({ root, reportText: [line('feed', 'home.light.1440.png'), line('feed', 'list.light.1440.png', false), line('feed', 'list.light.1440.png'), line('old', 'a.light.1440.png')].join('\n') });
  assert.deepEqual(r.problems, []);
  assert.equal(r.covered.length, 3);
  // 빚: old를 빼도 통과
  const debt = { exemptSlugs: ['old'] };
  r = checkCoverage({ root, reportText: [line('feed', 'home.light.1440.png'), line('feed', 'list.light.1440.png')].join('\n'), debt });
  assert.deepEqual(r.problems, []);
  // 빚 초과: 빚 밖 slug(feed)가 빠지면 거부
  r = checkCoverage({ root, reportText: line('old', 'a.light.1440.png'), debt });
  assert.equal(r.problems.length, 2);
  // 빚 목록의 slug가 이미 다 통과했거나 없어졌으면 경고(빚은 줄어드는 쪽으로만)
  r = checkCoverage({ root, reportText: [line('feed', 'home.light.1440.png'), line('feed', 'list.light.1440.png'), line('old', 'a.light.1440.png')].join('\n'), debt: { exemptSlugs: ['old', 'gone'] } });
  assert.deepEqual(r.problems, []);
  assert.equal(r.warnings.length, 2);
  // 읽을 수 없는 줄
  assert.match(checkCoverage({ root, reportText: 'not json\n', debt }).problems.join('\n'), /1번째 줄/);
  // 승인된 화면이 없으면 기록이 비어도 비교할 것이 없다
  assert.deepEqual(checkCoverage({ root: mkdtempSync(join(tmpdir(), 'sian-')), reportText: '' }).problems, []);
});

test('expectSian: baseRef의 승인 이미지로 비교하고 coverage 기록을 남긴다', async () => {
  const { top, root } = repo();
  slugWithShots(root, 'feed', { home: [1, 2, 3] });
  commit(top, 'init');
  approveSlug({ root, slug: 'feed', quote: '1차' });
  const base = commit(top, 'approved');
  const cov = join(top, 'out', 'coverage.jsonl');
  const base1 = png(4, 4, [1, 2, 3]);
  const changed = png(4, 4, [200, 100, 50]);
  const page = (buf) => ({ screenshot: async () => buf });
  const args = { dir: root, slug: 'feed', screen: 'home', theme: 'light', viewport: '1440', baseRef: base, coverageFile: cov, outDir: join(top, 'out') };

  // base와 같으면 통과 + 기록
  assert.equal((await expectSian(page(base1), args)).ok, true);
  assert.equal(JSON.parse(readFileSync(cov, 'utf8').trim()).ok, true);
  // 구현이 바뀌었고 승인 이미지도 같은 PR에서 구현에 맞춰 바꿔 끼움: base 기준이라 실패
  const rec = readRec(root, 'feed');
  writeFileSync(join(root, 'feed', 'approved', 'home.light.1440.png'), changed);
  writeFileSync(recPath(root, 'feed'), JSON.stringify({ ...rec, files: { 'home.light.1440.png': sha256(changed) } }));
  await assert.rejects(expectSian(page(changed), args), /승인한 시안과 다르다/);
  // allowWorkingTreeApproved라도 prevApprovalHash 사슬이 없으면 여전히 base 기준
  await assert.rejects(expectSian(page(changed), { ...args, allowWorkingTreeApproved: true }), /승인한 시안과 다르다/);
  // 사슬이 이어진 재승인이면 작업 트리 기준 허용
  writeFileSync(recPath(root, 'feed'), JSON.stringify({ ...rec, prevApprovalHash: sha256(sh(top, 'show', `${base}:sian/feed/approved/approval.json`)), files: { 'home.light.1440.png': sha256(changed) } }));
  assert.equal((await expectSian(page(changed), { ...args, allowWorkingTreeApproved: true })).ok, true);
  // baseRef 없이는 예전처럼 작업 트리 기준
  assert.equal((await expectSian(page(changed), { ...args, baseRef: null })).ok, true);
  // 없는 ref
  await assert.rejects(expectSian(page(base1), { ...args, baseRef: 'no-such-ref' }), /찾지 못했다/);
  const lines = readFileSync(cov, 'utf8').trim().split('\n').map((l) => JSON.parse(l));
  assert.equal(lines.length, 5);
  assert.deepEqual(lines.map((l) => l.ok), [true, false, false, true, true]);
  assert.equal(lines[0].slug, 'feed');
  assert.equal(lines[0].file, 'home.light.1440.png');
  assert.equal(lines[0].baseRef, base);
  assert.ok(lines[0].ts);
  // coverage 명령과 이어진다
  assert.equal(existsSync(cov), true);
});
