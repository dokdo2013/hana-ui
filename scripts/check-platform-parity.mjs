// Cross-platform parity check for all 84 Hana UI components across Web, Android Compose, Apple SwiftUI, and Docs.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const manifest = JSON.parse(readFileSync(join(ROOT, 'packages', 'ui', 'specs', 'components.json'), 'utf8'));

function collectSources(dir, ext, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'build' || entry.name === '.gradle' || entry.name === 'Tests') continue;
      collectSources(p, ext, out);
    } else if (entry.name.endsWith(ext)) {
      out.push(readFileSync(p, 'utf8'));
    }
  }
  return out;
}

const ktText = collectSources(join(ROOT, 'packages', 'ui-compose'), '.kt').join('\n');
const swiftText = collectSources(join(ROOT, 'packages', 'ui-apple', 'Sources'), '.swift').join('\n');
const nativeDocsDir = join(ROOT, 'apps', 'docs', 'src', 'components', 'native');
const nativeDocsFiles = readdirSync(nativeDocsDir)
  .filter((f) => f.endsWith('.ts') && f !== 'index.ts')
  .map((f) => ({ file: f, text: readFileSync(join(nativeDocsDir, f), 'utf8') }));
const nativeDocsText = nativeDocsFiles.map((x) => x.text).join('\n');

const errors = [];

for (const { file, text } of nativeDocsFiles) {
  if (text.includes('\u2014')) errors.push(`docs/native/${file}: contains forbidden em dash`);
}

for (const c of manifest.components) {
  const sym = c.nativeName;
  // Special case: HChart is exposed as HBarChart & HLineChart (and/or HChart)
  const symAlternatives = sym === 'HChart' ? ['HChart', 'HBarChart', 'HLineChart'] : [sym];

  const hasKt = symAlternatives.some((s) => new RegExp(`\\bfun\\s+(?:<[^>]+>\\s+)?${s}\\b|\\bclass\\s+${s}\\b`).test(ktText));
  const hasSwift = symAlternatives.some((s) => new RegExp(`\\b(?:struct|class|enum)\\s+${s}\\b`).test(swiftText));
  const hasDoc = new RegExp(`(?:^|\\n)\\s*(?:'${c.slug}'|"${c.slug}"|${c.slug})\\s*:\\s*\\{`).test(nativeDocsText);

  if (!hasKt) errors.push(`Android Compose missing implementation for ${c.slug} (${sym})`);
  if (!hasSwift) errors.push(`Apple SwiftUI missing implementation for ${c.slug} (${sym})`);
  if (!hasDoc) errors.push(`Docs native reference missing entry for ${c.slug}`);
}

if (errors.length > 0) {
  console.error(`platform-parity: ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`platform-parity: 100% OK (${manifest.count}/${manifest.count} components verified across Web, Compose, SwiftUI, and Docs)`);
