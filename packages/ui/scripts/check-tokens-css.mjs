// 두 tokens.css가 같은 변수·같은 값을 갖는지 블록(선택자)별로 비교한다.
// 쓰기: node scripts/check-tokens-css.mjs <이전 tokens.css> [새 tokens.css = css/tokens.css]
// 비교 대상: 선택자마다 모든 선언(--변수, color-scheme 같은 속성)과 @font-face 선언. 공백만 정규화하고 글자 그대로 비교한다.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const [, , beforePath, afterPath = join(import.meta.dirname, '..', 'css', 'tokens.css')] = process.argv;
if (!beforePath) {
  console.error('usage: check-tokens-css.mjs <before.css> [after.css]');
  process.exit(2);
}

function parse(file) {
  const css = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const blocks = new Map();
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    let sel = m[1].trim().replace(/\s+/g, ' ').replace(/\s*,\s*/g, ', ');
    const decls = new Map();
    for (const d of m[2].split(';')) {
      const i = d.indexOf(':');
      if (i < 0) continue;
      decls.set(d.slice(0, i).trim(), d.slice(i + 1).trim().replace(/\s+/g, ' '));
    }
    if (sel === '@font-face') sel = `@font-face ${decls.get('font-family')}`;
    if (blocks.has(sel)) for (const [k, v] of decls) blocks.get(sel).set(k, v);
    else blocks.set(sel, decls);
  }
  return blocks;
}

const before = parse(beforePath);
const after = parse(afterPath);
const problems = [];
let vars = 0;
let decls = 0;
for (const sel of new Set([...before.keys(), ...after.keys()])) {
  const b = before.get(sel);
  const a = after.get(sel);
  if (!b) { problems.push(`+ block only in new: ${sel}`); continue; }
  if (!a) { problems.push(`- block missing in new: ${sel}`); continue; }
  for (const k of new Set([...b.keys(), ...a.keys()])) {
    if (!a.has(k)) problems.push(`- ${sel} { ${k} } missing in new (was ${b.get(k)})`);
    else if (!b.has(k)) problems.push(`+ ${sel} { ${k}: ${a.get(k)} } only in new`);
    else if (a.get(k) !== b.get(k)) problems.push(`~ ${sel} { ${k} } ${b.get(k)} → ${a.get(k)}`);
    else {
      decls++;
      if (k.startsWith('--')) vars++;
    }
  }
}
if (problems.length) {
  console.error(`tokens.css differs (${problems.length}):\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`tokens.css same: ${before.size} blocks, ${decls} declarations (${vars} custom properties) identical in name and value`);
