/* Hana UI React: Sidebar (넓은 화면 왼쪽 이동). compound: Sidebar.Root/Header/Search/Content/Group/GroupLabel/Item/Sub/Footer */
import * as React from 'react';
import { useRender } from '@base-ui/react/use-render';
import { Collapsible as BCollapsible } from '@base-ui/react/collapsible';
import { Tooltip as BTooltip } from '@base-ui/react/tooltip';
import { cx, useControllableState, useLongPress, usePortal } from '../internal';
import { Icon } from './icon';

type SidebarCtx = { collapsed: boolean; value?: string; select: (v: string) => void };
const SidebarContext = React.createContext<SidebarCtx>({ collapsed: false, select: () => {} });
/** 사이드바 안에서 rail(아이콘만) 상태를 읽는다 */
export const useSidebar = () => React.useContext(SidebarContext);

export type SidebarRootProps = {
  /** 아이콘만 남기는 rail 모드. 라벨은 툴팁으로 */
  collapsed?: boolean;
  /** 고른 항목(Sidebar.Item value와 맞으면 active) */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** 펼친 폭(기본 240) */
  width?: number | string;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLElement>;
  children?: React.ReactNode;
};

function SidebarRoot({ collapsed = false, value, defaultValue, onValueChange, width, className, style, ref, children, ...rest }: SidebarRootProps) {
  const [cur, setCur] = useControllableState<string | undefined>({
    value,
    defaultValue,
    onChange: (v) => v !== undefined && onValueChange?.(v),
  });
  return (
    <SidebarContext.Provider value={{ collapsed, value: cur, select: setCur }}>
      <BTooltip.Provider delay={300}>
        <nav
          ref={ref}
          className={cx('h-sidebar', className)}
          data-collapsed={collapsed || undefined}
          aria-label={rest['aria-label']}
          style={{ ...(width !== undefined ? ({ '--sidebar-width': typeof width === 'number' ? `${width}px` : width } as React.CSSProperties) : null), ...style }}
        >
          {children}
        </nav>
      </BTooltip.Provider>
    </SidebarContext.Provider>
  );
}

type SlotProps = { className?: string; style?: React.CSSProperties; children?: React.ReactNode };

function SidebarHeader({ className, style, children }: SlotProps) {
  return <div className={cx('h-sidebar-header', className)} style={style}>{children}</div>;
}
/** 검색칸 자리. rail에서는 숨는다 */
function SidebarSearch({ className, style, children }: SlotProps) {
  const { collapsed } = useSidebar();
  if (collapsed) return null;
  return <div className={cx('h-sidebar-search', className)} style={style}>{children}</div>;
}
/** 남은 높이를 채우고 넘치면 스크롤한다 */
function SidebarContent({ className, style, children }: SlotProps) {
  return <div className={cx('h-sidebar-content', className)} style={style}>{children}</div>;
}
function SidebarFooter({ className, style, children }: SlotProps) {
  return <div className={cx('h-sidebar-footer', className)} style={style}>{children}</div>;
}
function SidebarGroupLabel({ className, style, children, action }: SlotProps & { action?: React.ReactNode }) {
  const { collapsed } = useSidebar();
  if (collapsed) return <div className="h-sidebar-rule" role="separator" />;
  return (
    <div className={cx('h-sidebar-label', className)} style={style}>
      <span className="h-sidebar-label-text">{children}</span>
      {action && <span className="h-sidebar-label-action">{action}</span>}
    </div>
  );
}

export type SidebarGroupProps = SlotProps & {
  label?: React.ReactNode;
  /** 묶음 이름 오른쪽 동작(+ 버튼 등) */
  action?: React.ReactNode;
  /** 묶음 이름을 눌러 접고 편다 */
  collapsible?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

function SidebarGroup({ label, action, collapsible, open, defaultOpen = true, onOpenChange, className, style, children }: SidebarGroupProps) {
  const { collapsed } = useSidebar();
  const [isOpen, setOpen] = useControllableState({ value: open, defaultValue: defaultOpen, onChange: onOpenChange });
  if (!collapsible || collapsed)
    return (
      <div className={cx('h-sidebar-group', className)} style={style} role="group">
        {label !== undefined && <SidebarGroupLabel action={action}>{label}</SidebarGroupLabel>}
        <div className="h-sidebar-list">{children}</div>
      </div>
    );
  return (
    <BCollapsible.Root open={isOpen} onOpenChange={(o) => setOpen(o)} className={cx('h-sidebar-group', className)} style={style}>
      <div className="h-sidebar-label" data-collapsible>
        <BCollapsible.Trigger className="h-sidebar-label-trigger">
          <span className="h-sidebar-label-text">{label}</span>
          <Icon name="chevron-right" className="h-sidebar-caret" weight="bold" size={10} />
        </BCollapsible.Trigger>
        {action && <span className="h-sidebar-label-action">{action}</span>}
      </div>
      <BCollapsible.Panel className="h-sidebar-panel">
        <div className="h-sidebar-list">{children}</div>
      </BCollapsible.Panel>
    </BCollapsible.Root>
  );
}

export type SidebarItemProps = {
  /** Root value와 같으면 active */
  value?: string;
  /** value 없이 직접 정할 때 */
  active?: boolean;
  /** 앞 아이콘(rail에서 이것만 남는다) */
  icon?: React.ReactNode;
  /** 아이콘 대신 앞자리(아바타·점 등) */
  leading?: React.ReactNode;
  /** 뒤 자리: 상태 점·스피너·시간 */
  trailing?: React.ReactNode;
  /** 개수 알약 */
  count?: number;
  /** hover·focus 때 trailing 자리에 나오는 동작(⋯ 메뉴). 터치에서는 늘 보인다 */
  action?: React.ReactNode;
  disabled?: boolean;
  href?: string;
  render?: React.ReactElement;
  onClick?: React.MouseEventHandler<HTMLElement>;
  onLongPress?: (e: React.PointerEvent | React.MouseEvent) => void;
  /** rail 툴팁 글(기본은 children이 글이면 그것) */
  tooltip?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLElement>;
  children?: React.ReactNode;
};

function SidebarItem({
  value,
  active,
  icon,
  leading,
  trailing,
  count,
  action,
  disabled,
  href,
  render,
  onClick,
  onLongPress,
  tooltip,
  className,
  style,
  ref,
  children,
}: SidebarItemProps) {
  const ctx = useSidebar();
  const container = usePortal();
  const isActive = active ?? (value !== undefined && ctx.value === value);
  const link = render ?? (href !== undefined ? <a href={href} /> : undefined);
  const lp = useLongPress(onLongPress);
  const lead = icon ?? leading;
  const el = useRender({
    render: link,
    defaultTagName: 'button',
    ref,
    props: {
      ...lp,
      className: 'h-sidebar-item-button',
      type: link ? undefined : 'button',
      'aria-current': isActive ? 'page' : undefined,
      'aria-disabled': disabled || undefined,
      onClick: (e: React.MouseEvent<HTMLElement>) => {
        if (disabled) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
        if (!e.defaultPrevented && value !== undefined) ctx.select(value);
      },
      children: (
        <>
          {lead && <span className="h-sidebar-item-leading">{lead}</span>}
          <span className="h-sidebar-item-label">{children}</span>
          {count !== undefined && count > 0 && <span className="h-sidebar-count">{count > 999 ? '999+' : count}</span>}
          {trailing && <span className="h-sidebar-item-trailing">{trailing}</span>}
        </>
      ),
    },
  });
  const tip = tooltip ?? (typeof children === 'string' ? children : undefined);
  return (
    <div
      className={cx('h-sidebar-item', className)}
      style={style}
      data-active={isActive || undefined}
      data-disabled={disabled || undefined}
      data-has-action={action ? '' : undefined}
    >
      {ctx.collapsed && tip ? (
        <BTooltip.Root>
          <BTooltip.Trigger render={el} />
          <BTooltip.Portal container={container}>
            <BTooltip.Positioner side="right" sideOffset={10} style={{ zIndex: 'var(--z-index-tooltip)' as never }}>
              <BTooltip.Popup className="h-sidebar-tip">{tip}</BTooltip.Popup>
            </BTooltip.Positioner>
          </BTooltip.Portal>
        </BTooltip.Root>
      ) : (
        el
      )}
      {action && !ctx.collapsed && <span className="h-sidebar-item-action">{action}</span>}
    </div>
  );
}

/** 하위 항목 묶음(들여쓰기). rail에서는 숨는다 */
function SidebarSub({ className, style, children }: SlotProps) {
  const { collapsed } = useSidebar();
  if (collapsed) return null;
  return <div className={cx('h-sidebar-sub', className)} style={style} role="group">{children}</div>;
}

export type SidebarSimpleItem = Omit<SidebarItemProps, 'children'> & { value: string; label: React.ReactNode; items?: SidebarSimpleItem[] };
export type SidebarProps = Omit<SidebarRootProps, 'children'> & {
  groups: { label?: React.ReactNode; collapsible?: boolean; defaultOpen?: boolean; items: SidebarSimpleItem[] }[];
  header?: React.ReactNode;
  footer?: React.ReactNode;
  /** @deprecated onValueChange */
  onChange?: (value: string) => void;
};

/** 간단 꼴: groups 하나로 그린다. 자유롭게 짜려면 Sidebar.Root·Group·Item */
function SidebarSimple({ groups, header, footer, onChange, onValueChange, ...root }: SidebarProps) {
  const renderItem = ({ label, items, ...it }: SidebarSimpleItem): React.ReactNode => (
    <React.Fragment key={it.value}>
      <SidebarItem {...it}>{label}</SidebarItem>
      {items && items.length > 0 && <SidebarSub>{items.map(renderItem)}</SidebarSub>}
    </React.Fragment>
  );
  return (
    <SidebarRoot
      {...root}
      onValueChange={(v) => {
        onValueChange?.(v);
        onChange?.(v);
      }}
    >
      {header && <SidebarHeader>{header}</SidebarHeader>}
      <SidebarContent>
        {groups.map((g, i) => (
          <SidebarGroup key={i} label={g.label} collapsible={g.collapsible} defaultOpen={g.defaultOpen}>
            {g.items.map(renderItem)}
          </SidebarGroup>
        ))}
      </SidebarContent>
      {footer && <SidebarFooter>{footer}</SidebarFooter>}
    </SidebarRoot>
  );
}

export const Sidebar = Object.assign(SidebarSimple, {
  Root: SidebarRoot,
  Header: SidebarHeader,
  Search: SidebarSearch,
  Content: SidebarContent,
  Group: SidebarGroup,
  GroupLabel: SidebarGroupLabel,
  Item: SidebarItem,
  Sub: SidebarSub,
  Footer: SidebarFooter,
});
