/* Hana UI React: Collapsible (한 덩어리 접기). 머리줄은 자유 내용 */
import * as React from 'react';
import { Collapsible as BCollapsible } from '@base-ui/react/collapsible';
import { cx } from '../internal';
import { Icon } from './icon';

type OpenDetails = Parameters<NonNullable<React.ComponentProps<typeof BCollapsible.Root>['onOpenChange']>>[1];

export type CollapsibleRootProps = {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean, details: OpenDetails) => void;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
  children?: React.ReactNode;
};

function CollapsibleRoot({ className, ...rest }: CollapsibleRootProps) {
  return <BCollapsible.Root className={cx('h-collapsible', className)} {...rest} />;
}

export type CollapsibleTriggerProps = {
  /** 화살표: right(› 펼치면 아래로), down(⌄ 펼치면 위로), none */
  indicator?: 'right' | 'down' | 'none';
  /** 화살표 자리 */
  indicatorPosition?: 'start' | 'end';
  render?: React.ReactElement;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLButtonElement>;
  children?: React.ReactNode;
};

function CollapsibleTrigger({ indicator = 'right', indicatorPosition = 'start', render, className, style, ref, children }: CollapsibleTriggerProps) {
  const icon = indicator === 'none' ? null : <Icon name="chevron-right" className="h-collapsible-indicator" data-dir={indicator} weight="bold" size={12} />;
  return (
    <BCollapsible.Trigger
      ref={ref}
      render={render}
      nativeButton={!render}
      className={cx('h-collapsible-trigger', className)}
      style={style}
      data-indicator-position={indicatorPosition}
    >
      {indicatorPosition === 'start' && icon}
      <span className="h-collapsible-head">{children}</span>
      {indicatorPosition === 'end' && icon}
    </BCollapsible.Trigger>
  );
}

export type CollapsiblePanelProps = {
  keepMounted?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
  children?: React.ReactNode;
};

function CollapsiblePanel({ className, style, ref, keepMounted, children }: CollapsiblePanelProps) {
  return (
    <BCollapsible.Panel ref={ref} keepMounted={keepMounted} className={cx('h-collapsible-panel', className)} style={style}>
      <div className="h-collapsible-content">{children}</div>
    </BCollapsible.Panel>
  );
}

export type CollapsibleProps = Omit<CollapsibleRootProps, 'children'> &
  Pick<CollapsibleTriggerProps, 'indicator' | 'indicatorPosition'> & {
    /** 머리줄(자유 내용) */
    title: React.ReactNode;
    children?: React.ReactNode;
  };

/** 간단 꼴: title을 누르면 children이 펼쳐진다. 머리줄을 자유롭게 짜려면 Collapsible.Root·Trigger·Panel */
function CollapsibleSimple({ title, indicator, indicatorPosition, children, ...root }: CollapsibleProps) {
  return (
    <CollapsibleRoot {...root}>
      <CollapsibleTrigger indicator={indicator} indicatorPosition={indicatorPosition}>
        {title}
      </CollapsibleTrigger>
      <CollapsiblePanel>{children}</CollapsiblePanel>
    </CollapsibleRoot>
  );
}

export const Collapsible = Object.assign(CollapsibleSimple, { Root: CollapsibleRoot, Trigger: CollapsibleTrigger, Panel: CollapsiblePanel });
