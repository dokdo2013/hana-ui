// 부품 파일만 더하면 export와 CSS가 모이게 한다(여러 작업이 같은 파일을 고치다 부딪히지 않게).
// packages/ui-react/src/index.ts, packages/ui-react/styles.css는 이 스크립트가 만든다. 손으로 고치지 않는다.
import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const pkg = join(import.meta.dirname, '..', 'packages', 'ui-react');
const comps = readdirSync(join(pkg, 'src', 'components')).filter((f) => /\.tsx?$/.test(f) && !f.startsWith('_')).map((f) => f.replace(/\.tsx?$/, '')).sort();
writeFileSync(
  join(pkg, 'src', 'index.ts'),
  `/* @dokdo2013/hana-ui-react: React components for Hana UI, built on Base UI. 생성 파일: scripts/gen-barrels.mjs */\nexport { PortalContext } from './internal';\nexport type { Tone } from './internal';\n` +
    comps.map((c) => `export * from './components/${c}';`).join('\n') + '\n',
);
const order = ['base'];
const styles = readdirSync(join(pkg, 'styles')).filter((f) => f.endsWith('.css')).map((f) => f.slice(0, -4));
const sorted = [...order.filter((s) => styles.includes(s)), ...styles.filter((s) => !order.includes(s)).sort()];
writeFileSync(
  join(pkg, 'styles.css'),
  `/* Hana UI React component styles. Semantic tokens only. Import after @dokdo2013/hana-ui/tokens.css. 생성 파일: scripts/gen-barrels.mjs */\n` +
    sorted.map((s) => `@import './styles/${s}.css';`).join('\n') + '\n',
);
console.log(`barrels: ${comps.length} components, ${sorted.length} style files`);
