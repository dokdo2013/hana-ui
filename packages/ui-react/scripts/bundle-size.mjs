// @dokdo2013/hana-ui-react 전체를 한 번 묶어 첫 조각(정적 import)과 지연 조각 크기를 잰다. react·react-dom은 밖으로 뺀다.
// 쓰기: node packages/ui-react/scripts/bundle-size.mjs  (루트에서 pnpm gen 뒤)
import { build } from 'vite';
import { mkdtempSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';
import { tmpdir } from 'node:os';

const out = mkdtempSync(join(tmpdir(), 'hana-ui-size-'));
const res = await build({
  configFile: false,
  logLevel: 'silent',
  root: join(import.meta.dirname, '..'),
  build: {
    outDir: out,
    emptyOutDir: true,
    minify: true,
    cssCodeSplit: true,
    assetsInlineLimit: 0,
    lib: { entry: join(import.meta.dirname, '..', 'src', 'index.ts'), formats: ['es'], fileName: 'index' },
    rolldownOptions: { external: [/^react($|\/)/, /^react-dom($|\/)/] },
  },
});
const outputs = (Array.isArray(res) ? res : [res]).flatMap((r) => r.output ?? []);
const entry = outputs.find((o) => o.type === 'chunk' && o.isEntry);
const staticNames = new Set([entry.fileName, ...(entry.imports ?? [])]);
let st = 0, stGz = 0, lazy = 0, lazyGz = 0;
const big = [];
for (const f of readdirSync(out, { recursive: true })) {
  const p = join(out, String(f));
  if (!statSync(p).isFile() || !p.endsWith('.js')) continue;
  const buf = readFileSync(p);
  const gz = gzipSync(buf).length;
  if (staticNames.has(String(f))) {
    st += buf.length;
    stGz += gz;
  } else {
    lazy += buf.length;
    lazyGz += gz;
    big.push([String(f), buf.length]);
  }
}
console.log(`static(first load) ${st} B, gzip ${stGz} B`);
console.log(`lazy chunks ${lazy} B, gzip ${lazyGz} B (${big.length} files)`);
for (const [f, n] of big.sort((a, b) => b[1] - a[1]).slice(0, 8)) console.log(`  ${f} ${n}`);
