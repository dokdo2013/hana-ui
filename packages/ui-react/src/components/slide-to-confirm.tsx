/* Hana UI React: SlideToConfirm */
import * as React from 'react';
import { ArrowRight, Check } from '@phosphor-icons/react';

/* ── Slide to Confirm ── */
export function SlideToConfirm({ label, doneLabel, onConfirm }: { label: string; doneLabel?: string; onConfirm?: () => void }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [x, setX] = React.useState(0);
  const [drag, setDrag] = React.useState<null | { start: number; max: number }>(null);
  const [done, setDone] = React.useState(false);
  const onDown = (e: React.PointerEvent) => {
    if (done || !ref.current) return;
    const w = ref.current.clientWidth;
    const h = ref.current.clientHeight;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    setDrag({ start: e.clientX - x, max: w - h });
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag) return;
    setX(Math.max(0, Math.min(drag.max, e.clientX - drag.start)));
  };
  const onUp = () => {
    if (!drag) return;
    if (x >= drag.max * 0.92) {
      setX(drag.max);
      setDone(true);
      onConfirm?.();
      window.setTimeout(() => {
        setDone(false);
        setX(0);
      }, 1600);
    } else setX(0);
    setDrag(null);
  };
  return (
    <div ref={ref} className="h-slide" data-done={done || undefined} data-released={!drag || undefined}>
      <div className="h-slide-fill" style={{ width: `calc(${x}px + var(--size-control-lg))` }} />
      <div className="h-slide-label">{done ? doneLabel ?? label : label}</div>
      <div
        className="h-slide-thumb"
        role="slider"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={drag ? Math.round((x / drag.max) * 100) : done ? 100 : 0}
        tabIndex={0}
        style={{ transform: `translateX(${x}px)` }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !done) {
            setDone(true);
            onConfirm?.();
            window.setTimeout(() => setDone(false), 1600);
          }
        }}
      >
        {done ? <Check weight="bold" /> : <ArrowRight weight="bold" />}
      </div>
    </div>
  );
}
