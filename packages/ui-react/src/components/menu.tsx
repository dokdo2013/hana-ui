/* Hana UI React: Menu(조합형 + 프리셋), MenuEntry */
import * as React from 'react';
import { Menu as BMenu } from '@base-ui/react/menu';
import { cx, usePortal } from '../internal';
import { toLength, OverlayOpenContext, useRetained, useTrackedOpen } from './_overlay';
import { Icon } from './icon';
import { renderMenuEntries } from './_menu-entries';

type PortalContainer = BMenu.Portal.Props['container'];
type PositionerProps = BMenu.Positioner.Props;

/* 하위 메뉴 안의 Content인지. 하위 메뉴는 옆에 붙고 간격이 없다 */
const SubmenuContext = React.createContext(false);

/* ── 열림 ── */

/** 열림 상태를 쥔다. open/defaultOpen/onOpenChange, onOpenChangeComplete, modal(기본 true)을 Base UI 그대로 받는다. */
function MenuRoot<Payload = unknown>({ open, defaultOpen, onOpenChange, ...rest }: BMenu.Root.Props<Payload>) {
  const [isOpen, handle] = useTrackedOpen(open, defaultOpen, onOpenChange);
  return (
    <OverlayOpenContext.Provider value={isOpen}>
      <BMenu.Root open={open} defaultOpen={defaultOpen} onOpenChange={handle} {...rest} />
    </OverlayOpenContext.Provider>
  );
}

const MenuTrigger = BMenu.Trigger;

export type MenuContentProps = Omit<BMenu.Popup.Props, 'className'> & {
  className?: string;
  side?: PositionerProps['side'];
  align?: PositionerProps['align'];
  sideOffset?: PositionerProps['sideOffset'];
  alignOffset?: PositionerProps['alignOffset'];
  collisionPadding?: PositionerProps['collisionPadding'];
  /** Trigger 없이 열 때 붙일 기준(요소·ref·가상 요소) */
  anchor?: PositionerProps['anchor'];
  /** 최대 높이(숫자는 px). 넘치면 스크롤. 기본은 화면에 남은 높이 */
  maxHeight?: number | string;
  /** 너비 하한(숫자는 px). 기본 200 */
  minWidth?: number | string;
  /** 포털을 붙일 요소. 전체 화면 요소 안에서 열 때 */
  container?: PortalContainer;
};

const MenuContent = React.forwardRef<HTMLDivElement, MenuContentProps>(function MenuContent(
  { side, align = 'start', sideOffset, alignOffset, collisionPadding = 8, anchor, maxHeight, minWidth, container, className, style, children, ...rest },
  ref,
) {
  const scoped = usePortal();
  const sub = React.useContext(SubmenuContext);
  const shown = useRetained(React.useContext(OverlayOpenContext), children);
  const vars = {
    ...(maxHeight !== undefined ? { '--h-menu-max-height': toLength(maxHeight) } : null),
    ...(minWidth !== undefined ? { '--h-menu-min-width': toLength(minWidth) } : null),
  } as React.CSSProperties;
  return (
    <BMenu.Portal container={container ?? scoped}>
      <BMenu.Positioner
        className="h-menu-positioner"
        side={side}
        align={align}
        sideOffset={sideOffset ?? (sub ? 0 : 6)}
        alignOffset={alignOffset ?? (sub ? -5 : 0)}
        collisionPadding={collisionPadding}
        anchor={anchor}
      >
        <BMenu.Popup ref={ref} className={cx('h-menu', className)} style={{ ...vars, ...(style as React.CSSProperties) }} {...rest}>
          <SubmenuContext.Provider value={false}>{shown}</SubmenuContext.Provider>
        </BMenu.Popup>
      </BMenu.Positioner>
    </BMenu.Portal>
  );
});

/** 맨 위 자유 칸(검색·계정 요약 등). 항목이 아니라 키보드로 건너뛴다. */
const MenuHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function MenuHeader({ className, ...rest }, ref) {
  return <div ref={ref} className={cx('h-menu-header', className)} {...rest} />;
});

/* ── 항목 ── */

type Slots = {
  /** 앞 아이콘 */
  leading?: React.ReactNode;
  /** 뒤 보조 글(현재 값·개수 등) */
  trailing?: React.ReactNode;
  /** 뒤 단축키 표시(예: '⌘C') */
  shortcut?: React.ReactNode;
};

function ItemInner({ leading, trailing, shortcut, children, end }: Slots & { children?: React.ReactNode; end?: React.ReactNode }) {
  return (
    <>
      {leading && (
        <span className="h-menu-leading" aria-hidden>
          {leading}
        </span>
      )}
      <span className="h-menu-text">{children}</span>
      {trailing && <span className="h-menu-trailing">{trailing}</span>}
      {shortcut && (
        <kbd className="h-menu-shortcut" aria-hidden>
          {shortcut}
        </kbd>
      )}
      {end}
    </>
  );
}

export type MenuItemProps = Omit<BMenu.Item.Props, 'className' | 'onSelect'> &
  Slots & {
    className?: string;
    tone?: 'neutral' | 'danger';
    /** 고르면 부른다(onClick과 같음) */
    onSelect?: () => void;
  };

const MenuItem = React.forwardRef<HTMLDivElement, MenuItemProps>(function MenuItem(
  { leading, trailing, shortcut, tone, onSelect, onClick, className, children, ...rest },
  ref,
) {
  return (
    <BMenu.Item
      ref={ref}
      className={cx('h-menu-item', className)}
      data-tone={tone === 'danger' ? 'danger' : undefined}
      onClick={(e) => {
        onClick?.(e);
        onSelect?.();
      }}
      {...rest}
    >
      <ItemInner leading={leading} trailing={trailing} shortcut={shortcut}>
        {children}
      </ItemInner>
    </BMenu.Item>
  );
});

export type MenuLinkItemProps = Omit<BMenu.LinkItem.Props, 'className'> & Slots & { className?: string; href?: string };

/** 링크 항목. href는 <a>로, 라우터 링크는 render={<Link href="…" />}로 */
const MenuLinkItem = React.forwardRef<HTMLAnchorElement, MenuLinkItemProps>(function MenuLinkItem(
  { leading, trailing, shortcut, className, children, ...rest },
  ref,
) {
  return (
    <BMenu.LinkItem ref={ref} className={cx('h-menu-item', className)} {...rest}>
      <ItemInner leading={leading} trailing={trailing} shortcut={shortcut}>
        {children}
      </ItemInner>
    </BMenu.LinkItem>
  );
});

const Indicator = () => (
  <span className="h-menu-check" aria-hidden>
    <Icon name="check" weight="bold" size="sm" />
  </span>
);

export type MenuCheckboxItemProps = Omit<BMenu.CheckboxItem.Props, 'className'> & Slots & { className?: string };

/** 켜고 끄는 항목. checked/defaultChecked/onCheckedChange */
const MenuCheckboxItem = React.forwardRef<HTMLDivElement, MenuCheckboxItemProps>(function MenuCheckboxItem(
  { leading, trailing, shortcut, className, children, ...rest },
  ref,
) {
  return (
    <BMenu.CheckboxItem ref={ref} className={cx('h-menu-item', className)} {...rest}>
      <ItemInner leading={leading} trailing={trailing} shortcut={shortcut} end={<BMenu.CheckboxItemIndicator className="h-menu-indicator" render={<Indicator />} />}>
        {children}
      </ItemInner>
    </BMenu.CheckboxItem>
  );
});

/** 하나만 고르는 묶음. value/defaultValue/onValueChange */
const MenuRadioGroup = BMenu.RadioGroup;

export type MenuRadioItemProps = Omit<BMenu.RadioItem.Props, 'className'> & Slots & { className?: string };

const MenuRadioItem = React.forwardRef<HTMLDivElement, MenuRadioItemProps>(function MenuRadioItem(
  { leading, trailing, shortcut, className, children, ...rest },
  ref,
) {
  return (
    <BMenu.RadioItem ref={ref} className={cx('h-menu-item', className)} {...rest}>
      <ItemInner leading={leading} trailing={trailing} shortcut={shortcut} end={<BMenu.RadioItemIndicator className="h-menu-indicator" render={<Indicator />} />}>
        {children}
      </ItemInner>
    </BMenu.RadioItem>
  );
});

const MenuGroup = React.forwardRef<HTMLDivElement, Omit<BMenu.Group.Props, 'className'> & { className?: string }>(function MenuGroup(
  { className, ...rest },
  ref,
) {
  return <BMenu.Group ref={ref} className={cx('h-menu-group', className)} {...rest} />;
});

const MenuGroupLabel = React.forwardRef<HTMLDivElement, Omit<BMenu.GroupLabel.Props, 'className'> & { className?: string }>(function MenuGroupLabel(
  { className, ...rest },
  ref,
) {
  return <BMenu.GroupLabel ref={ref} className={cx('h-menu-group-label', className)} {...rest} />;
});

const MenuSeparator = React.forwardRef<HTMLDivElement, { className?: string }>(function MenuSeparator({ className }, ref) {
  return <BMenu.Separator ref={ref} className={cx('h-menu-separator', className)} />;
});

/** 하위 메뉴. 안에 SubmenuTrigger와 Content를 둔다 */
function MenuSubmenu(props: BMenu.SubmenuRoot.Props) {
  return (
    <SubmenuContext.Provider value={true}>
      <BMenu.SubmenuRoot {...props} />
    </SubmenuContext.Provider>
  );
}

export type MenuSubmenuTriggerProps = Omit<BMenu.SubmenuTrigger.Props, 'className'> & Omit<Slots, 'shortcut'> & { className?: string };

const MenuSubmenuTrigger = React.forwardRef<HTMLDivElement, MenuSubmenuTriggerProps>(function MenuSubmenuTrigger(
  { leading, trailing, className, children, ...rest },
  ref,
) {
  return (
    <BMenu.SubmenuTrigger ref={ref} className={cx('h-menu-item', className)} {...rest}>
      <ItemInner
        leading={leading}
        trailing={trailing}
        end={
          <span className="h-menu-caret" aria-hidden>
            <Icon name="chevron-right" weight="bold" size={12} />
          </span>
        }
      >
        {children}
      </ItemInner>
    </BMenu.SubmenuTrigger>
  );
});

/* ── 프리셋 ── */

export type MenuEntry =
  | {
      label: React.ReactNode;
      leading?: React.ReactNode;
      trailing?: React.ReactNode;
      shortcut?: React.ReactNode;
      tone?: 'neutral' | 'danger';
      disabled?: boolean;
      onSelect?: () => void;
      /** 주면 링크 항목 */
      href?: string;
      key?: React.Key;
    }
  | 'separator';

export type MenuProps = Pick<BMenu.Root.Props, 'open' | 'defaultOpen' | 'onOpenChange' | 'onOpenChangeComplete' | 'modal'> &
  Pick<MenuContentProps, 'side' | 'align' | 'sideOffset' | 'anchor' | 'maxHeight' | 'minWidth' | 'container' | 'className'> & {
    trigger?: React.ReactElement;
    items?: MenuEntry[];
    /** items 대신 Menu.Item 등을 직접 */
    children?: React.ReactNode;
  };

function MenuPreset({ trigger, items, children, side, align = 'end', sideOffset, anchor, maxHeight, minWidth, container, className, ...root }: MenuProps) {
  return (
    <MenuRoot {...root}>
      {trigger && <MenuTrigger render={trigger} />}
      <MenuContent side={side} align={align} sideOffset={sideOffset} anchor={anchor} maxHeight={maxHeight} minWidth={minWidth} container={container} className={className}>
        {items ? renderMenuEntries(items) : children}
      </MenuContent>
    </MenuRoot>
  );
}

/**
 * Menu: `<Menu trigger items />` 프리셋이면서 조합형이다.
 * Root / Trigger / Content / Header / Item / LinkItem / CheckboxItem / RadioGroup / RadioItem / Group / GroupLabel / Separator / Submenu / SubmenuTrigger
 */
export const Menu = Object.assign(MenuPreset, {
  Root: MenuRoot,
  Trigger: MenuTrigger,
  Content: MenuContent,
  Header: MenuHeader,
  Item: MenuItem,
  LinkItem: MenuLinkItem,
  CheckboxItem: MenuCheckboxItem,
  RadioGroup: MenuRadioGroup,
  RadioItem: MenuRadioItem,
  Group: MenuGroup,
  GroupLabel: MenuGroupLabel,
  Separator: MenuSeparator,
  Submenu: MenuSubmenu,
  SubmenuTrigger: MenuSubmenuTrigger,
});
