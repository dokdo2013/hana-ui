/* Theme customizer store.
   Keys:
     meta:accent   hex accent color (light + dark derived)
     meta:gray     'warm' | 'neutral' | 'slate'
     meta:radius   radius scale factor
     meta:scaling  global scaling factor (type, spacing, control size)
     meta:font     'geist' | 'pretendard' | 'system'
     light:--token / dark:--token / root:--token   raw token overrides (Advanced) */
import { useSyncExternalStore } from 'react';

const KEY = 'hana-theme-v2';
export type Overrides = Record<string, string>;

let state: Overrides = load();
const subs = new Set<() => void>();

function load(): Overrides {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '{}');
  } catch {
    return {};
  }
}
function emit() {
  localStorage.setItem(KEY, JSON.stringify(state));
  applyTheme();
  subs.forEach((f) => f());
}

export const themeStore = {
  get: () => state,
  set(k: string, v: string | undefined) {
    const next = { ...state };
    if (v === undefined || v === '') delete next[k];
    else next[k] = v;
    state = next;
    emit();
  },
  reset() {
    state = {};
    emit();
  },
  replace(m: Overrides) {
    state = { ...m };
    emit();
  },
  subscribe(f: () => void) {
    subs.add(f);
    return () => subs.delete(f);
  },
};
export const useOverrides = () => useSyncExternalStore(themeStore.subscribe, themeStore.get);

/* ── presets ── */
export const ACCENT_PRESETS: { name: string; value: string }[] = [
  { name: 'Butter', value: '#f2c230' },
  { name: 'Gold', value: '#e3a53d' },
  { name: 'Amber', value: '#f59e0b' },
  { name: 'Orange', value: '#f07a1a' },
  { name: 'Blue', value: '#3182f6' },
  { name: 'Green', value: '#22a06b' },
  { name: 'Ink', value: '#1c1917' },
];
export const DEFAULT_ACCENT = '#f2c230';

export const GRAY_PRESETS: Record<string, { label: string; light: string[]; dark: string[] }> = {
  warm: {
    label: 'Warm',
    light: ['#ffffff', '#fbfaf9', '#f5f4f2', '#f0efed', '#e8e6e3', '#dedbd8', '#d3cfcb', '#bdb8b3', '#a39d97', '#928b86', '#78716c', '#57534e', '#1c1917'],
    dark: ['#2e2b29', '#33302d', '#383633', '#3f3c39', '#46423f', '#4f4b47', '#5c5853', '#75706b', '#84817e', '#95918d', '#a9a7a5', '#ebebea'],
  },
  neutral: {
    label: 'Neutral',
    light: ['#ffffff', '#fafafa', '#f4f4f5', '#efeff1', '#e7e7ea', '#dcdce0', '#d1d1d6', '#b8b8bf', '#9e9ea6', '#8b8b93', '#71717a', '#52525b', '#18181b'],
    dark: ['#2b2b2e', '#303034', '#36363a', '#3d3d42', '#444449', '#4d4d52', '#5a5a60', '#727279', '#828289', '#94949b', '#a8a8ae', '#ebebed'],
  },
  slate: {
    label: 'Slate',
    light: ['#ffffff', '#f9fafb', '#f3f5f7', '#eef1f4', '#e5e9ee', '#dbe0e6', '#cfd5dd', '#b4bcc7', '#9aa3b0', '#87909e', '#6b7482', '#4b5361', '#161b22'],
    dark: ['#272c33', '#2c3139', '#32373f', '#383e47', '#3f454f', '#474e58', '#545b66', '#6c7480', '#7d8591', '#8f97a2', '#a5acb6', '#e9ecef'],
  },
};
export const RADIUS_PRESETS = [
  { label: 'None', value: 0 },
  { label: 'Small', value: 0.45 },
  { label: 'Medium', value: 0.7 },
  { label: 'Large', value: 1 },
  { label: 'Full', value: 1.4 },
];
export const SCALING_PRESETS = [0.9, 0.95, 1, 1.05, 1.1];
export const FONT_PRESETS: Record<string, { label: string; stack?: string }> = {
  geist: { label: 'Geist + Pretendard' },
  pretendard: { label: 'Pretendard', stack: "'Pretendard', -apple-system, system-ui, sans-serif" },
  system: { label: 'System', stack: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif' },
};

/* ── color math ── */
const h2r = (h: string) => {
  const x = h.replace('#', '');
  const f = x.length === 3 ? x.split('').map((c) => c + c).join('') : x;
  return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16));
};
const r2h = (r: number[]) => '#' + r.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
export const mix = (a: string, b: string, t: number) => {
  const A = h2r(a);
  const B = h2r(b);
  return r2h(A.map((v, i) => v + (B[i] - v) * t));
};
const lum = (h: string) =>
  h2r(h)
    .map((v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    })
    .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
export const contrast = (a: string, b: string) => {
  const x = lum(a);
  const y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
const toward = (c: string, bg: string, target: string, min = 4.5) => {
  let t = 0;
  let x = c;
  while (contrast(x, bg) < min && t < 1) {
    t += 0.02;
    x = mix(c, target, t);
  }
  return x;
};

/* ── CSS generation ── */
export function buildCss(m: Overrides = state): string {
  const root: string[] = [];
  const light: string[] = [];
  const dark: string[] = [];
  const gray = GRAY_PRESETS[m['meta:gray'] || 'warm'] ?? GRAY_PRESETS.warm;
  if (m['meta:gray'] && m['meta:gray'] !== 'warm') {
    gray.light.forEach((v, i) => root.push(`--gray-${i}: ${v};`));
    gray.dark.forEach((v, i) => root.push(`--gray-dark-${i + 1}: ${v};`));
  }
  const accent = m['meta:accent'];
  if (accent && /^#[0-9a-f]{6}$/i.test(accent)) {
    const lSurface = gray.light[0];
    const dSurface = gray.dark[2];
    const ink = gray.light[12];
    const onAccent = contrast(ink, accent) >= contrast('#ffffff', accent) ? ink : '#ffffff';
    const lText = toward(accent, lSurface, ink);
    const lSubtle = mix(accent, lSurface, 0.84);
    light.push(
      `--color-accent: ${accent};`,
      `--color-text-on-accent: ${onAccent};`,
      `--color-accent-text: ${lText};`,
      `--color-accent-subtle: ${lSubtle};`,
      `--color-accent-subtle-text: ${toward(accent, lSubtle, ink)};`,
    );
    const dText = toward(accent, dSurface, '#ffffff');
    const dSubtle = mix(accent, dSurface, 0.76);
    dark.push(
      `--color-accent: ${accent};`,
      `--color-text-on-accent: ${onAccent};`,
      `--color-accent-text: ${dText};`,
      `--color-accent-subtle-text: ${toward(accent, dSubtle, '#ffffff')};`,
      `--color-focus-ring: ${dText};`,
    );
  }
  const r = m['meta:radius'];
  if (r) root.push(`--radius-scale: ${r};`);
  const sc = parseFloat(m['meta:scaling'] || '1');
  if (sc !== 1) {
    for (const s of [11, 12, 13, 14, 15, 17, 20, 24, 28, 34]) root.push(`--font-size-${s}: ${Math.round(s * sc * 10) / 10}px;`);
    root.push(`--space-unit: ${Math.round(4 * sc * 100) / 100}px;`);
    for (const [n, v] of [['sm', 32], ['md', 40], ['lg', 52]] as const) root.push(`--size-control-${n}: ${Math.round(v * sc)}px;`);
  }
  const font = FONT_PRESETS[m['meta:font'] || 'geist'];
  if (font?.stack) root.push(`--font-sans: ${font.stack};`);
  for (const [k, v] of Object.entries(m)) {
    const i = k.indexOf(':');
    const scope = k.slice(0, i);
    const name = k.slice(i + 1);
    if (scope === 'root') root.push(`${name}: ${v};`);
    if (scope === 'light') light.push(`${name}: ${v};`);
    if (scope === 'dark') dark.push(`${name}: ${v};`);
  }
  const block = (sel: string, lines: string[]) => (lines.length ? `${sel} {\n${lines.map((l) => '  ' + l).join('\n')}\n}\n` : '');
  return block(':root', root) + block(":root, [data-theme='light']", light) + block("[data-theme='dark']", dark);
}

let styleEl: HTMLStyleElement | null = null;
export function applyTheme() {
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'hana-theme-overrides';
  }
  document.head.appendChild(styleEl);
  styleEl.textContent = buildCss();
}

/* ── resolved token values ── */
const probes: Partial<Record<'light' | 'dark', HTMLElement>> = {};
function probe(theme: 'light' | 'dark') {
  let el = probes[theme];
  if (!el) {
    el = document.createElement('div');
    el.setAttribute('data-theme', theme);
    el.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none';
    document.body.appendChild(el);
    probes[theme] = el;
  }
  return el;
}
export function readToken(name: string, theme: 'light' | 'dark' = 'light') {
  return getComputedStyle(probe(theme)).getPropertyValue(name).trim();
}
/* 계산된 색(oklab·oklch·color-mix·color(srgb)·rgb)을 sRGB 8비트로. 캔버스가 브라우저 색 변환을 그대로 쓴다 */
let ctx2d: CanvasRenderingContext2D | null | undefined;
function toRgba(css: string): [number, number, number, number] {
  if (ctx2d === undefined) ctx2d = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (ctx2d) {
    ctx2d.canvas.width = ctx2d.canvas.height = 1;
    ctx2d.clearRect(0, 0, 1, 1);
    ctx2d.fillStyle = '#000';
    ctx2d.fillStyle = css;
    ctx2d.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx2d.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  }
  const nums = css.match(/[\d.]+/g)?.map(Number) ?? [0, 0, 0];
  return [nums[0], nums[1], nums[2], nums[3] ?? 1];
}
export function resolveColor(name: string, theme: 'light' | 'dark' = 'light') {
  const p = probe(theme);
  p.style.color = `var(${name})`;
  const c = getComputedStyle(p).color;
  p.style.color = '';
  const [r, g, b, a] = toRgba(c);
  const hex = r2h([r, g, b]);
  return a < 0.999 ? `${hex}${Math.round(a * 255).toString(16).padStart(2, '0')}` : hex;
}
/** 반투명 색(#rrggbbaa)을 바탕 위에 겹친 불투명 색 */
export function flatten(fg: string, bg: string) {
  if (fg.length !== 9) return fg.slice(0, 7);
  const a = parseInt(fg.slice(7, 9), 16) / 255;
  return mix(bg.slice(0, 7), fg.slice(0, 7), a);
}

export const SEMANTIC_COLORS = [
  '--color-background',
  '--color-surface',
  '--color-surface-secondary',
  '--color-surface-tertiary',
  '--color-surface-overlay',
  '--color-surface-inverse',
  '--color-scrim',
  '--color-text-primary',
  '--color-text-secondary',
  '--color-text-tertiary',
  '--color-text-placeholder',
  '--color-text-disabled',
  '--color-text-inverse',
  '--color-text-on-accent',
  '--color-border',
  '--color-border-strong',
  '--color-border-overlay',
  '--color-border-control',
  '--color-border-selection',
  '--color-accent',
  '--color-accent-hover',
  '--color-accent-pressed',
  '--color-accent-text',
  '--color-accent-subtle',
  '--color-accent-subtle-text',
  '--color-focus-ring',
  '--color-state-hover',
  '--color-state-pressed',
  '--color-success',
  '--color-success-text',
  '--color-success-subtle',
  '--color-warning',
  '--color-warning-text',
  '--color-warning-subtle',
  '--color-danger',
  '--color-danger-text',
  '--color-danger-subtle',
  '--color-info',
  '--color-info-text',
  '--color-info-subtle',
];

/* W3C Design Tokens (DTCG) format export */
export function exportDtcg() {
  const out: Record<string, unknown> = { $description: 'Hana UI semantic color tokens', light: {}, dark: {} };
  for (const theme of ['light', 'dark'] as const) {
    const group: Record<string, unknown> = {};
    for (const n of SEMANTIC_COLORS) group[n.replace('--color-', '')] = { $type: 'color', $value: resolveColor(n, theme) };
    out[theme] = { color: group };
  }
  return JSON.stringify({ ...out, $extensions: { 'hana.overrides': state } }, null, 2);
}
