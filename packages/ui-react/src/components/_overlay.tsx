/* Hana UI React: 떠 있는 부품(Dialog·BottomSheet·Drawer·Menu·Popover·Lightbox)끼리 쓰는 도우미. export에서 빠진다. */
import * as React from 'react';
import { cx } from '../internal';
import { Icon } from './icon';

/** 오른쪽 위 닫기 버튼(아이콘만). 접근성 이름은 label. */
export const OverlayCloseButton = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { label?: string }>(
  function OverlayCloseButton({ label = 'Close', className, ...rest }, ref) {
    return (
      <button ref={ref} type="button" aria-label={label} className={cx('h-overlay-close', className)} {...rest}>
        <Icon name="close" weight="bold" size="sm" />
      </button>
    );
  },
);

/** CSS 미디어 쿼리가 맞는지. 서버 렌더에서는 false. */
export function useMediaQuery(query: string) {
  const get = () => (typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(query).matches : false);
  const [matches, setMatches] = React.useState(get);
  React.useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mql = window.matchMedia(query);
    const on = () => setMatches(mql.matches);
    on();
    mql.addEventListener('change', on);
    return () => mql.removeEventListener('change', on);
  }, [query]);
  return matches;
}

/**
 * 화면 키보드가 가린 높이(px)와 보이는 높이(px). visualViewport로 잰다.
 * active일 때만 듣는다. 키보드가 없으면 inset 0.
 */
export function useKeyboardInset(active: boolean) {
  const [state, setState] = React.useState<{ inset: number; height: number | null }>({ inset: 0, height: null });
  React.useEffect(() => {
    const vv = typeof window !== 'undefined' ? window.visualViewport : undefined;
    if (!active || !vv) {
      setState({ inset: 0, height: null });
      return;
    }
    const update = () => {
      const inset = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
      setState((s) => (s.inset === inset && s.height === Math.round(vv.height) ? s : { inset, height: Math.round(vv.height) }));
    };
    update();
    vv.addEventListener('resize', update);
    vv.addEventListener('scroll', update);
    return () => {
      vv.removeEventListener('resize', update);
      vv.removeEventListener('scroll', update);
    };
  }, [active]);
  return state;
}

/** 길이 prop(숫자는 px)을 CSS 값으로 */
export const toLength = (v: number | string | undefined) => (typeof v === 'number' ? `${v}px` : v);

/** 가장 가까운 떠 있는 부품 Root가 지금 열려 있는지. Content가 닫히는 동안 마지막 내용을 쥐는 데 쓴다 */
export const OverlayOpenContext = React.createContext(true);

/**
 * 닫히는 동안 마지막 내용을 쥔다.
 * 열려 있으면 value를 그대로 돌려주고 기억한다. 닫히는 동안(open=false)은 열려 있을 때의 마지막 value를 돌려준다.
 * 선택 항목을 null로 지우며 닫아도 닫힘 애니메이션 동안 빈 값·null이 그려지지 않는다.
 */
export function useRetained<T>(open: boolean, value: T): T {
  const ref = React.useRef(value);
  if (open) ref.current = value;
  return open ? value : ref.current;
}

/**
 * Base UI Root의 열림을 밖으로 바꾸지 않고(제어형·비제어형 그대로) 지금 열림을 따라 읽는다.
 * 돌려준 onOpenChange를 Root에 넘긴다. details.cancel()로 막힌 변화는 따르지 않는다.
 */
export function useTrackedOpen<D extends { isCanceled?: boolean }>(
  open: boolean | undefined,
  defaultOpen: boolean | undefined,
  onOpenChange: ((open: boolean, details: D) => void) | undefined,
) {
  const [inner, setInner] = React.useState(open ?? defaultOpen ?? false);
  const handle = React.useCallback(
    (next: boolean, details: D) => {
      onOpenChange?.(next, details);
      if (!details?.isCanceled) setInner(next);
    },
    [onOpenChange],
  );
  return [open ?? inner, handle] as const;
}
