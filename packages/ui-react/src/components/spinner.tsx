/* Hana UI React: SpinnerProps, Spinner */
import * as React from 'react';
import { cx } from '../internal';

/* ── Spinner ── */
export type SpinnerProps = {
  /** 12 / 16 / 20 / 28px */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** 주면 role="status"와 접근성 이름을 붙인다. 없으면 장식(aria-hidden) */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<SVGSVGElement>;
};

export function Spinner({ size = 'md', label, className, style, ref }: SpinnerProps) {
  return (
    <svg
      ref={ref}
      className={cx('h-spinner', className)}
      style={style}
      data-size={size}
      viewBox="0 0 24 24"
      fill="none"
      role={label ? 'status' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
