// 브랜드 원본 SVG 다듬기(vendor-icons.mjs 전용, 빌드에는 쓰지 않는다)
// - normalize: 공식·Wikimedia·theSVG 원본을 빌드가 읽을 수 있는 꼴로(스타일→속성, 도형→path, 변환 적용, 캔버스 전체 clipPath 없애기)
// - traceMono: 여러 색 로고의 단색판. 컬러 원본을 그려 '잉크' 픽셀(흰 글리프는 뚫고, 흰 바탕 위 글리프는 남김)을 potrace로 윤곽을 딴다.
//   원본이 벡터이고 모양을 바꾸지 않으므로 래스터 로고를 따라 그리는 것과 다르다. rsvg-convert·magick·potrace가 있어야 한다(brew install librsvg imagemagick potrace).
// - contentBox: 그림이 칸 안에서 작거나 치우쳤을 때 그림 경계에 맞춘 정사각 칸(brands.json box)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { optimize } from 'svgo';

/** viewBox 전체를 덮는 사각형 하나뿐인 clipPath(디자인 도구가 붙이는 것)를 지운다. 안드로이드가 clipPath를 못 읽는다. */
const dropCanvasClip = (svg) => {
  const vb = (svg.match(/viewBox="([^"]+)"/)?.[1] ?? '').trim().split(/[\s,]+/).map(Number);
  const clips = [...svg.matchAll(/<clipPath\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/clipPath>/g)];
  for (const [whole, id, inner] of clips) {
    const r = inner.trim().match(/^<(rect|path)\b([^>]*)\/?>(?:<\/\1>)?$/);
    if (!r) continue;
    const a = Object.fromEntries([...r[2].matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
    let covers = false;
    let box = null;
    if (r[1] === 'rect' && !a.transform) box = [+(a.x ?? 0), +(a.y ?? 0), parseFloat(a.width), parseFloat(a.height)];
    if (r[1] === 'path' && !a.transform) {
      const p = (a.d ?? '').match(/^M\s*(-?[\d.]+)[\s,]*(-?[\d.]+)\s*h\s*(-?[\d.]+)\s*v\s*(-?[\d.]+)\s*(?:h\s*-?[\d.]+|H\s*-?[\d.]+)\s*(?:v\s*-?[\d.]+\s*)?z$/i);
      if (p) box = [+p[1], +p[2], +p[3], +p[4]];
    }
    if (box) {
      const [x, y, w, h] = box;
      covers = vb.length === 4 && x <= vb[0] + 0.01 && y <= vb[1] + 0.01 && x + w >= vb[0] + vb[2] - 0.01 && y + h >= vb[1] + vb[3] - 0.01;
    }
    if (!covers) continue;
    svg = svg.replace(whole, '').replace(new RegExp(`\\sclip-path="url\\(#${id}\\)"`, 'g'), '');
  }
  return svg;
};

const svgoConfig = (precision) => ({
  multipass: true,
  floatPrecision: precision,
  plugins: [
    { name: 'preset-default', params: { overrides: { inlineStyles: { onlyMatchedOnce: false }, removeUnknownsAndDefaults: { keepRoleAttr: false } } } },
    'convertStyleToAttrs',
    'removeStyleElement',
    'removeDimensions',
    { name: 'removeAttrs', params: { attrs: ['class', 'data-.*', 'style', 'preserveAspectRatio', 'overflow', 'aria-.*'] } },
  ],
});

export function normalize(svg, precision = 3) {
  const vb = svg.match(/viewBox="([^"]+)"/)?.[1];
  let out = optimize(dropCanvasClip(svg), svgoConfig(precision)).data;
  out = optimize(dropCanvasClip(out), svgoConfig(precision)).data;
  // viewBox는 반올림하지 않는다(단색판과 컬러판이 같은 칸이어야 한다)
  if (vb) out = out.replace(/viewBox="[^"]+"/, `viewBox="${vb.trim()}"`);
  // 남은 빈 defs 지우기
  return out.replace(/<defs\/>|<defs><\/defs>/g, '');
}

const viewBoxOf = (svg) => (svg.match(/viewBox="([^"]+)"/)?.[1] ?? '0 0 24 24').trim().split(/[\s,]+/).map(Number);

function render(svg, size = 1024) {
  const [, , vw, vh] = viewBoxOf(svg);
  const k = size / Math.max(vw, vh);
  const W = Math.max(1, Math.round(vw * k));
  const H = Math.max(1, Math.round(vh * k));
  const dir = mkdtempSync(join(tmpdir(), 'hana-brand-'));
  try {
    writeFileSync(join(dir, 'in.svg'), svg);
    execFileSync('rsvg-convert', ['-w', String(W), '-h', String(H), '-b', 'none', join(dir, 'in.svg'), '-o', join(dir, 'in.png')]);
    const buf = execFileSync('magick', [join(dir, 'in.png'), '-depth', '8', 'rgba:-'], { maxBuffer: 64 << 20 });
    return { buf, W, H, k };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const lum = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
const sat = (r, g, b) => (Math.max(r, g, b) - Math.min(r, g, b)) / 255;

/** 잉크 마스크: 흰 글리프는 뚫린 구멍, 흰 바탕(타일) 위 글리프는 남긴다. 흰색이 없는 타일이면 대표색이 아닌 글리프를 뚫는다. */
function inkMask({ buf, W, H }) {
  const n = W * H;
  const opaque = new Uint8Array(n);
  const white = new Uint8Array(n);
  let op = 0, wh = 0;
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  const hist = new Map();
  for (let i = 0; i < n; i++) {
    const r = buf[i * 4], g = buf[i * 4 + 1], b = buf[i * 4 + 2], a = buf[i * 4 + 3];
    if (a < 128) continue;
    opaque[i] = 1; op++;
    const x = i % W, y = (i / W) | 0;
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
    if (lum(r, g, b) > 0.86 && sat(r, g, b) < 0.16) { white[i] = 1; wh++; }
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
    hist.set(key, (hist.get(key) ?? 0) + 1);
  }
  const ink = new Uint8Array(n);
  if (!op) return ink;
  const boxArea = (x1 - x0 + 1) * (y1 - y0 + 1);
  const whiteShare = wh / op;
  if (wh > 0 && whiteShare < 0.97) {
    // 흰 픽셀이 바탕(가장 넓은 부분)이면 그 위 글리프만, 아니면 흰 글리프를 뚫는다(결과는 둘 다 '흰 것 빼기')
    for (let i = 0; i < n; i++) ink[i] = opaque[i] && !white[i] ? 1 : 0;
    return ink;
  }
  const [domKey, domCount] = [...hist.entries()].sort((a, b) => b[1] - a[1])[0];
  const tile = domCount / op >= 0.5 && op / boxArea >= 0.8 && hist.size > 1;
  if (tile) {
    const dr = ((domKey >> 8) & 15) * 16 + 8, dg = ((domKey >> 4) & 15) * 16 + 8, db = (domKey & 15) * 16 + 8;
    for (let i = 0; i < n; i++) {
      if (!opaque[i]) continue;
      const d = Math.abs(buf[i * 4] - dr) + Math.abs(buf[i * 4 + 1] - dg) + Math.abs(buf[i * 4 + 2] - db);
      ink[i] = d < 96 ? 1 : 0;
    }
    return ink;
  }
  for (let i = 0; i < n; i++) ink[i] = opaque[i];
  return ink;
}

export function traceMono(colorSvg) {
  const [vx, vy, vw, vh] = viewBoxOf(colorSvg);
  const img = render(colorSvg, 1024);
  const ink = inkMask(img);
  const { W, H, k } = img;
  const rows = [];
  for (let y = 0; y < H; y++) {
    const row = new Uint8Array(Math.ceil(W / 8));
    for (let x = 0; x < W; x++) if (ink[y * W + x]) row[x >> 3] |= 0x80 >> (x & 7);
    rows.push(row);
  }
  const pbm = Buffer.concat([Buffer.from(`P4\n${W} ${H}\n`), ...rows.map((r) => Buffer.from(r))]);
  const dir = mkdtempSync(join(tmpdir(), 'hana-trace-'));
  try {
    writeFileSync(join(dir, 'in.pbm'), pbm);
    execFileSync('potrace', ['-s', '--turdsize', '8', '--alphamax', '1', '--opttolerance', '0.2', '-u', '10', '-o', join(dir, 'out.svg'), join(dir, 'in.pbm')]);
    const traced = readFileSync(join(dir, 'out.svg'), 'utf8');
    const g = traced.match(/<g transform="([^"]+)"[^>]*>([\s\S]*?)<\/g>/);
    if (!g) throw new Error('potrace output without <g>');
    const paths = g[2].replace(/<path d="/g, '<path fill="currentColor" d="');
    const wrapped = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx} ${vy} ${vw} ${vh}"><g transform="translate(${vx} ${vy}) scale(${1 / k})"><g transform="${g[1]}">${paths}</g></g></svg>`;
    const precision = Math.max(vw, vh) <= 64 ? 3 : 2;
    const out = normalize(wrapped, precision);
    if (/transform=/.test(out)) throw new Error('traced mono still has transform');
    return out;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

/** 칠한 색 수(none·흰색 빼고). 2 이상이면 단색판을 traceMono로 만든다. */
export function colorCount(svg) {
  const cols = new Set();
  for (const m of svg.matchAll(/\s(?:fill|stroke|stop-color)="([^"]+)"/g)) {
    const c = m[1].toLowerCase();
    if (c === 'none' || c === 'currentcolor' || c.startsWith('url(')) continue;
    cols.add(c);
  }
  if (/url\(#/.test(svg)) cols.add('gradient');
  // fill이 없는 도형은 물려받은 색(루트·g의 fill, 없으면 검정)으로 칠해진다
  const inherited = svg.match(/<(?:svg|g)\b[^>]*\sfill="([^"]+)"/)?.[1]?.toLowerCase() ?? '#000';
  if (inherited !== 'none' && /<(?:path|rect|circle|ellipse|polygon|polyline)\b(?![^>]*\sfill=)[^>]*>/.test(svg)) cols.add(inherited === 'currentcolor' ? '#000' : inherited);
  return cols;
}

/** 그림 경계에 맞춘 정사각 칸 [x, y, s, s]. 이미 칸을 꽉 채우면 null. */
export function contentBox(svg) {
  const [vx, vy, vw, vh] = viewBoxOf(svg);
  const { buf, W, H, k } = render(svg, 512);
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let i = 0; i < W * H; i++) {
    if (buf[i * 4 + 3] < 32) continue;
    const x = i % W, y = (i / W) | 0;
    if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  if (x1 < 0) return null;
  const bx = vx + x0 / k, by = vy + y0 / k, bw = (x1 - x0 + 1) / k, bh = (y1 - y0 + 1) / k;
  const s = Math.max(bw, bh);
  const full = Math.max(vw, vh);
  const cx = bx + bw / 2, cy = by + bh / 2;
  const off = Math.max(Math.abs(cx - (vx + vw / 2)), Math.abs(cy - (vy + vh / 2))) / full;
  if (s >= full * 0.92 && off < 0.03) return null;
  const r = (v) => +v.toFixed(3);
  return [r(cx - s / 2), r(cy - s / 2), r(s), r(s)];
}
