// Hana UI 토큰 생성기(node만, 외부 의존 없음)
// 원본: packages/ui/tokens/*.json (DTCG 2025.10 꼴, 웹이 원장)
// 출력: css/tokens.css (커밋, CI가 같은지 검사)
//       dist/tokens.json (평탄화), dist/compose/HanaTokens.kt, dist/swiftui/HanaTokens.swift
//
// $extensions["com.haenu.hana"].css 가 있으면 웹에는 그 식을 그대로 쓰고(calc·color-mix·transparent),
// 다른 플랫폼은 $value(고정값)를 쓴다. 둘이 같은 값인지 여기서 다시 계산해 검사한다.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { evalColor, evalCalc } from './lib/css-eval.mjs';

const ROOT = join(import.meta.dirname, '..');
const SRC = join(ROOT, 'tokens');
const EXT = 'com.haenu.hana';

/** 기본(테마 없는) 원본 파일. 이 순서로 :root에 나온다. */
const BASE_FILES = ['color.primitive.json', 'typography.json', 'space.json', 'radius.json', 'border.json', 'size.json', 'motion.json', 'z-index.json', 'layout.json'];
const THEMES = ['light', 'dark'];

const fail = (msg) => {
  console.error(`build-tokens: ${msg}`);
  process.exit(1);
};

/* ── 읽기·평탄화 ─────────────────────────────────────────── */
function flatten(tree, file, out = [], path = [], inheritedType, groupDesc) {
  for (const [key, node] of Object.entries(tree)) {
    if (key.startsWith('$')) continue;
    const p = [...path, key];
    if (node && typeof node === 'object' && '$value' in node) {
      const type = node.$type ?? inheritedType;
      if (!type) fail(`${file}: ${p.join('.')} has no $type`);
      out.push({ path: p, name: p.join('-'), type, value: node.$value, css: node.$extensions?.[EXT]?.css, description: node.$description, group: groupDesc, file });
    } else if (node && typeof node === 'object') {
      flatten(node, file, out, p, node.$type ?? inheritedType, path.length === 0 ? node.$description ?? groupDesc : groupDesc);
    }
  }
  return out;
}
const load = (f) => flatten(JSON.parse(readFileSync(join(SRC, f), 'utf8')), f);
const base = BASE_FILES.flatMap(load);
const themes = Object.fromEntries(THEMES.map((t) => [t, load(join('theme', `${t}.json`))]));

/* ── 값 검사 ─────────────────────────────────────────────── */
const isRef = (v) => typeof v === 'string' && /^\{[^}]+\}$/.test(v);
const refPath = (v) => v.slice(1, -1).replace(/\./g, '-');

function checkColor(c, where) {
  if (!c || c.colorSpace !== 'srgb' || !/^#[0-9a-f]{6}$/.test(c.hex ?? '')) fail(`${where}: color needs colorSpace "srgb" and lowercase 6-digit hex`);
  const fromHex = [1, 3, 5].map((i) => parseInt(c.hex.slice(i, i + 2), 16) / 255);
  if (!Array.isArray(c.components) || c.components.some((x, i) => Math.abs(x - fromHex[i]) > 0.001)) fail(`${where}: components ${JSON.stringify(c.components)} do not match hex ${c.hex}`);
  if (c.alpha != null && !(c.alpha >= 0 && c.alpha <= 1)) fail(`${where}: alpha out of range`);
}
function checkToken(t) {
  const w = `${t.file}: ${t.path.join('.')}`;
  if (isRef(t.value)) return;
  switch (t.type) {
    case 'color': return checkColor(t.value, w);
    case 'dimension': if (typeof t.value?.value !== 'number' || !['px', 'rem', 'em'].includes(t.value.unit)) fail(`${w}: dimension needs {value, unit}`); return;
    case 'duration': if (typeof t.value?.value !== 'number' || !['ms', 's'].includes(t.value.unit)) fail(`${w}: duration needs {value, unit}`); return;
    case 'number': case 'fontWeight': if (typeof t.value !== 'number') fail(`${w}: expected number`); return;
    case 'fontFamily': if (!Array.isArray(t.value) && typeof t.value !== 'string') fail(`${w}: fontFamily needs string or array`); return;
    case 'cubicBezier': if (!Array.isArray(t.value) || t.value.length !== 4) fail(`${w}: cubicBezier needs 4 numbers`); return;
    case 'shadow': for (const l of [t.value].flat()) { if (!isRef(l.color)) checkColor(l.color, w); } return;
    default: fail(`${w}: unsupported $type ${t.type}`);
  }
}
[...base, ...Object.values(themes).flat()].forEach(checkToken);

/* ── 참조 풀기 ───────────────────────────────────────────── */
function scope(theme) {
  const map = new Map(base.map((t) => [t.name, t]));
  if (theme) for (const t of themes[theme]) map.set(t.name, t);
  return map;
}
function resolve(t, map, seen = []) {
  if (!isRef(t.value)) return t.value;
  const target = map.get(refPath(t.value));
  if (!target) fail(`${t.file}: ${t.path.join('.')} → unknown reference ${t.value}`);
  if (seen.includes(target.name)) fail(`reference cycle: ${[...seen, target.name].join(' → ')}`);
  return resolve(target, map, [...seen, target.name]);
}
const resolveShadow = (layers, map, t) => [layers].flat().map((l) => ({ ...l, color: isRef(l.color) ? resolve({ ...t, value: l.color }, map) : l.color }));

/* ── CSS 글자 ────────────────────────────────────────────── */
const num = (n) => String(+n.toFixed(4));
const cssColor = (c) => {
  if (c.alpha == null || c.alpha === 1) return c.hex;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.hex.slice(i, i + 2), 16));
  return `rgba(${r}, ${g}, ${b}, ${num(c.alpha)})`;
};
// 단위 없는 0: em(글자 간격)은 0으로 쓴다. px은 0px 그대로(간격 0 토큰).
const cssDim = (d, zeroUnitless = false) => (d.value === 0 && (zeroUnitless || d.unit !== 'px') ? '0' : `${num(d.value)}${d.unit}`);
const cssFamily = (v) => [v].flat().map((f) => (/^[A-Z]/.test(f) ? `'${f}'` : f)).join(', ');
function cssValue(t, map) {
  if (t.css) return t.css;
  if (isRef(t.value)) return `var(--${refPath(t.value)})`;
  const v = t.value;
  switch (t.type) {
    case 'color': return cssColor(v);
    case 'dimension': return cssDim(v);
    case 'duration': return `${num(v.value)}${v.unit}`;
    case 'number': case 'fontWeight': return num(v);
    case 'fontFamily': return cssFamily(v);
    case 'cubicBezier': return `cubic-bezier(${v.map(num).join(', ')})`;
    case 'shadow': return [v].flat().map((l) => {
      const c = isRef(l.color) ? `var(--${refPath(l.color)})` : cssColor(l.color);
      const parts = [cssDim(l.offsetX, true), cssDim(l.offsetY, true), cssDim(l.blur, true)];
      if (l.spread && l.spread.value !== 0) parts.push(cssDim(l.spread, true));
      return `${l.inset ? 'inset ' : ''}${parts.join(' ')} ${c}`;
    }).join(', ');
  }
  fail(`no css for ${t.name}`);
}

/* 웹 식(css 확장)이 $value와 같은 값인지 검사 */
function checkCssExpr(t, map) {
  if (!t.css) return;
  const lookup = (n) => (map.get(n) ? cssValue(map.get(n), map) : undefined);
  if (t.type === 'color') {
    const [r, g, b, a] = evalColor(t.css, lookup);
    const want = resolve(t, map);
    const wr = [1, 3, 5].map((i) => parseInt(want.hex.slice(i, i + 2), 16));
    const off = Math.max(Math.abs(r - wr[0]), Math.abs(g - wr[1]), Math.abs(b - wr[2]));
    if (off > 1 || Math.abs(a - (want.alpha ?? 1)) > 0.01) fail(`${t.name}: css "${t.css}" = rgba(${[r, g, b].map(Math.round)}, ${a}) but $value is ${cssColor(want)}`);
  } else if (t.type === 'dimension' && t.css.startsWith('calc(')) {
    const got = evalCalc(t.css, lookup);
    if (Math.abs(got - t.value.value) > 0.001) fail(`${t.name}: css "${t.css}" = ${got} but $value is ${t.value.value}`);
  }
}

const baseMap = scope(null);
const themeMaps = Object.fromEntries(THEMES.map((th) => [th, scope(th)]));
base.forEach((t) => checkCssExpr(t, baseMap));
for (const th of THEMES) themes[th].forEach((t) => checkCssExpr(t, themeMaps[th]));

function cssBlock(tokens, map, indent = '  ') {
  const lines = [];
  let group;
  let file;
  for (const t of tokens) {
    if (t.file !== file || t.path[0] !== group) {
      if (lines.length) lines.push('');
      const label = t.path.length > 1 ? t.path[0] : t.file.replace(/\.json$/, '').replace(/^theme\//, '');
      lines.push(`${indent}/* ${label}${t.group ? `: ${t.group}` : ''} */`);
      group = t.path[0];
      file = t.file;
    }
    lines.push(`${indent}--${t.name}: ${cssValue(t, map)};`);
  }
  return lines.join('\n');
}

const css = `/* Hana UI design tokens. 생성 파일: packages/ui/scripts/build-tokens.mjs (원본 packages/ui/tokens/*.json). 손으로 고치지 않는다.
   Primitive tokens (color scales, type scale, spacing, radius ...) → Semantic tokens (light / dark theme).
   Components use semantic tokens only. Never reference primitive tokens from product code. */

@font-face { font-family: 'Geist'; src: url('../fonts/geist.woff2') format('woff2'); font-weight: 100 900; font-display: swap; }
@font-face { font-family: 'Geist Mono'; src: url('../fonts/geist-mono.woff2') format('woff2'); font-weight: 100 900; font-display: swap; }
@font-face { font-family: 'Pretendard'; src: url('../fonts/pretendard.woff2') format('woff2'); font-weight: 45 920; font-display: swap; }

:root {
${cssBlock(base, baseMap)}
}

/* Semantic tokens: Light */
:root,
[data-theme='light'] {
  color-scheme: light;
${cssBlock(themes.light, themeMaps.light)}
}

/* Semantic tokens: Dark (no pure black, body contrast ≈ 10:1) */
[data-theme='dark'] {
  color-scheme: dark;
${cssBlock(themes.dark, themeMaps.dark)}
}

/* Theme scope */
[data-theme] {
  color: var(--color-text-primary);
  font-family: var(--font-sans);
}
`;
writeFileSync(join(ROOT, 'css', 'tokens.css'), css);

/* ── 평탄화 JSON ─────────────────────────────────────────── */
const plain = (t, map) => {
  const v = resolve(t, map);
  switch (t.type) {
    case 'color': return cssColor(v);
    case 'dimension': return `${num(v.value)}${v.unit}`;
    case 'duration': return `${num(v.value)}${v.unit}`;
    case 'shadow': return resolveShadow(v, map, t).map((l) => ({ color: cssColor(l.color), offsetX: `${l.offsetX.value}${l.offsetX.unit}`, offsetY: `${l.offsetY.value}${l.offsetY.unit}`, blur: `${l.blur.value}${l.blur.unit}`, spread: `${l.spread?.value ?? 0}${l.spread?.unit ?? 'px'}` }));
    default: return v;
  }
};
const flatJson = {
  $description: 'Hana UI tokens, flattened and resolved. Generated by packages/ui/scripts/build-tokens.mjs.',
  tokens: Object.fromEntries(base.map((t) => [t.name, { type: t.type, value: plain(t, baseMap), css: cssValue(t, baseMap) }])),
  themes: Object.fromEntries(THEMES.map((th) => [th, Object.fromEntries(themes[th].map((t) => [t.name, { type: t.type, value: plain(t, themeMaps[th]), css: cssValue(t, themeMaps[th]) }]))])),
};
mkdirSync(join(ROOT, 'dist', 'compose'), { recursive: true });
mkdirSync(join(ROOT, 'dist', 'swiftui'), { recursive: true });
writeFileSync(join(ROOT, 'dist', 'tokens.json'), JSON.stringify(flatJson, null, 2) + '\n');

/* ── 플랫폼 공통 도우미 ───────────────────────────────────── */
const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
const pascal = (s) => camel(s).replace(/^./, (c) => c.toUpperCase());
const argb = (c) => {
  const a = Math.round((c.alpha ?? 1) * 255).toString(16).padStart(2, '0');
  return `0x${(a + c.hex.slice(1)).toUpperCase()}`;
};
const px = (t, map) => resolve(t, map).value;
const colorTokens = (th) => themes[th].filter((t) => t.type === 'color');
const shadowTokens = (th) => themes[th].filter((t) => t.type === 'shadow');
const semanticNames = colorTokens('light').map((t) => t.name);
for (const th of THEMES) {
  const names = colorTokens(th).map((t) => t.name).join(',');
  if (names.split(',').sort().join() !== [...semanticNames].sort().join()) fail(`theme ${th} has a different color token set from light`);
}
const textStyles = [...new Set(base.filter((t) => t.path[0] === 'text').map((t) => t.path[1]))];
const textStyle = (s) => {
  const get = (p) => base.find((t) => t.path[0] === 'text' && t.path[1] === s && t.path[2] === p);
  const size = px(get('size'), baseMap);
  return { size, lh: resolve(get('lh'), baseMap), ls: resolve(get('ls'), baseMap).value, weight: resolve(get('weight'), baseMap) };
};
const byGroup = (g) => base.filter((t) => t.path[0] === g);
const PRIMITIVE_COLOR = base.filter((t) => t.type === 'color');
const DIM_GROUPS = ['space', 'radius', 'border-width', 'focus-ring-width', 'size', 'breakpoint', 'container'];
const dims = base.filter((t) => t.type === 'dimension' && DIM_GROUPS.includes(t.path[0]) && resolve(t, baseMap).unit === 'px');
const header = (c) => `${c} Hana UI tokens. 생성 파일: packages/ui/scripts/build-tokens.mjs (원본 packages/ui/tokens/*.json). 손으로 고치지 않는다.`;

/* ── Compose ─────────────────────────────────────────────── */
const ktNum = (n) => (Number.isInteger(n) ? `${n}` : `${num(n)}`);
const ktF = (n) => `${num(n)}f`;
const ktColor = (c) => `Color(${argb(c)})`;
const ktShadow = (t, th) => `listOf(${resolveShadow(resolve(t, themeMaps[th]), themeMaps[th], t).map((l) => `HanaShadowLayer(${ktNum(l.offsetX.value)}.dp, ${ktNum(l.offsetY.value)}.dp, ${ktNum(l.blur.value)}.dp, ${ktNum(l.spread?.value ?? 0)}.dp, ${ktColor(l.color)})`).join(', ')})`;
const kt = `// ${header('').trim()}
@file:Suppress("unused", "MemberVisibilityCanBePrivate")

package com.haenu.hana.ui.tokens

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

/** 웹 CSS 변수 이름을 camelCase로 옮긴다: --radius-md → HanaTokens.radiusMd */
object HanaTokens {
    // 원색(primitive). 제품 코드는 HanaColorScheme(semantic)을 쓴다.
${PRIMITIVE_COLOR.map((t) => `    val ${camel(t.name)} = ${ktColor(resolve(t, baseMap))}`).join('\n')}

    // 간격·반경·테두리·크기·레이아웃 (dp)
${dims.map((t) => `    val ${camel(t.name)} = ${ktNum(px(t, baseMap))}.dp`).join('\n')}

    // 글자 크기 (sp)·굵기
${byGroup('font-size').map((t) => `    val ${camel(t.name)} = ${ktNum(px(t, baseMap))}.sp`).join('\n')}
${byGroup('font-weight').map((t) => `    val ${camel(t.name)} = FontWeight(${resolve(t, baseMap)})`).join('\n')}

    // 글자 꼴(크기·줄 높이·글자 간격·굵기). 글꼴은 앱이 정한다(Geist + Pretendard).
${textStyles.map((s) => { const x = textStyle(s); return `    val text${pascal(s)} = TextStyle(fontSize = ${ktNum(x.size)}.sp, lineHeight = ${ktNum(+(x.size * x.lh).toFixed(2))}.sp, letterSpacing = ${x.ls < 0 ? `(${num(x.ls)})` : num(x.ls)}.em, fontWeight = FontWeight(${x.weight}))`; }).join('\n')}

    // 움직임: 시간(ms)·곡선
${byGroup('duration').map((t) => `    const val ${camel(t.name)}: Int = ${resolve(t, baseMap).unit === 's' ? resolve(t, baseMap).value * 1000 : resolve(t, baseMap).value}`).join('\n')}
${byGroup('easing').map((t) => `    val ${camel(t.name)} = CubicBezierEasing(${resolve(t, baseMap).map(ktF).join(', ')})`).join('\n')}
    const val scalePressed: Float = ${ktF(resolve(base.find((t) => t.name === 'scale-pressed'), baseMap))}

    // 쌓임 순서
${byGroup('z-index').map((t) => `    const val ${camel(t.name)}: Float = ${ktF(resolve(t, baseMap))}`).join('\n')}
}

/** 그림자 한 겹 (CSS box-shadow 한 겹과 같다) */
@Immutable
data class HanaShadowLayer(val offsetX: Dp, val offsetY: Dp, val blur: Dp, val spread: Dp, val color: Color)

/** semantic 색·그림자. 라이트·다크 두 벌(HanaLightColorScheme · HanaDarkColorScheme). */
@Immutable
class HanaColorScheme(
${semanticNames.map((n) => `    val ${camel(n.replace(/^color-/, ''))}: Color,`).join('\n')}
${shadowTokens('light').map((t) => `    val ${camel(t.name)}: List<HanaShadowLayer>,`).join('\n')}
    val isDark: Boolean,
)

${THEMES.map((th) => `val Hana${pascal(th)}ColorScheme = HanaColorScheme(
${colorTokens(th).map((t) => `    ${camel(t.name.replace(/^color-/, ''))} = ${ktColor(resolve(t, themeMaps[th]))},`).join('\n')}
${shadowTokens(th).map((t) => `    ${camel(t.name)} = ${ktShadow(t, th)},`).join('\n')}
    isDark = ${th === 'dark'},
)`).join('\n\n')}

val LocalHanaColorScheme = staticCompositionLocalOf { HanaLightColorScheme }
`;
writeFileSync(join(ROOT, 'dist', 'compose', 'HanaTokens.kt'), kt);

/* ── SwiftUI ─────────────────────────────────────────────── */
const swNum = (n) => num(n);
const swRGB = (c) => `0x${c.hex.slice(1).toUpperCase()}`;
const swColor = (c) => `Color(hanaRGB: ${swRGB(c)}, alpha: ${swNum(c.alpha ?? 1)})`;
const weightName = (w) => ({ 100: 'ultraLight', 200: 'thin', 300: 'light', 400: 'regular', 500: 'medium', 600: 'semibold', 700: 'bold', 800: 'heavy', 900: 'black' })[w] ?? 'regular';
const swShadow = (t, th) => `[${resolveShadow(resolve(t, themeMaps[th]), themeMaps[th], t).map((l) => `HanaShadowLayer(x: ${swNum(l.offsetX.value)}, y: ${swNum(l.offsetY.value)}, blur: ${swNum(l.blur.value)}, spread: ${swNum(l.spread?.value ?? 0)}, color: ${swColor(l.color)})`).join(', ')}]`;
const swift = `${header('//')}
import SwiftUI
#if canImport(UIKit)
import UIKit
#elseif canImport(AppKit)
import AppKit
#endif

/// 웹 CSS 변수 이름을 camelCase로 옮긴다: --radius-md → HanaTokens.radiusMd
public enum HanaTokens {
    // 원색(primitive). 제품 코드는 Color.hana…(semantic)를 쓴다.
${PRIMITIVE_COLOR.map((t) => `    public static let ${camel(t.name)} = ${swColor(resolve(t, baseMap))}`).join('\n')}

    // 간격·반경·테두리·크기·레이아웃 (pt)
${dims.map((t) => `    public static let ${camel(t.name)}: CGFloat = ${swNum(px(t, baseMap))}`).join('\n')}

    // 글자 크기 (pt)·굵기
${byGroup('font-size').map((t) => `    public static let ${camel(t.name)}: CGFloat = ${swNum(px(t, baseMap))}`).join('\n')}
${byGroup('font-weight').map((t) => `    public static let ${camel(t.name)}: Font.Weight = .${weightName(resolve(t, baseMap))}`).join('\n')}

    // 글자 꼴. lineHeight·tracking은 pt(크기에 곱한 값)
${textStyles.map((s) => { const x = textStyle(s); return `    public static let text${pascal(s)} = HanaTextStyle(size: ${swNum(x.size)}, lineHeight: ${swNum(+(x.size * x.lh).toFixed(2))}, tracking: ${swNum(+(x.size * x.ls).toFixed(3))}, weight: .${weightName(x.weight)})`; }).join('\n')}

    // 움직임: 시간(초)·곡선
${byGroup('duration').map((t) => { const d = resolve(t, baseMap); return `    public static let ${camel(t.name)}: TimeInterval = ${swNum(d.unit === 'ms' ? d.value / 1000 : d.value)}`; }).join('\n')}
${byGroup('easing').map((t) => `    public static let ${camel(t.name)} = HanaCubicBezier(${resolve(t, baseMap).map((v, i) => `${['x1', 'y1', 'x2', 'y2'][i]}: ${swNum(v)}`).join(', ')})`).join('\n')}
    public static let scalePressed: CGFloat = ${swNum(resolve(base.find((t) => t.name === 'scale-pressed'), baseMap))}

    // 쌓임 순서
${byGroup('z-index').map((t) => `    public static let ${camel(t.name)}: Double = ${swNum(resolve(t, baseMap))}`).join('\n')}

    // 그림자 (테마별)
${THEMES.map((th) => shadowTokens(th).map((t) => `    public static let ${camel(t.name)}${pascal(th)} = ${swShadow(t, th)}`).join('\n')).join('\n')}
}

public struct HanaTextStyle: Sendable {
    public let size: CGFloat
    public let lineHeight: CGFloat
    public let tracking: CGFloat
    public let weight: Font.Weight
    public var font: Font { .system(size: size, weight: weight) }
}

public struct HanaCubicBezier: Sendable {
    public let x1: Double, y1: Double, x2: Double, y2: Double
    public func animation(duration: TimeInterval) -> Animation { .timingCurve(x1, y1, x2, y2, duration: duration) }
}

public struct HanaShadowLayer: Sendable {
    public let x: CGFloat, y: CGFloat, blur: CGFloat, spread: CGFloat
    public let color: Color
}

/// semantic 색: 라이트·다크를 시스템 모양에 따라 바꾼다(UIColor dynamic provider).
public extension Color {
${colorTokens('light').map((t) => {
  const l = resolve(t, themeMaps.light);
  const d = resolve(themes.dark.find((x) => x.name === t.name), themeMaps.dark);
  return `    static let ${camel('hana-' + t.name.replace(/^color-/, ''))} = Color.hanaDynamic(light: ${swRGB(l)}, lightAlpha: ${swNum(l.alpha ?? 1)}, dark: ${swRGB(d)}, darkAlpha: ${swNum(d.alpha ?? 1)})`;
}).join('\n')}
}

extension Color {
    init(hanaRGB rgb: UInt32, alpha: Double) {
        self.init(.sRGB, red: Double((rgb >> 16) & 0xFF) / 255, green: Double((rgb >> 8) & 0xFF) / 255, blue: Double(rgb & 0xFF) / 255, opacity: alpha)
    }

    static func hanaDynamic(light: UInt32, lightAlpha: Double, dark: UInt32, darkAlpha: Double) -> Color {
        func comps(_ rgb: UInt32) -> (CGFloat, CGFloat, CGFloat) {
            (CGFloat((rgb >> 16) & 0xFF) / 255, CGFloat((rgb >> 8) & 0xFF) / 255, CGFloat(rgb & 0xFF) / 255)
        }
        let (lr, lg, lb) = comps(light)
        let (dr, dg, db) = comps(dark)
        #if canImport(UIKit)
        return Color(uiColor: UIColor { traits in
            traits.userInterfaceStyle == .dark
                ? UIColor(red: dr, green: dg, blue: db, alpha: CGFloat(darkAlpha))
                : UIColor(red: lr, green: lg, blue: lb, alpha: CGFloat(lightAlpha))
        })
        #elseif canImport(AppKit)
        return Color(nsColor: NSColor(name: nil) { appearance in
            appearance.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua
                ? NSColor(srgbRed: dr, green: dg, blue: db, alpha: CGFloat(darkAlpha))
                : NSColor(srgbRed: lr, green: lg, blue: lb, alpha: CGFloat(lightAlpha))
        })
        #else
        return Color(hanaRGB: light, alpha: lightAlpha)
        #endif
    }
}
`;
writeFileSync(join(ROOT, 'dist', 'swiftui', 'HanaTokens.swift'), swift);

console.log(`tokens: ${base.length} base, ${THEMES.map((th) => `${themes[th].length} ${th}`).join(', ')} → css/tokens.css, dist/tokens.json, dist/compose/HanaTokens.kt, dist/swiftui/HanaTokens.swift`);
