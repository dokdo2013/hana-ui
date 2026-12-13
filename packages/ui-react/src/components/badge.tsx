/* Hana UI React: BadgeProps, Badge */
import * as React from 'react';
import { cx } from '../internal';

/* ── Badge ── */
export type BadgeProps = {
  /** 숫자. 없으면 점 */
  count?: number;
  /** 넘으면 `${max}+`. 99 → 99+, 999 → 999+ */
  max?: number;
  /** 숫자 없이 점만 */
  dot?: boolean;
  /** 0도 보인다(기본은 0이면 숨김) */
  showZero?: boolean;
  tone?: 'accent' | 'neutral' | 'danger';
  /** sm 16px, md 20px */
  size?: 'sm' | 'md';
  /** 감싼 대상(아이콘·아바타)의 모양. circle이면 원 가장자리에 맞춰 안쪽으로 겹친다 */
  overlap?: 'rect' | 'circle';
  /** 점이나 숫자의 접근성 이름. 없으면 숫자는 그대로 읽고 점은 장식 */
  label?: string;
  /** 주면 이 대상의 오른쪽 위에 겹쳐 그린다 */
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLSpanElement>;
};

export function Badge({
  count,
  max = 99,
  dot,
  showZero,
  tone = 'danger',
  size = 'md',
  overlap = 'rect',
  label,
  children,
  className,
  style,
  ref,
}: BadgeProps) {
  const isDot = dot || count === undefined;
  const hidden = !isDot && count === 0 && !showZero;
  const mark = hidden ? null : (
    <span
      ref={children == null ? ref : undefined}
      className={cx('h-count', children == null && className)}
      style={children == null ? style : undefined}
      data-tone={tone}
      data-size={isDot ? 'dot' : size}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={isDot && !label ? true : undefined}
    >
      {isDot ? null : count! > max ? `${max}+` : count}
    </span>
  );
  if (children == null) return mark;
  return (
    <span ref={ref} className={cx('h-badge-anchor', className)} style={style} data-overlap={overlap}>
      {children}
      {mark}
    </span>
  );
}
