/* Hana UI React: StatGroup. Stat 여러 개를 열로 나란히 */
import * as React from 'react';
import { cx } from '../internal';

export function StatGroup({
  columns = 2,
  divided,
  className,
  style,
  ref,
  children,
}: {
  /** 열 수. auto면 칸 폭(140px)에 맞춰 늘고 준다 */
  columns?: number | 'auto';
  /** 칸 사이 세로선 */
  divided?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
  children: React.ReactNode;
}) {
  return (
    <div
      ref={ref}
      className={cx('h-stat-group', className)}
      data-divided={divided || undefined}
      data-columns={columns === 'auto' ? 'auto' : undefined}
      style={{ ...(columns !== 'auto' ? ({ '--h-stat-columns': columns } as React.CSSProperties) : null), ...style }}
    >
      {children}
    </div>
  );
}
