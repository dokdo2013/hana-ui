/* Hana UI React: WorkingLine (작업 중 한 줄) */
import * as React from 'react';
import { cx } from '../internal';
import { Shimmer } from './shimmer';
import { formatClock, useNow } from './_chat';

export type WorkingLineProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> & {
  ref?: React.Ref<HTMLDivElement>;
  /** 하는 일(기본 '작업 중') */
  children?: React.ReactNode;
  /** 시작 시각(ms). 주면 경과 시간을 1초마다 센다 */
  startedAt?: number;
  /** 경과 시간을 직접 줄 때(ms) */
  elapsed?: number;
  /** 앞 자리(아이콘 등) */
  leading?: React.ReactNode;
  /** 오른쪽 자리(중지 버튼 등) */
  trailing?: React.ReactNode;
  /** false면 빛 없이 */
  active?: boolean;
};

/** 에이전트가 일하는 중임을 알리는 한 줄. 빛 흐르는 글과 경과 시간 */
export function WorkingLine({ ref, children = 'Working', startedAt, elapsed, leading, trailing, active = true, className, ...rest }: WorkingLineProps) {
  const now = useNow(active && startedAt != null && elapsed == null);
  const ms = elapsed ?? (startedAt != null ? now - startedAt : undefined);
  return (
    <div ref={ref} className={cx('h-working', className)} role="status" aria-live="polite" {...rest}>
      {leading != null && <span className="h-working-leading">{leading}</span>}
      <Shimmer className="h-working-label" active={active}>
        {children}
      </Shimmer>
      {ms != null && (
        <span className="h-working-time" aria-hidden>
          {formatClock(ms)}
        </span>
      )}
      {trailing != null && <span className="h-working-trailing">{trailing}</span>}
    </div>
  );
}
