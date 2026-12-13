/* Hana UI React: TypingIndicator (점 세 개) */
import * as React from 'react';
import { cx } from '../internal';

export type TypingIndicatorProps = React.HTMLAttributes<HTMLSpanElement> & {
  ref?: React.Ref<HTMLSpanElement>;
  /** 화면 읽기 이름(기본 '입력 중') */
  label?: string;
  /** plain은 점만, bubble은 말풍선 안 */
  variant?: 'plain' | 'bubble';
  size?: 'sm' | 'md';
};

/** 상대가 답을 쓰는 중. 움직임 줄이기에서는 점이 멈춘다 */
export function TypingIndicator({ ref, label = 'Typing', variant = 'plain', size = 'md', className, ...rest }: TypingIndicatorProps) {
  return (
    <span ref={ref} className={cx('h-typing', className)} data-variant={variant} data-size={size} role="status" aria-label={label} {...rest}>
      <span className="h-typing-dot" />
      <span className="h-typing-dot" />
      <span className="h-typing-dot" />
    </span>
  );
}
