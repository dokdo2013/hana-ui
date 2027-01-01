#!/usr/bin/env node
// hana-sian: 시안을 실제 앱과 같은 환경(그 레포의 Hana UI·앱 부품·앱 CSS)에서 Hana UI 컴포넌트로만 그리고,
// 공식 Playwright 컨테이너에서 찍고, 승인한 이미지를 잠가 다시 찍은 결과·구현 화면과 비교한다.
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  APPROVED,
  CHECK,
  DEFAULT_MAX_DIFF,
  PLAYWRIGHT_IMAGE,
  SHOTS,
  approveSlug,
  checkCoverage,
  comparePng,
  findUp,
  guardApprovals,
  isDir,
  lintSianDir,
  pngFiles,
  verifyApprovals,
} from '../lib/core.mjs';

const HELP = `hana-sian: Hana UI 컴포넌트로만 만드는 시안

사용: hana-sian <명령> [시안 폴더=sian] [옵션]

  init                  시안 폴더 뼈대(index.html·main.tsx·base.css·vite.config.mjs·.gitignore)
  dev                   시안 앱 개발 서버(vite)
  lint                  Hana UI strict 감사(위반 0) + 시안 규칙(CSS는 배치만, HTML·style·iframe 금지)
  shot                  빌드 → 공식 Playwright 컨테이너에서 화면·보드 캡처 → <slug>/shots/
  approve <slug>        <slug>/shots/를 <slug>/approved/로 잠근다(--quote 필수: 승인한 말 그대로). 커밋된 소스에서, 한 번에 slug 하나만.
                        이미 승인된 slug는 현우님 재승인 뒤 --force-reapprove --prev-hash <지금 approval.json의 sha256>로만 갱신
  verify                승인 이미지가 승인 기록(해시)과 같은지(브라우저 없음, CI용). 같은 화면이 아닌데 이미지가 같으면 경고
  guard                 승인 기록을 base ref(기본 origin/main)와 비교: 승인한 시안 삭제·무단 변경·옛 승인으로 되돌림·commit 없음을 막는다(브라우저 없음, CI용)
  coverage              승인된 모든 화면 이미지가 구현 화면 비교(expectSian)에서 한 번은 통과했는지(--report coverage.jsonl, 옛 시안만 --debt)
  check                 승인된 시안을 다시 찍어 승인 이미지와 비교(시안 소스가 승인 뒤 바뀌면 실패)

옵션
  --only a,b            이 시안만
  --quote "..."         approve 근거
  --force-reapprove     이미 승인된 slug를 다시 승인(--prev-hash 필수)
  --prev-hash <sha256>  지금 approval.json의 sha256(다른 승인을 덮어쓰지 않았는지 확인)
  --approval-ref <링크> 승인한 말의 출처(대화·PR 링크)를 approval.json에 남긴다
  --base-ref <ref>      guard 기준(기본 origin/main)
  --require-approval-ref guard: 새·바뀐 승인에 approvalRef 필수
  --report <file>       coverage: expectSian이 남긴 coverage.jsonl
  --debt <file>         coverage: {"exemptSlugs": [...]} 옛 시안 빚 목록(빠져도 되는 slug)
  --max-diff 0.001      check 허용 차이(픽셀 비율)
  --skip-build          dist를 다시 빌드하지 않는다
  --no-docker           지금 환경에서 바로 찍는다(공식 Playwright 컨테이너 안에서만)
  --locale ko-KR --timezone Asia/Seoul
`;

const here = dirname(fileURLToPath(import.meta.url));
const self = realpathSync(fileURLToPath(import.meta.url));

function parse(argv) {
  const a = { cmd: argv[0], pos: [], only: null, quote: null, forceReapprove: false, prevHash: null, approvalRef: null, baseRef: 'origin/main', requireApprovalRef: false, report: null, debt: null, maxDiff: DEFAULT_MAX_DIFF, skipBuild: false, docker: true, locale: 'ko-KR', timezone: 'Asia/Seoul' };
  for (let i = 1; i < argv.length; i++) {
    const v = argv[i];
    const next = () => {
      const n = argv[++i];
      if (n === undefined) throw new Error(`${v} 뒤에 값이 필요하다`);
      return n;
    };
    if (v === '--only') a.only = next().split(',').map((s) => s.trim()).filter(Boolean);
    else if (v === '--quote') a.quote = next();
    else if (v === '--force-reapprove') a.forceReapprove = true;
    else if (v === '--prev-hash') a.prevHash = next();
    else if (v === '--approval-ref') a.approvalRef = next();
    else if (v === '--base-ref') a.baseRef = next();
    else if (v === '--require-approval-ref') a.requireApprovalRef = true;
    else if (v === '--report') a.report = next();
    else if (v === '--debt') a.debt = next();
    else if (v === '--max-diff') a.maxDiff = Number(next());
    else if (v === '--skip-build') a.skipBuild = true;
    else if (v === '--no-docker') a.docker = false;
    else if (v === '--locale') a.locale = next();
    else if (v === '--timezone') a.timezone = next();
    else if (v === '-h' || v === '--help') a.cmd = 'help';
    else if (v.startsWith('--')) throw new Error(`모르는 옵션: ${v}`);
    else a.pos.push(v);
  }
  return a;
}

const inPlaywrightImage = () => existsSync('/ms-playwright');

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { stdio: 'inherit', ...opts });
  if (r.error) throw r.error;
  return r.status ?? 1;
}

function bin(root, name) {
  const p = findUp(root, join('node_modules', '.bin', name));
  if (!p) throw new Error(`${name}을 찾지 못했다(${root}에서 위로). 그 레포에 ${name}을 설치한다`);
  return p;
}

function build(root) {
  if (!existsSync(join(root, 'index.html'))) throw new Error(`${root}/index.html이 없다. 먼저 hana-sian init`);
  const code = run(bin(root, 'vite'), ['build'], { cwd: root });
  if (code !== 0) throw new Error('시안 빌드 실패');
  const dist = join(root, 'dist');
  if (!existsSync(join(dist, 'index.html'))) throw new Error(`빌드 결과가 없다: ${dist}/index.html (vite.config의 outDir을 dist로)`);
  return dist;
}

/** 저장소 맨 위(컨테이너에 그대로 붙일 폴더). node_modules 심볼릭 링크가 이 안에서 풀려야 한다. */
function repoTop(root) {
  const g = spawnSync('git', ['rev-parse', '--show-toplevel'], { cwd: root, encoding: 'utf8' });
  if (g.status === 0 && g.stdout.trim()) return g.stdout.trim();
  const ws = findUp(root, 'pnpm-workspace.yaml');
  if (ws) return dirname(ws);
  const nm = findUp(root, 'node_modules');
  return nm ? dirname(nm) : root;
}

/** 찍는 명령을 공식 Playwright 컨테이너 안에서 다시 부른다. */
function inDocker(a, root) {
  const top = repoTop(root);
  if (!self.startsWith(top + '/')) throw new Error(`hana-sian이 저장소 밖에 있다(${self}). 그 레포의 node_modules에 설치한다`);
  const uid = typeof process.getuid === 'function' ? `${process.getuid()}:${process.getgid()}` : null;
  const args = ['run', '--rm', '--ipc=host', '--init', ...(uid ? ['-u', uid] : []), '-e', 'HOME=/tmp', '-e', `CI=${process.env.CI ?? ''}`, '-v', `${top}:${top}`, '-w', root, PLAYWRIGHT_IMAGE, 'node', self, a.cmd, root, '--skip-build', '--no-docker', '--locale', a.locale, '--timezone', a.timezone, '--max-diff', String(a.maxDiff)];
  if (a.only) args.push('--only', a.only.join(','));
  console.log(`공식 Playwright 컨테이너에서 찍는다: ${PLAYWRIGHT_IMAGE.split('@')[0]}`);
  return run('docker', args);
}

async function shotOrCheck(a, root) {
  const dist = a.skipBuild ? join(root, 'dist') : build(root);
  if (a.cmd === 'check') {
    const { problems, approved } = verifyApprovals(root);
    if (problems.length) return fail(problems);
    a.only = a.only ? a.only.filter((s) => approved.includes(s)) : approved;
    if (!a.only.length) {
      console.log('승인된 시안이 없다. 비교할 것이 없음');
      return 0;
    }
  }
  if (a.docker && !inPlaywrightImage()) return inDocker(a, root);
  if (!inPlaywrightImage()) console.warn('주의: 공식 Playwright 컨테이너 밖에서 찍는다. 글꼴·렌더러가 CI와 다를 수 있다');
  const { capture } = await import('../lib/capture.mjs');
  const out = a.cmd === 'check' ? CHECK : SHOTS;
  const results = await capture({ root, dist, out, only: a.only, locale: a.locale, timezone: a.timezone });
  if (a.cmd === 'shot') {
    for (const r of results) console.log(`${r.slug}: ${r.files.length}장 → ${relative(process.cwd(), join(root, r.slug, SHOTS))}/`);
    return 0;
  }
  const bad = [];
  for (const r of results) {
    const appDir = join(root, r.slug, APPROVED);
    const chkDir = join(root, r.slug, CHECK);
    const expected = pngFiles(appDir);
    const actual = pngFiles(chkDir);
    for (const f of expected) {
      if (!actual.includes(f)) {
        bad.push(`${r.slug}/${f}: 다시 찍은 이미지에 없다(화면·뷰포트·테마가 승인 뒤 바뀜)`);
        continue;
      }
      const c = comparePng(readFileSync(join(appDir, f)), readFileSync(join(chkDir, f)), { maxDiffRatio: a.maxDiff });
      if (c.ok) console.log(`  같음 ${r.slug}/${f} (${(c.ratio * 100).toFixed(3)}%)`);
      else {
        if (c.diff) writeFileSync(join(chkDir, `diff-${f}`), c.diff);
        bad.push(c.sizeMismatch ? `${r.slug}/${f}: 크기가 다르다 ${c.expected.join('x')} → ${c.actual.join('x')}` : `${r.slug}/${f}: ${(c.ratio * 100).toFixed(3)}% 다르다(허용 ${(a.maxDiff * 100).toFixed(3)}%) → ${CHECK}/diff-${f}`);
      }
    }
    for (const f of actual) if (!expected.includes(f)) bad.push(`${r.slug}/${f}: 승인에 없는 이미지(새 화면은 다시 승인)`);
  }
  if (bad.length) return fail(['승인한 시안과 다르다. 의도된 변경이면 현우님 재승인 후 --force-reapprove --prev-hash로 갱신한다', ...bad]);
  console.log('승인한 시안과 같다');
  return 0;
}

function fail(lines) {
  for (const l of lines) console.error(l);
  return 1;
}

function lint(root) {
  const problems = lintSianDir(root);
  const req = createRequire(join(root, 'package.json'));
  let parserOk = false;
  for (const c of ['typescript-eslint', '@typescript-eslint/parser']) {
    try {
      req.resolve(c);
      parserOk = true;
      break;
    } catch {
      /* 다음 */
    }
  }
  if (!parserOk) problems.push('TSX를 읽을 파서(typescript-eslint)가 없어 Hana UI strict 감사를 못 한다. 그 레포에 typescript-eslint를 설치한다');
  let auditBin;
  try {
    auditBin = join(dirname(createRequire(import.meta.url).resolve('@dokdo2013/hana-ui-eslint')), '..', 'bin', 'hana-ui-audit.js');
  } catch {
    problems.push('@dokdo2013/hana-ui-eslint를 찾지 못했다');
  }
  if (problems.length) return fail(problems);
  return run(process.execPath, [auditBin, '.', '--config', 'strict', '--max', '0', '--cwd', root], { cwd: root });
}

function approve(a, root) {
  const slug = a.pos[0];
  if (!slug) throw new Error('approve <slug> [시안 폴더] --quote "승인한 말 그대로"');
  if (a.pos.length > 2 || slug.includes(',')) throw new Error('approve는 한 번에 slug 하나만 받는다');
  if (a.only) throw new Error('approve에는 --only를 쓰지 않는다(slug 하나를 직접 준다)');
  const { dir, rec } = approveSlug({ root, slug, quote: a.quote, forceReapprove: a.forceReapprove, prevHash: a.prevHash, approvalRef: a.approvalRef });
  console.log(`${slug}: ${Object.keys(rec.files).length}장 승인 잠금 → ${relative(process.cwd(), dir)}/${rec.prevApprovalHash ? ` (이전 승인 ${rec.prevApprovalHash.slice(0, 12)}에서 이어짐)` : ''}`);
  return 0;
}

function guard(a, root) {
  const { problems, baseSlugs, changed, added } = guardApprovals({ root, baseRef: a.baseRef, requireApprovalRef: a.requireApprovalRef });
  if (problems.length) return fail(problems);
  console.log(`승인 guard 통과(base ${a.baseRef}: 승인 ${baseSlugs.length}벌${changed.length ? `, 재승인 ${changed.join(', ')}` : ''}${added.length ? `, 새 승인 ${added.join(', ')}` : ''})`);
  return 0;
}

function coverage(a, root) {
  if (!a.report) throw new Error('coverage --report <coverage.jsonl> [--debt <debt.json>]');
  const reportPath = resolve(a.report);
  if (!existsSync(reportPath)) return fail([`coverage 기록이 없다: ${reportPath}. 구현 화면 비교(expectSian)를 먼저 돌린다`]);
  let debt = null;
  if (a.debt) {
    try {
      debt = JSON.parse(readFileSync(resolve(a.debt), 'utf8'));
    } catch {
      return fail([`빚 목록을 읽지 못했다: ${resolve(a.debt)}`]);
    }
  }
  const r = checkCoverage({ root, reportText: readFileSync(reportPath, 'utf8'), debt });
  for (const w of r.warnings) console.warn(`주의: ${w}`);
  if (r.problems.length) return fail(r.problems);
  console.log(`coverage 통과(승인 화면 ${r.screens.length}장, 비교 통과 ${r.covered.length}장${r.exempt.length ? `, 빚 ${r.exempt.length}개 시안 제외` : ''})`);
  return 0;
}

function init(root) {
  mkdirSync(root, { recursive: true });
  const tpl = join(here, '..', 'template');
  const made = [];
  for (const [src, dst] of [['index.html', 'index.html'], ['main.tsx', 'main.tsx'], ['base.css', 'base.css'], ['vite.config.mjs', 'vite.config.mjs'], ['gitignore', '.gitignore']]) {
    const to = join(root, dst);
    if (existsSync(to)) continue;
    copyFileSync(join(tpl, src), to);
    made.push(dst);
  }
  console.log(made.length ? `만듦: ${made.join(', ')} (${root})` : `이미 있다: ${root}`);
  console.log('다음: main.tsx에 실제 앱 진입점과 같은 CSS·Provider를 넣고, <slug>/<slug>.sian.tsx에 defineSian(...)을 default로 내보낸다');
  return 0;
}

async function main() {
  const a = parse(process.argv.slice(2));
  if (!a.cmd || a.cmd === 'help') {
    console.log(HELP);
    return a.cmd ? 0 : 1;
  }
  const rootArg = a.cmd === 'approve' ? a.pos[1] : a.pos[0];
  const root = resolve(rootArg ?? 'sian');
  if (a.cmd === 'init') return init(root);
  if (!isDir(root)) throw new Error(`시안 폴더가 없다: ${root}`);
  if (a.cmd === 'dev') return run(bin(root, 'vite'), ['--host', '127.0.0.1'], { cwd: root });
  if (a.cmd === 'lint') return lint(root);
  if (a.cmd === 'verify') {
    const { problems, approved, warnings } = verifyApprovals(root);
    for (const w of warnings) console.warn(`주의: ${w}`);
    if (problems.length) return fail(problems);
    console.log(`승인 기록 이상 없음(${approved.length}벌${approved.length ? `: ${approved.join(', ')}` : ''})`);
    return 0;
  }
  if (a.cmd === 'approve') return approve(a, root);
  if (a.cmd === 'guard') return guard(a, root);
  if (a.cmd === 'coverage') return coverage(a, root);
  if (a.cmd === 'shot' || a.cmd === 'check') return shotOrCheck(a, root);
  throw new Error(`모르는 명령: ${a.cmd}\n\n${HELP}`);
}

main().then(
  (code) => process.exit(code ?? 0),
  (e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exit(1);
  },
);
