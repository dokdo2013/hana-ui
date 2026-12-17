/* Hana UI React: BrandIcon (공급사·서비스 로고, 원본 Simple Icons CC0 · lobehub MIT · 회사 공식 SVG, 출처는 @dokdo2013/hana-ui icons/brand/brands.json) */
import * as React from 'react';
import { brandCategories, brandIconNames, brandIcons, type BrandIconCategory, type BrandIconData, type BrandIconName } from '@dokdo2013/hana-ui/icons/brands';
import { cx } from '../internal';
import { iconSize, type IconSize } from './icon';

export type { BrandIconName, BrandIconData, BrandIconCategory };
export { brandIconNames, brandIcons, brandCategories };

/** mono: 글자 색 한 가지. color: 공식 색(짙은 로고는 다크 테마에서 다크용으로 바뀐다). on-dark: 늘 다크용(어두운 면 위). */
export type BrandIconVariant = 'mono' | 'color' | 'on-dark';

export type BrandIconProps = Omit<React.SVGProps<SVGSVGElement>, 'name' | 'color' | 'children' | 'ref'> & {
  name: BrandIconName;
  variant?: BrandIconVariant;
  size?: IconSize;
  /** 있으면 role="img"로 읽히고, 없으면 꾸밈으로 보고 aria-hidden(옆에 이름 글자가 있을 때) */
  'aria-label'?: string;
  ref?: React.Ref<SVGSVGElement>;
};

/* ── resolveBrandIcon ── */
let index: Map<string, BrandIconName> | undefined;
const lookup = (k: string) => {
  if (!index) {
    index = new Map();
    for (const n of brandIconNames) index.set(n, n);
    for (const n of brandIconNames) for (const a of brandIcons[n].aliases) if (!index.has(a.toLowerCase())) index.set(a.toLowerCase(), n);
  }
  return index.get(k);
};

/**
 * 공급사·제작사 id(하네스·포털 provider id 포함)나 별칭으로 로고 이름을 찾는다. 못 찾으면 undefined.
 * 순서: 이름·별칭 그대로 → 끝 계정 번호를 뗀 id(commandcode2 → commandcode) → 첫 '-' 앞 조각(번호도 뗀다).
 */
export function resolveBrandIcon(id: string | null | undefined): BrandIconName | undefined {
  const k = String(id ?? '').trim().toLowerCase();
  if (!k) return undefined;
  const head = (k.split('-')[0] ?? '').replace(/[0-9]+$/, '');
  return lookup(k) ?? lookup(k.replace(/[0-9]+$/, '')) ?? (head ? lookup(head) : undefined);
}

/* ── BrandIcon ── */
export function BrandIcon({ name, variant = 'mono', size = '1em', className, style, 'aria-label': label, ref, ...rest }: BrandIconProps) {
  const data = brandIcons[name];
  const id = React.useId().replace(/[^A-Za-z0-9_-]/g, '');
  const html = React.useMemo(() => {
    if (!data) return '';
    const scope = (s: string) => s.replace(/__HID__/g, `h${id}`);
    if (variant === 'mono' || !data.color) return scope(data.mono);
    if (variant === 'on-dark') return scope(data.onDark ?? data.color);
    if (!data.onDark) return scope(data.color);
    return `<g class="h-brand-icon__light">${scope(data.color)}</g><g class="h-brand-icon__dark">${data.onDark.replace(/__HID__/g, `h${id}d`)}</g>`;
  }, [data, variant, id]);
  const s = iconSize(size);
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={data?.viewBox ?? '0 0 24 24'}
      fill="currentColor"
      focusable="false"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-name={name}
      data-variant={variant}
      className={cx('h-brand-icon', className)}
      style={{ width: s, height: s, ...style }}
      dangerouslySetInnerHTML={{ __html: html }}
      {...rest}
    />
  );
}
