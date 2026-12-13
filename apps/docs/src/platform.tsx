/* Global platform selector for Hana UI docs (Web / Android Compose / Apple SwiftUI).
 * Order of truth: ?platform= in URL, then localStorage, then 'web'. */
import * as React from 'react';
import type { Localized } from './i18n';

export type Platform = 'web' | 'compose' | 'swiftui';

export const PLATFORMS: { value: Platform; label: string; full: Localized }[] = [
  { value: 'web', label: 'Web', full: { en: 'Web (React)', ko: 'Web (React)' } },
  { value: 'compose', label: 'Compose', full: { en: 'Android (Compose)', ko: 'Android (Compose)' } },
  { value: 'swiftui', label: 'SwiftUI', full: { en: 'iOS · macOS (SwiftUI)', ko: 'iOS · macOS (SwiftUI)' } },
];

const KEY = 'hana-docs-platform';

function initial(): Platform {
  try {
    const q = new URLSearchParams(location.search).get('platform');
    if (q === 'web' || q === 'compose' || q === 'swiftui') return q;
    const saved = localStorage.getItem(KEY);
    if (saved === 'web' || saved === 'compose' || saved === 'swiftui') return saved;
  } catch {
    /* storage blocked */
  }
  return 'web';
}

let current: Platform = initial();
const listeners = new Set<() => void>();

function persist(p: Platform) {
  try {
    if (p === 'web') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, p);
  } catch {
    /* storage blocked */
  }
  const url = new URL(location.href);
  if (p === 'web') url.searchParams.delete('platform');
  else url.searchParams.set('platform', p);
  if (url.href !== location.href) history.replaceState(history.state, '', url.href);
}
persist(current);

export function getPlatform(): Platform {
  return current;
}

export function setPlatform(p: Platform) {
  if (p === current) return;
  current = p;
  persist(p);
  listeners.forEach((f) => f());
}

const subscribe = (f: () => void) => (listeners.add(f), () => void listeners.delete(f));

export function usePlatform(): [Platform, (p: Platform) => void] {
  const p = React.useSyncExternalStore(subscribe, getPlatform, getPlatform);
  return [p, setPlatform];
}

const camel = (s: string) => s.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());

/** Converts a CSS custom property token name (e.g. '--color-text-primary') into Compose or SwiftUI token path. */
export function formatToken(cssVar: string, platform: Platform): string {
  if (platform === 'web') return cssVar;
  const raw = cssVar.trim();
  if (!raw.startsWith('--')) return raw;

  // Handle grouped shorthand like --size-control-sm/md/lg or --radius-xs/sm/md/lg/full
  if (raw.includes('/')) {
    const firstSlash = raw.indexOf('/');
    const prefix = raw.slice(0, firstSlash);
    const tail = raw.slice(firstSlash);
    const mapped = formatSingleToken(prefix, platform);
    return `${mapped}${tail}`;
  }
  return formatSingleToken(raw, platform);
}

function formatSingleToken(cssVar: string, platform: Platform): string {
  const name = cssVar.slice(2);
  const swift = platform === 'swiftui';
  const themeObj = swift ? 'theme' : 'HanaTheme';

  if (name.startsWith('color-')) {
    return `${themeObj}.color.${camel(name.slice(6))}`;
  }
  if (name.startsWith('shadow-')) {
    return `${themeObj}.shadow.${camel(name.slice(7))}`;
  }
  if (name.startsWith('space-')) {
    const rest = name.slice(6);
    const prop = rest === 'unit' ? 'unit' : `s${rest}`;
    return `HanaTheme.space.${prop}`;
  }
  if (name.startsWith('radius-')) {
    const rest = name.slice(7);
    if (rest === 'scale') return swift ? 'HanaThemeProvider(radiusScale:)' : 'HanaTheme(radiusScale =)';
    const prop = rest === '2xl' ? 'xxl' : camel(rest);
    return `HanaTheme.radius.${prop}`;
  }
  if (name.startsWith('border-width-')) {
    return `HanaTheme.border.${camel(name.slice(13))}`;
  }
  if (name === 'focus-ring-width') {
    return 'HanaTheme.border.focusRing';
  }
  if (name.startsWith('size-')) {
    return `HanaTheme.size.${camel(name.slice(5))}`;
  }
  if (name.startsWith('duration-')) {
    const rest = camel(name.slice(9));
    return swift ? `HanaTheme.motion.${rest}` : `HanaTheme.motion.${rest}Ms`;
  }
  if (name.startsWith('easing-')) {
    const rest = camel(name.slice(7));
    const pascal = rest.charAt(0).toUpperCase() + rest.slice(1);
    return `HanaTheme.motion.easing${pascal}`;
  }
  if (name === 'scale-pressed') {
    return 'HanaTheme.motion.scalePressed';
  }
  if (name.startsWith('z-index-')) {
    return `HanaTheme.zIndex.${camel(name.slice(8))}`;
  }
  if (name.startsWith('breakpoint-')) {
    return `HanaTheme.layout.${camel(name.slice(11))}`;
  }
  if (name.startsWith('container-')) {
    const rest = camel(name.slice(10));
    const pascal = rest.charAt(0).toUpperCase() + rest.slice(1);
    return `HanaTheme.layout.container${pascal}`;
  }
  if (name.startsWith('text-')) {
    const clean = name.slice(5).replace(/-(size|lh|ls|weight|\*)$/, '');
    return `HanaTheme.typography.${camel(clean)}`;
  }
  if (name === 'font-sans') {
    return swift ? 'HanaFonts.geistFamily + Pretendard' : 'HanaFonts.sans';
  }
  if (name === 'font-mono') {
    return swift ? 'HanaFonts.geistMonoFamily' : 'HanaFonts.mono';
  }
  return cssVar;
}

export function iconCodeSnippet(name: string, weight: string, size: string, platform: Platform): string {
  const toCamel = (s: string) => s.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());
  const toPascal = (s: string) => toCamel(s).replace(/^./, (c) => c.toUpperCase());
  const sizeToken = size === '16' ? 'sm' : size === '20' ? 'md' : 'lg';
  if (platform === 'web') {
    const w = weight === 'regular' ? '' : ` weight="${weight}"`;
    return `<Icon name="${name}" size="${sizeToken}"${w} />`;
  }
  if (platform === 'compose') {
    const w = weight === 'regular' ? '' : `, weight = HIconWeight.${toPascal(weight)}`;
    return `HIcon(HIconName.${toPascal(name)}, size = HIconSize.${toPascal(sizeToken)}${w})`;
  }
  const swName = name === 'repeat' ? '`repeat`' : toCamel(name);
  const w = weight === 'regular' ? '' : `, weight: .${weight}`;
  return `HIcon(.${swName}, size: .${sizeToken}${w})`;
}

export function brandCodeSnippet(name: string, variant: 'mono' | 'color', platform: Platform): string {
  const toCamel = (s: string) => s.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());
  const toPascal = (s: string) => toCamel(s).replace(/^./, (c) => c.toUpperCase());
  if (platform === 'web') {
    return `<BrandIcon name="${name}" variant="${variant}" />`;
  }
  if (platform === 'compose') {
    const id = name === '1password' ? 'OnePassword' : toPascal(name);
    const col = variant === 'mono' ? ', color = false' : '';
    return `HBrandIcon(HBrandIconName.${id}${col})`;
  }
  const id = name === '1password' ? 'onePassword' : toCamel(name);
  const col = variant === 'mono' ? ', color: false' : '';
  return `HBrandIcon(.${id}${col})`;
}
