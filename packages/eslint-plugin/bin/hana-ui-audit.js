#!/usr/bin/env node
// hana-ui-audit: 앱에 남은 Hana UI 위반 수를 센다. CI에서 숫자가 줄어드는지 보는 용도.
//   hana-ui-audit [경로...] [--json] [--config strict|recommended] [--max N] [--baseline 파일] [--write 파일] [--parser 모듈]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ESLint } from 'eslint';
import plugin from '../lib/index.js';

const HELP = `hana-ui-audit: 앱에 남은 Hana UI 위반 수를 센다

사용: hana-ui-audit [경로...] [옵션]
  경로             검사할 폴더, 파일(기본 src)
  --json           JSON으로 출력
  --config 이름    strict(기본) 또는 recommended 규칙 세트
  --max N          위반이 N개보다 많으면 exit 1(위반 수 예산)
  --baseline 파일  이전 --json 결과보다 늘면 exit 1
  --write 파일     이번 결과를 JSON으로 저장(다음 baseline)
  --parser 모듈    TS 파서(기본: 앱의 @typescript-eslint/parser 또는 typescript-eslint)
  --cwd 폴더       기준 폴더(기본 현재 폴더)
`;

function parseArgs(argv) {
  const a = { paths: [], json: false, config: 'strict', max: undefined, baseline: undefined, write: undefined, parser: undefined, cwd: process.cwd() };
  for (let i = 0; i < argv.length; i++) {
    const v = argv[i];
    const next = () => {
      const n = argv[++i];
      if (n === undefined) throw new Error(`${v} 뒤에 값이 필요합니다`);
      return n;
    };
    if (v === '--json') a.json = true;
    else if (v === '--config') a.config = next();
    else if (v === '--max') a.max = Number(next());
    else if (v === '--baseline') a.baseline = next();
    else if (v === '--write') a.write = next();
    else if (v === '--parser') a.parser = next();
    else if (v === '--cwd') a.cwd = resolve(next());
    else if (v === '-h' || v === '--help') a.help = true;
    else if (v.startsWith('--')) throw new Error(`모르는 옵션: ${v}`);
    else a.paths.push(v);
  }
  if (!['strict', 'recommended'].includes(a.config)) throw new Error(`--config는 strict 또는 recommended: ${a.config}`);
  if (a.max !== undefined && !Number.isFinite(a.max)) throw new Error('--max는 숫자');
  if (!a.paths.length) a.paths = ['src'];
  return a;
}

async function loadParser(cwd, name) {
  const req = createRequire(join(cwd, 'package.json'));
  const candidates = name ? [name] : ['@typescript-eslint/parser', 'typescript-eslint'];
  for (const c of candidates) {
    try {
      const mod = await import(pathToFileURL(req.resolve(c)).href);
      const parser = mod.parser ?? mod.default?.parser ?? mod.default ?? mod;
      if (parser && (parser.parseForESLint || parser.parse)) return { name: c, parser };
    } catch {
      /* 다음 후보 */
    }
  }
  if (name) throw new Error(`파서를 찾지 못했습니다: ${name}`);
  return null;
}

/** 규칙 메시지 끝의 "→ 대체" 부분 */
const suggestionOf = (message) => {
  const i = message.lastIndexOf('→ ');
  return i >= 0 ? message.slice(i + 2).trim() : undefined;
};

export async function audit(args) {
  const base = plugin.configs[args.config];
  const rules = Object.fromEntries(Object.entries(base.rules).map(([k, v]) => [k, Array.isArray(v) ? ['warn', ...v.slice(1)] : 'warn']));
  const ts = await loadParser(args.cwd, args.parser);
  const jsx = { parserOptions: { ecmaFeatures: { jsx: true } }, ecmaVersion: 'latest', sourceType: 'module' };
  const config = [
    { ignores: ['**/node_modules/**', '**/dist/**', '**/build/**', '**/.next/**', '**/coverage/**'] },
    { files: ['**/*.{js,jsx,mjs,cjs}'], languageOptions: jsx },
    ...(ts ? [{ files: ['**/*.{ts,tsx,mts,cts}'], languageOptions: { parser: ts.parser, parserOptions: { ecmaFeatures: { jsx: true } } } }] : []),
    { files: ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'], plugins: { '@hana': plugin }, rules },
  ];
  const eslint = new ESLint({ cwd: args.cwd, overrideConfigFile: true, overrideConfig: config, errorOnUnmatchedPattern: false, warnIgnored: false });
  const patterns = args.paths.map((p) => (/\.[cm]?[jt]sx?$/.test(p) ? p : `${p.replace(/\/$/, '')}/**/*.{js,jsx,mjs,cjs${ts ? ',ts,tsx,mts,cts' : ''}}`));
  const results = await eslint.lintFiles(patterns);

  const byRule = {};
  const files = [];
  let parseErrors = 0;
  let suppressed = 0;
  for (const r of results) {
    const msgs = r.messages.filter((m) => m.ruleId && m.ruleId.startsWith('@hana/'));
    parseErrors += r.messages.filter((m) => !m.ruleId && m.fatal).length;
    suppressed += (r.suppressedMessages || []).filter((m) => m.ruleId && m.ruleId.startsWith('@hana/')).length;
    if (!msgs.length) continue;
    const fileByRule = {};
    const suggestions = new Set();
    for (const m of msgs) {
      byRule[m.ruleId] = (byRule[m.ruleId] || 0) + 1;
      fileByRule[m.ruleId] = (fileByRule[m.ruleId] || 0) + 1;
      const s = suggestionOf(m.message);
      if (s) suggestions.add(s);
    }
    files.push({
      file: relative(args.cwd, r.filePath),
      count: msgs.length,
      byRule: fileByRule,
      suggestions: [...suggestions],
      messages: msgs.map((m) => ({ rule: m.ruleId, line: m.line, column: m.column, message: m.message })),
    });
  }
  files.sort((a, b) => b.count - a.count || a.file.localeCompare(b.file));
  const skippedTs = !ts;
  return {
    version: 1,
    config: args.config,
    parser: ts ? ts.name : null,
    total: files.reduce((n, f) => n + f.count, 0),
    filesScanned: results.length,
    filesWithViolations: files.length,
    byRule: Object.fromEntries(Object.entries(byRule).sort((a, b) => b[1] - a[1])),
    suppressed,
    parseErrors,
    notes: skippedTs ? ['TS 파서를 찾지 못해 .ts, .tsx는 세지 않았습니다(--parser로 지정)'] : [],
    files,
  };
}

function printText(report) {
  const lines = [];
  for (const f of report.files) {
    lines.push(`${String(f.count).padStart(4)}  ${f.file}`);
    lines.push(`      ${Object.entries(f.byRule).map(([r, n]) => `${r.replace('@hana/', '')} ${n}`).join(', ')}`);
    if (f.suggestions.length) lines.push(`      → ${f.suggestions.join(' | ')}`);
  }
  lines.push('');
  lines.push(`위반 ${report.total}개 (파일 ${report.filesWithViolations}/${report.filesScanned}, 예외 주석으로 끈 것 ${report.suppressed}개, 규칙 세트 ${report.config})`);
  for (const [r, n] of Object.entries(report.byRule)) lines.push(`  ${r} ${n}`);
  if (report.parseErrors) lines.push(`구문 분석 실패 ${report.parseErrors}개`);
  for (const n of report.notes) lines.push(n);
  return lines.join('\n');
}

async function main() {
  let args;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (e) {
    process.stderr.write(`${e.message}\n\n${HELP}`);
    process.exit(2);
  }
  if (args.help) {
    process.stdout.write(HELP);
    return;
  }
  const report = await audit(args);
  process.stdout.write((args.json ? JSON.stringify(report, null, 2) : printText(report)) + '\n');
  if (args.write) writeFileSync(resolve(args.cwd, args.write), JSON.stringify(report, null, 2) + '\n');

  let fail = false;
  if (args.max !== undefined && report.total > args.max) {
    process.stderr.write(`위반 ${report.total}개가 예산 ${args.max}개를 넘었습니다\n`);
    fail = true;
  }
  if (args.baseline) {
    const p = resolve(args.cwd, args.baseline);
    if (!existsSync(p)) {
      process.stderr.write(`baseline이 없습니다: ${args.baseline}\n`);
      process.exit(2);
    }
    const prev = JSON.parse(readFileSync(p, 'utf8'));
    if (report.total > prev.total) {
      process.stderr.write(`위반이 ${prev.total}개에서 ${report.total}개로 늘었습니다\n`);
      fail = true;
    } else {
      process.stderr.write(`위반 ${prev.total}개 → ${report.total}개\n`);
    }
  }
  if (fail) process.exit(1);
}

main().catch((e) => {
  process.stderr.write(`${e.stack || e}\n`);
  process.exit(2);
});
