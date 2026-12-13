/* Hana UI React: PullToRefresh */
import * as React from 'react';
import { cx, mergeRefs } from '../internal';
import { Spinner } from './spinner';

export type PullToRefreshProps = React.HTMLAttributes<HTMLDivElement> & {
  /** 기준을 넘겨 놓으면 부른다. Promise를 돌려주면 끝날 때까지 돈다 */
  onRefresh: () => void | Promise<unknown>;
  /** 밖에서 쥐는 새로 고침 상태. 없으면 onRefresh의 Promise로 판단 */
  refreshing?: boolean;
  /** 놓았을 때 새로 고칠 당김 거리(px) */
  threshold?: number;
  /** 당겨지는 최대 거리(px). 갈수록 무거워진다 */
  maxPull?: number;
  disabled?: boolean;
  labels?: { refreshing?: string };
  ref?: React.Ref<HTMLDivElement>;
};

type Phase = 'idle' | 'pulling' | 'armed' | 'refreshing';

/** 고무줄 저항: 당긴 만큼 덜 따라오고 maxPull에 가까워진다 */
const resist = (dy: number, max: number) => max * (1 - Math.exp(-dy / (max * 1.6)));

function scrolledFromTop(target: EventTarget | null, root: HTMLElement) {
  let el = target instanceof Element ? target : null;
  while (el && el !== root.parentElement) {
    if (el instanceof HTMLElement && el.scrollTop > 0) return true;
    el = el.parentElement;
  }
  for (let p = root.parentElement; p; p = p.parentElement) {
    if (p.scrollTop > 0) return true;
  }
  return (document.scrollingElement?.scrollTop ?? 0) > 0;
}

export function PullToRefresh({
  onRefresh,
  refreshing,
  threshold = 64,
  maxPull = 128,
  disabled = false,
  labels,
  className,
  style,
  children,
  ref,
  ...rest
}: PullToRefreshProps) {
  const root = React.useRef<HTMLDivElement>(null);
  const [inner, setInner] = React.useState(false);
  const isRefreshing = refreshing ?? inner;
  const [phase, setPhase] = React.useState<Phase>('idle');
  const shown: Phase = isRefreshing ? 'refreshing' : phase === 'refreshing' ? 'idle' : phase;

  const live = React.useRef({ onRefresh, threshold, maxPull, disabled, isRefreshing });
  live.current = { onRefresh, threshold, maxPull, disabled, isRefreshing };

  const setPull = React.useCallback((px: number, dragging: boolean) => {
    const el = root.current;
    if (!el) return;
    el.style.setProperty('--h-ptr-pull', `${px}px`);
    el.style.setProperty('--h-ptr-progress', String(Math.min(1, px / live.current.threshold)));
    if (dragging) el.setAttribute('data-dragging', '');
    else el.removeAttribute('data-dragging');
  }, []);

  React.useEffect(() => {
    setPull(isRefreshing ? threshold : 0, false);
  }, [isRefreshing, threshold, setPull]);

  React.useEffect(() => {
    const el = root.current;
    if (!el) return;
    let start: { x: number; y: number } | null = null;
    let pulling = false;
    let pull = 0;

    const onStart = (e: TouchEvent) => {
      const c = live.current;
      if (c.disabled || c.isRefreshing || e.touches.length !== 1 || scrolledFromTop(e.target, el)) {
        start = null;
        return;
      }
      start = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      pulling = false;
      pull = 0;
    };
    const onMove = (e: TouchEvent) => {
      if (!start) return;
      const dx = e.touches[0].clientX - start.x;
      const dy = e.touches[0].clientY - start.y;
      if (!pulling) {
        // 맨 위에서 아래로 끌기 시작하면 첫 움직임부터 막는다. 첫 touchmove를 놓치면 브라우저가 스크롤을 쥐어
        // 다음 움직임은 막을 수 없고(cancelable=false), Android Chrome은 자기 당겨서 새로 고침(페이지 다시 읽기)을 띄운다.
        if (dy > 0 && dy >= Math.abs(dx) && e.cancelable) e.preventDefault();
        if (Math.abs(dy) < 6 && Math.abs(dx) < 6) return;
        if (dy <= 0 || Math.abs(dx) > dy) {
          start = null;
          return;
        }
        pulling = true;
        setPhase('pulling');
      }
      if (e.cancelable) e.preventDefault();
      pull = resist(Math.max(0, dy), live.current.maxPull);
      setPull(pull, true);
      setPhase(pull >= live.current.threshold ? 'armed' : 'pulling');
    };
    const onEnd = () => {
      if (!start || !pulling) {
        start = null;
        return;
      }
      start = null;
      pulling = false;
      const c = live.current;
      if (pull < c.threshold) {
        setPull(0, false);
        setPhase('idle');
        return;
      }
      setPull(c.threshold, false);
      setPhase('refreshing');
      const result = c.onRefresh();
      if (result && typeof (result as Promise<unknown>).then === 'function') {
        setInner(true);
        Promise.resolve(result)
          .catch(() => undefined)
          .finally(() => {
            setInner(false);
            setPhase('idle');
          });
      } else {
        setPhase('idle');
      }
    };

    el.addEventListener('touchstart', onStart, { passive: true });
    el.addEventListener('touchmove', onMove, { passive: false });
    // 시스템이 터치를 가져가면(전화·제스처) 새로 고치지 않고 제자리로 돌린다
    const onCancel = () => {
      if (start && pulling) {
        setPull(0, false);
        setPhase('idle');
      }
      start = null;
      pulling = false;
      pull = 0;
    };
    el.addEventListener('touchend', onEnd);
    el.addEventListener('touchcancel', onCancel);
    return () => {
      el.removeEventListener('touchstart', onStart);
      el.removeEventListener('touchmove', onMove);
      el.removeEventListener('touchend', onEnd);
      el.removeEventListener('touchcancel', onCancel);
    };
  }, [setPull]);

  React.useEffect(() => {
    if (!isRefreshing && phase !== 'pulling' && phase !== 'armed') setPull(0, false);
  }, [isRefreshing, phase, setPull]);

  return (
    <div
      ref={mergeRefs(root, ref)}
      className={cx('h-ptr', className)}
      data-state={shown}
      aria-busy={isRefreshing || undefined}
      style={{ '--h-ptr-size': '36px', ...style } as React.CSSProperties}
      {...rest}
    >
      <div className="h-ptr-indicator" aria-hidden>
        {shown === 'refreshing' ? (
          <Spinner size="sm" />
        ) : (
          <svg className="h-ptr-arc" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="8" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.5" />
            <circle className="h-ptr-arc-ind" cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" pathLength={100} />
          </svg>
        )}
      </div>
      <span className="h-ptr-status" role="status">
        {shown === 'refreshing' ? (labels?.refreshing ?? 'Refreshing') : ''}
      </span>
      <div className="h-ptr-content">{children}</div>
    </div>
  );
}
