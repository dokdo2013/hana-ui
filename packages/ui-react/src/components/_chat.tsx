/* Hana UI React: 채팅 부품끼리 쓰는 도우미(export 안 됨). 규칙은 ../../CONVENTIONS.md */
import * as React from 'react';
import { cx } from '../internal';
import { Icon, type IconProps } from './icon';

/** 채팅 부품 안의 Hana 아이콘. 크기는 놓인 자리의 CSS가 정하고, 자리 규칙이 없으면 1em. */
export function ChatIcon({ className, style, ...rest }: Omit<IconProps, 'size'>) {
  return <Icon {...rest} className={cx('h-chat-ico', className)} style={{ ...style, width: undefined, height: undefined }} />;
}

/** 채팅 부품 안의 작은 아이콘 버튼(복사·빼기·펼치기). label은 접근성 이름과 title로 쓴다. */
export const ChatIconButton = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string; size?: 'xs' | 'sm' | 'md'; pressed?: boolean }
>(function ChatIconButton({ label, size = 'sm', pressed, className, children, type = 'button', ...rest }, ref) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx('h-chat-iconbtn', className)}
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      data-size={size}
      data-pressed={pressed || undefined}
      {...rest}
    >
      {children}
    </button>
  );
});

/** 글자 버튼(알약). tone primary는 채움, neutral·danger는 테두리. */
export const ChatPillButton = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & { tone?: 'primary' | 'neutral' | 'danger'; busy?: boolean; size?: 'sm' | 'md' }
>(function ChatPillButton({ tone = 'neutral', busy, size = 'sm', className, children, type = 'button', disabled, ...rest }, ref) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx('h-chat-pill', className)}
      data-tone={tone}
      data-size={size}
      data-busy={busy || undefined}
      aria-busy={busy || undefined}
      disabled={disabled || busy}
      {...rest}
    >
      {children}
    </button>
  );
});

export { useCopy } from './clipboard';

/** 바이트를 사람이 읽는 크기로 */
export function formatBytes(n: number) {
  if (!Number.isFinite(n) || n < 0) return '';
  if (n < 1024) return `${n}B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let v = n / 1024;
  let i = 0;
  while (v >= 1024 && i < units.length - 1) {
    v /= 1024;
    i++;
  }
  return `${v >= 100 ? Math.round(v) : Math.round(v * 10) / 10}${units[i]}`;
}

/** 걸린 시간(ms): '42s', '1m 12s', '1h 3m' */
export function formatDuration(ms: number) {
  const s = Math.max(0, Math.round(ms / 1000));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return s % 60 ? `${m}m ${s % 60}s` : `${m}m`;
  const h = Math.floor(m / 60);
  return m % 60 ? `${h}h ${m % 60}m` : `${h}h`;
}

/** 경과 시계: '0:42', '12:03', '1:02:03' */
export function formatClock(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`;
}

/** active일 때 1초마다 다시 그려 지금 시각(ms)을 준다 */
export function useNow(active: boolean, every = 1000) {
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    if (!active) return;
    setNow(Date.now());
    const t = window.setInterval(() => setNow(Date.now()), every);
    return () => window.clearInterval(t);
  }, [active, every]);
  return now;
}

/** 움직임 줄이기 설정 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return;
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}
