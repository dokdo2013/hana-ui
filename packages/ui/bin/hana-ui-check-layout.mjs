#!/usr/bin/env node
// Hana UI layout width checker. Usage: hana-ui-check-layout [--warn] <file|dir>...
// Fails when CSS sets a page width or a breakpoint outside the Hana UI scale (packages/ui/guidelines/layout.md):
//   1. max-width / max-inline-size of 480px or more must be a container step (--container-narrow, --container-wide).
//   2. @media / @container width conditions in px must sit on a breakpoint (600, 840, 1200; max-width may use 599.98 etc.).
//   3. Sidebar widths must be --sidebar-width or --sidebar-rail-width.
// Write "hana-layout-ignore: <reason>" in a comment on the same or previous line to allow one exception.
// Values come from tokens.css next to this package, so the checker follows the token source.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const PAGE_WIDTH_FLOOR = 480;
const SKIP_DIRS = new Set(['node_modules', 'dist', 'build', '.git', '.next', 'coverage', '.turbo', 'storybook-static']);

export function readScale(tokensCss = readFileSync(join(HERE, '..', 'css', 'tokens.css'), 'utf8')) {
  const pick = (prefix) => {
    const out = {};
    for (const m of tokensCss.matchAll(new RegExp(`--(${prefix}-[a-z0-9-]+):\\s*([0-9.]+)px`, 'g'))) out[m[1]] = Number(m[2]);
    return out;
  };
  return { breakpoints: pick('breakpoint'), containers: pick('container'), panels: pick('panel'), sidebar: pick('sidebar') };
}

const toPx = (num, unit) => (unit === 'rem' || unit === 'em' ? Number(num) * 16 : Number(num));
const lengths = (value) => [...value.matchAll(/(-?\d*\.?\d+)(px|rem|em)\b/g)].map((m) => toPx(m[1], m[2]));
const stripComments = (line) => line.replace(/\/\*.*?\*\//g, '');

export function checkCss(source, file = '<css>', scale = readScale()) {
  const problems = [];
  const containers = Object.values(scale.containers);
  const bps = Object.values(scale.breakpoints);
  const sidebar = Object.values(scale.sidebar);
  const lines = source.split(/\r?\n/);
  let selector = '';
  let inComment = false;
  const ignored = (i) => /hana-layout-ignore/.test(lines[i]) || (i > 0 && /hana-layout-ignore/.test(lines[i - 1]));
  const report = (i, message) => { if (!ignored(i)) problems.push({ file, line: i + 1, message }); };
  const onBreakpoint = (v) => bps.some((b) => v <= b && v >= b - 1);

  lines.forEach((raw, i) => {
    let line = raw;
    if (inComment) {
      const end = line.indexOf('*/');
      if (end === -1) return;
      line = line.slice(end + 2);
      inComment = false;
    }
    line = stripComments(line);
    const open = line.indexOf('/*');
    if (open !== -1) { line = line.slice(0, open); inComment = true; }

    const at = line.match(/@(media|container)\b([^{]*)/);
    if (at) {
      for (const m of at[2].matchAll(/(min-width|max-width|width|inline-size)\s*(?::|[<>]=?)\s*(\d*\.?\d+)(px|rem|em)\b|(\d*\.?\d+)(px|rem|em)\s*[<>]=?\s*(?:width|inline-size)/g)) {
        const v = m[2] !== undefined ? toPx(m[2], m[3]) : toPx(m[4], m[5]);
        if (!onBreakpoint(v)) report(i, `@${at[1]} ${v}px is not a Hana UI breakpoint (${bps.join(', ')}). Use the nearest breakpoint.`);
      }
    }
    const sel = line.match(/^\s*([^{}@;]+)\{/);
    if (sel) selector = sel[1].trim();
    for (const d of line.matchAll(/(?:^|[;{\s])(--[a-z0-9-]+|max-width|max-inline-size|width|min-width)\s*:\s*([^;}]+)/g)) {
      const prop = d[1];
      const value = d[2];
      if (/var\(\s*--(container|panel|sidebar|page)-/.test(value) && !/\d(px|rem|em)/.test(value.replace(/var\([^)]*\)/g, ''))) continue;
      const nums = lengths(value);
      if (nums.length === 0) continue;
      const sidebarProp = /sidebar/.test(prop) && /width/.test(prop);
      const sidebarRule = /sidebar/i.test(selector) && !/item|label|count|caret|badge|leading|trailing|header|footer|section|search|logo|avatar|icon/i.test(selector) && (prop === 'width' || prop === 'min-width');
      if (sidebarProp || sidebarRule) {
        for (const v of nums) if (v >= 160 && !sidebar.includes(v)) report(i, `sidebar width ${v}px: use var(--sidebar-width) (${scale.sidebar['sidebar-width']}px) or var(--sidebar-rail-width).`);
        continue;
      }
      if (prop === 'max-width' || prop === 'max-inline-size') {
        for (const v of nums) if (v >= PAGE_WIDTH_FLOOR && !containers.includes(v)) report(i, `max-width ${v}px is not a Hana UI container step (${containers.join(', ')}). Use Container size or var(--container-*).`);
      }
    }
  });
  return problems;
}

function collect(path, out) {
  if (!existsSync(path)) return out;
  const st = statSync(path);
  if (st.isDirectory()) {
    for (const e of readdirSync(path)) if (!SKIP_DIRS.has(e)) collect(join(path, e), out);
  } else if (['.css', '.scss', '.pcss'].includes(extname(path))) out.push(path);
  return out;
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1].replace(/^file:\/\//, '');
if (isMain || /hana-ui-check-layout(\.mjs)?$/.test(process.argv[1] ?? '')) {
  const args = process.argv.slice(2);
  const warn = args.includes('--warn');
  const targets = args.filter((a) => !a.startsWith('--'));
  if (targets.length === 0) {
    console.error('usage: hana-ui-check-layout [--warn] <file|dir>...');
    process.exit(2);
  }
  const scale = readScale();
  const files = targets.flatMap((t) => collect(t, []));
  const problems = files.flatMap((f) => checkCss(readFileSync(f, 'utf8'), relative(process.cwd(), f), scale));
  for (const p of problems) console.log(`${p.file}:${p.line}: ${p.message}`);
  console.log(`hana-ui-check-layout: ${files.length} files, ${problems.length} problems${warn && problems.length ? ' (warn only)' : ''}`);
  process.exit(problems.length && !warn ? 1 : 0);
}
