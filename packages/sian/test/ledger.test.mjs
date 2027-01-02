import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { generateKeyPairSync, sign } from 'node:crypto';
import { mkdirSync, mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { PNG } from 'pngjs';
import { approveSlug, guardApprovals, sha256, sourceTreeHash, verifyApprovals } from '../lib/core.mjs';
import { LEDGER_KEYS, LEDGER_LEGACY, canonical, checkReceiptForApprove, computeReceiptId, ledgerCheck, verifyEnvelope } from '../lib/ledger.mjs';

const BIN = fileURLToPath(new URL('../bin/hana-sian.mjs', import.meta.url));
const FIXED_KEY_ID = 'hana-harness-sian-2027-01';
const REPO = 'dokdo2013/hanana';

/* ── 시험용 임시 키(저장하지 않는다) ─────────────────────────────── */

function keypair(keyId = 'test-key') {
  const { publicKey, privateKey } = generateKeyPairSync('ed25519');
  const spki = publicKey.export({ type: 'spki', format: 'der' }).toString('base64');
  return { keyId, privateKey, keys: [{ keyId, alg: 'Ed25519', spki }] };
}
const K = keypair();
const OTHER = keypair('test-key'); // 같은 keyId, 다른 키

function seal(payload, { privateKey = K.privateKey, keyId = K.keyId, fixId = true } = {}) {
  const p = fixId ? { ...payload, receiptId: computeReceiptId(payload) } : payload;
  const sig = sign(null, Buffer.from(canonical(p), 'utf8'), privateKey).toString('base64');
  return { alg: 'Ed25519', keyId, payload: p, sig };
}

function png(w, h, rgb) {
  const p = new PNG({ width: w, height: h });
  for (let i = 0; i < w * h; i++) p.data.set([...rgb, 255], i * 4);
  return PNG.sync.write(p);
}

const sh = (cwd, ...args) => execFileSync('git', args, { cwd, stdio: 'pipe', encoding: 'utf8' });
function repo() {
  const top = mkdtempSync(join(tmpdir(), 'sian-ledger-'));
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
function slugWithShots(root, slug, colors = { home: [1, 2, 3], list: [4, 5, 6] }) {
  mkdirSync(join(root, slug, 'shots'), { recursive: true });
  writeFileSync(join(root, slug, `${slug}.sian.tsx`), `export default '${slug}'`);
  writeFileSync(join(root, slug, 'shots', '_board.light.png'), png(4, 4, [9, 9, 9]));
  for (const [screen, rgb] of Object.entries(colors)) writeFileSync(join(root, slug, 'shots', `${screen}.light.1440.png`), png(4, 4, rgb));
}
const recPath = (root, slug) => join(root, slug, 'approved', 'approval.json');
const shotHashes = (root, slug) => {
  const d = join(root, slug, 'shots');
  return Object.fromEntries(readdirSync(d).filter((f) => f.endsWith('.png')).sort().map((f) => [f, sha256(readFileSync(join(d, f)))]));
};

/** 지금 작업 트리 상태에 맞는 payload(receiptId 제외). */
function payloadFor({ top, root, slug, prev = null, overrides = {} }) {
  const files = shotHashes(root, slug);
  return {
    kind: 'hana-sian-approval',
    v: 1,
    eventId: 'um_test1',
    threadId: 'th_test1',
    approvedAt: '2027-01-02T08:00:00.000Z',
    quote: '이대로 승인',
    repo: REPO,
    slug,
    sourceCommit: sh(top, 'rev-parse', 'HEAD').trim(),
    sourceTreeHash: sourceTreeHash(join(root, slug)),
    prevApprovalHash: prev,
    files,
    presented: [{ fileId: 'f_board', sha256: files['_board.light.png'], name: '_board.light.png' }],
    issuedAt: '2027-01-02T08:00:01.000Z',
    ...overrides,
  };
}

const cli = (cwd, ...args) => spawnSync(process.execPath, [BIN, ...args], { cwd, encoding: 'utf8' });

/* ── canonical·봉투 ───────────────────────────────────────────── */

test('canonical: 키 재귀 정렬, 배열 순서 유지, 공백 없음', () => {
  assert.equal(canonical({ b: 1, a: { d: [3, { z: 1, y: 2 }], c: null } }), '{"a":{"c":null,"d":[3,{"y":2,"z":1}]},"b":1}');
  assert.equal(canonical(['b', 'a']), '["b","a"]');
});

test('고정 공개키와 레거시 목록은 패키지에 박혀 있다', () => {
  assert.deepEqual(LEDGER_KEYS.map((k) => [k.keyId, k.alg, k.spki]), [[FIXED_KEY_ID, 'Ed25519', 'MCowBQYDK2VwAyEAabO5pl+2zuXP23W35qzrRXW0BcG4w4jc5Y/nyXy82O8=']]);
  assert.deepEqual(Object.keys(LEDGER_LEGACY), [REPO]);
  assert.equal(Object.keys(LEDGER_LEGACY[REPO]).length, 22);
  assert.equal(LEDGER_LEGACY[REPO].feed, 'e8f9691e5464d33f9dc00f162ac5ae028322dae0d8d1c283927ebdb629dc8ba9');
});

test('verifyEnvelope: 정상 통과, payload 한 글자 변조·다른 키·모르는 keyId·receiptId 변조는 실패', () => {
  const { top, root } = repo();
  slugWithShots(root, 'feed');
  commit(top, 'init');
  const env = seal(payloadFor({ top, root, slug: 'feed' }));
  assert.deepEqual(verifyEnvelope(env, K.keys), { ok: true, problems: [], payload: env.payload });
  assert.match(env.payload.receiptId, /^sar_[0-9a-f]{24}$/);

  // payload 한 글자 변조
  const tampered = { ...env, payload: { ...env.payload, quote: '이대로 승인!' } };
  const t = verifyEnvelope(tampered, K.keys);
  assert.equal(t.ok, false);
  assert.match(t.problems.join('\n'), /서명이 맞지 않는다/);
  // 다른 키로 서명(같은 keyId)
  const other = seal(payloadFor({ top, root, slug: 'feed' }), { privateKey: OTHER.privateKey });
  assert.equal(verifyEnvelope(other, K.keys).ok, false);
  assert.equal(verifyEnvelope(other, OTHER.keys).ok, true);
  // 고정키(CLI 기본)로는 시험 키 영수증이 통과하지 않는다
  assert.match(verifyEnvelope({ ...env, keyId: FIXED_KEY_ID }).problems.join('\n'), /서명이 맞지 않는다/);
  assert.match(verifyEnvelope(env).problems.join('\n'), /모르는 keyId/);
  // receiptId 변조(서명은 변조된 payload에 맞게 다시 해도) 실패
  const badId = seal({ ...env.payload, receiptId: 'sar_000000000000000000000000' }, { fixId: false });
  const b = verifyEnvelope(badId, K.keys);
  assert.equal(b.ok, false);
  assert.match(b.problems.join('\n'), /receiptId/);
  // alg·sig 형식
  assert.equal(verifyEnvelope({ ...env, alg: 'RS256' }, K.keys).ok, false);
  assert.equal(verifyEnvelope({ ...env, sig: 'not base64!' }, K.keys).ok, false);
});

/* ── approve --receipt ───────────────────────────────────────── */

test('approve --receipt: 모든 조건이 맞으면 version 3, verify는 서명·기록 일치까지 본다', () => {
  const { top, root } = repo();
  slugWithShots(root, 'feed');
  commit(top, 'init');
  const env = seal(payloadFor({ top, root, slug: 'feed' }));
  const { rec } = approveSlug({ root, slug: 'feed', receipt: env, keys: K.keys });
  assert.equal(rec.version, 3);
  assert.deepEqual(Object.keys(rec), ['version', 'slug', 'approvedAt', 'quote', 'commit', 'sourceTreeHash', 'prevApprovalHash', 'approvalRef', 'files', 'ledger']);
  assert.equal(rec.approvalRef, 'um_test1');
  assert.equal(rec.quote, '이대로 승인');
  assert.equal(rec.commit, env.payload.sourceCommit);
  assert.equal(rec.prevApprovalHash, null);
  assert.deepEqual(rec.ledger, env);
  assert.deepEqual(JSON.parse(readFileSync(recPath(root, 'feed'), 'utf8')), rec);
  assert.deepEqual(verifyApprovals(root, { keys: K.keys }).problems, []);
  // 고정키로는 시험 키 서명이 안 맞는다
  assert.match(verifyApprovals(root).problems.join('\n'), /모르는 keyId/);
  // 기록을 영수증과 다르게 고치면 verify 실패
  for (const [field, value] of [['quote', '다른 말'], ['approvedAt', '2027-01-01T00:00:00.000Z'], ['approvalRef', 'um_other'], ['sourceTreeHash', 'a'.repeat(64)], ['prevApprovalHash', 'b'.repeat(64)], ['commit', 'c'.repeat(40)]]) {
    writeFileSync(recPath(root, 'feed'), JSON.stringify({ ...rec, [field]: value }));
    assert.match(verifyApprovals(root, { keys: K.keys }).problems.join('\n'), new RegExp(`기록 ${field}`), field);
  }
  writeFileSync(recPath(root, 'feed'), JSON.stringify({ ...rec, files: { ...rec.files, 'home.light.1440.png': 'c'.repeat(64) } }));
  assert.match(verifyApprovals(root, { keys: K.keys }).problems.join('\n'), /기록 files가 영수증/);
});

test('approve --receipt: files 집합·sourceCommit·prevApprovalHash·slug·소스 해시 불일치는 거부하고 아무것도 쓰지 않는다', () => {
  const { top, root } = repo();
  slugWithShots(root, 'feed');
  slugWithShots(root, 'other');
  commit(top, 'init');
  const base = payloadFor({ top, root, slug: 'feed' });
  const bad = (overrides, re) => {
    assert.throws(() => approveSlug({ root, slug: 'feed', receipt: seal({ ...base, ...overrides }), keys: K.keys }), re);
  };
  // files: 한 장 빠짐, 한 장 더 있음, 해시 다름
  const { 'list.light.1440.png': _drop, ...fewer } = base.files;
  bad({ files: fewer }, /files가 지금 shots/);
  bad({ files: { ...base.files, 'extra.light.1440.png': 'd'.repeat(64) } }, /files가 지금 shots/);
  bad({ files: { ...base.files, 'home.light.1440.png': 'd'.repeat(64) } }, /files가 지금 shots/);
  bad({ sourceCommit: 'e'.repeat(40) }, /sourceCommit/);
  bad({ prevApprovalHash: 'f'.repeat(64) }, /prevApprovalHash/);
  bad({ sourceTreeHash: '0'.repeat(64) }, /sourceTreeHash/);
  bad({ slug: 'other' }, /slug\(other\)/);
  // shots에 영수증에 없는 이미지가 새로 생김
  writeFileSync(join(root, 'feed', 'shots', 'late.light.1440.png'), png(4, 4, [7, 7, 7]));
  assert.throws(() => approveSlug({ root, slug: 'feed', receipt: seal(base), keys: K.keys }), /files가 지금 shots/);
  // --receipt와 --quote를 같이
  assert.throws(() => approveSlug({ root, slug: 'feed', quote: 'x', receipt: seal(base), keys: K.keys }), /같이 주지 않는다/);
  // repo를 주면 repo도 본다
  assert.throws(() => approveSlug({ root, slug: 'other', receipt: seal(payloadFor({ top, root, slug: 'other' })), keys: K.keys, repo: 'dokdo2013/else' }), /repo/);
  assert.throws(() => readFileSync(recPath(root, 'feed')), /ENOENT/);
});

test('approve --receipt 재승인: prevApprovalHash가 지금 approval.json과 이어져야 하고 guard --require-ledger를 통과한다', () => {
  const { top, root } = repo();
  slugWithShots(root, 'feed');
  commit(top, 'init');
  approveSlug({ root, slug: 'feed', receipt: seal(payloadFor({ top, root, slug: 'feed' })), keys: K.keys });
  const base = commit(top, 'approved v3');
  const h1 = sha256(readFileSync(recPath(root, 'feed')));
  writeFileSync(join(root, 'feed', 'shots', 'home.light.1440.png'), png(4, 4, [200, 1, 1]));
  // 처음 승인처럼 null로 낸 영수증은 거부(다른 승인을 덮어씀)
  assert.throws(() => approveSlug({ root, slug: 'feed', receipt: seal(payloadFor({ top, root, slug: 'feed', overrides: { eventId: 'um_2' } })), keys: K.keys }), /prevApprovalHash/);
  const again = approveSlug({ root, slug: 'feed', receipt: seal(payloadFor({ top, root, slug: 'feed', prev: h1, overrides: { eventId: 'um_2' } })), keys: K.keys });
  assert.equal(again.rec.prevApprovalHash, h1);
  assert.deepEqual(guardApprovals({ root, baseRef: base, requireLedger: true, repo: REPO, keys: K.keys }).problems, []);
  // 다른 레포 영수증은 guard가 거부
  assert.match(guardApprovals({ root, baseRef: base, requireLedger: true, repo: 'dokdo2013/else', keys: K.keys }).problems.join('\n'), /repo/);
});

test('checkReceiptForApprove: 직접 호출', () => {
  const { top, root } = repo();
  slugWithShots(root, 'feed');
  commit(top, 'init');
  const p = payloadFor({ top, root, slug: 'feed' });
  const args = { envelope: seal(p), slug: 'feed', files: p.files, sourceCommit: p.sourceCommit, sourceTreeHash: p.sourceTreeHash, prevApprovalHash: null, keys: K.keys };
  assert.deepEqual(checkReceiptForApprove(args), []);
  assert.equal(checkReceiptForApprove({ ...args, keys: OTHER.keys }).length, 1);
  assert.match(checkReceiptForApprove({ ...args, prevApprovalHash: 'a'.repeat(64) }).join('\n'), /prevApprovalHash/);
});

/* ── ledger ──────────────────────────────────────────────────── */

test('ledger: 레거시 바이트 일치만 통과, 1바이트 변경·서명 없는 새 승인·다른 레포 영수증은 실패', () => {
  const { top, root } = repo();
  slugWithShots(root, 'old');
  slugWithShots(root, 'fresh');
  slugWithShots(root, 'signed');
  commit(top, 'init');
  approveSlug({ root, slug: 'old', quote: '예전 승인' });
  const oldBytes = readFileSync(recPath(root, 'old'));
  const legacy = { [REPO]: { old: sha256(oldBytes) } };
  approveSlug({ root, slug: 'signed', receipt: seal(payloadFor({ top, root, slug: 'signed' })), keys: K.keys });

  let r = ledgerCheck({ root, repo: REPO, legacy, keys: K.keys });
  assert.deepEqual(r, { problems: [], signed: ['signed'], legacy: ['old'] });

  // 1바이트 변경(끝 줄바꿈 하나 더)
  writeFileSync(recPath(root, 'old'), Buffer.concat([oldBytes, Buffer.from('\n')]));
  r = ledgerCheck({ root, repo: REPO, legacy, keys: K.keys });
  assert.equal(r.problems.length, 1);
  assert.match(r.problems[0], /^old: 레거시 고정값과 바이트가 다르다/);
  writeFileSync(recPath(root, 'old'), oldBytes);

  // 서명 없는 새 승인(--unsigned)
  approveSlug({ root, slug: 'fresh', quote: '서명 없이' });
  r = ledgerCheck({ root, repo: REPO, legacy, keys: K.keys });
  assert.deepEqual(r.problems.map((p) => p.split(':')[0]), ['fresh']);
  assert.match(r.problems[0], /서명 없는 승인/);
  assert.match(r.problems[0], /sian_receipt/);

  // 다른 레포 목록·다른 레포 영수증
  r = ledgerCheck({ root, repo: 'dokdo2013/else', legacy, keys: K.keys });
  assert.deepEqual(r.problems.map((p) => p.split(':')[0]).sort(), ['fresh', 'old', 'signed']);
  // 고정키(CLI)로는 시험 키 서명이 무효
  r = ledgerCheck({ root, repo: REPO, legacy, keys: LEDGER_KEYS });
  assert.ok(r.problems.some((p) => p.startsWith('signed:')));
  assert.throws(() => ledgerCheck({ root, repo: '' }), /--repo/);
});

test('ledger CLI: --repo 필수, 서명 없는 승인이면 실패', () => {
  const { top, root } = repo();
  slugWithShots(root, 'brandnew');
  slugWithShots(root, 'feed');
  commit(top, 'init');
  approveSlug({ root, slug: 'brandnew', quote: 'q' });
  approveSlug({ root, slug: 'feed', quote: 'q' });
  const noRepo = cli(top, 'ledger', root);
  assert.equal(noRepo.status, 1);
  assert.match(noRepo.stderr, /--repo/);
  const r = cli(top, 'ledger', root, '--repo', REPO);
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stderr, /brandnew: 서명 없는 승인/);
  // 고정 레거시 목록에 있는 slug라도 바이트가 다르면 실패
  assert.match(r.stderr, /feed: 레거시 고정값과 바이트가 다르다/);
  // 승인이 없으면 통과
  const empty = repo();
  const ok = cli(empty.top, 'ledger', empty.root, '--repo', REPO);
  assert.equal(ok.status, 0, ok.stderr);
  assert.match(ok.stdout, /서명 0벌, 레거시 0벌/);
});

/* ── guard --require-ledger ─────────────────────────────────── */

test('guard --require-ledger: 바뀌거나 새로 생긴 unsigned 기록은 거부, 바뀌지 않은 옛 기록은 통과', () => {
  const { top, root } = repo();
  slugWithShots(root, 'feed');
  commit(top, 'init');
  approveSlug({ root, slug: 'feed', quote: '1차' });
  const base = commit(top, 'approved v2');
  const h1 = sha256(readFileSync(recPath(root, 'feed')));
  // 바뀌지 않은 v2 기록은 통과
  assert.deepEqual(guardApprovals({ root, baseRef: base, requireLedger: true, repo: REPO, keys: K.keys }).problems, []);
  // 사슬은 이어졌지만 unsigned 재승인
  writeFileSync(join(root, 'feed', 'shots', 'home.light.1440.png'), png(4, 4, [50, 60, 70]));
  approveSlug({ root, slug: 'feed', quote: '2차', forceReapprove: true, prevHash: h1, approvalRef: 'x' });
  assert.deepEqual(guardApprovals({ root, baseRef: base }).problems, []);
  const p = guardApprovals({ root, baseRef: base, requireLedger: true, repo: REPO, keys: K.keys }).problems;
  assert.equal(p.length, 1);
  assert.match(p[0], /^feed: 바뀐 승인에 유효한 원장 영수증 서명이 없다/);
  // CLI도 같다(고정키)
  const r = cli(top, 'guard', root, '--base-ref', base, '--require-ledger', '--repo', REPO);
  assert.equal(r.status, 1, r.stdout);
  assert.match(r.stderr, /원장 영수증 서명이 없다/);
  const noRepo = cli(top, 'guard', root, '--base-ref', base, '--require-ledger');
  assert.equal(noRepo.status, 1);
  assert.match(noRepo.stderr, /--repo/);
  // 새 slug의 unsigned 승인
  sh(top, 'checkout', '--', '.');
  slugWithShots(root, 'fresh');
  commit(top, 'fresh src');
  approveSlug({ root, slug: 'fresh', quote: 'q' });
  assert.match(guardApprovals({ root, baseRef: base, requireLedger: true, repo: REPO, keys: K.keys }).problems.join('\n'), /fresh: 새 승인에 유효한 원장 영수증/);
  assert.throws(() => guardApprovals({ root, baseRef: base, requireLedger: true }), /--repo/);
});

/* ── approve CLI ─────────────────────────────────────────────── */

test('approve CLI: --quote 단독은 거부(원장 영수증 안내), --unsigned와 함께면 version 2, 시험 키 영수증은 고정키에서 거부', () => {
  const { top, root } = repo();
  slugWithShots(root, 'feed');
  slugWithShots(root, 'plain');
  commit(top, 'init');
  const alone = cli(top, 'approve', 'feed', root, '--quote', '이대로');
  assert.equal(alone.status, 1);
  assert.match(alone.stderr, /원장 영수증/);
  assert.match(alone.stderr, /sian_receipt/);
  assert.match(alone.stderr, /--receipt/);
  assert.match(alone.stderr, /--unsigned/);
  assert.throws(() => readFileSync(recPath(root, 'feed')), /ENOENT/);

  // 시험 키로 서명한 영수증(고정 keyId)은 CLI 고정키에서 서명 불일치
  const receiptFile = join(top, 'receipt.json');
  writeFileSync(receiptFile, JSON.stringify(seal(payloadFor({ top, root, slug: 'feed' }), { keyId: FIXED_KEY_ID })));
  const forged = cli(top, 'approve', 'feed', root, '--receipt', receiptFile);
  assert.equal(forged.status, 1);
  assert.match(forged.stderr, /서명이 맞지 않는다/);
  // --receipt와 --unsigned 같이
  assert.equal(cli(top, 'approve', 'feed', root, '--receipt', receiptFile, '--unsigned').status, 1);
  // 읽을 수 없는 영수증
  writeFileSync(join(top, 'bad.json'), '{');
  assert.match(cli(top, 'approve', 'feed', root, '--receipt', join(top, 'bad.json')).stderr, /원장 영수증을 읽지 못했다/);

  const ok = cli(top, 'approve', 'plain', root, '--quote', '원장 없는 레포', '--unsigned');
  assert.equal(ok.status, 0, ok.stderr);
  assert.equal(JSON.parse(readFileSync(recPath(root, 'plain'), 'utf8')).version, 2);
});
