// hana-sian 승인 원장 영수증(Ed25519) 검사. 명세: hana-sian Phase B 승인 원장 영수증 명세 v1.
// 영수증은 하네스 도구 sian_receipt만 발급한다(개인키는 하네스 데이터 폴더에만). 여기서는 패키지에 고정된 공개키로 오프라인 검사만 한다.
// CLI는 고정키(ledger-keys.json)와 고정 레거시 목록(ledger-legacy.json)만 쓴다. keys·legacy 인자는 시험에서만 바꾼다.
import { createHash, createPublicKey, verify as cryptoVerify } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const RECEIPT_KIND = 'hana-sian-approval';
export const RECEIPT_V = 1;
export const RECEIPT_ALG = 'Ed25519';

const SHA256_RE = /^[0-9a-f]{64}$/;
const COMMIT40_RE = /^[0-9a-f]{40}$/;
const BASE64_RE = /^[A-Za-z0-9+/]+={0,2}$/;
const REPO_RE = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

const readJson = (name) => JSON.parse(readFileSync(new URL(`./${name}`, import.meta.url), 'utf8'));

/** 패키지에 고정된 공개키 목록({keyId, alg, spki}[]). 레포 안에서 바꿀 수 없다(패키지 릴리스로만). */
export const LEDGER_KEYS = Object.freeze(readJson('ledger-keys.json').keys.map((k) => Object.freeze({ ...k })));
/** 패키지에 고정된 레거시 승인 목록: { "<owner/name>": { "<slug>": "<approval.json 바이트 sha256>" } }. 줄어들기만 한다. */
export const LEDGER_LEGACY = Object.freeze(readJson('ledger-legacy.json'));

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const isPlainObject = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);

/** 객체 키를 사전순으로 재귀 정렬한 JSON.stringify(공백 없음). 배열 순서는 그대로. */
export function canonical(x) {
  const sort = (v) => {
    if (Array.isArray(v)) return v.map(sort);
    if (isPlainObject(v)) {
      const out = {};
      for (const k of Object.keys(v).sort()) if (v[k] !== undefined) out[k] = sort(v[k]);
      return out;
    }
    return v;
  };
  return JSON.stringify(sort(x));
}

/** receiptId = "sar_" + sha256(canonical(receiptId를 뺀 payload))의 앞 24자. */
export function computeReceiptId(payload) {
  const { receiptId: _omit, ...rest } = payload;
  return `sar_${sha256(Buffer.from(canonical(rest), 'utf8')).slice(0, 24)}`;
}

function normalizeKeys(keys) {
  const list = Array.isArray(keys) ? keys : Array.isArray(keys?.keys) ? keys.keys : null;
  if (!list) throw new Error('keys는 {keyId, alg, spki} 배열이어야 한다');
  const map = new Map();
  for (const k of list) {
    if (!k || typeof k.keyId !== 'string' || k.alg !== RECEIPT_ALG || typeof k.spki !== 'string') continue;
    const key = createPublicKey({ key: Buffer.from(k.spki, 'base64'), format: 'der', type: 'spki' });
    if (key.asymmetricKeyType !== 'ed25519') continue;
    map.set(k.keyId, key);
  }
  return map;
}

const sameFiles = (a, b) => {
  if (!isPlainObject(a) || !isPlainObject(b)) return false;
  const ka = Object.keys(a).sort();
  const kb = Object.keys(b).sort();
  return ka.length === kb.length && ka.every((k, i) => k === kb[i] && a[k] === b[k]);
};

function payloadShapeProblems(p) {
  const out = [];
  if (p.kind !== RECEIPT_KIND) out.push(`payload.kind가 ${RECEIPT_KIND}가 아니다`);
  if (p.v !== RECEIPT_V) out.push(`payload.v가 ${RECEIPT_V}이 아니다`);
  for (const k of ['receiptId', 'eventId', 'threadId', 'approvedAt', 'quote', 'repo', 'slug', 'issuedAt']) {
    if (typeof p[k] !== 'string' || !p[k]) out.push(`payload.${k}가 비었다`);
  }
  if (typeof p.repo === 'string' && !REPO_RE.test(p.repo)) out.push(`payload.repo 형식이 틀리다: ${p.repo}`);
  if (typeof p.sourceCommit !== 'string' || !COMMIT40_RE.test(p.sourceCommit)) out.push('payload.sourceCommit이 40자 git sha가 아니다');
  if (typeof p.sourceTreeHash !== 'string' || !SHA256_RE.test(p.sourceTreeHash)) out.push('payload.sourceTreeHash 형식이 틀리다');
  if (p.prevApprovalHash !== null && !(typeof p.prevApprovalHash === 'string' && SHA256_RE.test(p.prevApprovalHash))) out.push('payload.prevApprovalHash는 sha256이거나 null이어야 한다');
  if (!isPlainObject(p.files) || !Object.keys(p.files).length) out.push('payload.files가 비었다');
  else for (const [name, h] of Object.entries(p.files)) if (!name.endsWith('.png') || typeof h !== 'string' || !SHA256_RE.test(h)) out.push(`payload.files 항목이 틀리다: ${name}`);
  if (!Array.isArray(p.presented) || !p.presented.length) out.push('payload.presented가 비었다(현우님께 보인 그림이 없다)');
  else if (isPlainObject(p.files)) {
    const fileHashes = new Set(Object.values(p.files));
    for (const it of p.presented) if (!isPlainObject(it) || !fileHashes.has(it.sha256)) out.push('payload.presented에 files에 없는 그림이 있다');
  }
  if (typeof p.receiptId === 'string' && p.receiptId !== computeReceiptId(p)) out.push('payload.receiptId가 payload 내용과 맞지 않는다(변조)');
  return out;
}

/**
 * 봉투 { alg, keyId, payload, sig }의 Ed25519 서명을 고정 공개키(또는 시험용 keys)로 검사한다.
 * 서명은 canonical(payload)의 UTF-8 바이트에 대한 것이다. 서명이 맞아도 payload 형식·receiptId가 틀리면 실패.
 * @returns {{ ok: boolean, problems: string[], payload: object | null }}
 */
export function verifyEnvelope(envelope, keys = LEDGER_KEYS) {
  const problems = [];
  if (!isPlainObject(envelope)) return { ok: false, problems: ['원장 영수증(봉투)이 객체가 아니다'], payload: null };
  const { alg, keyId, payload, sig } = envelope;
  if (alg !== RECEIPT_ALG) problems.push(`봉투 alg가 ${RECEIPT_ALG}가 아니다: ${alg}`);
  const key = typeof keyId === 'string' ? normalizeKeys(keys).get(keyId) : undefined;
  if (!key) problems.push(`모르는 keyId: ${keyId}(패키지에 고정된 공개키로만 검사한다)`);
  if (!isPlainObject(payload)) problems.push('봉투 payload가 객체가 아니다');
  const sigBuf = typeof sig === 'string' && BASE64_RE.test(sig) ? Buffer.from(sig, 'base64') : null;
  if (!sigBuf || sigBuf.length !== 64) problems.push('봉투 sig가 64바이트 base64 Ed25519 서명이 아니다');
  if (problems.length) return { ok: false, problems, payload: isPlainObject(payload) ? payload : null };
  let good = false;
  try {
    good = cryptoVerify(null, Buffer.from(canonical(payload), 'utf8'), key, sigBuf);
  } catch {
    good = false;
  }
  if (!good) return { ok: false, problems: ['원장 영수증 서명이 맞지 않는다(payload 변조·다른 키)'], payload };
  problems.push(...payloadShapeProblems(payload));
  return { ok: problems.length === 0, problems, payload };
}

/**
 * approve --receipt 일치 조건. 봉투 서명 + payload가 지금 승인하려는 상태와 정확히 같은지.
 * files: shots/ PNG 전부의 {이름: sha256}, sourceCommit: HEAD, sourceTreeHash: 지금 소스 해시, prevApprovalHash: 지금 approval.json 해시(없으면 null).
 * @returns {string[]} problems(비었으면 통과)
 */
export function checkReceiptForApprove({ envelope, slug, files, sourceCommit, sourceTreeHash, prevApprovalHash, repo = null, keys = LEDGER_KEYS }) {
  const v = verifyEnvelope(envelope, keys);
  if (!v.ok) return v.problems;
  const p = v.payload;
  const out = [];
  if (p.slug !== slug) out.push(`영수증 slug(${p.slug})가 승인하려는 slug(${slug})와 다르다`);
  if (!sameFiles(p.files, files)) out.push(`영수증 files가 지금 shots/ 이미지 집합과 다르다(영수증 ${Object.keys(p.files).length}장, shots ${Object.keys(files ?? {}).length}장). 현우님께 보인 그림 그대로여야 한다`);
  if (p.sourceCommit !== sourceCommit) out.push(`영수증 sourceCommit(${p.sourceCommit})이 지금 HEAD(${sourceCommit ?? 'null'})와 다르다`);
  if (p.sourceTreeHash !== sourceTreeHash) out.push(`영수증 sourceTreeHash가 지금 시안 소스 해시(${sourceTreeHash})와 다르다`);
  if ((p.prevApprovalHash ?? null) !== (prevApprovalHash ?? null)) out.push(`영수증 prevApprovalHash(${p.prevApprovalHash ?? 'null'})가 지금 approval.json 해시(${prevApprovalHash ?? 'null'})와 다르다`);
  if (repo != null && p.repo !== repo) out.push(`영수증 repo(${p.repo})가 ${repo}와 다르다`);
  return out;
}

/** approve --receipt가 쓰는 version 3 기록. */
export function buildApprovalV3(envelope) {
  const p = envelope.payload;
  return {
    version: 3,
    slug: p.slug,
    approvedAt: p.approvedAt,
    quote: p.quote,
    commit: p.sourceCommit,
    sourceTreeHash: p.sourceTreeHash,
    prevApprovalHash: p.prevApprovalHash ?? null,
    approvalRef: p.eventId,
    files: p.files,
    ledger: envelope,
  };
}

/**
 * version 3 기록의 서명과 기록·payload 일치(slug·files·sourceTreeHash·prevApprovalHash·approvalRef·quote·approvedAt·commit)를 본다.
 * repo를 주면 payload.repo도 같아야 한다.
 */
export function verifyRecordV3(rec, { keys = LEDGER_KEYS, repo = null } = {}) {
  if (!isPlainObject(rec) || rec.version !== 3) return ['승인 기록이 version 3(원장 영수증 서명)이 아니다'];
  const v = verifyEnvelope(rec.ledger, keys);
  if (!v.ok) return v.problems;
  const p = v.payload;
  const out = [];
  const eq = (field, recVal, payVal) => {
    if (recVal !== payVal) out.push(`기록 ${field}(${recVal ?? 'null'})가 영수증(${payVal ?? 'null'})과 다르다`);
  };
  eq('slug', rec.slug, p.slug);
  eq('sourceTreeHash', rec.sourceTreeHash, p.sourceTreeHash);
  eq('prevApprovalHash', rec.prevApprovalHash ?? null, p.prevApprovalHash ?? null);
  eq('approvalRef', rec.approvalRef, p.eventId);
  eq('quote', rec.quote, p.quote);
  eq('approvedAt', rec.approvedAt, p.approvedAt);
  eq('commit', rec.commit, p.sourceCommit);
  if (!sameFiles(rec.files, p.files)) out.push('기록 files가 영수증 files와 다르다');
  if (repo != null && p.repo !== repo) out.push(`영수증 repo(${p.repo})가 ${repo}와 다르다`);
  return out;
}

const SKIP_DIRS = new Set(['node_modules', 'dist', 'shots', 'approved', '.check', '.git']);

/**
 * 원장 레포 검사. approved/가 있는 slug마다
 *  - version 3 서명이 유효하고 payload.repo == repo(기록·payload 일치 포함), 아니면
 *  - approval.json 바이트 sha256이 패키지 고정 레거시 목록(legacy[repo][slug])과 정확히 같아야 한다.
 * 하나라도 아니면 problems.
 */
export function ledgerCheck({ root, repo, legacy = LEDGER_LEGACY, keys = LEDGER_KEYS }) {
  if (typeof repo !== 'string' || !REPO_RE.test(repo)) throw new Error(`ledger에는 --repo <owner/name>이 필요하다: ${repo ?? ''}`);
  const pins = isPlainObject(legacy?.[repo]) ? legacy[repo] : {};
  const problems = [];
  const signed = [];
  const legacyOk = [];
  if (!existsSync(root)) throw new Error(`시안 폴더가 없다: ${root}`);
  for (const e of readdirSync(root, { withFileTypes: true })) {
    if (!e.isDirectory() || SKIP_DIRS.has(e.name) || e.name.startsWith('.')) continue;
    const dir = join(root, e.name, 'approved');
    if (!existsSync(dir)) continue;
    const file = join(dir, 'approval.json');
    if (!existsSync(file)) {
      problems.push(`${e.name}: approved/에 approval.json이 없다`);
      continue;
    }
    const buf = readFileSync(file);
    let rec = null;
    try {
      rec = JSON.parse(buf.toString('utf8'));
    } catch {
      /* 레거시 바이트 대조만 */
    }
    const v3 = rec?.version === 3 ? verifyRecordV3(rec, { keys, repo }) : null;
    if (v3 && !v3.length) {
      if (rec.slug !== e.name) problems.push(`${e.name}: 영수증 slug(${rec.slug})가 폴더 이름과 다르다`);
      else signed.push(e.name);
      continue;
    }
    const hash = sha256(buf);
    if (pins[e.name] === hash) {
      legacyOk.push(e.name);
      continue;
    }
    const why = v3 ? v3.join('; ') : pins[e.name] ? `레거시 고정값과 바이트가 다르다(고정 ${pins[e.name].slice(0, 12)}…, 지금 ${hash.slice(0, 12)}…)` : '서명 없는 승인(version 3 원장 영수증이 아니고 레거시 목록에도 없다)';
    problems.push(`${e.name}: ${why}. 현우님 승인 메시지로 하네스 sian_receipt 영수증을 받아 approve --receipt로 다시 잠근다`);
  }
  return { problems, signed: signed.sort(), legacy: legacyOk.sort() };
}
