#!/usr/bin/env node
// hana-swift-audit: Zero-dependency SwiftUI design-system violation counter matching @dokdo2013/hana-ui-eslint's hana-ui-audit CLI.
//   hana-swift-audit [paths...] [--json] [--max N] [--baseline file] [--write file] [--cwd dir] [--exclude pattern]
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HELP = `hana-swift-audit: Count remaining Hana UI violations in SwiftUI source files

Usage: hana-swift-audit [paths...] [options]
  paths              Directories or .swift files to scan (default: Sources)
  --json             Output JSON report
  --max N            Exit 1 if total violations exceed N
  --baseline file    Exit 1 if total violations exceed previous --json baseline
  --write file       Write JSON report to file (for future --baseline)
  --cwd dir          Base directory (default: current working directory)
  --exclude seg      Skip paths containing this segment (repeatable)
  --include-internal Include HanaUI/packages/ui-apple internal directories
  -h, --help         Show this help
`;

export const RULES = [
  {
    id: '@hana-swift/no-raw-color',
    severity: 'error',
    regex: /(Color|UIColor|NSColor)\s*\(\s*(red|hue|white|displayP3|\.sRGB|\.displayP3|hex)\s*:|#colorLiteral/,
    message: 'Raw color literal → theme.color.*',
    suggestion: 'theme.color.*',
  },
  {
    id: '@hana-swift/no-system-color',
    severity: 'error',
    regex: /\.(foregroundColor|foregroundStyle|background|tint|fill|stroke)\(\s*(Color)?\.(red|orange|yellow|green|mint|teal|cyan|blue|indigo|purple|pink|brown|gray|black|white)\b/,
    message: 'System color used directly → theme.color.*',
    suggestion: 'theme.color.*',
  },
  {
    id: '@hana-swift/no-raw-font',
    severity: 'warning',
    regex: /\.font\(\s*\.system\(\s*size:/,
    message: 'Raw font size → HText / .hanaText(theme.typography.*)',
    suggestion: 'HText / .hanaText',
  },
  {
    id: '@hana-swift/no-raw-spacing',
    severity: 'warning',
    regex: /\.padding\(\s*(\.\w+\s*,\s*)?[1-9]\d*(\.\d+)?\s*\)|spacing:\s*[1-9]\d*(\.\d+)?\b/,
    message: 'Hardcoded spacing/padding → theme.space.*',
    suggestion: 'theme.space.*',
  },
  {
    id: '@hana-swift/no-system-controls',
    severity: 'warning',
    regex: /^\s*(Toggle|Stepper|ProgressView|TextEditor)\s*\(/,
    message: 'Raw SwiftUI control → HSwitch/HNumberField/HProgress/HTextarea',
    suggestion: 'HanaUI controls',
  },
  {
    id: '@hana-swift/prefer-hana-icon',
    severity: 'warning',
    regex: /Image\(\s*systemName\s*:/,
    message: 'SF Symbol Image(systemName:) → HIcon',
    suggestion: 'HIcon',
  },
];

const INTERNAL_EXCLUDES = new Set(['HanaUI', 'packages/ui-apple']);
const DEFAULT_EXCLUDES = ['.build', 'DerivedData', '.git', 'HanaUI', 'packages/ui-apple'];

export function parseArgs(argv) {
  const args = {
    paths: [],
    json: false,
    max: undefined,
    baseline: undefined,
    write: undefined,
    cwd: process.cwd(),
    excludes: [],
    includeInternal: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const v = argv[i];
    const next = () => {
      const n = argv[++i];
      if (n === undefined) throw new Error(`${v} requires a value`);
      return n;
    };
    if (v === '--json') args.json = true;
    else if (v === '--max') args.max = Number(next());
    else if (v === '--baseline') args.baseline = next();
    else if (v === '--write') args.write = next();
    else if (v === '--cwd') args.cwd = resolve(next());
    else if (v === '--exclude') args.excludes.push(next());
    else if (v === '--include-internal') args.includeInternal = true;
    else if (v === '-h' || v === '--help') args.help = true;
    else if (v.startsWith('--')) throw new Error(`Unknown option: ${v}`);
    else args.paths.push(v);
  }
  if (args.max !== undefined && !Number.isFinite(args.max)) throw new Error('--max must be a number');
  if (!args.paths.length) args.paths = ['Sources'];
  return args;
}

function splitLineComment(rawLine) {
  let inString = false;
  let escaped = false;
  for (let i = 0; i < rawLine.length; i++) {
    const ch = rawLine[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }
    if (ch === '"') {
      inString = true;
      continue;
    }
    if (ch === '/' && rawLine[i + 1] === '/') {
      return {
        codePart: rawLine.slice(0, i),
        commentPart: rawLine.slice(i),
      };
    }
  }
  return { codePart: rawLine, commentPart: '' };
}

function matchesDisabledRule(disabledToken, ruleId) {
  if (!disabledToken) return false;
  return disabledToken
    .split(',')
    .map((t) => t.trim())
    .filter(Boolean)
    .some((tok) => tok === ruleId || ruleId === `@hana-swift/${tok}`);
}

function collectSwiftFiles(targetPath, excludes) {
  if (!existsSync(targetPath)) return [];
  const stat = statSync(targetPath);
  if (stat.isFile()) {
    return targetPath.endsWith('.swift') ? [targetPath] : [];
  }
  const results = [];
  for (const entry of readdirSync(targetPath, { withFileTypes: true })) {
    const full = join(targetPath, entry.name);
    const normalized = full.replace(/\\/g, '/');
    if (excludes.some((ex) => normalized.includes(`/${ex}/`) || normalized.endsWith(`/${ex}`) || entry.name === ex)) {
      continue;
    }
    if (entry.isDirectory()) {
      results.push(...collectSwiftFiles(full, excludes));
    } else if (entry.isFile() && entry.name.endsWith('.swift')) {
      results.push(full);
    }
  }
  return results;
}

export function scanSwiftSource(source) {
  const lines = source.split(/\r?\n/);
  const messages = [];
  let suppressed = 0;
  let inBlockComment = false;

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (inBlockComment) {
      if (trimmed.includes('*/')) inBlockComment = false;
      continue;
    }
    if (trimmed.startsWith('/*')) {
      if (!trimmed.includes('*/')) inBlockComment = true;
      continue;
    }
    if (trimmed.startsWith('//')) continue;

    // Strip trailing line comment outside string literals so URLs like https:// are preserved
    const { codePart, commentPart } = splitLineComment(rawLine);
    const disableMatch = commentPart.match(/\/\/\s*hana-lint-disable(?:\s+([^\s,]+(?:\s*,\s*[^\s,]+)*))?/);
    const disabledRule = disableMatch?.[1]?.trim();

    for (const rule of RULES) {
      const match = rule.regex.exec(codePart);
      if (!match) continue;
      if (matchesDisabledRule(disabledRule, rule.id)) {
        suppressed += 1;
        continue;
      }
      messages.push({
        rule: rule.id,
        severity: rule.severity,
        line: i + 1,
        column: match.index + 1,
        message: rule.message,
        suggestion: rule.suggestion,
      });
    }
  }

  return { messages, suppressed };
}

export function audit(args) {
  const baseExcludes = args.includeInternal
    ? DEFAULT_EXCLUDES.filter((e) => !INTERNAL_EXCLUDES.has(e))
    : DEFAULT_EXCLUDES;
  const excludes = [...baseExcludes, ...(args.excludes || [])];
  const fileSet = new Set();
  for (const p of args.paths) {
    const abs = resolve(args.cwd, p);
    for (const f of collectSwiftFiles(abs, excludes)) {
      fileSet.add(f);
    }
  }
  const swiftFiles = [...fileSet].sort();

  const byRule = {};
  const files = [];
  let suppressed = 0;
  let errors = 0;

  for (const filePath of swiftFiles) {
    const source = readFileSync(filePath, 'utf8');
    const scan = scanSwiftSource(source);
    suppressed += scan.suppressed;
    if (!scan.messages.length) continue;

    const fileByRule = {};
    const suggestions = new Set();
    for (const m of scan.messages) {
      byRule[m.rule] = (byRule[m.rule] || 0) + 1;
      fileByRule[m.rule] = (fileByRule[m.rule] || 0) + 1;
      if (m.severity === 'error') errors += 1;
      if (m.suggestion) suggestions.add(m.suggestion);
    }

    files.push({
      file: relative(args.cwd, filePath),
      count: scan.messages.length,
      byRule: fileByRule,
      suggestions: [...suggestions],
      messages: scan.messages.map(({ rule, severity, line, column, message }) => ({
        rule,
        severity,
        line,
        column,
        message,
      })),
    });
  }

  files.sort((a, b) => b.count - a.count || a.file.localeCompare(b.file));
  return {
    version: 1,
    total: files.reduce((n, f) => n + f.count, 0),
    errors,
    filesScanned: swiftFiles.length,
    filesWithViolations: files.length,
    byRule: Object.fromEntries(Object.entries(byRule).sort((a, b) => b[1] - a[1])),
    suppressed,
    files,
  };
}

export function printText(report) {
  const lines = [];
  for (const f of report.files) {
    lines.push(`${String(f.count).padStart(4)}  ${f.file}`);
    lines.push(`      ${Object.entries(f.byRule).map(([r, n]) => `${r.replace('@hana-swift/', '')} ${n}`).join(', ')}`);
    if (f.suggestions.length) lines.push(`      → ${f.suggestions.join(' | ')}`);
  }
  lines.push('');
  lines.push(`Violations: ${report.total} (errors ${report.errors}, files ${report.filesWithViolations}/${report.filesScanned}, suppressed ${report.suppressed})`);
  for (const [r, n] of Object.entries(report.byRule)) {
    lines.push(`  ${r} ${n}`);
  }
  return lines.join('\n');
}

function main() {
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

  const report = audit(args);
  process.stdout.write((args.json ? JSON.stringify(report, null, 2) : printText(report)) + '\n');
  if (args.write) {
    writeFileSync(resolve(args.cwd, args.write), JSON.stringify(report, null, 2) + '\n');
  }

  let fail = false;
  if (report.filesScanned === 0) {
    process.stderr.write(`No Swift files found in target paths: ${args.paths.join(', ')}\n`);
    fail = true;
  }
  if (args.max !== undefined && report.total > args.max) {
    process.stderr.write(`Violations (${report.total}) exceeded --max budget (${args.max})\n`);
    fail = true;
  }
  if (args.baseline) {
    const baselinePath = resolve(args.cwd, args.baseline);
    if (!existsSync(baselinePath)) {
      process.stderr.write(`Baseline file not found: ${args.baseline}\n`);
      process.exit(2);
    }
    const prev = JSON.parse(readFileSync(baselinePath, 'utf8'));
    if (report.total > prev.total) {
      process.stderr.write(`Violations increased from ${prev.total} to ${report.total}\n`);
      fail = true;
    } else {
      process.stderr.write(`Violations: ${prev.total} → ${report.total}\n`);
    }
  }
  if (args.max === undefined && !args.baseline && report.errors > 0) {
    process.stderr.write(`Found ${report.errors} error-severity violation(s)\n`);
    fail = true;
  }
  if (fail) process.exit(1);
}

const isEntrypoint = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isEntrypoint) {
  main();
}
