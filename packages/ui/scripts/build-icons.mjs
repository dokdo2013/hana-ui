// Hana UI 아이콘 생성기(node만, 외부 의존 없음)
// 원본: icons/ui/{regular,bold,fill}/*.svg + icons/ui/icons.json, icons/brand/{mono,color}/*.svg + icons/brand/brands.json
// 출력: dist/web/icons.ts            (@dokdo2013/hana-ui/icons: @dokdo2013/hana-ui-react Icon·BrandIcon이 쓰는 데이터와 이름 유니온 타입)
//       dist/android/drawable/*.xml  (VectorDrawable, 컬러 로고의 다크용은 drawable-night/)
//       dist/ios/Icons.xcassets      (ui/·brand/ 이름공간, 단색은 template, 컬러는 original + 다크 모양)
//       dist/icons.json              (이름·별칭·색·출처 메타데이터)
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const REPO = join(ROOT, '..', '..');
const ICONS = join(ROOT, 'icons');
const DIST = join(ROOT, 'dist');
const WEIGHTS = ['regular', 'bold', 'fill'];
/** 브랜드 로고는 그림이 칸을 꽉 채우므로 UI 아이콘과 눈 크기를 맞추려고 둘레에 여백을 둔다(한쪽 4.35%). */
const BRAND_PAD = 1.043 / 24;
const warnings = [];
const fail = (m) => {
  console.error(`build-icons: ${m}`);
  process.exit(1);
};

/* ── 아주 작은 SVG 파서 ─────────────────────────────────────── */
function parseSvg(src, where) {
  const root = { tag: '#root', attrs: {}, children: [] };
  const stack = [root];
  const re = /<(\/?)([\w:-]+)((?:\s+[\w:-]+="[^"]*")*)\s*(\/?)>/g;
  let m;
  while ((m = re.exec(src))) {
    const [, close, tag, rawAttrs, self] = m;
    if (close) {
      const top = stack.pop();
      if (top.tag !== tag) fail(`${where}: </${tag}> closes <${top.tag}>`);
      continue;
    }
    const attrs = {};
    for (const a of rawAttrs.matchAll(/([\w:-]+)="([^"]*)"/g)) attrs[a[1]] = a[2];
    const node = { tag, attrs, children: [] };
    stack.at(-1).children.push(node);
    if (!self) stack.push(node);
  }
  const svg = root.children[0];
  if (!svg || svg.tag !== 'svg') fail(`${where}: no <svg>`);
  return svg;
}
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const serialize = (n) => {
  const a = Object.entries(n.attrs).map(([k, v]) => ` ${k}="${esc(v)}"`).join('');
  return n.children.length ? `<${n.tag}${a}>${n.children.map(serialize).join('')}</${n.tag}>` : `<${n.tag}${a}/>`;
};
const PRESENTATION = ['fill', 'fill-rule', 'clip-rule', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'opacity'];
/** <svg> 안쪽 글자. 루트의 칠 속성은 <g>로 감싸 남긴다. id는 __HID__-로 시작하게 바꿔 화면마다 겹치지 않게 한다. */
function body(svg) {
  const rootAttrs = Object.fromEntries(Object.entries(svg.attrs).filter(([k]) => PRESENTATION.includes(k)));
  let inner = svg.children.map(serialize).join('');
  if (Object.keys(rootAttrs).length) inner = serialize({ tag: 'g', attrs: rootAttrs, children: svg.children });
  return inner.replace(/id="([^"]+)"/g, 'id="__HID__-$1"').replace(/url\(#([^)]+)\)/g, 'url(#__HID__-$1)').replace(/href="#([^"]+)"/g, 'href="#__HID__-$1"');
}
const viewBoxOf = (svg) => (svg.attrs.viewBox ?? '0 0 24 24').trim().split(/[\s,]+/).map(Number);
const padBox = ([x, y, w, h]) => {
  const s = Math.max(w, h);
  const p = s * BRAND_PAD;
  const r = (n) => +n.toFixed(3);
  return [r(x - (s - w) / 2 - p), r(y - (s - h) / 2 - p), r(s + 2 * p), r(s + 2 * p)];
};

/* ── 경로 경계 상자(objectBoundingBox 그라데이션용) ─────────────── */
function pathBBox(d) {
  const toks = d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+\.?)(?:e[-+]?\d+)?/gi) ?? [];
  let i = 0;
  let cmd = '';
  let x = 0, y = 0, sx = 0, sy = 0, cx = 0, cy = 0;
  const pts = [];
  const add = (px, py) => pts.push([px, py]);
  const n = () => +toks[i++];
  // 호의 큰 호·방향 깃발은 붙여 쓸 수 있다(0 00-1.098 → 0, 0, -1.098)
  const flag = () => {
    const t = toks[i];
    if (t.length > 1) {
      toks[i] = t.slice(1);
      return +t[0];
    }
    i++;
    return +t;
  };
  const cubic = (x0, y0, x1, y1, x2, y2, x3, y3) => {
    for (let t = 0; t <= 1; t += 1 / 16) {
      const u = 1 - t;
      add(u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3);
    }
  };
  const arc = (x0, y0, rx, ry, phi, fa, fs, x1, y1) => {
    rx = Math.abs(rx); ry = Math.abs(ry);
    if (!rx || !ry) return add(x1, y1);
    const c = Math.cos((phi * Math.PI) / 180), s = Math.sin((phi * Math.PI) / 180);
    const dx = (x0 - x1) / 2, dy = (y0 - y1) / 2;
    const xp = c * dx + s * dy, yp = -s * dx + c * dy;
    const lam = (xp * xp) / (rx * rx) + (yp * yp) / (ry * ry);
    if (lam > 1) { rx *= Math.sqrt(lam); ry *= Math.sqrt(lam); }
    const sign = fa === fs ? -1 : 1;
    const num = rx * rx * ry * ry - rx * rx * yp * yp - ry * ry * xp * xp;
    const co = sign * Math.sqrt(Math.max(0, num / (rx * rx * yp * yp + ry * ry * xp * xp)));
    const cxp = (co * rx * yp) / ry, cyp = (-co * ry * xp) / rx;
    const ccx = c * cxp - s * cyp + (x0 + x1) / 2, ccy = s * cxp + c * cyp + (y0 + y1) / 2;
    const ang = (ux, uy, vx, vy) => Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
    const t1 = ang(1, 0, (xp - cxp) / rx, (yp - cyp) / ry);
    let dt = ang((xp - cxp) / rx, (yp - cyp) / ry, (-xp - cxp) / rx, (-yp - cyp) / ry);
    if (!fs && dt > 0) dt -= 2 * Math.PI;
    if (fs && dt < 0) dt += 2 * Math.PI;
    for (let k = 0; k <= 16; k++) {
      const t = t1 + (dt * k) / 16;
      add(ccx + rx * Math.cos(t) * c - ry * Math.sin(t) * s, ccy + rx * Math.cos(t) * s + ry * Math.sin(t) * c);
    }
  };
  while (i < toks.length) {
    if (/[a-z]/i.test(toks[i])) cmd = toks[i++];
    const rel = cmd === cmd.toLowerCase();
    const ox = rel ? x : 0, oy = rel ? y : 0;
    switch (cmd.toUpperCase()) {
      case 'M': x = ox + n(); y = oy + n(); sx = x; sy = y; add(x, y); cmd = rel ? 'l' : 'L'; cx = x; cy = y; break;
      case 'L': x = ox + n(); y = oy + n(); add(x, y); cx = x; cy = y; break;
      case 'H': x = (rel ? x : 0) + n(); add(x, y); cx = x; cy = y; break;
      case 'V': y = (rel ? y : 0) + n(); add(x, y); cx = x; cy = y; break;
      case 'C': { const a = [ox + n(), oy + n(), ox + n(), oy + n(), ox + n(), oy + n()]; cubic(x, y, ...a); [cx, cy, x, y] = a.slice(2); break; }
      case 'S': { const r1 = [2 * x - cx, 2 * y - cy]; const a = [ox + n(), oy + n(), ox + n(), oy + n()]; cubic(x, y, ...r1, ...a); [cx, cy, x, y] = a; break; }
      case 'Q': { const a = [ox + n(), oy + n(), ox + n(), oy + n()]; cubic(x, y, x + (2 / 3) * (a[0] - x), y + (2 / 3) * (a[1] - y), a[2] + (2 / 3) * (a[0] - a[2]), a[3] + (2 / 3) * (a[1] - a[3]), a[2], a[3]); [cx, cy, x, y] = a; break; }
      case 'T': { const q = [2 * x - cx, 2 * y - cy]; const e = [ox + n(), oy + n()]; cubic(x, y, x + (2 / 3) * (q[0] - x), y + (2 / 3) * (q[1] - y), e[0] + (2 / 3) * (q[0] - e[0]), e[1] + (2 / 3) * (q[1] - e[1]), ...e); [cx, cy] = q; [x, y] = e; break; }
      case 'A': { const rx = n(), ry = n(), ph = n(), fa = flag(), fs = flag(); const ex = ox + n(), ey = oy + n(); arc(x, y, rx, ry, ph, fa, fs, ex, ey); x = ex; y = ey; cx = x; cy = y; break; }
      case 'Z': x = sx; y = sy; cx = x; cy = y; break;
      default: fail(`path command ${cmd}`);
    }
  }
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

/* ── 색 ────────────────────────────────────────────────────── */
const NAMED = { black: '#000000', white: '#ffffff', gold: '#ffd700', red: '#ff0000', none: 'none' };
function normColor(c, current) {
  if (c == null) return '#000000';
  c = c.trim().toLowerCase();
  if (c === 'currentcolor') return current;
  if (NAMED[c]) return NAMED[c];
  if (/^#[0-9a-f]{3}$/.test(c)) return '#' + [...c.slice(1)].map((h) => h + h).join('');
  if (/^#[0-9a-f]{6}$/.test(c)) return c;
  return null;
}
const androidColor = (hex, alpha = 1) => `#${Math.round(alpha * 255).toString(16).padStart(2, '0').toUpperCase()}${hex.slice(1).toUpperCase()}`;
const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/* ── VectorDrawable ────────────────────────────────────────── */
const UNSUPPORTED = new Set(['mask', 'filter', 'clipPath', 'use', 'image', 'text', 'pattern', 'foreignObject']);
function toVector(svg, { size = 24, box, current = '#000000' }, where) {
  const [vx, vy, vw, vh] = box;
  const defs = {};
  const collect = (n) => {
    if ((n.tag === 'linearGradient' || n.tag === 'radialGradient') && n.attrs.id) defs[n.attrs.id] = n;
    n.children.forEach(collect);
  };
  collect(svg);
  const lines = [];
  const gradient = (g, d) => {
    const bbox = (g.attrs.gradientUnits ?? 'objectBoundingBox') === 'objectBoundingBox' ? pathBBox(d) : null;
    const v = (val, axis, dflt) => {
      let x = val == null ? dflt : val.endsWith('%') ? parseFloat(val) / 100 : +val;
      if (bbox) x = axis === 'x' ? bbox[0] + x * (bbox[2] - bbox[0]) : bbox[1] + x * (bbox[3] - bbox[1]);
      return +x.toFixed(3);
    };
    const stops = g.children.filter((s) => s.tag === 'stop').map((s) => {
      const col = normColor(s.attrs['stop-color'] ?? '#000000', current);
      const off = s.attrs.offset == null ? 0 : s.attrs.offset.endsWith('%') ? parseFloat(s.attrs.offset) / 100 : +s.attrs.offset;
      return `<item android:offset="${+off.toFixed(4)}" android:color="${androidColor(col, s.attrs['stop-opacity'] == null ? 1 : +s.attrs['stop-opacity'])}"/>`;
    });
    if (g.attrs.gradientTransform) return null;
    const head = g.tag === 'linearGradient'
      ? `<gradient android:type="linear" android:startX="${v(g.attrs.x1, 'x', 0)}" android:startY="${v(g.attrs.y1, 'y', 0)}" android:endX="${v(g.attrs.x2, 'x', 1)}" android:endY="${v(g.attrs.y2, 'y', 0)}">`
      : `<gradient android:type="radial" android:centerX="${v(g.attrs.cx, 'x', 0.5)}" android:centerY="${v(g.attrs.cy, 'y', 0.5)}" android:gradientRadius="${bbox ? +(parseFloat(g.attrs.r ?? '0.5') / (g.attrs.r?.endsWith('%') ? 100 : 1) * (bbox[2] - bbox[0])).toFixed(3) : +g.attrs.r}">`;
    return `<aapt:attr name="android:fillColor">${head}${stops.join('')}</gradient></aapt:attr>`;
  };
  let usesAapt = false;
  const walk = (n, inh, depth) => {
    if (UNSUPPORTED.has(n.tag)) throw new Error(`<${n.tag}>`);
    if (n.tag === 'defs' || n.tag === 'linearGradient' || n.tag === 'radialGradient' || n.tag === 'title' || n.tag === 'desc') return;
    const a = { ...inh };
    for (const k of PRESENTATION) if (n.attrs[k] != null) a[k] = n.attrs[k];
    const pad = '    '.repeat(depth);
    if (n.tag === 'g' || n.tag === 'svg') {
      const tf = n.attrs.transform;
      let open = '';
      if (tf) {
        const t = tf.match(/^translate\(\s*(-?[\d.]+)[\s,]*(-?[\d.]+)?\s*\)$/);
        if (!t) throw new Error(`transform ${tf}`);
        open = `${pad}<group android:translateX="${t[1]}" android:translateY="${t[2] ?? 0}">`;
      }
      if (open) lines.push(open);
      n.children.forEach((c) => walk(c, a, depth + (open ? 1 : 0)));
      if (open) lines.push(`${pad}</group>`);
      return;
    }
    let d;
    const f = (k) => +(n.attrs[k] ?? 0);
    if (n.tag === 'path') d = n.attrs.d;
    else if (n.tag === 'rect') {
      const [x, y, w, h] = [f('x'), f('y'), f('width'), f('height')];
      const rx = Math.min(f('rx') || f('ry'), w / 2), ry = Math.min(f('ry') || f('rx'), h / 2);
      d = rx ? `M${x + rx},${y}h${w - 2 * rx}a${rx},${ry} 0 0 1 ${rx},${ry}v${h - 2 * ry}a${rx},${ry} 0 0 1 -${rx},${ry}h-${w - 2 * rx}a${rx},${ry} 0 0 1 -${rx},-${ry}v-${h - 2 * ry}a${rx},${ry} 0 0 1 ${rx},-${ry}z` : `M${x},${y}h${w}v${h}h-${w}z`;
    } else if (n.tag === 'circle' || n.tag === 'ellipse') {
      const [cx, cy] = [f('cx'), f('cy')];
      const rx = n.tag === 'circle' ? f('r') : f('rx'), ry = n.tag === 'circle' ? f('r') : f('ry');
      d = `M${cx - rx},${cy}a${rx},${ry} 0 1 0 ${2 * rx},0a${rx},${ry} 0 1 0 -${2 * rx},0z`;
    } else if (n.tag === 'polygon' || n.tag === 'polyline') {
      const p = n.attrs.points.trim().split(/[\s,]+/);
      d = `M${p[0]},${p[1]}L${p.slice(2).join(' ')}${n.tag === 'polygon' ? 'z' : ''}`;
    } else throw new Error(`<${n.tag}>`);
    if (!d) return;
    const fill = a.fill ?? '#000000';
    const alpha = (a.opacity == null ? 1 : +a.opacity) * (a['fill-opacity'] == null ? 1 : +a['fill-opacity']);
    const attrs = [`android:pathData="${d.trim()}"`];
    let inner = '';
    const url = fill.match(/^url\(#([^)]+)\)$/);
    if (url) {
      const g = defs[url[1]];
      if (!g) throw new Error(`gradient #${url[1]} missing`);
      inner = gradient(g, d);
      if (!inner) throw new Error('gradientTransform');
      usesAapt = true;
    } else if (fill !== 'none') {
      const c = normColor(fill, current);
      if (!c) throw new Error(`fill ${fill}`);
      attrs.push(`android:fillColor="${androidColor(c)}"`);
    }
    if (alpha !== 1) attrs.push(`android:fillAlpha="${alpha}"`);
    if (a['fill-rule'] === 'evenodd') attrs.push('android:fillType="evenOdd"');
    if (a.stroke && a.stroke !== 'none') {
      const c = normColor(a.stroke, current);
      if (!c) throw new Error(`stroke ${a.stroke}`);
      attrs.push(`android:strokeColor="${androidColor(c)}"`, `android:strokeWidth="${a['stroke-width'] ?? 1}"`);
      if (a['stroke-linecap']) attrs.push(`android:strokeLineCap="${a['stroke-linecap']}"`);
      if (a['stroke-linejoin']) attrs.push(`android:strokeLineJoin="${a['stroke-linejoin']}"`);
    }
    lines.push(inner ? `${pad}<path ${attrs.join(' ')}>${inner}</path>` : `${pad}<path ${attrs.join(' ')}/>`);
  };
  try {
    const shift = vx || vy;
    walk(svg, {}, shift ? 2 : 1);
    if (shift) {
      lines.unshift(`    <group android:translateX="${+(-vx).toFixed(3)}" android:translateY="${+(-vy).toFixed(3)}">`);
      lines.push('    </group>');
    }
  } catch (e) {
    warnings.push(`${where}: android skipped (${e.message})`);
    return null;
  }
  return `<?xml version="1.0" encoding="utf-8"?>
<!-- 생성 파일: packages/ui/scripts/build-icons.mjs -->
<vector xmlns:android="http://schemas.android.com/apk/res/android"${usesAapt ? ' xmlns:aapt="http://schemas.android.com/aapt"' : ''}
    android:width="${size}dp" android:height="${size}dp"
    android:viewportWidth="${vw}" android:viewportHeight="${vh}">
${lines.join('\n')}
</vector>
`;
}

/* ── iOS SVG(에셋 카탈로그용) ───────────────────────────────── */
const svgFile = (svg, box, current) => {
  const inner = body(svg).replace(/__HID__-/g, '').replace(/currentColor/gi, current);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(' ')}" width="24" height="24">${inner}</svg>\n`;
};
const iosUnsupported = (svg) => {
  let bad = null;
  const walk = (n) => {
    if (['filter', 'foreignObject', 'image', 'text'].includes(n.tag)) bad = n.tag;
    n.children.forEach(walk);
  };
  walk(svg);
  return bad;
};

/* ── 읽기 ──────────────────────────────────────────────────── */
const uiManifest = JSON.parse(readFileSync(join(ICONS, 'ui', 'icons.json'), 'utf8'));
const brandManifest = JSON.parse(readFileSync(join(ICONS, 'brand', 'brands.json'), 'utf8'));
const readSvg = (...p) => {
  const f = join(ICONS, ...p);
  if (!existsSync(f)) fail(`missing ${p.join('/')}`);
  return parseSvg(readFileSync(f, 'utf8'), p.join('/'));
};
const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const ui = Object.entries(uiManifest.icons).map(([name, meta]) => {
  if (!NAME_RE.test(name)) fail(`ui icon name not kebab-case: ${name}`);
  const svgs = Object.fromEntries(WEIGHTS.map((w) => [w, readSvg('ui', w, `${name}.svg`)]));
  const paths = Object.fromEntries(WEIGHTS.map((w) => {
    const ps = svgs[w].children.filter((c) => c.tag === 'path');
    if (ps.length !== svgs[w].children.length) fail(`ui/${w}/${name}.svg: only <path> expected`);
    return [w, ps.map((p) => p.attrs.d).join(' ')];
  }));
  return { name, meta, svgs, paths, box: viewBoxOf(svgs.regular) };
});

// 컬러 로고가 각 플랫폼에 실제로 생성됐는지 기록한다. SVG에 필터·이미지처럼 그 플랫폼이 못 그리는 요소가 있으면
// 단색만 나가므로, 메타데이터가 "어디서나 컬러가 있다"고 광고하지 않게 이 집합으로 판정한다.
const androidMonoSet = new Set();
const androidColorSet = new Set();
const androidOnDarkSet = new Set();
const iosMonoSet = new Set();
const iosColorSet = new Set();
const iosOnDarkSet = new Set();

const brands = Object.entries(brandManifest.brands).map(([name, meta]) => {
  if (!NAME_RE.test(name)) fail(`brand name not kebab-case: ${name}`);
  if (!brandManifest.categories?.[meta.category]) fail(`brand ${name}: unknown category ${meta.category}`);
  const src = [meta.mono, meta.color].filter((s) => s && s !== 'fill');
  if (!src.length || src.some((s) => !brandManifest.sources[s.from])) fail(`brand ${name}: source missing`);
  if (src.some((s) => (s.from === 'official' || s.from === 'wikimedia') && !s.url)) fail(`brand ${name}: ${src.find((s) => !s.url)?.from} source needs url`);
  const mono = readSvg('brand', 'mono', `${name}.svg`);
  const color = meta.color ? readSvg('brand', 'color', `${name}.svg`) : null;
  // box: 원본 그림이 칸 안에서 작거나 치우쳐 있으면 brands.json에 그림 경계에 맞춘 정사각 칸을 적는다(여백은 여기서 같게 넣는다).
  if (meta.box && !(Array.isArray(meta.box) && meta.box.length === 4 && meta.box.every(Number.isFinite) && meta.box[2] === meta.box[3])) fail(`brand ${name}: box must be [x, y, size, size]`);
  const box = padBox(meta.box ?? viewBoxOf(mono));
  if (color && viewBoxOf(color).join() !== viewBoxOf(mono).join()) fail(`brand ${name}: mono and color viewBox differ`);
  const colorBody = color ? body(color) : null;
  const hasCurrent = colorBody && meta.darkTreatment !== 'original' ? /currentColor/i.test(colorBody) : false;
  // 다크 배경에서 안 보이는 로고(검정·짙은 회색)는 흰색 단색을 다크용으로 만든다. currentColor가 섞인 컬러는 그 부분만 흰색이 된다.
  // darkHex: 회사가 어두운 배경용 색을 따로 정한 단색 로고(OpenRouter Volt)는 그 색 단색을 다크용으로 만든다.
  if (meta.darkHex != null && !(/^#[0-9a-f]{6}$/i.test(meta.darkHex) && meta.color === 'fill')) fail(`brand ${name}: darkHex must be #rrggbb with color "fill"`);
  const darkMark = meta.hex && luminance(meta.hex.toLowerCase()) < 0.03 && meta.color === 'fill';
  if (meta.darkTreatment != null && (!color || !['mono', 'original'].includes(meta.darkTreatment) || meta.darkHex)) fail(`brand ${name}: invalid darkTreatment`);
  const darkFill = meta.darkTreatment === 'mono' ? '#ffffff' : meta.darkTreatment === 'original' ? null : darkMark ? '#ffffff' : meta.darkHex ? meta.darkHex.toLowerCase() : null;
  const onDark = darkFill ? body(mono).replace(/currentColor/g, darkFill) : hasCurrent ? colorBody.replace(/currentColor/gi, '#ffffff') : null;
  return { name, meta, mono, color, box, monoBody: body(mono), colorBody, onDark, darkMark, darkFill, hasCurrent };
});
// 별칭은 다른 브랜드 이름이나 다른 브랜드의 별칭과 겹치면 안 된다(공급사 id → 로고가 하나로 정해지게).
{
  const owner = new Map(brands.map((b) => [b.name, b.name]));
  for (const b of brands) for (const a of b.meta.aliases) {
    const k = a.toLowerCase();
    if (owner.has(k) && owner.get(k) !== b.name) fail(`brand ${b.name}: alias ${a} already belongs to ${owner.get(k)}`);
    owner.set(k, b.name);
  }
}

/* ── 출력 1: 웹 데이터 ──────────────────────────────────────── */
const webDir = join(DIST, 'web');
mkdirSync(webDir, { recursive: true });
const q = (s) => JSON.stringify(s);
const iconPathsBody = ui.map((i) => `  ${q(i.name)}: { regular: ${q(i.paths.regular)}, bold: ${q(i.paths.bold)}, fill: ${q(i.paths.fill)} },`).join('\n');
const iconAliasesBody = ui.map((i) => `  ${q(i.name)}: ${q([i.meta.phosphor, ...i.meta.aliases].filter((v, k, arr) => arr.indexOf(v) === k))},`).join('\n');
const brandIconsBody = brands.map((b) => `  ${q(b.name)}: { title: ${q(b.meta.title)}, category: ${q(b.meta.category)}, aliases: ${q(b.meta.aliases)}, hex: ${q(b.meta.hex ? b.meta.hex.toLowerCase() : null)}, viewBox: ${q(b.box.join(' '))}, mono: ${q(b.monoBody)}, color: ${q(b.colorBody)}, onDark: ${q(b.onDark)}, source: ${q([b.meta.mono.from, b.meta.color && b.meta.color !== 'fill' ? b.meta.color.from : null].filter((v, k, a) => v && a.indexOf(v) === k).join(' + '))} },`).join('\n');
const iconNameUnion = ui.map((i) => `  | ${q(i.name)}`).join('\n');
const brandNameUnion = brands.map((b) => `  | ${q(b.name)}`).join('\n');
const brandCatUnion = Object.keys(brandManifest.categories).map((c) => `  | ${q(c)}`).join('\n');

writeFileSync(join(webDir, 'icons.ts'), `/* Hana UI icon data. 생성 파일: packages/ui/scripts/build-icons.mjs. 손으로 고치지 않는다. */

export type IconWeight = 'regular' | 'bold' | 'fill';

/** UI 아이콘 이름 (Phosphor ${uiManifest.source.version}, MIT) */
export type IconName =
${iconNameUnion};

/** UI 아이콘: viewBox 0 0 256 256, 굵기별 path d */
export const iconPaths: Record<IconName, Readonly<Record<IconWeight, string>>> = {
${iconPathsBody}
};

/** 검색용 별칭(lucide·Material·Phosphor 이름) */
export const iconAliases: Record<IconName, readonly string[]> = {
${iconAliasesBody}
};

export const iconNames = Object.keys(iconPaths) as IconName[];

/** 공급사·서비스 로고 이름 */
export type BrandIconName =
${brandNameUnion};

/** 로고 분류(문서·고르기 화면에서 묶어 보기용) */
export type BrandIconCategory =
${brandCatUnion};

/** 분류 이름(한국어) */
export const brandCategories: Record<BrandIconCategory, string> = ${q(brandManifest.categories)};

export type BrandIconData = {
  title: string;
  category: BrandIconCategory;
  aliases: readonly string[];
  /** 공식 색(단색 기준). 없으면 null */
  hex: string | null;
  viewBox: string;
  /** 단색(currentColor) SVG 안쪽 */
  mono: string;
  /** 공식 색 SVG 안쪽. 없으면 null(단색으로 그린다) */
  color: string | null;
  /** 다크 배경용 컬러. 짙은 로고만 있다 */
  onDark: string | null;
  source: string;
};

export const brandIcons: Record<BrandIconName, BrandIconData> = {
${brandIconsBody}
};

export const brandIconNames = Object.keys(brandIcons) as BrandIconName[];
`);

// 로고 데이터(약 2MB)는 따로 둔다: Icon만 쓰는 화면의 묶음에 로고가 딸려 들어가지 않게(번들러가 모듈 단위로 나눈다).
writeFileSync(join(webDir, 'icons.js'), `/* Hana UI icon data (ESM). 생성 파일: packages/ui/scripts/build-icons.mjs. 손으로 고치지 않는다. */
export { brandCategories, brandIcons, brandIconNames } from './brand-icons.js';
export const iconPaths = {
${iconPathsBody}
};
export const iconAliases = {
${iconAliasesBody}
};
export const iconNames = /* @__PURE__ */ Object.keys(iconPaths);
`);

writeFileSync(join(webDir, 'brand-icons.js'), `/* Hana UI brand logo data (ESM, @dokdo2013/hana-ui/icons/brands). 생성 파일: packages/ui/scripts/build-icons.mjs. 손으로 고치지 않는다. */
export const brandCategories = ${q(brandManifest.categories)};
export const brandIcons = {
${brandIconsBody}
};
export const brandIconNames = /* @__PURE__ */ Object.keys(brandIcons);
`);

writeFileSync(join(webDir, 'brand-icons.d.ts'), `/* Hana UI brand logo types. 생성 파일: packages/ui/scripts/build-icons.mjs. 손으로 고치지 않는다. */
export { brandCategories, brandIcons, brandIconNames, type BrandIconName, type BrandIconCategory, type BrandIconData } from './icons.js';
`);

writeFileSync(join(webDir, 'icons.d.ts'), `/* Hana UI icon types. 생성 파일: packages/ui/scripts/build-icons.mjs. 손으로 고치지 않는다. */

export type IconWeight = 'regular' | 'bold' | 'fill';

export type IconName =
${iconNameUnion};

export declare const iconPaths: Record<IconName, Readonly<Record<IconWeight, string>>>;
export declare const iconAliases: Record<IconName, readonly string[]>;
export declare const iconNames: IconName[];

export type BrandIconName =
${brandNameUnion};

export type BrandIconCategory =
${brandCatUnion};

export declare const brandCategories: Record<BrandIconCategory, string>;

export type BrandIconData = {
  title: string;
  category: BrandIconCategory;
  aliases: readonly string[];
  hex: string | null;
  viewBox: string;
  mono: string;
  color: string | null;
  onDark: string | null;
  source: string;
};

export declare const brandIcons: Record<BrandIconName, BrandIconData>;
export declare const brandIconNames: BrandIconName[];
`);

/* ── 출력 2: Android VectorDrawable ─────────────────────────── */
const andDir = join(DIST, 'android');
rmSync(andDir, { recursive: true, force: true });
mkdirSync(join(andDir, 'drawable'), { recursive: true });
mkdirSync(join(andDir, 'drawable-night'), { recursive: true });
const resName = (s) => s.replace(/-/g, '_');
let androidCount = 0;
const writeAnd = (dir, file, xml) => {
  if (!xml) return;
  writeFileSync(join(andDir, dir, `${file}.xml`), xml);
  androidCount++;
};
for (const i of ui) for (const w of WEIGHTS) writeAnd('drawable', `hana_ic_${resName(i.name)}${w === 'regular' ? '' : `_${w}`}`, toVector(i.svgs[w], { box: i.box }, `ui/${w}/${i.name}`));
for (const b of brands) {
  const base = `hana_brand_${resName(b.name)}`;
  const monoXml = toVector(b.mono, { box: b.box }, `brand/mono/${b.name}`);
  writeAnd('drawable', base, monoXml);
  if (monoXml) androidMonoSet.add(b.name);
  if (b.color) {
    const light = toVector(b.color, { box: b.box, current: '#000000' }, `brand/color/${b.name}`);
    writeAnd('drawable', `${base}_color`, light);
    if (light) androidColorSet.add(b.name);
    if (light && (b.darkFill || b.hasCurrent)) {
      const darkXml = b.darkFill
        ? toVector(b.mono, { box: b.box, current: b.darkFill }, `brand/on-dark/${b.name}`)
        : toVector(b.color, { box: b.box, current: '#ffffff' }, `brand/on-dark/${b.name}`);
      writeAnd('drawable-night', `${base}_color`, darkXml);
      if (darkXml) androidOnDarkSet.add(b.name);
    }
  }
}

/* ── 출력 3: iOS 에셋 카탈로그 ──────────────────────────────── */
const xc = join(DIST, 'ios', 'Icons.xcassets');
rmSync(xc, { recursive: true, force: true });
const json = (p, o) => {
  mkdirSync(p, { recursive: true });
  writeFileSync(join(p, 'Contents.json'), JSON.stringify(o, null, 2) + '\n');
};
const INFO = { author: 'xcode', version: 1 };
json(xc, { info: INFO });
json(join(xc, 'ui'), { info: INFO, properties: { 'provides-namespace': true } });
json(join(xc, 'brand'), { info: INFO, properties: { 'provides-namespace': true } });
let iosCount = 0;
const imageset = (group, name, files, template) => {
  const dir = join(xc, group, `${name}.imageset`);
  mkdirSync(dir, { recursive: true });
  const images = files.map(([file, svg, dark]) => {
    writeFileSync(join(dir, file), svg);
    return dark ? { appearances: [{ appearance: 'luminosity', value: 'dark' }], filename: file, idiom: 'universal' } : { filename: file, idiom: 'universal' };
  });
  json(dir, { images, info: INFO, properties: { 'preserves-vector-representation': true, 'template-rendering-intent': template ? 'template' : 'original' } });
  iosCount++;
};
for (const i of ui) for (const w of WEIGHTS) {
  const n = `${i.name}${w === 'regular' ? '' : `-${w}`}`;
  imageset('ui', n, [[`${n}.svg`, svgFile(i.svgs[w], i.box, '#000000')]], true);
}
for (const b of brands) {
  imageset('brand', b.name, [[`${b.name}.svg`, svgFile(b.mono, b.box, '#000000')]], true);
  iosMonoSet.add(b.name);
  if (!b.color) continue;
  const bad = iosUnsupported(b.color);
  if (bad) {
    warnings.push(`brand/color/${b.name}: ios skipped (<${bad}>)`);
    continue;
  }
  const files = [[`${b.name}-color.svg`, svgFile(b.color, b.box, '#000000')]];
  if (b.darkFill) files.push([`${b.name}-color-dark.svg`, svgFile(b.mono, b.box, b.darkFill), true]);
  else if (b.hasCurrent) files.push([`${b.name}-color-dark.svg`, svgFile(b.color, b.box, '#ffffff'), true]);
  imageset('brand', `${b.name}-color`, files, false);
  iosColorSet.add(b.name);
  if (files.length > 1) iosOnDarkSet.add(b.name);
}

/* ── 출력 4: 메타데이터 ─────────────────────────────────────── */
// variants는 옛 소비자를 위해 남기고, platforms는 플랫폼마다 실제로 생성된 것만 적는다.
// 컬러 SVG가 있어도 그 플랫폼이 못 그리는 요소가 있으면 단색만 나가므로 컬러가 빠진다.
const brandVariants = (b) => ['mono', ...(b.color ? ['color'] : []), ...(b.onDark || b.darkMark ? ['on-dark'] : [])];
const brandPlatforms = (b) => ({
  web: brandVariants(b),
  android: [
    ...(androidMonoSet.has(b.name) ? ['mono'] : []),
    ...(androidColorSet.has(b.name) ? ['color'] : []),
    ...(androidOnDarkSet.has(b.name) ? ['on-dark'] : []),
  ],
  ios: [
    ...(iosMonoSet.has(b.name) ? ['mono'] : []),
    ...(iosColorSet.has(b.name) ? ['color'] : []),
    ...(iosOnDarkSet.has(b.name) ? ['on-dark'] : []),
  ],
});
writeFileSync(join(DIST, 'icons.json'), JSON.stringify({
  $description: 'Hana UI icons metadata. Generated by packages/ui/scripts/build-icons.mjs.',
  ui: { source: uiManifest.source, weights: WEIGHTS, viewBox: '0 0 256 256', icons: Object.fromEntries(ui.map((i) => [i.name, { phosphor: i.meta.phosphor, aliases: i.meta.aliases, android: `hana_ic_${resName(i.name)}`, ios: `ui/${i.name}` }])) },
  brand: {
    $description: 'variants lists what the SVG sources provide. platforms lists what each platform output actually contains after skipping unsupported SVGs, so consumers do not advertise color where only mono was generated.',
    sources: brandManifest.sources,
    excluded: brandManifest.excluded,
    categories: brandManifest.categories,
    availability: {
      web: { color: brands.filter((b) => b.color).length, onDark: brands.filter((b) => b.onDark || b.darkMark).length },
      android: { mono: androidMonoSet.size, color: androidColorSet.size, onDark: androidOnDarkSet.size },
      ios: { mono: iosMonoSet.size, color: iosColorSet.size, onDark: iosOnDarkSet.size },
    },
    icons: Object.fromEntries(brands.map((b) => [b.name, { title: b.meta.title, category: b.meta.category, aliases: b.meta.aliases, hex: b.meta.hex, viewBox: b.box.join(' '), variants: brandVariants(b), platforms: brandPlatforms(b), ...(b.meta.darkHex ? { darkHex: b.meta.darkHex } : {}), source: { mono: b.meta.mono, color: b.meta.color }, android: `hana_brand_${resName(b.name)}`, ios: `brand/${b.name}` }])),
  },
}, null, 2) + '\n');

for (const w of warnings) console.warn(`build-icons: ${w}`);

/* ── 정식 네이티브 패키지 생성물 (UI / Brand 분리, 커밋 대상) ── */
const SWIFT_KEYWORDS = new Set([
  'associatedtype', 'class', 'deinit', 'enum', 'extension', 'fileprivate', 'func', 'import', 'init', 'inout',
  'internal', 'let', 'open', 'operator', 'private', 'precedencegroup', 'protocol', 'public', 'rethrows',
  'static', 'struct', 'subscript', 'typealias', 'var', 'break', 'case', 'catch', 'continue', 'default',
  'defer', 'do', 'else', 'fallthrough', 'for', 'guard', 'if', 'in', 'repeat', 'return', 'throw', 'switch',
  'where', 'while', 'as', 'false', 'is', 'nil', 'self', 'Self', 'super', 'throws', 'true', 'try', 'any',
  'some', 'Type', 'Protocol',
]);
const toCamel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const toPascal = (s) => toCamel(s).replace(/^./, (c) => c.toUpperCase());
const safeIdent = (raw, pascalCase) => {
  if (raw === '1password') return pascalCase ? 'OnePassword' : 'onePassword';
  let id = pascalCase ? toPascal(raw) : toCamel(raw);
  if (/^\d/.test(id)) id = (pascalCase ? 'N' : 'n') + id;
  return id;
};
const swiftCase = (raw) => {
  const id = safeIdent(raw, false);
  return SWIFT_KEYWORDS.has(id) ? `\`${id}\`` : id;
};
const ktEnum = (raw) => safeIdent(raw, true);

/* ── Android: packages/ui-compose/icons (UI 204 x 3) ─────────── */
const andUiResDir = join(REPO, 'packages', 'ui-compose', 'icons', 'src', 'main', 'res', 'drawable');
const andUiKtDir = join(REPO, 'packages', 'ui-compose', 'icons', 'src', 'main', 'kotlin', 'com', 'dokdo2013', 'hana', 'ui', 'icons');
rmSync(andUiResDir, { recursive: true, force: true });
mkdirSync(andUiResDir, { recursive: true });
mkdirSync(andUiKtDir, { recursive: true });
for (const i of ui) {
  for (const w of WEIGHTS) {
    const file = `hana_ic_${resName(i.name)}${w === 'regular' ? '' : `_${w}`}`;
    const xml = toVector(i.svgs[w], { box: i.box }, `ui/${w}/${i.name}`);
    if (xml) writeFileSync(join(andUiResDir, `${file}.xml`), xml);
  }
}
const ktUiAliases = ui.flatMap((i) => {
  const list = [i.name, i.meta.phosphor, ...i.meta.aliases].filter((v, k, arr) => v && arr.indexOf(v) === k);
  return list.map((a) => [a.toLowerCase(), ktEnum(i.name)]);
});
const ktUiIconCode = `// Hana UI icons. 생성 파일: packages/ui/scripts/build-icons.mjs. 손으로 고치지 않는다.
@file:Suppress("unused")

package com.dokdo2013.hana.ui.icons

import androidx.annotation.DrawableRes

enum class HIconWeight { Regular, Bold, Fill }

enum class HIconName(
    val rawValue: String,
    @DrawableRes val regularRes: Int,
    @DrawableRes val boldRes: Int,
    @DrawableRes val fillRes: Int,
) {
${ui.map((i) => {
  const r = `hana_ic_${resName(i.name)}`;
  return `    ${ktEnum(i.name)}(${q(i.name)}, R.drawable.${r}, R.drawable.${r}_bold, R.drawable.${r}_fill),`;
}).join('\n')}
    ;

    @DrawableRes
    fun drawableRes(weight: HIconWeight = HIconWeight.Regular): Int = when (weight) {
        HIconWeight.Regular -> regularRes
        HIconWeight.Bold -> boldRes
        HIconWeight.Fill -> fillRes
    }

    companion object {
        private val byRaw: Map<String, HIconName> by lazy { entries.associateBy { it.rawValue } }
        private val byAlias: Map<String, HIconName> by lazy {
            buildMap {
${ktUiAliases.map(([a, e]) => `                putIfAbsent(${q(a)}, ${e})`).join('\n')}
            }
        }

        fun fromRaw(raw: String): HIconName? = byRaw[raw]
        fun resolve(query: String): HIconName? = byAlias[query.trim().lowercase()]
    }
}
`;
writeFileSync(join(andUiKtDir, 'HanaIconName.kt'), ktUiIconCode);

/* ── Android: packages/ui-compose/brand-icons (Brand 600) ────── */
const andBrResDir = join(REPO, 'packages', 'ui-compose', 'brand-icons', 'src', 'main', 'res');
const andBrKtDir = join(REPO, 'packages', 'ui-compose', 'brand-icons', 'src', 'main', 'kotlin', 'com', 'dokdo2013', 'hana', 'ui', 'icons', 'brand');
rmSync(join(andBrResDir, 'drawable'), { recursive: true, force: true });
rmSync(join(andBrResDir, 'drawable-night'), { recursive: true, force: true });
mkdirSync(join(andBrResDir, 'drawable'), { recursive: true });
mkdirSync(join(andBrResDir, 'drawable-night'), { recursive: true });
mkdirSync(andBrKtDir, { recursive: true });

const andBrandColorOk = new Set();
for (const b of brands) {
  const base = `hana_brand_${resName(b.name)}`;
  const monoXml = toVector(b.mono, { box: b.box }, `brand/mono/${b.name}`);
  if (monoXml) writeFileSync(join(andBrResDir, 'drawable', `${base}.xml`), monoXml);
  if (b.color) {
    const light = toVector(b.color, { box: b.box, current: '#000000' }, `brand/color/${b.name}`);
    if (light) {
      andBrandColorOk.add(b.name);
      writeFileSync(join(andBrResDir, 'drawable', `${base}_color.xml`), light);
      if (b.darkFill || b.hasCurrent) {
        const darkXml = b.darkFill
          ? toVector(b.mono, { box: b.box, current: b.darkFill }, `brand/on-dark/${b.name}`)
          : toVector(b.color, { box: b.box, current: '#ffffff' }, `brand/on-dark/${b.name}`);
        if (darkXml) writeFileSync(join(andBrResDir, 'drawable-night', `${base}_color.xml`), darkXml);
      }
    }
  }
}
const brandCats = Object.entries(brandManifest.categories);
const ktBrAliases = brands.flatMap((b) => [b.name, ...b.meta.aliases].map((a) => [a.toLowerCase(), ktEnum(b.name)]));
const ktBrandCode = `// Hana UI brand icons. 생성 파일: packages/ui/scripts/build-icons.mjs. 손으로 고치지 않는다.
@file:Suppress("unused")

package com.dokdo2013.hana.ui.icons.brand

import androidx.annotation.DrawableRes

enum class HBrandCategory(val rawValue: String, val labelKo: String) {
${brandCats.map(([k, v]) => `    ${ktEnum(k)}(${q(k)}, ${q(v)}),`).join('\n')}
}

enum class HBrandIconName(
    val rawValue: String,
    val title: String,
    val category: HBrandCategory,
    val hex: String?,
    @DrawableRes val monoRes: Int,
    @DrawableRes val colorRes: Int?,
) {
${brands.map((b) => {
  const r = `hana_brand_${resName(b.name)}`;
  const cRes = andBrandColorOk.has(b.name) ? `R.drawable.${r}_color` : 'null';
  const hex = b.meta.hex ? q(b.meta.hex.toLowerCase()) : 'null';
  return `    ${ktEnum(b.name)}(${q(b.name)}, ${q(b.meta.title)}, HBrandCategory.${ktEnum(b.meta.category)}, ${hex}, R.drawable.${r}, ${cRes}),`;
}).join('\n')}
    ;

    @DrawableRes
    fun drawableRes(color: Boolean = true): Int = if (color && colorRes != null) colorRes else monoRes

    companion object {
        private val byAlias: Map<String, HBrandIconName> by lazy {
            buildMap {
${ktBrAliases.map(([a, e]) => `                put(${q(a)}, ${e})`).join('\n')}
            }
        }

        fun resolve(query: String): HBrandIconName? = byAlias[query.trim().lowercase()]
    }
}
`;
writeFileSync(join(andBrKtDir, 'HanaBrandIconName.kt'), ktBrandCode);

/* ── Apple: packages/ui-apple/Sources/HanaUIIcons ────────────── */
const appleUiXc = join(REPO, 'packages', 'ui-apple', 'Sources', 'HanaUIIcons', 'Resources', 'UIIcons.xcassets');
const appleUiGen = join(REPO, 'packages', 'ui-apple', 'Sources', 'HanaUIIcons', 'Generated');
rmSync(appleUiXc, { recursive: true, force: true });
mkdirSync(appleUiGen, { recursive: true });
json(appleUiXc, { info: INFO });
json(join(appleUiXc, 'ui'), { info: INFO, properties: { 'provides-namespace': true } });
const writeImageset = (rootXc, group, name, files, template) => {
  const dir = join(rootXc, group, `${name}.imageset`);
  mkdirSync(dir, { recursive: true });
  const images = files.map(([file, svg, dark]) => {
    writeFileSync(join(dir, file), svg);
    return dark ? { appearances: [{ appearance: 'luminosity', value: 'dark' }], filename: file, idiom: 'universal' } : { filename: file, idiom: 'universal' };
  });
  json(dir, { images, info: INFO, properties: { 'preserves-vector-representation': true, 'template-rendering-intent': template ? 'template' : 'original' } });
};
for (const i of ui) {
  for (const w of WEIGHTS) {
    const n = `${i.name}${w === 'regular' ? '' : `-${w}`}`;
    writeImageset(appleUiXc, 'ui', n, [[`${n}.svg`, svgFile(i.svgs[w], i.box, '#000000')]], true);
  }
}
const swUiAliasPairs = ui.flatMap((i) => {
  const list = [i.name, i.meta.phosphor, ...i.meta.aliases].filter((v, k, arr) => v && arr.indexOf(v) === k);
  return list.map((a) => [a.toLowerCase(), swiftCase(i.name)]);
});
const swiftUiCode = `// Hana UI icons. 생성 파일: packages/ui/scripts/build-icons.mjs. 손으로 고치지 않는다.
import Foundation

public enum HIconWeight: String, CaseIterable, Sendable, Hashable {
    case regular
    case bold
    case fill
}

public enum HIconName: String, CaseIterable, Sendable, Hashable {
${ui.map((i) => `    case ${swiftCase(i.name)} = ${q(i.name)}`).join('\n')}

    public func assetName(weight: HIconWeight = .regular) -> String {
        weight == .regular ? "ui/\\(rawValue)" : "ui/\\(rawValue)-\\(weight.rawValue)"
    }

    public static func resolve(_ query: String) -> HIconName? {
        let key = query.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        if let direct = HIconName(rawValue: key) { return direct }
        return aliasLookup[key]
    }

    private static let aliasLookup: [String: HIconName] = {
        var map: [String: HIconName] = [:]
        map.reserveCapacity(${swUiAliasPairs.length})
${swUiAliasPairs.map(([a, c]) => `        if map[${q(a)}] == nil { map[${q(a)}] = .${c} }`).join('\n')}
        return map
    }()
}
`;
writeFileSync(join(appleUiGen, 'HanaIconName.swift'), swiftUiCode);

/* ── Apple: packages/ui-apple/Sources/HanaUIBrandIcons ───────── */
const appleBrXc = join(REPO, 'packages', 'ui-apple', 'Sources', 'HanaUIBrandIcons', 'Resources', 'BrandIcons.xcassets');
const appleBrGen = join(REPO, 'packages', 'ui-apple', 'Sources', 'HanaUIBrandIcons', 'Generated');
rmSync(appleBrXc, { recursive: true, force: true });
mkdirSync(appleBrGen, { recursive: true });
json(appleBrXc, { info: INFO });
json(join(appleBrXc, 'brand'), { info: INFO, properties: { 'provides-namespace': true } });
const appleBrandColorOk = new Set();
for (const b of brands) {
  writeImageset(appleBrXc, 'brand', b.name, [[`${b.name}.svg`, svgFile(b.mono, b.box, '#000000')]], true);
  if (!b.color) continue;
  if (iosUnsupported(b.color)) continue;
  appleBrandColorOk.add(b.name);
  const files = [[`${b.name}-color.svg`, svgFile(b.color, b.box, '#000000')]];
  if (b.darkFill) files.push([`${b.name}-color-dark.svg`, svgFile(b.mono, b.box, b.darkFill), true]);
  else if (b.hasCurrent) files.push([`${b.name}-color-dark.svg`, svgFile(b.color, b.box, '#ffffff'), true]);
  writeImageset(appleBrXc, 'brand', `${b.name}-color`, files, false);
}
const swBrAliasPairs = brands.flatMap((b) => [b.name, ...b.meta.aliases].map((a) => [a.toLowerCase(), swiftCase(b.name)]));
const swiftBrandCode = `// Hana UI brand icons. 생성 파일: packages/ui/scripts/build-icons.mjs. 손으로 고치지 않는다.
import Foundation

public enum HBrandCategory: String, CaseIterable, Sendable, Hashable {
${brandCats.map(([k]) => `    case ${swiftCase(k)} = ${q(k)}`).join('\n')}
}

public struct HBrandMetadata: Sendable, Hashable {
    public let title: String
    public let category: HBrandCategory
    public let hex: String?
    public let hasColorAsset: Bool
}

public enum HBrandIconName: String, CaseIterable, Sendable, Hashable {
${brands.map((b) => `    case ${swiftCase(b.name)} = ${q(b.name)}`).join('\n')}

    public var metadata: HBrandMetadata {
        Self.metaLookup[self]!
    }

    public var title: String { metadata.title }
    public var category: HBrandCategory { metadata.category }
    public var hex: String? { metadata.hex }
    public var hasColorAsset: Bool { metadata.hasColorAsset }

    public func assetName(color: Bool = true) -> String {
        if color && hasColorAsset { return "brand/\\(rawValue)-color" }
        return "brand/\\(rawValue)"
    }

    public static func resolve(_ query: String) -> HBrandIconName? {
        let key = query.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()
        if let direct = HBrandIconName(rawValue: key) { return direct }
        return aliasLookup[key]
    }

    private static let metaLookup: [HBrandIconName: HBrandMetadata] = {
        var map: [HBrandIconName: HBrandMetadata] = [:]
        map.reserveCapacity(${brands.length})
${brands.map((b) => `        map[.${swiftCase(b.name)}] = HBrandMetadata(title: ${q(b.meta.title)}, category: .${swiftCase(b.meta.category)}, hex: ${b.meta.hex ? q(b.meta.hex.toLowerCase()) : 'nil'}, hasColorAsset: ${appleBrandColorOk.has(b.name)})`).join('\n')}
        return map
    }()

    private static let aliasLookup: [String: HBrandIconName] = {
        var map: [String: HBrandIconName] = [:]
        map.reserveCapacity(${swBrAliasPairs.length})
${swBrAliasPairs.map(([a, c]) => `        map[${q(a)}] = .${c}`).join('\n')}
        return map
    }()
}
`;
writeFileSync(join(appleBrGen, 'HanaBrandIconName.swift'), swiftBrandCode);

console.log(`icons: ${ui.length} ui x ${WEIGHTS.length} weights, ${brands.length} brands (${brands.filter((b) => b.color).length} color source, ${brands.filter((b) => b.onDark).length} on-dark) → dist/web/icons.ts, ${androidCount} android drawables, ${iosCount} ios imagesets, ui-compose & ui-apple packages`);
console.log(`  brand color generated: web ${brands.filter((b) => b.color).length}, android ${androidColorSet.size}, ios ${iosColorSet.size} (skipped SVGs are not advertised)`);
