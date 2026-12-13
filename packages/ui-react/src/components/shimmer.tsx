/* Hana UI React: Shimmer (글자 위를 지나는 빛) */
import * as React from 'react';
import { cx } from '../internal';

export type ShimmerProps = React.HTMLAttributes<HTMLSpanElement> & {
  ref?: React.Ref<HTMLSpanElement>;
  /** false면 빛 없이 보통 글 */
  active?: boolean;
  /** 한 번 지나가는 시간(초, 기본 2) */
  duration?: number;
};

/** 진행 중인 글자. 움직임 줄이기에서는 멈추고 흐린 글로 남는다 */
export function Shimmer({ ref, active = true, duration = 2, className, style, ...rest }: ShimmerProps) {
  return (
    <span
      ref={ref}
      className={cx('h-shimmer', className)}
      data-active={active || undefined}
      style={{ ...style, ['--h-shimmer-duration' as string]: `${duration}s` }}
      {...rest}
    />
  );
}
