/* Hana UI React: StatusDotState, StatusDotProps, StatusDot */
import * as React from 'react';
import { cx, type Tone } from '../internal';

/* ── StatusDot ── */
/** 에이전트·작업 상태. running·waiting은 도는 고리, 나머지는 점 */
export type StatusDotState = 'running' | 'waiting' | 'done' | 'failed' | 'stopped';

export type StatusDotProps = {
  /** 작업 상태. 주면 tone보다 앞선다(running 파랑, waiting 노랑, done 초록, failed 빨강, stopped 회색) */
  state?: StatusDotState;
  /** 일반 상태 색(state가 없을 때) */
  tone?: Tone;
  /** 지름 6 / 8 / 10px. 기본은 점 8, 고리 10 */
  size?: 6 | 8 | 10;
  /** 숨쉬는 점(움직임 줄이기에서는 멈춘다) */
  pulse?: boolean;
  /** 단독으로 쓸 때 접근성 이름. 옆에 글자가 있으면 비운다(장식) */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLSpanElement>;
};

const STATE_TONE: Record<StatusDotState, Tone> = {
  running: 'info',
  waiting: 'warning',
  done: 'success',
  failed: 'danger',
  stopped: 'neutral',
};

export function StatusDot({ state, tone = 'neutral', size, pulse, label, className, style, ref }: StatusDotProps) {
  const ring = state === 'running' || state === 'waiting';
  return (
    <span
      ref={ref}
      className={cx('h-dot', className)}
      style={style}
      data-state={state}
      data-tone={state ? STATE_TONE[state] : tone}
      data-shape={ring ? 'ring' : 'dot'}
      data-size={size ?? (ring ? 10 : 8)}
      data-pulse={(pulse && !ring) || undefined}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
