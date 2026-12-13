/* Hana UI React: ContextMenu(조합형 + 프리셋) */
import * as React from 'react';
import { ContextMenu as BContextMenu } from '@base-ui/react/context-menu';
import { cx, usePortal, useLongPress } from '../internal';
import { toLength, useMediaQuery, OverlayOpenContext, useRetained, useTrackedOpen } from './_overlay';
import { Menu, type MenuEntry, type MenuContentProps } from './menu';
import { ActionSheet, type ActionSheetItem } from './bottom-sheet';
import { renderMenuEntries } from './_menu-entries';

type PositionerProps = BContextMenu.Positioner.Props;

/** 열림 상태를 쥔다. open/defaultOpen/onOpenChange, disabled */
function ContextMenuRoot({ open, defaultOpen, onOpenChange, ...rest }: BContextMenu.Root.Props) {
  const [isOpen, handle] = useTrackedOpen(open, defaultOpen, onOpenChange);
  return (
    <OverlayOpenContext.Provider value={isOpen}>
      <BContextMenu.Root open={open} defaultOpen={defaultOpen} onOpenChange={handle} {...rest} />
    </OverlayOpenContext.Provider>
  );
}

/** 우클릭·길게 누르기를 받는 영역 */
const ContextMenuTrigger = React.forwardRef<HTMLDivElement, Omit<BContextMenu.Trigger.Props, 'className'> & { className?: string }>(
  function ContextMenuTrigger({ className, ...rest }, ref) {
    return <BContextMenu.Trigger ref={ref} className={cx('h-context-trigger', className)} {...rest} />;
  },
);

export type ContextMenuContentProps = Omit<MenuContentProps, 'anchor' | 'side' | 'sideOffset'> & {
  side?: PositionerProps['side'];
  sideOffset?: PositionerProps['sideOffset'];
};

/** 누른 자리에 뜨는 메뉴 판. 안에는 Menu.Item 등을 그대로 쓴다 */
const ContextMenuContent = React.forwardRef<HTMLDivElement, ContextMenuContentProps>(function ContextMenuContent(
  { side, align, sideOffset, alignOffset, collisionPadding = 8, maxHeight, minWidth, container, className, style, children, ...rest },
  ref,
) {
  const scoped = usePortal();
  const shown = useRetained(React.useContext(OverlayOpenContext), children);
  const vars = {
    ...(maxHeight !== undefined ? { '--h-menu-max-height': toLength(maxHeight) } : null),
    ...(minWidth !== undefined ? { '--h-menu-min-width': toLength(minWidth) } : null),
  } as React.CSSProperties;
  return (
    <BContextMenu.Portal container={container ?? scoped}>
      <BContextMenu.Positioner className="h-menu-positioner" side={side} align={align} sideOffset={sideOffset} alignOffset={alignOffset} collisionPadding={collisionPadding}>
        <BContextMenu.Popup ref={ref} className={cx('h-menu', className)} style={{ ...vars, ...(style as React.CSSProperties) }} {...rest}>
          {shown}
        </BContextMenu.Popup>
      </BContextMenu.Positioner>
    </BContextMenu.Portal>
  );
});

/* ── 프리셋 ── */

export type ContextMenuProps = {
  items: MenuEntry[];
  /** 누를 영역 */
  children: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  /**
   * 메뉴 대신 ActionSheet로 열지.
   * auto: 손가락 화면(pointer: coarse)에서만 · always: 늘 · never: 늘 메뉴(기본)
   */
  sheet?: 'auto' | 'always' | 'never';
  /** ActionSheet로 열 때 위 제목 */
  sheetTitle?: React.ReactNode;
  className?: string;
};

const toSheetItems = (items: MenuEntry[]): ActionSheetItem[] =>
  items.flatMap((it, i) =>
    it === 'separator'
      ? []
      : [
          {
            key: it.key ?? i,
            icon: it.leading,
            label: it.label,
            tone: it.tone,
            disabled: it.disabled,
            onSelect: it.href ? () => window.location.assign(it.href!) : it.onSelect,
          },
        ],
  );

function SheetContextMenu({ items, children, open, defaultOpen = false, onOpenChange, disabled, sheetTitle, className }: ContextMenuProps) {
  const [inner, setInner] = React.useState(defaultOpen);
  const isOpen = open ?? inner;
  const set = (next: boolean) => {
    if (open === undefined) setInner(next);
    onOpenChange?.(next);
  };
  const press = useLongPress(disabled ? undefined : () => set(true));
  return (
    <>
      <div className={cx('h-context-trigger', className)} {...press}>
        {children}
      </div>
      <ActionSheet open={isOpen} onOpenChange={set} title={sheetTitle} items={toSheetItems(items)} />
    </>
  );
}

function ContextMenuPreset(props: ContextMenuProps) {
  const { items, children, open, defaultOpen, onOpenChange, disabled, sheet = 'never', className } = props;
  const coarse = useMediaQuery('(pointer: coarse)');
  if (sheet === 'always' || (sheet === 'auto' && coarse)) return <SheetContextMenu {...props} />;
  return (
    <ContextMenuRoot open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange ? (o) => onOpenChange(o) : undefined} disabled={disabled}>
      <ContextMenuTrigger className={className}>{children}</ContextMenuTrigger>
      <ContextMenuContent>{renderMenuEntries(items)}</ContextMenuContent>
    </ContextMenuRoot>
  );
}

/**
 * ContextMenu: 우클릭·길게 누르기로 누른 자리에 여는 메뉴.
 * `<ContextMenu items>영역</ContextMenu>` 프리셋이면서 `ContextMenu.Root / Trigger / Content` 조합형이다.
 * 항목은 Menu와 같은 부품(ContextMenu.Item === Menu.Item)을 쓴다.
 */
export const ContextMenu = Object.assign(ContextMenuPreset, {
  Root: ContextMenuRoot,
  Trigger: ContextMenuTrigger,
  Content: ContextMenuContent,
  Header: Menu.Header,
  Item: Menu.Item,
  LinkItem: Menu.LinkItem,
  CheckboxItem: Menu.CheckboxItem,
  RadioGroup: Menu.RadioGroup,
  RadioItem: Menu.RadioItem,
  Group: Menu.Group,
  GroupLabel: Menu.GroupLabel,
  Separator: Menu.Separator,
  Submenu: Menu.Submenu,
  SubmenuTrigger: Menu.SubmenuTrigger,
});
