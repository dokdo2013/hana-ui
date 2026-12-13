/* Hana UI React: shared internals (부품끼리 쓰는 도우미). 규칙은 ../CONVENTIONS.md */
import * as React from 'react';

export const cx = (...a: Array<string | false | null | undefined>) => a.filter(Boolean).join(' ');

/* Portal container override (used by docs previews rendered in a scoped theme) */
export const PortalContext = React.createContext<React.RefObject<HTMLElement | null> | undefined>(undefined);
export const usePortal = () => React.useContext(PortalContext);

export type FieldShell = { label?: string; description?: string; error?: string };

/** 상태 색. violet은 비공개·등급·기록처럼 상태가 아닌 분류 표시에만 쓴다(Tag 가이드 참고). */
export type Tone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'violet';

/**
 * 제어형·비제어형을 함께 받는 상태(CONVENTIONS 1).
 * value가 undefined가 아니면 제어형, 아니면 defaultValue로 시작해 안에서 쥔다. onChange는 두 경우 모두 부른다.
 */
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: {
  value?: T;
  defaultValue: T;
  onChange?: (next: T) => void;
}): [T, (next: T | ((prev: T) => T)) => void] {
  const [inner, setInner] = React.useState<T>(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? (value as T) : inner;
  const ref = React.useRef(current);
  ref.current = current;
  const set = React.useCallback(
    (next: T | ((prev: T) => T)) => {
      const v = typeof next === 'function' ? (next as (p: T) => T)(ref.current) : next;
      if (Object.is(v, ref.current)) return;
      if (!controlled) setInner(v);
      onChange?.(v);
    },
    [controlled, onChange],
  );
  return [current, set];
}

/**
 * 길게 누르기와 우클릭을 한 이름으로(CONVENTIONS 5).
 * 손가락·마우스로 ms(기본 500) 누르면 부르고, slop(기본 10px) 넘게 움직이면 취소한다. contextmenu에서도 부른다.
 * 반환값을 대상 요소에 펼쳐 넣는다: <div {...useLongPress(onLongPress)} />
 */
export function useLongPress(
  onLongPress: ((e: React.PointerEvent | React.MouseEvent) => void) | undefined,
  { ms = 500, slop = 10 }: { ms?: number; slop?: number } = {},
) {
  const timer = React.useRef<number | undefined>(undefined);
  const start = React.useRef<{ x: number; y: number } | null>(null);
  const fired = React.useRef(false);
  const clear = () => {
    if (timer.current !== undefined) window.clearTimeout(timer.current);
    timer.current = undefined;
    start.current = null;
  };
  React.useEffect(() => clear, []);
  if (!onLongPress) return {};
  return {
    onPointerDown(e: React.PointerEvent) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      fired.current = false;
      start.current = { x: e.clientX, y: e.clientY };
      e.persist?.();
      timer.current = window.setTimeout(() => {
        fired.current = true;
        onLongPress(e);
      }, ms);
    },
    onPointerMove(e: React.PointerEvent) {
      if (start.current && Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) > slop) clear();
    },
    onPointerUp: clear,
    onPointerCancel: clear,
    onPointerLeave: clear,
    onContextMenu(e: React.MouseEvent) {
      e.preventDefault();
      if (fired.current) return;
      clear();
      onLongPress(e);
    },
    /** 길게 누른 뒤 따라오는 click은 삼킨다 */
    onClickCapture(e: React.MouseEvent) {
      if (fired.current) {
        e.preventDefault();
        e.stopPropagation();
        fired.current = false;
      }
    },
  };
}

/** 여러 ref를 하나로 */
export function mergeRefs<T>(...refs: Array<React.Ref<T> | undefined>): React.RefCallback<T> {
  return (node) => {
    for (const r of refs) {
      if (typeof r === 'function') r(node);
      else if (r) (r as React.MutableRefObject<T | null>).current = node;
    }
  };
}
