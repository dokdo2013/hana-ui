/* Hana UI React: PageHeader
 * Web PageHeader is a content-area header (often inside AppShell, which already renders AppShell.Bar).
 * In the default large variant, title (h1) and actions ALWAYS share the same horizontal row.
 * Never stack actions in an iOS-style top toolbar row above the title: collapsing iOS/Android
 * large navigation bars belong to Tier 2 mobile-only HLargeHeader when no outer header exists.
 */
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
  /** 왼쪽 자리(small) 또는 제목 바로 위 콤팩트 브레드크럼·뒤로 가기 행(large, 값이 있을 때만 렌더) */
  leading?: React.ReactNode;
  /** 오른쪽 동작 자리(버튼·링크 등 ReactNode). large에서도 제목과 같은 가로 행에 둔다. */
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
      {leading && <div className="h-header-leading">{leading}</div>}
      <div className="h-header-row">
        <h1 className="h-text-title-1 h-header-title-large">{title}</h1>
        {actions && <div className="h-header-actions">{actions}</div>}
      </div>
      {subtitle && <div className="h-header-subtitle h-text-callout h-color-secondary">{subtitle}</div>}
    </header>
  );
}
