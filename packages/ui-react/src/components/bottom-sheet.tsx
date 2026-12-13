/* Hana UI React: BottomSheet(조합형 + 프리셋), ActionSheet */
import * as React from 'react';
import { Drawer as BDrawer } from '@base-ui/react/drawer';
import { cx, usePortal } from '../internal';
import { useKeyboardInset, useRetained } from './_overlay';

type PortalContainer = BDrawer.Portal.Props['container'];
type ChangeDetails = BDrawer.Root.ChangeEventDetails;
export type BottomSheetSnapPoint = BDrawer.Root.SnapPoint;

type SheetCtx = {
  open: boolean;
  dismissible: boolean;
  modal: boolean | 'trap-focus';
  snappable: boolean;
};

const SheetContext = React.createContext<SheetCtx>({ open: false, dismissible: true, modal: true, snappable: false });

/* 사용자가 밖·Esc·끌어내리기로 닫는 이유들. dismissible=false면 막는다 */
const USER_DISMISS = new Set(['outside-press', 'escape-key', 'swipe', 'focus-out', 'close-watcher']);

export type BottomSheetRootProps = Omit<BDrawer.Root.Props, 'swipeDirection' | 'open' | 'defaultOpen' | 'onOpenChange'> & {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean, details: ChangeDetails) => void;
  /** false면 밖을 누르거나 Esc·끌어내리기로 닫히지 않는다(보내는 중·고정 스냅 시트 등). 닫기 버튼과 open=false로만 닫힌다. */
  dismissible?: boolean;
};

function BottomSheetRoot({
  open,
  defaultOpen = false,
  onOpenChange,
  dismissible = true,
  modal = true,
  snapPoints,
  disablePointerDismissal,
  children,
  ...rest
}: BottomSheetRootProps) {
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;
  const snappable = Array.isArray(snapPoints) && snapPoints.length > 0;
  const handle = (next: boolean, details: ChangeDetails) => {
    if (!next && !dismissible && USER_DISMISS.has(details.reason)) {
      details.cancel();
      return;
    }
    if (open === undefined) setInner(next);
    onOpenChange?.(next, details);
  };
  const ctx = React.useMemo<SheetCtx>(
    () => ({ open: isOpen, dismissible, modal, snappable }),
    [isOpen, dismissible, modal, snappable],
  );
  return (
    <SheetContext.Provider value={ctx}>
      <BDrawer.Root
        swipeDirection="down"
        open={isOpen}
        onOpenChange={handle}
        modal={modal}
        snapPoints={snapPoints}
        disablePointerDismissal={disablePointerDismissal ?? (!dismissible || modal === false)}
        {...rest}
      >
        {children}
      </BDrawer.Root>
    </SheetContext.Provider>
  );
}

const BottomSheetTrigger = BDrawer.Trigger;
const BottomSheetClose = BDrawer.Close;

export type BottomSheetContentProps = Omit<BDrawer.Popup.Props, 'className'> & {
  className?: string;
  /** 위쪽 손잡이 */
  handle?: boolean;
  /** 뒤 어두운 막. 기본은 modal !== false */
  backdrop?: boolean;
  container?: PortalContainer;
};

/** 막과 시트. 화면 키보드가 올라오면 시트가 키보드 위로 올라간다. */
const BottomSheetContent = React.forwardRef<HTMLDivElement, BottomSheetContentProps>(function BottomSheetContent(
  { handle = true, backdrop, container, className, children, style, ...rest },
  ref,
) {
  const scoped = usePortal();
  const { open, modal, snappable } = React.useContext(SheetContext);
  const showBackdrop = backdrop ?? modal !== false;
  const kb = useKeyboardInset(open);
  const shown = useRetained(open, children);
  const vars = {
    '--h-keyboard-inset': `${kb.inset}px`,
    ...(kb.height ? { '--h-visual-height': `${kb.height}px` } : null),
  } as React.CSSProperties;
  return (
    <BDrawer.Portal container={container ?? scoped}>
      {showBackdrop && <BDrawer.Backdrop className="h-backdrop h-sheet-backdrop" />}
      <BDrawer.Viewport
        className="h-sheet-viewport"
        style={vars}
        data-keyboard={kb.inset > 0 || undefined}
        data-modal={modal === false ? 'false' : undefined}
      >
        <BDrawer.Popup
          ref={ref}
          className={cx('h-sheet', className)}
          style={style}
          data-snappable={snappable || undefined}
          data-modal={modal === false ? 'false' : undefined}
          {...rest}
        >
          {handle && <div className="h-sheet-handle" aria-hidden />}
          <BDrawer.Content className="h-sheet-content">{shown}</BDrawer.Content>
        </BDrawer.Popup>
      </BDrawer.Viewport>
    </BDrawer.Portal>
  );
});

const BottomSheetTitle = React.forwardRef<HTMLHeadingElement, Omit<BDrawer.Title.Props, 'className'> & { className?: string }>(function BottomSheetTitle(
  { className, ...rest },
  ref,
) {
  return <BDrawer.Title ref={ref} className={cx('h-sheet-title', className)} {...rest} />;
});

const BottomSheetDescription = React.forwardRef<HTMLParagraphElement, Omit<BDrawer.Description.Props, 'className'> & { className?: string }>(
  function BottomSheetDescription({ className, ...rest }, ref) {
    return <BDrawer.Description ref={ref} className={cx('h-sheet-desc', className)} {...rest} />;
  },
);

/** 자유 본문. 시트가 최대 높이에 닿으면 이 칸만 스크롤된다. */
const BottomSheetBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function BottomSheetBody({ className, ...rest }, ref) {
  return <div ref={ref} className={cx('h-sheet-body', className)} {...rest} />;
});

const BottomSheetFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function BottomSheetFooter({ className, ...rest }, ref) {
  return <div ref={ref} className={cx('h-sheet-footer', className)} {...rest} />;
});

/* ── 프리셋 ── */

export type BottomSheetProps = Omit<BottomSheetRootProps, 'children'> & {
  trigger?: React.ReactElement;
  /** 없어도 된다 */
  title?: React.ReactNode;
  description?: React.ReactNode;
  footer?: React.ReactNode;
  handle?: boolean;
  backdrop?: boolean;
  container?: PortalContainer;
  className?: string;
  children?: React.ReactNode;
};

function BottomSheetPreset({ trigger, title, description, footer, handle, backdrop, container, className, children, ...root }: BottomSheetProps) {
  return (
    <BottomSheetRoot {...root}>
      {trigger && <BottomSheetTrigger render={trigger} />}
      <BottomSheetContent handle={handle} backdrop={backdrop} container={container} className={className}>
        {title && <BottomSheetTitle>{title}</BottomSheetTitle>}
        {description && <BottomSheetDescription>{description}</BottomSheetDescription>}
        {children && <BottomSheetBody>{children}</BottomSheetBody>}
        {footer && <BottomSheetFooter>{footer}</BottomSheetFooter>}
      </BottomSheetContent>
    </BottomSheetRoot>
  );
}

/**
 * BottomSheet: `<BottomSheet open title>본문</BottomSheet>` 프리셋이면서
 * `BottomSheet.Root / Trigger / Content / Title / Description / Body / Footer / Close` 조합형이다.
 */
export const BottomSheet = Object.assign(BottomSheetPreset, {
  Root: BottomSheetRoot,
  Trigger: BottomSheetTrigger,
  Content: BottomSheetContent,
  Title: BottomSheetTitle,
  Description: BottomSheetDescription,
  Body: BottomSheetBody,
  Footer: BottomSheetFooter,
  Close: BottomSheetClose,
});

/* ── ActionSheet ── */

export type ActionSheetItem = {
  key?: React.Key;
  icon?: React.ReactNode;
  label: React.ReactNode;
  tone?: 'neutral' | 'danger';
  disabled?: boolean;
  onSelect?: () => void;
};

export type ActionSheetProps = {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 열림·닫힘 애니메이션이 끝난 뒤 부른다 */
  onOpenChangeComplete?: (open: boolean) => void;
  trigger?: React.ReactElement;
  title?: React.ReactNode;
  description?: React.ReactNode;
  items: ActionSheetItem[];
  /** 주면 맨 아래 따로 떨어진 취소 줄 */
  cancelLabel?: React.ReactNode;
  container?: PortalContainer;
};

export function ActionSheet({ open, defaultOpen = false, onOpenChange, onOpenChangeComplete, trigger, title, description, items, cancelLabel, container }: ActionSheetProps) {
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;
  const set = (next: boolean) => {
    if (open === undefined) setInner(next);
    onOpenChange?.(next);
  };
  return (
    <BottomSheetRoot open={isOpen} onOpenChange={(next) => set(next)} onOpenChangeComplete={onOpenChangeComplete}>
      {trigger && <BottomSheetTrigger render={trigger} />}
      <BottomSheetContent container={container} className="h-action-sheet">
        {(title || description) && (
          <div className="h-action-head">
            {title && <BottomSheetTitle>{title}</BottomSheetTitle>}
            {description && <BottomSheetDescription>{description}</BottomSheetDescription>}
          </div>
        )}
        <div className="h-action-list" role="group">
          {items.map((it, i) => (
            <button
              key={it.key ?? i}
              type="button"
              className="h-action-item"
              data-tone={it.tone === 'danger' ? 'danger' : undefined}
              disabled={it.disabled}
              onClick={() => {
                it.onSelect?.();
                set(false);
              }}
            >
              {it.icon && (
                <span className="h-action-icon" aria-hidden>
                  {it.icon}
                </span>
              )}
              <span className="h-action-label">{it.label}</span>
            </button>
          ))}
        </div>
        {cancelLabel && (
          <BottomSheetClose className="h-action-item h-action-cancel">
            <span className="h-action-label">{cancelLabel}</span>
          </BottomSheetClose>
        )}
      </BottomSheetContent>
    </BottomSheetRoot>
  );
}
