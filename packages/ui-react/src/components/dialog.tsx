/* Hana UI React: Dialog(조합형 + 프리셋), ConfirmDialog */
import * as React from 'react';
import { Dialog as BDialog } from '@base-ui/react/dialog';
import { cx, usePortal, useControllableState } from '../internal';
import { Button } from './button';
import { OverlayCloseButton, OverlayOpenContext, useRetained, useTrackedOpen } from './_overlay';

export type DialogSize = 'sm' | 'md' | 'lg';
type PortalContainer = BDialog.Portal.Props['container'];

/* ── 조합형 부품 ── */

/**
 * 열림 상태를 쥔다. open/defaultOpen/onOpenChange, onOpenChangeComplete, modal, disablePointerDismissal, handle을 Base UI 그대로 받는다.
 * 닫히는 동안 Content는 열려 있을 때의 마지막 내용을 그대로 그린다(선택 항목을 null로 지워도 깜빡이지 않는다).
 */
function DialogRoot<Payload = unknown>({ open, defaultOpen, onOpenChange, ...rest }: BDialog.Root.Props<Payload>) {
  const [isOpen, handle] = useTrackedOpen(open, defaultOpen, onOpenChange);
  return (
    <OverlayOpenContext.Provider value={isOpen}>
      <BDialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={handle} {...rest} />
    </OverlayOpenContext.Provider>
  );
}

/** 누르면 여는 요소. 없어도 open만으로 열린다. render로 Button 등을 넘긴다. */
const DialogTrigger = BDialog.Trigger;

export type DialogContentProps = Omit<BDialog.Popup.Props, 'className'> & {
  className?: string;
  /** 너비 단계. sm 360, md 440, lg 640 */
  size?: DialogSize;
  /** 오른쪽 위 닫기(X) 버튼 */
  closeButton?: boolean;
  /** 포털을 붙일 요소. 전체 화면 요소 안에서 열 때 */
  container?: PortalContainer;
};

/** 막(backdrop)과 패널. 패널은 render로 form이 될 수 있다: render={<form onSubmit={…} />} */
const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(function DialogContent(
  { size = 'md', closeButton = true, container, className, children, ...rest },
  ref,
) {
  const scoped = usePortal();
  const open = React.useContext(OverlayOpenContext);
  const shown = useRetained(open, { size, children });
  return (
    <BDialog.Portal container={container ?? scoped}>
      <BDialog.Backdrop className="h-backdrop" />
      <BDialog.Viewport className="h-dialog-viewport">
        <BDialog.Popup ref={ref} className={cx('h-dialog', className)} data-size={shown.size} data-close={closeButton || undefined} {...rest}>
          {shown.children}
          {closeButton && <BDialog.Close render={<OverlayCloseButton />} />}
        </BDialog.Popup>
      </BDialog.Viewport>
    </BDialog.Portal>
  );
});

const DialogTitle = React.forwardRef<HTMLHeadingElement, Omit<BDialog.Title.Props, 'className'> & { className?: string }>(function DialogTitle(
  { className, ...rest },
  ref,
) {
  return <BDialog.Title ref={ref} className={cx('h-dialog-title', className)} {...rest} />;
});

const DialogDescription = React.forwardRef<HTMLParagraphElement, Omit<BDialog.Description.Props, 'className'> & { className?: string }>(
  function DialogDescription({ className, ...rest }, ref) {
    return <BDialog.Description ref={ref} className={cx('h-dialog-desc', className)} {...rest} />;
  },
);

/** 자유 본문. 길어지면 이 칸만 스크롤된다. */
const DialogBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function DialogBody({ className, ...rest }, ref) {
  return <div ref={ref} className={cx('h-dialog-body', className)} {...rest} />;
});

/** 아래 버튼 줄. 보조 동작을 먼저, 주 동작을 나중에 둔다. */
const DialogFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function DialogFooter({ className, ...rest }, ref) {
  return <div ref={ref} className={cx('h-dialog-footer', className)} {...rest} />;
});

/** 누르면 닫는 요소. render={<Button variant="secondary" />} */
const DialogClose = BDialog.Close;

/* ── 프리셋 ── */

export type DialogProps = Pick<BDialog.Root.Props, 'open' | 'defaultOpen' | 'onOpenChange' | 'onOpenChangeComplete' | 'modal' | 'disablePointerDismissal'> & {
  trigger?: React.ReactElement;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** 아래 버튼 줄 */
  footer?: React.ReactNode;
  size?: DialogSize;
  closeButton?: boolean;
  container?: PortalContainer;
  className?: string;
  children?: React.ReactNode;
};

function DialogPreset({ trigger, title, description, footer, size, closeButton, container, className, children, ...root }: DialogProps) {
  return (
    <DialogRoot {...root}>
      {trigger && <DialogTrigger render={trigger} />}
      <DialogContent size={size} closeButton={closeButton} container={container} className={className}>
        {title && <DialogTitle>{title}</DialogTitle>}
        {description && <DialogDescription>{description}</DialogDescription>}
        {children && <DialogBody>{children}</DialogBody>}
        {footer && <DialogFooter>{footer}</DialogFooter>}
      </DialogContent>
    </DialogRoot>
  );
}

/**
 * Dialog: `<Dialog open title>본문</Dialog>` 프리셋이면서
 * `Dialog.Root / Trigger / Content / Title / Description / Body / Footer / Close` 조합형이다.
 */
export const Dialog = Object.assign(DialogPreset, {
  Root: DialogRoot,
  Trigger: DialogTrigger,
  Content: DialogContent,
  Title: DialogTitle,
  Description: DialogDescription,
  Body: DialogBody,
  Footer: DialogFooter,
  Close: DialogClose,
  /** Trigger와 떨어진 곳에서 열거나 Trigger마다 payload를 넘길 때: const h = Dialog.createHandle<T>() */
  createHandle: BDialog.createHandle,
});

/* ── ConfirmDialog ── */

export type ConfirmDialogProps = {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 열림·닫힘 애니메이션이 끝난 뒤 부른다. 닫힌 뒤 선택 항목을 지울 때 */
  onOpenChangeComplete?: (open: boolean) => void;
  trigger?: React.ReactElement;
  title: React.ReactNode;
  description?: React.ReactNode;
  confirmLabel?: React.ReactNode;
  cancelLabel?: React.ReactNode;
  /** danger면 확인 버튼이 빨간색 */
  tone?: 'neutral' | 'danger';
  /** Promise를 돌려주면 끝날 때까지 확인 버튼이 돌고 취소·닫기가 막힌다. 실패하면 열린 채 오류 한 줄을 보인다. */
  onConfirm?: () => void | Promise<unknown>;
  onCancel?: () => void;
  container?: PortalContainer;
  /** 설명 아래 자유 칸(체크박스 등) */
  children?: React.ReactNode;
};

const errorText = (e: unknown): React.ReactNode => (e instanceof Error && e.message ? e.message : typeof e === 'string' && e ? e : 'Something went wrong');

export function ConfirmDialog({
  open,
  defaultOpen = false,
  onOpenChange,
  onOpenChangeComplete,
  trigger,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  tone = 'neutral',
  onConfirm,
  onCancel,
  container,
  children,
}: ConfirmDialogProps) {
  const [isOpen, setOpen] = useControllableState({ value: open, defaultValue: defaultOpen, onChange: onOpenChange });
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState<React.ReactNode>(null);
  const alive = React.useRef(true);
  React.useEffect(() => () => void (alive.current = false), []);

  const confirm = async () => {
    setError(null);
    let result: void | Promise<unknown>;
    try {
      result = onConfirm?.();
    } catch (e) {
      setError(errorText(e));
      return;
    }
    if (result && typeof (result as Promise<unknown>).then === 'function') {
      setBusy(true);
      try {
        await result;
        if (!alive.current) return;
        setBusy(false);
        setOpen(false);
      } catch (e) {
        if (!alive.current) return;
        setBusy(false);
        setError(errorText(e));
      }
    } else {
      setOpen(false);
    }
  };

  return (
    <DialogRoot
      open={isOpen}
      onOpenChangeComplete={onOpenChangeComplete}
      disablePointerDismissal={busy}
      onOpenChange={(next, details) => {
        if (!next && busy) {
          details.cancel();
          return;
        }
        if (next) setError(null);
        else if (details.reason !== 'none' && details.reason !== 'imperative-action') onCancel?.();
        setOpen(next);
      }}
    >
      {trigger && <BDialog.Trigger render={trigger} />}
      <DialogContent size="sm" closeButton={false} container={container} role="alertdialog" aria-busy={busy || undefined}>
        <DialogTitle>{title}</DialogTitle>
        {description && <DialogDescription>{description}</DialogDescription>}
        {children && <DialogBody>{children}</DialogBody>}
        {error && (
          <p className="h-dialog-error" role="alert">
            {error}
          </p>
        )}
        <DialogFooter>
          <BDialog.Close disabled={busy} render={<Button variant="secondary" size="lg" />}>
            {cancelLabel}
          </BDialog.Close>
          <Button variant={tone === 'danger' ? 'danger' : 'primary'} size="lg" loading={busy} disabled={busy} onClick={confirm}>
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </DialogRoot>
  );
}
