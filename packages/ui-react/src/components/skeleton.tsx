/* Hana UI React: Skeleton */
import * as React from 'react';
import { cx } from '../internal';

export type SkeletonProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** rect = 사각, text = 글 줄(lines개), circle = 원 */
  variant?: 'rect' | 'text' | 'circle';
  width?: number | string;
  /** rect·circle의 높이, text의 줄 높이 */
  height?: number | string;
  /** circle 지름(width·height 대신) */
  size?: number | string;
  /** text 줄 수. 마지막 줄은 짧게 끝난다 */
  lines?: number;
  /** 비율 상자. '16/9'·'1/1'·1.5. 주면 height 대신 폭에 맞춘다 */
  aspectRatio?: number | string;
  radius?: string;
  /** false면 반짝임 없이 멈춘 자리만 */
  animate?: boolean;
  ref?: React.Ref<HTMLDivElement>;
};

/** '16/9' → '16 / 9' (CSS aspect-ratio) */
export const toAspectRatio = (r: number | string) => (typeof r === 'number' ? String(r) : r.replace(/\s*[/:]\s*/, ' / '));

export function Skeleton({
  variant = 'rect',
  width,
  height,
  size,
  lines = 3,
  aspectRatio,
  radius,
  animate = true,
  className,
  style,
  ref,
  ...rest
}: SkeletonProps) {
  if (variant === 'text') {
    const n = Math.max(1, Math.floor(lines));
    return (
      <div ref={ref} className={cx('h-skeleton-lines', className)} style={{ width, ...style }} aria-hidden {...rest}>
        {Array.from({ length: n }, (_, i) => (
          <div
            key={i}
            className="h-skeleton"
            data-variant="text"
            data-animate={animate || undefined}
            style={{ height, width: n > 1 && i === n - 1 ? '60%' : undefined, borderRadius: radius }}
          />
        ))}
      </div>
    );
  }
  const d = variant === 'circle' ? (size ?? height ?? width ?? 32) : undefined;
  return (
    <div
      ref={ref}
      className={cx('h-skeleton', className)}
      data-variant={variant}
      data-animate={animate || undefined}
      aria-hidden
      style={{
        width: d ?? width,
        height: d ?? (aspectRatio != null ? undefined : (height ?? 14)),
        aspectRatio: d == null && aspectRatio != null ? toAspectRatio(aspectRatio) : undefined,
        borderRadius: radius,
        ...style,
      }}
      {...rest}
    />
  );
}
