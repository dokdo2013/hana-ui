/* Hana UI React: PageHeader */
import * as React from 'react';
import { cx } from '../internal';

export function PageHeader({
  title,
  variant = 'large',
  leading,
  actions,
  subtitle,
  className,
  style,
  ref,
}: {
  title: React.ReactNode;
  variant?: 'large' | 'small';
  /** 왼쪽 자리(뒤로 가기 버튼·링크 등 ReactNode) */
  leading?: React.ReactNode;
  /** 오른쪽 동작 자리(버튼·링크 등 ReactNode) */
  actions?: React.ReactNode;
  subtitle?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLElement>;
}) {
  if (variant === 'small')
    return (
      <header ref={ref} className={cx('h-header', className)} style={style} data-variant="small">
        <div className="h-header-side">{leading}</div>
        <div className="h-header-title">{title}</div>
        <div className="h-header-side" style={{ width: 'auto', minWidth: 'var(--size-control-md)' }}>
          {actions}
        </div>
      </header>
    );
  return (
    <header ref={ref} className={cx('h-header', className)} style={style} data-variant="large">
      <div className="h-header-top">
        {leading && <div style={{ marginRight: 'auto' }}>{leading}</div>}
        {actions}
      </div>
      <h1 className="h-text-title-1" style={{ margin: 0 }}>
        {title}
      </h1>
      {subtitle && <div className="h-text-callout h-color-secondary" style={{ marginTop: 'var(--space-2)' }}>{subtitle}</div>}
    </header>
  );
}
