/* Hana UI React: Tooltip, TooltipProvider */
import * as React from 'react';
import { Tooltip as BTooltip } from '@base-ui/react/tooltip';
import { cx, usePortal } from '../internal';
import { useRetained } from './_overlay';

type PositionerProps = BTooltip.Positioner.Props;

export type TooltipProps = {
  /** 보일 글. 여러 줄이면 줄바꿈해 최대 260px 안에서 감싼다 */
  content: React.ReactNode;
  /** 기준 요소(하나) */
  children: React.ReactElement;
  side?: PositionerProps['side'];
  align?: PositionerProps['align'];
  sideOffset?: PositionerProps['sideOffset'];
  /** 올린 뒤 열기까지(ms). 없으면 TooltipProvider 값(기본 600) */
  delay?: number;
  /** 내린 뒤 닫기까지(ms) */
  closeDelay?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  className?: string;
  container?: BTooltip.Portal.Props['container'];
};

export function Tooltip({
  content,
  children,
  side = 'top',
  align = 'center',
  sideOffset = 8,
  delay,
  closeDelay,
  open,
  defaultOpen,
  onOpenChange,
  disabled,
  className,
  container,
}: TooltipProps) {
  const scoped = usePortal();
  /* 닫히는 동안 마지막 글을 쥔다('복사함'이 닫히며 '복사'로 바뀌어 보이지 않게) */
  const [inner, setInner] = React.useState(open ?? defaultOpen ?? false);
  const isOpen = open ?? inner;
  const shown = useRetained(isOpen, content);
  return (
    <BTooltip.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(o, details) => {
        onOpenChange?.(o);
        if (!details.isCanceled) setInner(o);
      }}
      disabled={disabled}
    >
      <BTooltip.Trigger render={children} delay={delay} closeDelay={closeDelay} />
      <BTooltip.Portal container={container ?? scoped}>
        <BTooltip.Positioner className="h-tooltip-positioner" side={side} align={align} sideOffset={sideOffset} collisionPadding={8}>
          <BTooltip.Popup className={cx('h-tooltip', className)}>{shown}</BTooltip.Popup>
        </BTooltip.Positioner>
      </BTooltip.Portal>
    </BTooltip.Root>
  );
}

/** 앱 최상위에 둔다. delay·closeDelay를 한 번에 정하고, 옆 툴팁으로 옮길 때 바로 연다 */
export const TooltipProvider = BTooltip.Provider;
