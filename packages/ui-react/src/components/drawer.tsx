/* Hana UI React: Drawer(옆 패널, 조합형 + 프리셋) */
import * as React from 'react';
import { Drawer as BDrawer } from '@base-ui/react/drawer';
import { cx, usePortal } from '../internal';
import { OverlayCloseButton, toLength, useRetained, useTrackedOpen } from './_overlay';

export type DrawerSide = 'left' | 'right';
type PortalContainer = BDrawer.Portal.Props['container'];

const DrawerContext = React.createContext<{ side: DrawerSide; open: boolean }>({ side: 'left', open: true });

export type DrawerRootProps = Omit<BDrawer.Root.Props, 'swipeDirection' | 'snapPoints' | 'snapPoint' | 'defaultSnapPoint' | 'onSnapPointChange'> & {
  /** 나오는 쪽 */
  side?: DrawerSide;
};

function DrawerRoot({ side = 'left', open, defaultOpen, onOpenChange, children, ...rest }: DrawerRootProps) {
  const [isOpen, handle] = useTrackedOpen(open, defaultOpen, onOpenChange);
  const ctx = React.useMemo(() => ({ side, open: isOpen }), [side, isOpen]);
  return (
    <DrawerContext.Provider value={ctx}>
      <BDrawer.Root swipeDirection={side} open={open} defaultOpen={defaultOpen} onOpenChange={handle} {...rest}>
        {children as React.ReactNode}
      </BDrawer.Root>
    </DrawerContext.Provider>
  );
}

const DrawerTrigger = BDrawer.Trigger;
const DrawerClose = BDrawer.Close;

/** 화면 가장자리에 붙는 보이지 않는 띠. 손가락으로 밀면 Drawer가 열린다(모바일). Root 안에 둔다. */
const DrawerSwipeArea = React.forwardRef<HTMLDivElement, Omit<BDrawer.SwipeArea.Props, 'className'> & { className?: string }>(function DrawerSwipeArea(
  { className, ...rest },
  ref,
) {
  const { side } = React.useContext(DrawerContext);
  return <BDrawer.SwipeArea ref={ref} className={cx('h-drawer-swipe', className)} data-side={side} {...rest} />;
});

export type DrawerContentProps = Omit<BDrawer.Popup.Props, 'className'> & {
  className?: string;
  /** 패널 너비(숫자는 px). 기본 320px, 화면보다 넓어지지 않는다 */
  width?: number | string;
  /** 뒤 막(scrim) */
  scrim?: boolean;
  /** 오른쪽 위 닫기(X) 버튼 */
  closeButton?: boolean;
  container?: PortalContainer;
};

const DrawerContent = React.forwardRef<HTMLDivElement, DrawerContentProps>(function DrawerContent(
  { width, scrim = true, closeButton = false, container, className, style, children, ...rest },
  ref,
) {
  const scoped = usePortal();
  const { side, open } = React.useContext(DrawerContext);
  const shown = useRetained(open, children);
  const vars = (width !== undefined ? { '--h-drawer-width': toLength(width) } : {}) as React.CSSProperties;
  return (
    <BDrawer.Portal container={container ?? scoped}>
      {scrim && <BDrawer.Backdrop className="h-backdrop h-drawer-backdrop" />}
      <BDrawer.Viewport className="h-drawer-viewport" data-side={side}>
        <BDrawer.Popup
          ref={ref}
          className={cx('h-drawer', className)}
          data-side={side}
          data-close={closeButton || undefined}
          style={{ ...vars, ...(style as React.CSSProperties) }}
          {...rest}
        >
          <BDrawer.Content className="h-drawer-content">{shown}</BDrawer.Content>
          {closeButton && <BDrawer.Close render={<OverlayCloseButton />} />}
        </BDrawer.Popup>
      </BDrawer.Viewport>
    </BDrawer.Portal>
  );
});

/** 제목·설명을 묶는 머리 칸 */
const DrawerHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function DrawerHeader({ className, ...rest }, ref) {
  return <div ref={ref} className={cx('h-drawer-header', className)} {...rest} />;
});

const DrawerTitle = React.forwardRef<HTMLHeadingElement, Omit<BDrawer.Title.Props, 'className'> & { className?: string }>(function DrawerTitle(
  { className, ...rest },
  ref,
) {
  return <BDrawer.Title ref={ref} className={cx('h-drawer-title', className)} {...rest} />;
});

const DrawerDescription = React.forwardRef<HTMLParagraphElement, Omit<BDrawer.Description.Props, 'className'> & { className?: string }>(
  function DrawerDescription({ className, ...rest }, ref) {
    return <BDrawer.Description ref={ref} className={cx('h-drawer-desc', className)} {...rest} />;
  },
);

/** 스크롤되는 본문 */
const DrawerBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function DrawerBody({ className, ...rest }, ref) {
  return <div ref={ref} className={cx('h-drawer-body', className)} {...rest} />;
});

/** 아래에 붙는 칸 */
const DrawerFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function DrawerFooter({ className, ...rest }, ref) {
  return <div ref={ref} className={cx('h-drawer-footer', className)} {...rest} />;
});

/* ── 프리셋 ── */

export type DrawerProps = Omit<DrawerRootProps, 'children'> & {
  trigger?: React.ReactElement;
  title?: React.ReactNode;
  description?: React.ReactNode;
  footer?: React.ReactNode;
  width?: number | string;
  scrim?: boolean;
  closeButton?: boolean;
  /** 화면 가장자리를 밀어 열기(모바일) */
  swipeToOpen?: boolean;
  container?: PortalContainer;
  className?: string;
  children?: React.ReactNode;
};

function DrawerPreset({
  trigger,
  title,
  description,
  footer,
  width,
  scrim,
  closeButton = true,
  swipeToOpen,
  container,
  className,
  children,
  ...root
}: DrawerProps) {
  return (
    <DrawerRoot {...root}>
      {trigger && <DrawerTrigger render={trigger} />}
      {swipeToOpen && <DrawerSwipeArea />}
      <DrawerContent width={width} scrim={scrim} closeButton={closeButton} container={container} className={className}>
        {(title || description) && (
          <DrawerHeader>
            {title && <DrawerTitle>{title}</DrawerTitle>}
            {description && <DrawerDescription>{description}</DrawerDescription>}
          </DrawerHeader>
        )}
        <DrawerBody>{children}</DrawerBody>
        {footer && <DrawerFooter>{footer}</DrawerFooter>}
      </DrawerContent>
    </DrawerRoot>
  );
}

/**
 * Drawer: 옆에서 나오는 패널. `<Drawer open side title>본문</Drawer>` 프리셋이면서
 * `Drawer.Root / Trigger / SwipeArea / Content / Header / Title / Description / Body / Footer / Close` 조합형이다.
 */
export const Drawer = Object.assign(DrawerPreset, {
  Root: DrawerRoot,
  Trigger: DrawerTrigger,
  SwipeArea: DrawerSwipeArea,
  Content: DrawerContent,
  Header: DrawerHeader,
  Title: DrawerTitle,
  Description: DrawerDescription,
  Body: DrawerBody,
  Footer: DrawerFooter,
  Close: DrawerClose,
});
