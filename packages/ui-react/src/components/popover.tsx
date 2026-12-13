/* Hana UI React: Popover(조합형 + 프리셋) */
import * as React from 'react';
import { Popover as BPopover } from '@base-ui/react/popover';
import { cx, usePortal } from '../internal';
import { OverlayCloseButton, toLength, OverlayOpenContext, useRetained, useTrackedOpen } from './_overlay';

type PortalContainer = BPopover.Portal.Props['container'];
type PositionerProps = BPopover.Positioner.Props;

/** 열림 상태를 쥔다. open/defaultOpen/onOpenChange, onOpenChangeComplete, modal, handle을 Base UI 그대로 받는다. 닫히는 동안 Content는 마지막 내용을 쥔다. */
function PopoverRoot<Payload = unknown>({ open, defaultOpen, onOpenChange, ...rest }: BPopover.Root.Props<Payload>) {
  const [isOpen, handle] = useTrackedOpen(open, defaultOpen, onOpenChange);
  return (
    <OverlayOpenContext.Provider value={isOpen}>
      <BPopover.Root open={open} defaultOpen={defaultOpen} onOpenChange={handle} {...rest} />
    </OverlayOpenContext.Provider>
  );
}

const PopoverTrigger = BPopover.Trigger;
const PopoverClose = BPopover.Close;

export type PopoverContentProps = Omit<BPopover.Popup.Props, 'className'> & {
  className?: string;
  side?: PositionerProps['side'];
  align?: PositionerProps['align'];
  sideOffset?: PositionerProps['sideOffset'];
  alignOffset?: PositionerProps['alignOffset'];
  /** 화면 가장자리와 띄울 거리(px) */
  collisionPadding?: PositionerProps['collisionPadding'];
  /** Trigger 없이 열 때 붙일 기준(요소·ref·가상 요소) */
  anchor?: PositionerProps['anchor'];
  /** 기준을 가리키는 꼭지 */
  arrow?: boolean;
  /** 너비(숫자는 px). 기본은 내용에 맞춤, 최대 360px */
  width?: number | string;
  /** 오른쪽 위 닫기(X) 버튼 */
  closeButton?: boolean;
  container?: PortalContainer;
};

const PopoverContent = React.forwardRef<HTMLDivElement, PopoverContentProps>(function PopoverContent(
  { side, align, sideOffset, alignOffset, collisionPadding = 8, anchor, arrow, width, closeButton, container, className, style, children, ...rest },
  ref,
) {
  const scoped = usePortal();
  const shown = useRetained(React.useContext(OverlayOpenContext), children);
  const vars = (width !== undefined ? { '--h-popover-width': toLength(width) } : {}) as React.CSSProperties;
  return (
    <BPopover.Portal container={container ?? scoped}>
      <BPopover.Positioner
        className="h-popover-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset ?? (arrow ? 10 : 8)}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        anchor={anchor}
      >
        <BPopover.Popup ref={ref} className={cx('h-popover', className)} data-close={closeButton || undefined} style={{ ...vars, ...(style as React.CSSProperties) }} {...rest}>
          {arrow && (
            <BPopover.Arrow className="h-popover-arrow">
              <svg width="16" height="8" viewBox="0 0 16 8" aria-hidden>
                <path className="h-popover-arrow-fill" d="M0 8 L8 0 L16 8 Z" />
                <path className="h-popover-arrow-stroke" d="M0 8 L8 0 L16 8" fill="none" />
              </svg>
            </BPopover.Arrow>
          )}
          {shown}
          {closeButton && <BPopover.Close render={<OverlayCloseButton />} />}
        </BPopover.Popup>
      </BPopover.Positioner>
    </BPopover.Portal>
  );
});

const PopoverTitle = React.forwardRef<HTMLHeadingElement, Omit<BPopover.Title.Props, 'className'> & { className?: string }>(function PopoverTitle(
  { className, ...rest },
  ref,
) {
  return <BPopover.Title ref={ref} className={cx('h-popover-title', className)} {...rest} />;
});

const PopoverDescription = React.forwardRef<HTMLParagraphElement, Omit<BPopover.Description.Props, 'className'> & { className?: string }>(
  function PopoverDescription({ className, ...rest }, ref) {
    return <BPopover.Description ref={ref} className={cx('h-popover-desc', className)} {...rest} />;
  },
);

/* ── 프리셋 ── */

export type PopoverProps = Pick<BPopover.Root.Props, 'open' | 'defaultOpen' | 'onOpenChange' | 'onOpenChangeComplete' | 'modal'> &
  Pick<PopoverContentProps, 'side' | 'align' | 'sideOffset' | 'collisionPadding' | 'anchor' | 'arrow' | 'width' | 'closeButton' | 'container' | 'className'> & {
    trigger?: React.ReactElement;
    /** 없어도 된다 */
    title?: React.ReactNode;
    description?: React.ReactNode;
    children?: React.ReactNode;
  };

function PopoverPreset({
  trigger,
  title,
  description,
  children,
  side,
  align,
  sideOffset,
  collisionPadding,
  anchor,
  arrow,
  width,
  closeButton,
  container,
  className,
  ...root
}: PopoverProps) {
  return (
    <PopoverRoot {...root}>
      {trigger && <PopoverTrigger render={trigger} />}
      <PopoverContent
        side={side}
        align={align}
        sideOffset={sideOffset}
        collisionPadding={collisionPadding}
        anchor={anchor}
        arrow={arrow}
        width={width}
        closeButton={closeButton}
        container={container}
        className={className}
      >
        {title && <PopoverTitle>{title}</PopoverTitle>}
        {description && <PopoverDescription>{description}</PopoverDescription>}
        {children}
      </PopoverContent>
    </PopoverRoot>
  );
}

/**
 * Popover: 기준 옆에 붙는 작은 판. `<Popover trigger title>내용</Popover>` 프리셋이면서
 * `Popover.Root / Trigger / Content / Title / Description / Close` 조합형이다.
 */
export const Popover = Object.assign(PopoverPreset, {
  Root: PopoverRoot,
  Trigger: PopoverTrigger,
  Content: PopoverContent,
  Title: PopoverTitle,
  Description: PopoverDescription,
  Close: PopoverClose,
});
