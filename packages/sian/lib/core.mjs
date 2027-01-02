// hana-sian 공통 로직(브라우저 없이 시험할 수 있는 부분): 파일 이름, 시안 린트, 승인 잠금, PNG 비교.
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';
import { LEDGER_KEYS, buildApprovalV3, checkReceiptForApprove, verifyRecordV3 } from './ledger.mjs';

export const SHOTS = 'shots';
export const APPROVED = 'approved';
export const CHECK = '.check';
export const APPROVAL_FILE = 'approval.json';
/** 공식 Playwright 컨테이너. playwright-core 버전과 같아야 한다(package.json). */
export const PLAYWRIGHT_IMAGE = 'mcr.microsoft.com/playwright:v1.66.0-noble@sha256:34fd38488e4367bb217f88795119f8f07eb2822ee8684d7f24d3430945319bbe';
/** 기준 수준 11번과 같은 허용 차이(픽셀 0.1%). */
export const DEFAULT_MAX_DIFF = 0.001;

export const pngName = (screen, theme, viewport) => `${screen}.${theme}.${viewport}.png`;
export const boardName = (theme) => `_board.${theme}.png`;

const SKIP_DIRS = new Set(['node_modules', 'dist', SHOTS, APPROVED, CHECK, '.git']);

/** 시안 폴더 안의 파일(만든 결과·의존성 폴더 제외). */
export function listSourceFiles(root) {
  const out = [];
  const walk = (d) => {
    for (const e of readdirSync(d, { withFileTypes: true })) {
      if (e.isDirectory()) {
        if (!SKIP_DIRS.has(e.name) && !e.name.startsWith('.')) walk(join(d, e.name));
      } else out.push(join(d, e.name));
    }
  };
  walk(root);
  return out.sort();
}

/* ── 시안 CSS 린트: 배치만 허용 ───────────────────────────────── */

const LAYOUT_PROPS = new Set([
  'display', 'position', 'z-index', 'box-sizing', 'aspect-ratio', 'order', 'isolation',
  'flex', 'flex-direction', 'flex-wrap', 'flex-flow', 'flex-grow', 'flex-shrink', 'flex-basis',
  'grid', 'grid-template', 'grid-template-columns', 'grid-template-rows', 'grid-template-areas', 'grid-area',
  'grid-row', 'grid-row-start', 'grid-row-end', 'grid-column', 'grid-column-start', 'grid-column-end',
  'grid-auto-flow', 'grid-auto-columns', 'grid-auto-rows',
  'align-items', 'align-content', 'align-self', 'justify-items', 'justify-content', 'justify-self',
  'place-items', 'place-content', 'place-self',
  'width', 'min-width', 'max-width', 'height', 'min-height', 'max-height',
  'inline-size', 'min-inline-size', 'max-inline-size', 'block-size', 'min-block-size', 'max-block-size',
  'overflow', 'overflow-x', 'overflow-y', 'container', 'container-type', 'container-name',
]);
const SPACING_PROP = /^(margin|padding|gap|row-gap|column-gap|inset|top|right|bottom|left)(-|$)/;
const COLOR_VALUE = /#[0-9a-f]{3,8}\b|\b(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color-mix|color)\(/i;
const ALLOWED_AT = /^@(media|container|supports)\b/;

function isSpacingValue(v) {
  const rest = v
    .replace(/var\(--space-\d+\)/g, '')
    .replace(/\bcalc\b|\bauto\b/g, '')
    .replace(/(^|[\s(*+-])\d+(\.\d+)?(?=$|[\s)*+-])/g, '$1')
    .replace(/[\s()*+-]/g, '');
  return rest === '';
}

function stripComments(s) {
  return s.replace(/\/\*[\s\S]*?\*\//g, '');
}

function matchBrace(s, open) {
  let depth = 0;
  for (let i = open; i < s.length; i++) {
    const c = s[i];
    if (c === '"' || c === "'") {
      const end = s.indexOf(c, i + 1);
      i = end < 0 ? s.length : end;
    } else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) return i;
  }
  return -1;
}

/** 시안 폴더의 CSS는 컴포넌트 사이 배치만 한다. 모습(색·글자·테두리·그림자)은 Hana UI 컴포넌트가 정한다. */
export function lintCss(text, file = 'style.css') {
  const problems = [];
  const add = (msg) => problems.push(`${file}: ${msg}`);
  const walk = (src, inRule) => {
    let buf = '';
    for (let i = 0; i < src.length; i++) {
      const c = src[i];
      if (c === '{') {
        const close = matchBrace(src, i);
        if (close < 0) {
          add('닫는 괄호가 없다');
          return;
        }
        const prelude = buf.trim();
        buf = '';
        const inner = src.slice(i + 1, close);
        if (prelude.startsWith('@')) {
          if (ALLOWED_AT.test(prelude)) walk(inner, inRule);
          else add(`${prelude.split(/\s/)[0]}는 쓰지 않는다(@media·@container·@supports만)`);
        } else {
          if (/\.h-[a-z]/.test(prelude)) add(`Hana UI 내부 클래스를 덮어쓴다: ${prelude} → 컴포넌트의 variant·tone·size·슬롯`);
          if (/\[class[*^$~|]?=/.test(prelude)) add(`클래스 이름 일부로 고르는 선택자: ${prelude}`);
          walk(inner, true);
        }
        i = close;
      } else if (c === ';') {
        decl(buf.trim(), inRule);
        buf = '';
      } else buf += c;
    }
    if (buf.trim()) decl(buf.trim(), inRule);
  };
  const decl = (stmt, inRule) => {
    if (!stmt) return;
    if (stmt.startsWith('@')) return add(`${stmt.split(/\s/)[0]}는 쓰지 않는다`);
    if (!inRule) return add(`규칙 밖 선언: ${stmt}`);
    const k = stmt.indexOf(':');
    if (k < 0) return add(`읽을 수 없는 선언: ${stmt}`);
    const prop = stmt.slice(0, k).trim().toLowerCase();
    const value = stmt.slice(k + 1).trim();
    if (/!important/i.test(value)) add(`!important: ${prop}`);
    if (prop.startsWith('--')) return add(`사용자 정의 속성(토큰을 새로 만들지 않는다): ${prop}`);
    if (COLOR_VALUE.test(value)) return add(`색 값: ${prop}: ${value}`);
    if (SPACING_PROP.test(prop)) {
      if (!isSpacingValue(value)) add(`간격은 var(--space-*)·0·auto만: ${prop}: ${value}`);
      return;
    }
    if (!LAYOUT_PROPS.has(prop)) add(`배치 속성이 아니다(모습은 컴포넌트로): ${prop}`);
  };
  walk(stripComments(text), false);
  return problems;
}

/* ── 시안 TSX 린트(Hana UI strict 감사에 더해) ───────────────────── */

const SOURCE_RULES = [
  [/<style[\s>]/, '<style> 요소: 모습은 Hana UI 컴포넌트로'],
  [/dangerouslySetInnerHTML/, 'dangerouslySetInnerHTML: 화면을 HTML 문자열로 그리지 않는다'],
  [/<iframe[\s>]/, '<iframe>: 화면 안에 다른 문서를 넣지 않는다'],
  [/<link[\s>]/, '<link>: CSS는 import로'],
  [/className=\{?\s*[`'"][^`'"]*\bh-[a-z]/, 'Hana UI 내부 클래스(h-*)를 쓴다 → 컴포넌트의 variant·tone·size·슬롯'],
  [/@dokdo2013\/hana-ui-react\/(src|dist)\//, 'Hana UI 내부 파일을 가져온다 → @dokdo2013/hana-ui-react'],
];

export function lintSource(text, file = 'screen.tsx') {
  const problems = [];
  const lines = text.split('\n');
  lines.forEach((line, i) => {
    for (const [re, msg] of SOURCE_RULES) if (re.test(line)) problems.push(`${file}:${i + 1}: ${msg}`);
  });
  return problems;
}

/** 시안 폴더 전체의 자체 린트(CSS 배치 전용·TSX 금지 패턴). Hana UI strict 감사는 bin이 따로 돌린다. */
export function lintSianDir(root) {
  const problems = [];
  for (const f of listSourceFiles(root)) {
    const rel = relative(root, f);
    if (f.endsWith('.css')) problems.push(...lintCss(readFileSync(f, 'utf8'), rel));
    else if (/\.(tsx|ts|jsx|js|mjs)$/.test(f) && !/(^|\/)vite\.config\./.test(rel)) problems.push(...lintSource(readFileSync(f, 'utf8'), rel));
    else if (/\.(html?)$/.test(f) && rel !== 'index.html') problems.push(`${rel}: 시안을 HTML로 그리지 않는다(index.html 하나만)`);
  }
  return problems;
}

/* ── 승인 잠금 ───────────────────────────────────────────────── */

export const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');

export function pngFiles(dir) {
  return existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.png')).sort() : [];
}

/** 같은 slug 안에서 승인 이미지를 고른다(_board는 화면이 아니라 모아 본 보드라 제외). */
const screenPngs = (names) => names.filter((f) => !f.startsWith('_board.'));
const SHA256_RE = /^[0-9a-f]{64}$/;
const COMMIT_RE = /^[0-9a-f]{7,64}$/i;

/** 시안 소스(*.sian.tsx·css 등, 만든 결과 제외) 전체를 한 해시로 모은다. 승인 뒤 소스가 바뀐 것을 기록과 대조하는 용도. */
export function sourceTreeHash(slugDir) {
  const h = createHash('sha256');
  for (const f of listSourceFiles(slugDir)) h.update(`${toPosix(relative(slugDir, f))}\0${sha256(readFileSync(f))}\n`);
  return h.digest('hex');
}

/**
 * 승인 기록을 만든다. slugDir(시안 <slug> 폴더)을 주면 version 2(소스 해시·이전 승인 연결·승인 근거 링크), 안 주면 예전 version 1.
 * 파일을 쓰지는 않는다.
 */
export function buildApproval({ slug, quote, commit = null, dir, now = new Date(), slugDir = null, prevApprovalHash = null, approvalRef = null }) {
  if (!quote || !String(quote).trim()) throw new Error('승인 근거(--quote: 승인한 사람의 말 그대로)가 필요하다');
  const files = Object.fromEntries(pngFiles(dir).map((f) => [f, sha256(readFileSync(join(dir, f)))]));
  if (!Object.keys(files).length) throw new Error(`승인할 이미지가 없다: ${dir}`);
  const base = { slug, approvedAt: now.toISOString(), quote: String(quote).trim(), commit, files };
  if (!slugDir) return { version: 1, ...base };
  const ref = approvalRef == null ? null : String(approvalRef).trim() || null;
  return {
    version: 2,
    slug,
    approvedAt: base.approvedAt,
    quote: base.quote,
    commit,
    sourceTreeHash: sourceTreeHash(slugDir),
    prevApprovalHash,
    approvalRef: ref,
    files,
  };
}

/** 같은 slug 안에서 서로 다른 화면(screen)의 PNG가 같은 해시면 [[a, b], ...]로 돌려준다(_board 제외, 테마·뷰포트가 같은 화면 안이면 제외). */
export function duplicateScreenHashes(hashes) {
  const byHash = new Map();
  for (const [name, hash] of Object.entries(hashes)) {
    if (name.startsWith('_board.')) continue;
    (byHash.get(hash) ?? byHash.set(hash, []).get(hash)).push(name);
  }
  const out = [];
  for (const names of byHash.values()) {
    const screens = new Set(names.map((n) => n.split('.')[0]));
    if (screens.size > 1) out.push(names.sort());
  }
  return out;
}

/**
 * 시안 폴더 안 승인 기록이 이미지와 맞는지 본다(이미지만 바꿔 끼우는 것을 막는다). version 1 기록도 그대로 받는다.
 * version 3이면 원장 영수증 서명과 기록·payload 일치까지 본다(keys는 시험용, 기본은 패키지 고정 공개키).
 */
export function verifyApprovals(root, { keys = LEDGER_KEYS } = {}) {
  const problems = [];
  const warnings = [];
  const approved = [];
  for (const e of readdirSync(root, { withFileTypes: true })) {
    if (!e.isDirectory() || SKIP_DIRS.has(e.name) || e.name.startsWith('.')) continue;
    const slugDir = join(root, e.name);
    const dir = join(slugDir, APPROVED);
    if (!existsSync(dir)) continue;
    const file = join(dir, APPROVAL_FILE);
    if (!existsSync(file)) {
      problems.push(`${e.name}: ${APPROVED}/에 ${APPROVAL_FILE}이 없다(hana-sian approve로만 만든다)`);
      continue;
    }
    let rec;
    try {
      rec = JSON.parse(readFileSync(file, 'utf8'));
    } catch {
      problems.push(`${e.name}: ${APPROVAL_FILE}을 읽지 못했다`);
      continue;
    }
    if (rec.slug !== e.name) problems.push(`${e.name}: 승인 기록의 slug(${rec.slug})가 폴더 이름과 다르다`);
    if (!rec.quote || !String(rec.quote).trim()) problems.push(`${e.name}: 승인 근거(quote)가 비었다`);
    if (rec.version === 2) {
      if (typeof rec.commit !== 'string' || !COMMIT_RE.test(rec.commit)) problems.push(`${e.name}: 승인 기록(version 2)의 commit이 비었다(커밋된 소스에서만 승인한다)`);
      if (typeof rec.sourceTreeHash !== 'string' || !SHA256_RE.test(rec.sourceTreeHash)) problems.push(`${e.name}: 승인 기록의 sourceTreeHash 형식이 틀리다`);
      if (rec.prevApprovalHash != null && !SHA256_RE.test(String(rec.prevApprovalHash))) problems.push(`${e.name}: 승인 기록의 prevApprovalHash 형식이 틀리다`);
    } else if (rec.version === 3) {
      for (const p of verifyRecordV3(rec, { keys })) problems.push(`${e.name}: ${p}`);
    }
    const listed = rec.files ?? {};
    const actual = {};
    for (const [name, hash] of Object.entries(listed)) {
      const p = join(dir, name);
      if (!existsSync(p)) problems.push(`${e.name}: 승인 이미지가 없다: ${name}`);
      else if ((actual[name] = sha256(readFileSync(p))) !== hash) problems.push(`${e.name}: 승인 뒤 이미지가 바뀌었다: ${name}`);
    }
    for (const f of pngFiles(dir)) if (!(f in listed)) problems.push(`${e.name}: 승인 기록에 없는 이미지: ${f}`);
    for (const names of duplicateScreenHashes(actual)) warnings.push(`${e.name}: 서로 다른 화면의 이미지가 똑같다(화면이 안 바뀐 채 찍혔을 수 있다): ${names.join(' = ')}`);
    if (!readdirSync(slugDir).some((f) => f.endsWith('.sian.tsx'))) problems.push(`${e.name}: 시안 소스(*.sian.tsx)가 없다`);
    approved.push(e.name);
  }
  const result = { problems, approved };
  // 예전 호출(deepEqual({problems, approved}))이 깨지지 않게 warnings는 열거되지 않는 속성으로 둔다
  Object.defineProperty(result, 'warnings', { value: warnings, enumerable: false });
  return result;
}

/* ── git 도우미(승인·guard·expectSian이 같이 쓴다) ───────────────── */

function git(cwd, args) {
  const r = spawnSync('git', args, { cwd, encoding: 'buffer', maxBuffer: 256 * 1024 * 1024 });
  return { ok: !r.error && r.status === 0, stdout: r.stdout ?? Buffer.alloc(0), stderr: r.stderr ?? Buffer.alloc(0) };
}

/** 지금 HEAD 커밋(없거나 git이 아니면 null). */
export function gitHead(cwd) {
  const r = git(cwd, ['rev-parse', 'HEAD']);
  return r.ok ? r.stdout.toString('utf8').trim() || null : null;
}

/** ref가 커밋으로 풀리는지. */
export function gitRefExists(cwd, ref) {
  return git(cwd, ['rev-parse', '--verify', '--quiet', `${ref}^{commit}`]).ok;
}

/** cwd 기준 상대 경로 파일을 ref에서 읽는다(없으면 null). */
export function gitShow(cwd, ref, relPath) {
  const r = git(cwd, ['show', `${ref}:./${toPosix(relPath)}`]);
  return r.ok ? r.stdout : null;
}

/** ref 안에서 cwd 아래 파일 목록(cwd 기준 상대 경로). */
export function gitListFiles(cwd, ref) {
  const r = git(cwd, ['ls-tree', '-r', '--name-only', ref, '--', '.']);
  return r.ok ? r.stdout.toString('utf8').split('\n').filter(Boolean) : [];
}

/** pathspec에 커밋 안 된 변경(추가·수정·삭제·추적 안 된 파일)이 있으면 그 줄들. git이 아니면 null. */
export function gitDirty(cwd, pathspecs) {
  const r = git(cwd, ['status', '--porcelain', '--untracked-files=all', '--', ...pathspecs]);
  return r.ok ? r.stdout.toString('utf8').split('\n').filter(Boolean) : null;
}

/* ── 승인(approve) ───────────────────────────────────────────── */

/**
 * <slug>/shots/를 <slug>/approved/로 잠근다.
 *  - 한 번에 slug 하나만
 *  - 시안 폴더에 커밋 안 된 변경이 있거나 커밋을 못 얻으면 거부(승인 기록의 commit이 그 소스를 가리켜야 한다)
 *  - 이미 승인된 slug는 forceReapprove + prevHash(지금 approval.json의 sha256)가 맞아야만 덮어쓴다. 새 기록의 prevApprovalHash로 이어진다
 * receipt(원장 영수증 봉투)를 주면 서명·일치 조건을 모두 확인하고 version 3 기록을 쓴다(quote는 영수증에서, --force-reapprove 불필요: 영수증의 prevApprovalHash가 지금 기록과 이어져야 한다).
 * requireReceipt(CLI 기본)면 영수증 없는 --quote 승인을 거부한다. CLI는 --unsigned일 때만 끈다.
 * skipGit은 임시 폴더 시험용(commit: null, 변경 검사 생략). CLI에는 열지 않는다.
 */
export function approveSlug({ root, slug, quote, forceReapprove = false, prevHash = null, approvalRef = null, skipGit = false, now = new Date(), receipt = null, requireReceipt = false, keys = LEDGER_KEYS, repo = null }) {
  if (!slug || /[\s,/\\]/.test(slug) || slug === '.' || slug === '..') throw new Error(`approve는 한 번에 slug 하나만 받는다: "${slug ?? ''}"`);
  if (receipt && quote != null) throw new Error('--receipt와 --quote를 같이 주지 않는다(승인한 말은 영수증에 들어 있다)');
  if (receipt && approvalRef != null) throw new Error('--receipt와 --approval-ref를 같이 주지 않는다(승인 근거는 영수증의 eventId다)');
  if (!receipt && requireReceipt) throw new Error('원장 영수증 없이는 승인하지 않는다. 현우님 승인 메시지로 하네스 sian_receipt 도구에서 원장 영수증을 받아 approve <slug> --receipt <영수증 파일>로 잠근다. 원장 없는 레포에서만 --quote와 --unsigned를 같이 준다');
  const slugDir = join(root, slug);
  if (!isDir(slugDir)) throw new Error(`시안 폴더가 없다: ${slugDir}`);
  const shots = join(slugDir, SHOTS);
  if (!pngFiles(shots).length) throw new Error(`찍은 이미지가 없다: ${shots}. 먼저 hana-sian shot --only ${slug}`);
  if (!receipt && (!quote || !String(quote).trim())) throw new Error('승인 근거(--quote: 승인한 사람의 말 그대로)가 필요하다');

  let commit = null;
  if (!skipGit) {
    commit = gitHead(root);
    if (!commit) throw new Error(`커밋을 얻지 못했다(git 저장소가 아니거나 커밋이 없다). 시안 소스를 커밋한 뒤 승인한다: ${slugDir}`);
    const dirty = gitDirty(root, [slug, `:(exclude)${slug}/${SHOTS}`, `:(exclude)${slug}/${CHECK}`]);
    if (dirty === null) throw new Error(`git 상태를 읽지 못했다: ${slugDir}`);
    if (dirty.length) throw new Error(`시안 폴더에 커밋 안 된 변경이 있다. 커밋한 소스에서만 승인한다:\n${dirty.join('\n')}`);
  }

  const dir = join(slugDir, APPROVED);
  const recFile = join(dir, APPROVAL_FILE);
  let prevApprovalHash = null;
  if (receipt) {
    if (existsSync(recFile)) {
      prevApprovalHash = sha256(readFileSync(recFile));
      if (prevHash && String(prevHash).toLowerCase() !== prevApprovalHash) throw new Error(`--prev-hash가 지금 ${APPROVAL_FILE}의 sha256(${prevApprovalHash})과 다르다`);
    } else if (pngFiles(dir).length) throw new Error(`${slug}/${APPROVED}/에 ${APPROVAL_FILE} 없이 이미지가 있다. 정리한 뒤 다시 승인한다`);
    const files = Object.fromEntries(pngFiles(shots).map((f) => [f, sha256(readFileSync(join(shots, f)))]));
    const problems = checkReceiptForApprove({ envelope: receipt, slug, files, sourceCommit: commit, sourceTreeHash: sourceTreeHash(slugDir), prevApprovalHash, repo, keys });
    if (problems.length) throw new Error(`원장 영수증이 지금 승인하려는 상태와 맞지 않는다:\n${problems.join('\n')}`);
  } else if (existsSync(recFile)) {
    const currentHash = sha256(readFileSync(recFile));
    if (!forceReapprove) throw new Error(`${slug}는 이미 승인돼 있다. 현우님이 다시 승인했을 때만 --force-reapprove --prev-hash ${currentHash} 로 갱신한다`);
    if (!prevHash) throw new Error(`--force-reapprove에는 --prev-hash(지금 ${APPROVAL_FILE}의 sha256)가 필요하다`);
    if (String(prevHash).toLowerCase() !== currentHash) throw new Error(`--prev-hash가 지금 ${APPROVAL_FILE}의 sha256(${currentHash})과 다르다. 다른 승인을 덮어쓰려는 것일 수 있다`);
    prevApprovalHash = currentHash;
  } else {
    if (pngFiles(dir).length) throw new Error(`${slug}/${APPROVED}/에 ${APPROVAL_FILE} 없이 이미지가 있다. 정리한 뒤 다시 승인한다`);
    if (forceReapprove || prevHash) throw new Error(`${slug}는 처음 승인이다. --force-reapprove·--prev-hash는 기존 승인을 덮어쓸 때만 쓴다`);
  }

  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  for (const f of pngFiles(shots)) copyFileSync(join(shots, f), join(dir, f));
  const rec = receipt ? buildApprovalV3(receipt) : buildApproval({ slug, quote, commit, dir, now, slugDir, prevApprovalHash, approvalRef });
  if (receipt) {
    // 복사한 뒤에도 영수증 files와 같아야 한다(복사 중 바뀜 방지)
    const copied = Object.fromEntries(pngFiles(dir).map((f) => [f, sha256(readFileSync(join(dir, f)))]));
    if (JSON.stringify(Object.entries(copied).sort()) !== JSON.stringify(Object.entries(rec.files).sort())) {
      rmSync(dir, { recursive: true, force: true });
      throw new Error('approved/로 복사한 이미지가 영수증 files와 다르다');
    }
  }
  writeFileSync(recFile, `${JSON.stringify(rec, null, 2)}\n`);
  return { dir, rec };
}

/* ── guard: base ref의 승인과 지금 작업 트리를 비교 ──────────────── */

const APPROVAL_PATH_RE = new RegExp(`^([^/]+)/${APPROVED}/${APPROVAL_FILE.replace('.', '\\.')}$`);

function parseRec(buf) {
  try {
    return JSON.parse(buf.toString('utf8'));
  } catch {
    return null;
  }
}

/**
 * base ref(기본 origin/main)의 승인 기록과 작업 트리를 비교한다.
 *  - 승인된 slug가 없어졌거나 승인 기록이 없어지면 실패
 *  - 승인 이미지가 base와 달라졌는데 새 기록의 prevApprovalHash가 base approval.json의 sha256과 이어지지 않으면 실패(무단 변경·옛 승인으로 되돌림)
 *  - version 2 기록에 commit이 없으면 실패
 *  - requireApprovalRef: 새로 승인했거나 바뀐 승인에는 approvalRef(승인 근거 링크)가 있어야 한다
 *  - requireLedger + repo: 새로 승인했거나 바뀐 승인은 version 3 원장 영수증 서명이 유효하고 payload.repo가 repo여야 한다
 */
export function guardApprovals({ root, baseRef = 'origin/main', requireApprovalRef = false, requireLedger = false, repo = null, keys = LEDGER_KEYS }) {
  const problems = [];
  if (requireLedger && !repo) throw new Error('guard --require-ledger에는 --repo <owner/name>이 필요하다');
  if (!gitRefExists(root, baseRef)) throw new Error(`base ref를 찾지 못했다: ${baseRef} (git fetch 뒤 다시)`);
  const baseFiles = new Map();
  for (const f of gitListFiles(root, baseRef)) {
    const m = APPROVAL_PATH_RE.exec(f);
    if (m) baseFiles.set(m[1], f);
  }
  const current = new Map();
  if (isDir(root)) {
    for (const e of readdirSync(root, { withFileTypes: true })) {
      if (!e.isDirectory() || SKIP_DIRS.has(e.name) || e.name.startsWith('.')) continue;
      const f = join(root, e.name, APPROVED, APPROVAL_FILE);
      if (existsSync(f)) current.set(e.name, readFileSync(f));
    }
  }
  const changed = [];
  for (const [slug, relPath] of baseFiles) {
    const baseBuf = gitShow(root, baseRef, relPath);
    if (!baseBuf) continue;
    const curBuf = current.get(slug);
    if (!curBuf) {
      problems.push(`${slug}: 승인된 시안이 사라졌다(${baseRef}에는 승인 기록이 있다). 승인한 시안을 지우지 않는다`);
      continue;
    }
    const baseHash = sha256(baseBuf);
    const curHash = sha256(curBuf);
    if (curHash === baseHash) continue;
    changed.push(slug);
    const baseRec = parseRec(baseBuf);
    const cur = parseRec(curBuf);
    if (!cur) {
      problems.push(`${slug}: ${APPROVAL_FILE}을 읽지 못했다`);
      continue;
    }
    const sameImages = baseRec && JSON.stringify(Object.entries(baseRec.files ?? {}).sort()) === JSON.stringify(Object.entries(cur.files ?? {}).sort());
    if (!sameImages && cur.prevApprovalHash !== baseHash) {
      problems.push(`${slug}: 승인 이미지가 ${baseRef}와 달라졌는데 prevApprovalHash(${cur.prevApprovalHash ?? 'null'})가 ${baseRef}의 승인 기록(${baseHash})과 이어지지 않는다. 무단 변경이거나 옛 승인으로 되돌린 것이다. 현우님이 다시 승인했다면 --force-reapprove --prev-hash ${baseHash} 로 갱신한다`);
    }
  }
  for (const [slug, buf] of current) {
    const cur = parseRec(buf);
    if (!cur) {
      problems.push(`${slug}: ${APPROVAL_FILE}을 읽지 못했다`);
      continue;
    }
    if (cur.version === 2 && (typeof cur.commit !== 'string' || !cur.commit)) problems.push(`${slug}: 승인 기록(version 2)의 commit이 null이다(커밋된 소스에서만 승인한다)`);
    const isNew = !baseFiles.has(slug);
    if (requireApprovalRef && (isNew || changed.includes(slug)) && !(typeof cur.approvalRef === 'string' && cur.approvalRef.trim())) {
      problems.push(`${slug}: ${isNew ? '새' : '바뀐'} 승인에 approvalRef(승인한 말의 링크·출처)가 없다(--approval-ref)`);
    }
    if (requireLedger && (isNew || changed.includes(slug))) {
      const p = verifyRecordV3(cur, { keys, repo });
      if (p.length) problems.push(`${slug}: ${isNew ? '새' : '바뀐'} 승인에 유효한 원장 영수증 서명이 없다(${p.join('; ')}). 현우님 승인 메시지로 하네스 sian_receipt 영수증을 받아 approve --receipt로 잠근다`);
    }
  }
  return { problems, baseSlugs: [...baseFiles.keys()].sort(), changed: changed.sort(), added: [...current.keys()].filter((s) => !baseFiles.has(s)).sort() };
}

/* ── coverage: 승인 이미지가 구현 비교(expectSian)에서 모두 한 번은 통과했는지 ────── */

/** coverage.jsonl 텍스트를 읽는다. 읽을 수 없는 줄은 bad에 모은다. */
export function parseCoverage(text) {
  const entries = [];
  const bad = [];
  text.split('\n').forEach((line, i) => {
    if (!line.trim()) return;
    try {
      const e = JSON.parse(line);
      if (e && typeof e.slug === 'string' && typeof e.file === 'string') entries.push(e);
      else bad.push(i + 1);
    } catch {
      bad.push(i + 1);
    }
  });
  return { entries, bad };
}

/** 시안 폴더 아래 승인 이미지(_board 제외)를 `<slug>/<file>`로 모은다. */
export function approvedScreens(root) {
  const out = [];
  if (!isDir(root)) return out;
  for (const e of readdirSync(root, { withFileTypes: true })) {
    if (!e.isDirectory() || SKIP_DIRS.has(e.name) || e.name.startsWith('.')) continue;
    for (const f of screenPngs(pngFiles(join(root, e.name, APPROVED)))) out.push(`${e.name}/${f}`);
  }
  return out.sort();
}

/**
 * 승인된 모든 화면 이미지가 coverage(ok: true)로 한 번 이상 검증됐는지 본다.
 * debt.exemptSlugs(옛 시안 빚)만 빠질 수 있다. 빚에 없는 slug가 빠지거나 기록이 비었으면 problems.
 */
export function checkCoverage({ root, reportText, debt = null }) {
  const problems = [];
  const warnings = [];
  const screens = approvedScreens(root);
  const exempt = new Set(Array.isArray(debt?.exemptSlugs) ? debt.exemptSlugs.map(String) : []);
  const { entries, bad } = parseCoverage(reportText ?? '');
  if (bad.length) problems.push(`coverage 기록의 ${bad.join(', ')}번째 줄을 읽지 못했다`);
  const ok = new Set(entries.filter((e) => e.ok === true).map((e) => `${e.slug}/${e.file}`));
  if (screens.length && !entries.length) problems.push('coverage 기록이 비었다. 구현 화면 비교(expectSian)가 한 번도 돌지 않았다');
  const missing = screens.filter((s) => !ok.has(s) && !exempt.has(s.split('/')[0]));
  for (const m of missing) problems.push(`${m}: 승인 이미지가 구현 화면과 한 번도 통과 비교되지 않았다(expectSian을 붙이거나 빚 목록에 올린다)`);
  const slugs = new Set(screens.map((s) => s.split('/')[0]));
  for (const slug of exempt) {
    if (!slugs.has(slug)) warnings.push(`${slug}: 빚 목록에 있지만 승인된 화면이 없다(목록에서 지운다)`);
    else if (screens.filter((s) => s.startsWith(`${slug}/`)).every((s) => ok.has(s))) warnings.push(`${slug}: 빚 목록에 있지만 이미 모두 통과 비교됐다(목록에서 지운다)`);
  }
  return { problems, warnings, screens, covered: screens.filter((s) => ok.has(s)), exempt: [...exempt].sort() };
}

/* ── PNG 비교 ───────────────────────────────────────────────── */

/** 두 PNG를 픽셀로 비교한다(Playwright toHaveScreenshot과 같은 기본 색 임계 0.2). */
export function comparePng(expectedBuf, actualBuf, { maxDiffRatio = DEFAULT_MAX_DIFF, threshold = 0.2 } = {}) {
  const a = PNG.sync.read(expectedBuf);
  const b = PNG.sync.read(actualBuf);
  if (a.width !== b.width || a.height !== b.height) {
    return { ok: false, sizeMismatch: true, ratio: 1, diffPixels: null, expected: [a.width, a.height], actual: [b.width, b.height], diff: null };
  }
  const diff = new PNG({ width: a.width, height: a.height });
  const diffPixels = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold });
  const ratio = diffPixels / (a.width * a.height);
  return { ok: ratio <= maxDiffRatio, sizeMismatch: false, ratio, diffPixels, expected: [a.width, a.height], actual: [b.width, b.height], diff: diffPixels ? PNG.sync.write(diff) : null };
}

/** 아래에서 위로 올라가며 rel(예: node_modules/.bin/vite)을 찾는다. */
export function findUp(start, rel) {
  let d = start;
  for (;;) {
    const p = join(d, rel);
    if (existsSync(p)) return p;
    const up = join(d, '..');
    if (up === d) return null;
    d = up;
  }
}

export const isDir = (p) => existsSync(p) && statSync(p).isDirectory();
export const toPosix = (p) => p.split(sep).join('/');
