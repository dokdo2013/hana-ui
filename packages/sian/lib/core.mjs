// hana-sian 공통 로직(브라우저 없이 시험할 수 있는 부분): 파일 이름, 시안 린트, 승인 잠금, PNG 비교.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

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

export function buildApproval({ slug, quote, commit = null, dir, now = new Date() }) {
  if (!quote || !String(quote).trim()) throw new Error('승인 근거(--quote: 승인한 사람의 말 그대로)가 필요하다');
  const files = Object.fromEntries(pngFiles(dir).map((f) => [f, sha256(readFileSync(join(dir, f)))]));
  if (!Object.keys(files).length) throw new Error(`승인할 이미지가 없다: ${dir}`);
  return { version: 1, slug, approvedAt: now.toISOString(), quote: String(quote).trim(), commit, files };
}

/** 시안 폴더 안 승인 기록이 이미지와 맞는지 본다(이미지만 바꿔 끼우는 것을 막는다). */
export function verifyApprovals(root) {
  const problems = [];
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
    const listed = rec.files ?? {};
    for (const [name, hash] of Object.entries(listed)) {
      const p = join(dir, name);
      if (!existsSync(p)) problems.push(`${e.name}: 승인 이미지가 없다: ${name}`);
      else if (sha256(readFileSync(p)) !== hash) problems.push(`${e.name}: 승인 뒤 이미지가 바뀌었다: ${name}`);
    }
    for (const f of pngFiles(dir)) if (!(f in listed)) problems.push(`${e.name}: 승인 기록에 없는 이미지: ${f}`);
    if (!readdirSync(slugDir).some((f) => f.endsWith('.sian.tsx'))) problems.push(`${e.name}: 시안 소스(*.sian.tsx)가 없다`);
    approved.push(e.name);
  }
  return { problems, approved };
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
