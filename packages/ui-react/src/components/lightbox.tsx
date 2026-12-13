/* Hana UI React: Lightbox(그림 크게 보기) */
import * as React from 'react';
import { Dialog as BDialog } from '@base-ui/react/dialog';
import { cx, usePortal } from '../internal';
import { Spinner } from './spinner';
import { Icon } from './icon';
import { useRetained } from './_overlay';

export type LightboxImage = {
  src: string;
  alt?: string;
  /** 원본 주소(새 탭 링크). 없으면 src */
  href?: string;
};

type Ctx = { images: LightboxImage[]; show: (index: number) => void };
const LightboxContext = React.createContext<Ctx | null>(null);

export type LightboxProps = {
  images: LightboxImage[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 보고 있는 그림 번호(0부터) */
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** 브라우저 뒤로 가기로 닫기. 열 때 기록을 하나 쌓는다 */
  closeOnBack?: boolean;
  /** Lightbox.Trigger 등 */
  children?: React.ReactNode;
  container?: BDialog.Portal.Props['container'];
};

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const MAX_SCALE = 4;
const TAP_ZOOM = 2.5;

function LightboxRoot({
  images,
  open,
  defaultOpen = false,
  onOpenChange,
  index,
  defaultIndex = 0,
  onIndexChange,
  closeOnBack = true,
  children,
  container,
}: LightboxProps) {
  const scoped = usePortal();
  const [openInner, setOpenInner] = React.useState(defaultOpen);
  const [indexInner, setIndexInner] = React.useState(defaultIndex);
  const isOpen = open ?? openInner;
  const n = images.length;
  const current = clamp(index ?? indexInner, 0, Math.max(0, n - 1));

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (open === undefined) setOpenInner(next);
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );
  const setIndex = React.useCallback(
    (next: number) => {
      if (index === undefined) setIndexInner(next);
      onIndexChange?.(next);
    },
    [index, onIndexChange],
  );
  const go = (d: number) => n > 1 && setIndex((current + d + n) % n);

  /* 뒤로 가기로 닫기 */
  const pushed = React.useRef(false);
  React.useEffect(() => {
    if (!closeOnBack || typeof window === 'undefined') return;
    if (isOpen && !pushed.current) {
      window.history.pushState({ ...(window.history.state ?? {}), hLightbox: true }, '');
      pushed.current = true;
    }
    if (!isOpen && pushed.current) {
      pushed.current = false;
      if (window.history.state?.hLightbox) window.history.back();
    }
  }, [isOpen, closeOnBack]);
  React.useEffect(() => {
    if (!closeOnBack || !isOpen) return;
    const onPop = () => {
      if (!pushed.current) return;
      pushed.current = false;
      setOpen(false);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [closeOnBack, isOpen, setOpen]);

  /* 옆 그림 미리 받기 */
  React.useEffect(() => {
    if (!isOpen || n < 2) return;
    for (const d of [1, -1]) {
      const img = new Image();
      img.src = images[(current + d + n) % n].src;
    }
  }, [isOpen, current, n, images]);

  const ctx = React.useMemo<Ctx>(
    () => ({
      images,
      show: (i) => {
        setIndex(i);
        setOpen(true);
      },
    }),
    [images, setIndex, setOpen],
  );

  /* 닫히는 동안은 열려 있을 때의 마지막 그림·번호를 그린다(images를 비우거나 index를 되돌려도 깜빡이지 않는다) */
  const shown = useRetained(isOpen, { image: images[current], current, n });
  const image = shown.image;
  return (
    <LightboxContext.Provider value={ctx}>
      {children}
      <BDialog.Root open={isOpen} onOpenChange={(next) => setOpen(next)}>
        <BDialog.Portal container={container ?? scoped}>
          <BDialog.Popup
            className="h-lightbox"
            aria-label={image?.alt || 'Image'}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') go(1);
              else if (e.key === 'ArrowLeft') go(-1);
            }}
          >
            <div className="h-lightbox-bar">
              <span className="h-lightbox-count" aria-live="polite">
                {shown.n > 1 ? `${shown.current + 1} / ${shown.n}` : ''}
              </span>
              <div className="h-lightbox-tools">
                {image && (
                  <a className="h-lightbox-btn" href={image.href ?? image.src} target="_blank" rel="noreferrer" aria-label="Original" title="Original">
                    <Icon name="external-link" size="md" />
                  </a>
                )}
                <BDialog.Close className="h-lightbox-btn" aria-label="Close" title="Close">
                  <Icon name="close" weight="bold" size="md" />
                </BDialog.Close>
              </div>
            </div>
            {image && <Stage key={shown.current} image={image} onSwipe={go} onDismiss={() => setOpen(false)} />}
            {shown.n > 1 && (
              <>
                <button type="button" className="h-lightbox-nav" data-dir="prev" aria-label="Previous" onClick={() => go(-1)}>
                  <Icon name="chevron-left" weight="bold" size="md" />
                </button>
                <button type="button" className="h-lightbox-nav" data-dir="next" aria-label="Next" onClick={() => go(1)}>
                  <Icon name="chevron-right" weight="bold" size="md" />
                </button>
              </>
            )}
          </BDialog.Popup>
        </BDialog.Portal>
      </BDialog.Root>
    </LightboxContext.Provider>
  );
}

/* 그림 한 장: 눌러 확대, 두 손가락 확대, 확대 중 끌기, 확대 전 옆으로 밀어 넘기기 */
function Stage({ image, onSwipe, onDismiss }: { image: LightboxImage; onSwipe: (d: number) => void; onDismiss: () => void }) {
  const [status, setStatus] = React.useState<'loading' | 'loaded' | 'error'>('loading');
  const [view, setView] = React.useState({ scale: 1, x: 0, y: 0, ox: 50, oy: 50 });
  const [drag, setDrag] = React.useState(0);
  const imgRef = React.useRef<HTMLImageElement>(null);
  const pointers = React.useRef(new Map<number, { x: number; y: number }>());
  const gesture = React.useRef<{ startX: number; startY: number; t: number; moved: boolean; onImage: boolean; pinch?: { d0: number; s0: number }; last: { x: number; y: number } } | null>(
    null,
  );

  React.useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) setStatus('loaded');
  }, []);

  const dist = () => {
    const [a, b] = [...pointers.current.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };

  const zoomAt = (clientX: number, clientY: number) => {
    const img = imgRef.current;
    if (!img) return;
    if (view.scale > 1) {
      setView({ scale: 1, x: 0, y: 0, ox: 50, oy: 50 });
      return;
    }
    const r = img.getBoundingClientRect();
    setView({ scale: TAP_ZOOM, x: 0, y: 0, ox: clamp(((clientX - r.left) / r.width) * 100, 0, 100), oy: clamp(((clientY - r.top) / r.height) * 100, 0, 100) });
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if ((e.target as HTMLElement).closest('a,button')) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 1) {
      gesture.current = { startX: e.clientX, startY: e.clientY, t: Date.now(), moved: false, onImage: e.target === imgRef.current, last: { x: e.clientX, y: e.clientY } };
    } else if (pointers.current.size === 2 && gesture.current) {
      gesture.current.moved = true;
      gesture.current.pinch = { d0: dist(), s0: view.scale };
      setDrag(0);
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const g = gesture.current;
    if (!g || !pointers.current.has(e.pointerId)) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (g.pinch && pointers.current.size === 2) {
      const scale = clamp((g.pinch.s0 * dist()) / g.pinch.d0, 1, MAX_SCALE);
      setView((v) => (scale === 1 ? { ...v, scale, x: 0, y: 0 } : { ...v, scale }));
      return;
    }
    if (Math.hypot(e.clientX - g.startX, e.clientY - g.startY) > 6) g.moved = true;
    const dx = e.clientX - g.last.x;
    const dy = e.clientY - g.last.y;
    g.last = { x: e.clientX, y: e.clientY };
    if (view.scale > 1) setView((v) => ({ ...v, x: v.x + dx, y: v.y + dy }));
    else if (g.moved) setDrag(e.clientX - g.startX);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const g = gesture.current;
    pointers.current.delete(e.pointerId);
    if (!g) return;
    if (pointers.current.size > 0) {
      if (g.pinch && pointers.current.size === 1) {
        const [p] = [...pointers.current.values()];
        g.pinch = undefined;
        g.last = p;
      }
      return;
    }
    gesture.current = null;
    if (!g.moved && Date.now() - g.t < 400) {
      if (imgRef.current && status === 'loaded' && g.onImage) zoomAt(e.clientX, e.clientY);
      else if (view.scale === 1) onDismiss();
      return;
    }
    if (view.scale === 1 && Math.abs(drag) > 60) onSwipe(drag < 0 ? 1 : -1);
    setDrag(0);
  };

  const onWheel = (e: React.WheelEvent) => {
    if (!e.ctrlKey || status !== 'loaded') return;
    const scale = clamp(view.scale * (1 - e.deltaY * 0.01), 1, MAX_SCALE);
    setView((v) => (scale === 1 ? { scale, x: 0, y: 0, ox: 50, oy: 50 } : { ...v, scale }));
  };

  return (
    <div
      className="h-lightbox-stage"
      data-zoomed={view.scale > 1 || undefined}
      data-dragging={drag !== 0 || undefined}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onWheel={onWheel}
    >
      {status === 'loading' && (
        <div className="h-lightbox-status" role="status" aria-label="Loading">
          <Spinner size="lg" />
        </div>
      )}
      {status === 'error' ? (
        <div className="h-lightbox-status" role="alert">
          <Icon name="warning-circle" size="lg" className="h-lightbox-status-icon" />
          <span>Couldn't load image</span>
          <a className="h-lightbox-status-link" href={image.href ?? image.src} target="_blank" rel="noreferrer">
            Open original
          </a>
        </div>
      ) : (
        <img
          ref={imgRef}
          className="h-lightbox-img"
          src={image.src}
          alt={image.alt ?? ''}
          draggable={false}
          data-status={status}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          style={{
            transform: `translate(${view.x + drag}px, ${view.y}px) scale(${view.scale})`,
            transformOrigin: `${view.ox}% ${view.oy}%`,
          }}
        />
      )}
    </div>
  );
}

export type LightboxTriggerProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  /** 열 그림 번호(0부터) */
  index?: number;
};

/** 진짜 링크(<a href=원본>). 그냥 누르면 Lightbox로 열고, ⌘·Ctrl·가운데 버튼이면 브라우저가 새 탭으로 연다 */
const LightboxTrigger = React.forwardRef<HTMLAnchorElement, LightboxTriggerProps>(function LightboxTrigger(
  { index = 0, className, onClick, children, ...rest },
  ref,
) {
  const ctx = React.useContext(LightboxContext);
  const image = ctx?.images[index];
  return (
    <a
      ref={ref}
      href={image ? image.href ?? image.src : undefined}
      className={cx('h-lightbox-trigger', className)}
      onClick={(e) => {
        onClick?.(e);
        if (!ctx || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        ctx.show(index);
      }}
      {...rest}
    >
      {children}
    </a>
  );
});

/**
 * Lightbox: 어두운 전체 화면에서 그림을 크게 본다. 여러 장이면 ←→·옆으로 밀기로 넘긴다.
 * `<Lightbox images>{Lightbox.Trigger…}</Lightbox>` 또는 open·index를 밖에서 쥔다.
 */
export const Lightbox = Object.assign(LightboxRoot, { Trigger: LightboxTrigger });
