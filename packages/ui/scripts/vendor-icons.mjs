// 아이콘 원본을 다시 들여올 때만 쓴다(빌드에는 필요 없다). 들여온 SVG는 커밋한다.
//   node scripts/vendor-icons.mjs [--hana <hana-mark-mono.svg>] [--brands <comma-separated IDs>]
// icons/ui/icons.json · icons/brand/brands.json에 적힌 판(버전)을 npm pack으로 받아
// icons/ui/{regular,bold,fill}/<이름>.svg, icons/brand/{mono,color}/<이름>.svg로 옮긴다.
// 옮기면서 하는 일: <title>·width·height·style·role 지우기, 공백 줄이기, 단색은 currentColor, 컬러 원본의 id를 <이름>-<n>으로.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { normalize, traceMono } from './lib/brand-svg.mjs';

const ROOT = join(import.meta.dirname, '..');
const ICONS = join(ROOT, 'icons');
const args = process.argv.slice(2);
const opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : undefined);

const uiManifest = JSON.parse(readFileSync(join(ICONS, 'ui', 'icons.json'), 'utf8'));
const brandManifest = JSON.parse(readFileSync(join(ICONS, 'brand', 'brands.json'), 'utf8'));

const only = opt('--brands')?.split(',');
if (only?.some((id) => !Object.hasOwn(brandManifest.brands, id))) throw new Error('Unknown brand in --brands');
const entries = Object.entries(brandManifest.brands).filter(([id]) => !only || only.includes(id));

const work = mkdtempSync(join(tmpdir(), 'hana-icons-'));
function fetchPkg(name, version) {
  const dir = join(work, name.replace(/[@/]/g, '_'));
  mkdirSync(dir, { recursive: true });
  const tgz = execFileSync('npm', ['pack', `${name}@${version}`, '--silent', '--pack-destination', dir], { encoding: 'utf8' }).trim().split('\n').pop();
  execFileSync('tar', ['xzf', join(dir, tgz), '-C', dir]);
  return join(dir, 'package');
}

const clean = (svg) =>
  svg
    .replace(/<\?xml[^>]*>/g, '')
    // XML sprite namespace aliases do not survive inline SVG fragments. SVG2 href does.
    .replace(/\sxmlns:ns\d+="http:\/\/www\.w3\.org\/1999\/xlink"/g, '')
    .replace(/ns\d+:href=/g, 'href=')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<title>[\s\S]*?<\/title>/g, '')
    .replace(/<svg\b([^>]*)>/, (_, a) => `<svg${a.replace(/\s(width|height|style|role|class)="[^"]*"/g, '')}>`)
    .replace(/>\s+</g, '><')
    .replace(/\s+/g, ' ')
    .trim();
const setRootFill = (svg, fill) => svg.replace(/<svg\b([^>]*)>/, (_, a) => `<svg${a.replace(/\sfill="[^"]*"/, '')} fill="${fill}">`);
const renameIds = (svg, prefix) => {
  const ids = [...svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  ids.forEach((id, i) => {
    const esc = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    svg = svg.replace(new RegExp(`id="${esc}"`, 'g'), `id="${prefix}-${i}"`).replace(new RegExp(`#${esc}\\)`, 'g'), `#${prefix}-${i})`).replace(new RegExp(`href="#${esc}"`, 'g'), `href="#${prefix}-${i}"`);
  });
  return svg;
};
// 공식 원본(icons/brand/official)은 받은 그대로 커밋한다. 옮길 때만:
// - favicon처럼 <svg> 안에 그림 칸 <svg viewBox>가 하나 더 있으면 안쪽 <svg>를 꺼낸다(좌표는 그대로, 바깥 여백만 버린다).
// - 단색: 칠·선 색을 모두 currentColor로(none·그라데이션은 둔다).
// - 컬러: 검정 칠은 currentColor로(글자 색을 따라 다크 테마에서 흰색이 된다. lobehub 컬러 원본과 같은 방식).
const unwrapNested = (svg) => {
  const inner = svg.match(/^<svg\b[^>]*>\s*(<svg\b[^>]*viewBox="[^"]*"[^>]*>[\s\S]*<\/svg>)\s*<\/svg>$/);
  return inner ? inner[1].replace(/<svg\b([^>]*)>/, (_, a) => `<svg${a.replace(/\s(x|y|width|height)="[^"]*"/g, '')} xmlns="http://www.w3.org/2000/svg">`) : svg;
};
const allCurrent = (svg) => svg.replace(/\s(fill|stroke)="(?!none")(?!url\()[^"]*"/g, (_, k) => ` ${k}="currentColor"`);
const blackCurrent = (svg) => svg.replace(/\s(fill|stroke)="(?:black|#000|#000000)"/gi, (_, k) => ` ${k}="currentColor"`);
const write = (dir, name, svg) => {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, `${name}.svg`), svg + '\n');
};
const resetDir = (dir) => {
  if (existsSync(dir)) for (const f of readdirSync(dir)) if (f.endsWith('.svg')) rmSync(join(dir, f));
};

try {
  /* UI: Phosphor */
  if (!only) {
    const ph = fetchPkg(uiManifest.source.package, uiManifest.source.version);
    for (const w of ['regular', 'bold', 'fill']) resetDir(join(ICONS, 'ui', w));
    for (const [name, { phosphor }] of Object.entries(uiManifest.icons)) {
      for (const w of ['regular', 'bold', 'fill']) {
        const f = join(ph, 'assets', w, `${phosphor}${w === 'regular' ? '' : `-${w}`}.svg`);
        write(join(ICONS, 'ui', w), name, setRootFill(clean(readFileSync(f, 'utf8')), 'currentColor'));
      }
    }
    writeFileSync(join(ICONS, 'ui', 'LICENSE'), readFileSync(join(ph, 'LICENSE'), 'utf8'));
  }

  /* 브랜드 */
  const src = brandManifest.sources;
  const si = fetchPkg(src['simple-icons'].package, src['simple-icons'].version);
  const lobe = fetchPkg(src.lobehub.package, src.lobehub.version);
  const thesvg = {
    mono: JSON.parse(readFileSync(join(fetchPkg(src.thesvg.package, src.thesvg.version), 'icons.json'), 'utf8')),
    color: JSON.parse(readFileSync(join(fetchPkg(src.thesvg.colorPackage, src.thesvg.colorVersion), 'icons.json'), 'utf8')),
  };
  // Iconify JSON 한 아이콘 → SVG 글자
  const iconifySvg = (set, name) => {
    const icon = set.icons[name] ?? (set.aliases?.[name] && set.icons[set.aliases[name].parent]);
    if (!icon) throw new Error(`theSVG ${set.prefix}:${name} not found`);
    const w = icon.width ?? set.width ?? 16, h = icon.height ?? set.height ?? 16;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${icon.left ?? 0} ${icon.top ?? 0} ${w} ${h}">${icon.body}</svg>`;
  };
  const hanaFile = opt('--hana') ?? join(ICONS, 'brand', 'mono', 'hana.svg');
  const hanaSvg = readFileSync(hanaFile, 'utf8');
  const read = (s) => {
    if (s.from === 'simple-icons') return readFileSync(join(si, 'icons', `${s.slug}.svg`), 'utf8');
    if (s.from === 'lobehub') return readFileSync(join(lobe, 'icons', `${s.file}.svg`), 'utf8');
    // 하나 마크 원본은 여백을 넣은 viewBox(-1.042 -1.043 26.089 26.089)다. 여백은 빌드가 모든 브랜드에 같게 넣으므로 그림 칸(0 0 24 24)으로 되돌린다.
    if (s.from === 'hana') return hanaSvg.replace(/viewBox="[^"]*"/, 'viewBox="0 0 24 24"');
    // 회사 공식 브랜드 자료(press kit·brand guideline에서 받은 SVG). 받은 원본을 icons/brand/official/<file>.svg에 커밋하고 brands.json에 url을 적는다.
    if (s.from === 'official') return readFileSync(join(ICONS, 'brand', 'official', `${s.file}.svg`), 'utf8');
    // Wikimedia Commons에서 받은 SVG. 받은 원본을 icons/brand/wikimedia/<file>.svg에 커밋하고 brands.json에 url·page를 적는다.
    if (s.from === 'wikimedia') return readFileSync(join(ICONS, 'brand', 'wikimedia', `${s.file}.svg`), 'utf8');
    // theSVG(MIT): set은 mono(@iconify-json/thesvg) 또는 color(@iconify-json/thesvg-color)
    if (s.from === 'thesvg') return iconifySvg(thesvg[s.set ?? 'color'], s.file);
    throw new Error(`unknown source ${s.from}`);
  };
  if (!only) resetDir(join(ICONS, 'brand', 'color'));
  const monos = {};
  // 공식·Wikimedia·theSVG 원본은 svgo로 다듬는다(스타일→속성, 도형→path, 변환 적용). 예전 공식 원본(normalize 없음)은 그대로 둔다.
  const shouldNormalize = (s) => s.from === 'wikimedia' || s.from === 'thesvg' || (s.from === 'official' && s.normalize);
  const prep = (s, mode) => {
    let raw = read(s);
    if (shouldNormalize(s)) raw = raw.replace(/<svg\b([^>]*)>/, (root, attrs) => {
      if (/\sviewBox=/.test(attrs)) return root;
      const width = attrs.match(/\swidth="([0-9.]+)(?:px)?"/)?.[1];
      const height = attrs.match(/\sheight="([0-9.]+)(?:px)?"/)?.[1];
      return Number(width) > 0 && Number(height) > 0 ? `<svg${attrs} viewBox="0 0 ${width} ${height}">` : root;
    });
    let svg = clean(raw);
    if (shouldNormalize(s)) svg = clean(normalize(unwrapNested(svg)));
    if (!['official', 'wikimedia', 'thesvg'].includes(s.from)) return svg;
    const flat = unwrapNested(svg);
    return mode === 'mono' ? allCurrent(flat) : blackCurrent(flat);
  };
  // trace: 여러 색 로고는 컬러 원본을 그려 단색판 윤곽을 딴다(lib/brand-svg.mjs traceMono)
  const monoOf = (b) => (b.mono.trace ? clean(traceMono(prep(b.color && b.color !== 'fill' ? b.color : b.mono, 'color'))) : prep(b.mono, 'mono'));
  for (const [name, b] of entries) monos[name] = setRootFill(monoOf(b), 'currentColor');
  if (!only) resetDir(join(ICONS, 'brand', 'mono'));
  for (const [name, b] of entries) {
    write(join(ICONS, 'brand', 'mono'), name, monos[name]);
    if (b.color === 'fill') write(join(ICONS, 'brand', 'color'), name, setRootFill(monos[name], b.hex.toLowerCase()).replace(/fill="currentColor"/g, `fill="${b.hex.toLowerCase()}"`));
    else if (b.color) {
      const svg = prep(b.color, 'color');
      const color = b.darkTreatment === 'original' ? setRootFill(svg.replace(/currentColor/g, '#000000'), '#000000') : svg;
      write(join(ICONS, 'brand', 'color'), name, renameIds(color, name));
    }
  }
  writeFileSync(
    join(ICONS, 'brand', 'LICENSES.md'),
    `# Brand mark sources

Brand marks are trademarks of their owners. Hana UI uses them only to show which company or service something belongs to.

- Simple Icons ${src['simple-icons'].version}, CC0-1.0, ${src['simple-icons'].url}
- @lobehub/icons-static-svg ${src.lobehub.version}, MIT, ${src.lobehub.url}
- Hana mark: original artwork of the Hana project, all rights reserved
- theSVG ${src.thesvg.version} / theSVG Color ${src.thesvg.colorVersion}, MIT, ${src.thesvg.url}
- Official brand assets: ${src.official.license} Each mark's download url is in brands.json.
- Wikimedia Commons files: ${src.wikimedia.license} Each mark's file page is in brands.json.

Which source each mark comes from is listed in brands.json (mono / color). Review notes per brand: REVIEW.md.
${Object.entries(brandManifest.excluded).map(([k, v]) => `\n- Not included: ${k}. ${v}`).join('')}

## @lobehub/icons MIT License

MIT License

Copyright (c) 2023 LobeHub

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
`,
  );
  console.log(`vendored ${Object.keys(uiManifest.icons).length} ui icons x3 weights, ${Object.keys(brandManifest.brands).length} brands`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
