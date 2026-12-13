// CSS 값 계산기(의존 없음). 웹 토큰이 color-mix()·calc()를 쓰는 자리를 Compose·SwiftUI용 고정값으로 풀고,
// 원본 JSON의 $value가 웹 식과 같은 값인지 검사하는 데 쓴다.
// lookup(name) → 그 CSS 변수의 값 글자(var(--name)을 풀 때 부른다).

const splitTop = (s, sep = ',') => {
  const out = [];
  let depth = 0;
  let cur = '';
  for (const ch of s) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === sep && depth === 0) {
      out.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
};

const NAMED = { black: [0, 0, 0, 1], white: [255, 255, 255, 1], transparent: [0, 0, 0, 0] };

/** CSS 색 글자 → [r, g, b (0~255 실수), a (0~1)] */
export function evalColor(v, lookup) {
  v = v.trim();
  if (NAMED[v]) return NAMED[v];
  let m = v.match(/^var\(--([\w-]+)\)$/);
  if (m) {
    const next = lookup(m[1]);
    if (next == null) throw new Error(`unknown var --${m[1]}`);
    return evalColor(next, lookup);
  }
  m = v.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/i);
  if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)).concat(m[2] ? parseInt(m[2], 16) / 255 : 1);
  m = v.match(/^rgba?\(([^)]+)\)$/);
  if (m) {
    const p = m[1].split(',').map((x) => +x.trim());
    return [p[0], p[1], p[2], p[3] ?? 1];
  }
  if (v.startsWith('color-mix(')) return evalColorMixRaw(v, lookup);
  throw new Error(`unsupported color: ${v}`);
}

const toLin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
function rgbToOklab([r, g, b]) {
  const [lr, lg, lb] = [r, g, b].map((x) => toLin(x / 255));
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function oklabToRgb([L, A, B]) {
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3;
  const m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3;
  const s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const lin = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  return lin.map((x) => toGam(Math.min(1, Math.max(0, x))) * 255);
}

function evalColorMixRaw(v, lookup) {
  const inner = v.slice('color-mix('.length, -1);
  const [spaceArg, ...rest] = splitTop(inner);
  const space = spaceArg.replace(/^in\s+/, '').trim();
  if (rest.length !== 2) throw new Error(`color-mix needs two colors: ${v}`);
  const parts = rest.map((p) => {
    const m = p.match(/^(.*?)(?:\s+([\d.]+)%)?$/);
    return { color: evalColor(m[1], lookup), pct: m[2] == null ? null : +m[2] / 100 };
  });
  let [p1, p2] = parts.map((p) => p.pct);
  if (p1 == null && p2 == null) p1 = p2 = 0.5;
  else if (p1 == null) p1 = 1 - p2;
  else if (p2 == null) p2 = 1 - p1;
  const sum = p1 + p2;
  const alphaMult = sum < 1 ? sum : 1;
  p1 /= sum;
  p2 /= sum;
  const [c1, c2] = parts.map((p) => p.color);
  const conv = space === 'srgb' ? (c) => c.slice(0, 3).map((x) => x / 255) : space === 'oklab' ? (c) => rgbToOklab(c) : null;
  if (!conv) throw new Error(`unsupported color-mix space: ${space}`);
  const a = c1[3] * p1 + c2[3] * p2;
  // 미리 곱한 알파로 섞는다(CSS Color 4)
  const pre1 = conv(c1).map((x) => x * c1[3]);
  const pre2 = conv(c2).map((x) => x * c2[3]);
  const mixed = pre1.map((x, i) => (a === 0 ? 0 : (x * p1 + pre2[i] * p2) / a));
  const rgb = space === 'srgb' ? mixed.map((x) => x * 255) : oklabToRgb(mixed);
  return [...rgb, a * alphaMult];
}

const h2 = (n) => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, '0');
/** color-mix(...) → '#rrggbb' (불투명일 때) 또는 '#rrggbbaa' */
export function evalColorMix(v, lookup) {
  const [r, g, b, a] = evalColor(v, lookup);
  return '#' + h2(r) + h2(g) + h2(b) + (a < 1 ? h2(a * 255) : '');
}

/** calc(A * B) 꼴(곱셈만) → px 수. 피연산자는 수, Npx, var(--x). */
export function evalCalc(v, lookup) {
  const evalTerm = (t) => {
    t = t.trim();
    let m = t.match(/^var\(--([\w-]+)\)$/);
    if (m) {
      const next = lookup(m[1]);
      if (next == null) throw new Error(`unknown var --${m[1]}`);
      return evalTerm(next);
    }
    m = t.match(/^calc\((.*)\)$/);
    if (m) return m[1].split('*').map(evalTerm).reduce((x, y) => ({ n: x.n * y.n, px: x.px || y.px }));
    m = t.match(/^(-?[\d.]+)(px)?$/);
    if (m) return { n: +m[1], px: !!m[2] };
    throw new Error(`unsupported calc term: ${t}`);
  };
  const r = evalTerm(v);
  return +r.n.toFixed(4);
}
