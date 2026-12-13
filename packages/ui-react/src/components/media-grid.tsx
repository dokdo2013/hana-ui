/* Hana UI React: MediaGrid */
import * as React from 'react';
import { cx } from '../internal';
import { MediaCardSkeleton } from './media-card';

const len = (v: number | string) => (typeof v === 'number' ? `${v}px` : v);
const GAP = { sm: 'var(--space-4)', md: 'var(--space-6)', lg: 'var(--space-8)' } as const;
const ROW_GAP = { sm: 'var(--space-6)', md: 'var(--space-8)', lg: 'var(--space-9)' } as const;

export type MediaGridProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 칸의 가장 작은 폭. 폭에 맞춰 열 수가 늘고 준다 */
  minItemWidth?: number | string;
  /** 열 수 상한 */
  maxColumns?: number;
  /** 칸 사이 간격. 행 간격은 따로 rowGap */
  gap?: 'sm' | 'md' | 'lg' | number | string;
  rowGap?: 'sm' | 'md' | 'lg' | number | string;
  /** 불러오는 중이면 내용 뒤에 자리 표시 칸을 붙인다 */
  loading?: boolean;
  /** 자리 표시 칸 수 */
  skeletonCount?: number;
  /** 자리 표시 칸 모양. 기본은 MediaCardSkeleton */
  renderSkeleton?: (index: number) => React.ReactNode;
  ref?: React.Ref<HTMLDivElement>;
};

export function MediaGrid({
  minItemWidth = 240,
  maxColumns,
  gap = 'md',
  rowGap,
  loading = false,
  skeletonCount = 8,
  renderSkeleton,
  className,
  style,
  children,
  ref,
  ...rest
}: MediaGridProps) {
  const col = typeof gap === 'string' && gap in GAP ? GAP[gap as keyof typeof GAP] : len(gap);
  const rg = rowGap ?? (typeof gap === 'string' && gap in ROW_GAP ? ROW_GAP[gap as keyof typeof ROW_GAP] : col);
  const row = typeof rg === 'string' && rg in ROW_GAP ? ROW_GAP[rg as keyof typeof ROW_GAP] : len(rg);
  return (
    <div
      ref={ref}
      className={cx('h-mgrid', className)}
      aria-busy={loading || undefined}
      data-loading={loading || undefined}
      style={
        {
          '--h-mgrid-min': len(minItemWidth),
          '--h-mgrid-gap': col,
          '--h-mgrid-row-gap': row,
          '--h-mgrid-max': maxColumns,
          ...style,
        } as React.CSSProperties
      }
      data-max-columns={maxColumns ? '' : undefined}
      {...rest}
    >
      {children}
      {loading &&
        Array.from({ length: Math.max(0, skeletonCount) }, (_, i) => (
          <React.Fragment key={`h-mgrid-skeleton-${i}`}>{renderSkeleton ? renderSkeleton(i) : <MediaCardSkeleton />}</React.Fragment>
        ))}
    </div>
  );
}
