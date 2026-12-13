/* Hana UI React: Icon (Hana 아이콘 세트, 원본 Phosphor MIT) */
import * as React from 'react';
import { iconAliases, iconNames, iconPaths, type IconName, type IconWeight } from '@dokdo2013/hana-ui/icons';
import { cx } from '../internal';

export type { IconName, IconWeight };
export { iconNames, iconAliases };

/** sm·md·lg는 --size-icon-sm/md/lg(16·20·24px). 수는 px, 글자는 CSS 길이. 기본 1em(글자 크기를 따른다). */
export type IconSize = 'sm' | 'md' | 'lg' | number | (string & {});

export const iconSize = (size: IconSize): string =>
  size === 'sm' || size === 'md' || size === 'lg' ? `var(--size-icon-${size})` : typeof size === 'number' ? `${size}px` : size;

export type IconProps = Omit<React.SVGProps<SVGSVGElement>, 'name' | 'color' | 'children' | 'ref'> & {
  /** 아이콘 이름(kebab-case) */
  name: IconName;
  size?: IconSize;
  /** regular(기본), bold, fill(선택된 상태) */
  weight?: IconWeight;
  /** CSS 색. 기본은 글자 색(currentColor). semantic 토큰을 쓴다: 'var(--color-danger)' */
  color?: string;
  /** 있으면 role="img"로 읽히고, 없으면 꾸밈으로 보고 aria-hidden */
  'aria-label'?: string;
  ref?: React.Ref<SVGSVGElement>;
};

/* ── Icon ── */
export function Icon({ name, size = '1em', weight = 'regular', color, className, style, 'aria-label': label, ref, ...rest }: IconProps) {
  const d = iconPaths[name]?.[weight];
  const s = iconSize(size);
  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="currentColor"
      focusable="false"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-name={name}
      data-weight={weight}
      className={cx('h-icon', className)}
      style={{ width: s, height: s, color, ...style }}
      {...rest}
    >
      {d ? <path d={d} /> : null}
    </svg>
  );
}
