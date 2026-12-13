/* Hana UI React: Tabs (underline · pill). 고르는 기준은 packages/ui/guidelines/tabs.md */
import * as React from 'react';
import { Tabs as BTabs } from '@base-ui/react/tabs';
import { cx, mergeRefs } from '../internal';

export type TabsVariant = 'underline' | 'pill';
export type TabsSize = 'sm' | 'md';
export type TabsValue = string;
type ChangeDetails = Parameters<NonNullable<React.ComponentProps<typeof BTabs.Root>['onValueChange']>>[1];

const TabsContext = React.createContext<{ value: TabsValue | undefined; variant: TabsVariant; size: TabsSize }>({
  value: undefined,
  variant: 'underline',
  size: 'md',
});

export type TabsRootProps = {
  variant?: TabsVariant;
  size?: TabsSize;
  value?: TabsValue;
  defaultValue?: TabsValue;
  onValueChange?: (value: TabsValue, details: ChangeDetails) => void;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
  children?: React.ReactNode;
};

function TabsRoot({ variant = 'underline', size = 'md', value, defaultValue, onValueChange, className, style, ref, children }: TabsRootProps) {
  const [inner, setInner] = React.useState<TabsValue | undefined>(defaultValue);
  const current = value !== undefined ? value : inner;
  return (
    <TabsContext.Provider value={{ value: current, variant, size }}>
      <BTabs.Root
        ref={ref}
        className={cx('h-tabs', className)}
        style={style}
        data-variant={variant}
        data-size={size}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(v: TabsValue, d: ChangeDetails) => {
          if (value === undefined) setInner(v);
          onValueChange?.(v, d);
        }}
      >
        {children}
      </BTabs.Root>
    </TabsContext.Provider>
  );
}

export type TabsListProps = {
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
  'aria-label'?: string;
  /** 넘치면 줄을 바꾼다(기본은 가로 스크롤) */
  wrap?: boolean;
  /** 화살표로 옮기기만 해도 고른다 */
  activateOnFocus?: boolean;
  children?: React.ReactNode;
};

function TabsList({ className, style, ref, wrap, activateOnFocus, children, ...rest }: TabsListProps) {
  const { value, variant, size } = React.useContext(TabsContext);
  const own = React.useRef<HTMLDivElement>(null);
  // 고른 탭이 가려져 있으면 목록 안에서만 옆으로 민다(페이지는 움직이지 않는다)
  React.useEffect(() => {
    const list = own.current;
    if (!list || list.scrollWidth <= list.clientWidth) return;
    const tab = list.querySelector<HTMLElement>('[data-active]');
    if (!tab) return;
    const pad = 16;
    const l = tab.offsetLeft - pad;
    const r = tab.offsetLeft + tab.offsetWidth + pad;
    if (l < list.scrollLeft) list.scrollTo({ left: l });
    else if (r > list.scrollLeft + list.clientWidth) list.scrollTo({ left: r - list.clientWidth });
  }, [value]);
  return (
    <BTabs.List
      ref={mergeRefs(ref, own)}
      className={cx('h-tabs-list', className)}
      style={style}
      data-variant={variant}
      data-size={size}
      data-wrap={wrap || undefined}
      activateOnFocus={activateOnFocus}
      aria-label={rest['aria-label']}
    >
      {children}
      {!wrap && <BTabs.Indicator className="h-tabs-indicator" />}
    </BTabs.List>
  );
}

export type TabsTabProps = {
  value: TabsValue;
  /** 탭 이름 옆 개수 */
  count?: React.ReactNode;
  /** 이름 앞 아이콘 */
  leading?: React.ReactNode;
  disabled?: boolean;
  /** 주면 <a>로 그린다. 라우터 링크는 render로 */
  href?: string;
  /** 링크 탭: render={<Link href="/x" />} */
  render?: React.ReactElement;
  className?: string;
  ref?: React.Ref<HTMLElement>;
  onClick?: React.MouseEventHandler<HTMLElement>;
  children?: React.ReactNode;
};

function TabsTab({ value, count, leading, disabled, href, render, className, ref, onClick, children }: TabsTabProps) {
  const ctx = React.useContext(TabsContext);
  const link = render ?? (href !== undefined ? <a href={href} /> : undefined);
  const active = ctx.value === value;
  return (
    <BTabs.Tab
      ref={ref}
      value={value}
      disabled={disabled}
      className={cx('h-tab', className)}
      data-variant={ctx.variant}
      data-size={ctx.size}
      render={link}
      nativeButton={!link}
      aria-current={link && active ? 'page' : undefined}
      onClick={onClick}
    >
      {leading && <span className="h-tab-leading">{leading}</span>}
      <span className="h-tab-label">{children}</span>
      {count !== undefined && count !== null && <span className="h-tab-count">{count}</span>}
    </BTabs.Tab>
  );
}

export type TabsPanelProps = {
  value: TabsValue;
  keepMounted?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
  children?: React.ReactNode;
};

function TabsPanel({ value, keepMounted, className, style, ref, children }: TabsPanelProps) {
  return (
    <BTabs.Panel ref={ref} value={value} keepMounted={keepMounted} className={cx('h-tabs-panel', className)} style={style} data-variant={React.useContext(TabsContext).variant}>
      {children}
    </BTabs.Panel>
  );
}

export type TabsItem = {
  value: TabsValue;
  label: React.ReactNode;
  count?: React.ReactNode;
  leading?: React.ReactNode;
  disabled?: boolean;
  href?: string;
  render?: React.ReactElement;
  /** 없으면 패널 없이 목록만 그린다 */
  content?: React.ReactNode;
};

export type TabsProps = Omit<TabsRootProps, 'children'> & {
  items: TabsItem[];
  'aria-label'?: string;
  wrap?: boolean;
};

/** 간단 꼴: items 하나로 목록(과 패널)을 그린다. 자유롭게 짜려면 Tabs.Root·List·Tab·Panel */
function TabsSimple({ items, 'aria-label': label, wrap, defaultValue, value, ...root }: TabsProps) {
  const panels = items.some((it) => it.content !== undefined);
  return (
    <TabsRoot {...root} value={value} defaultValue={value === undefined ? (defaultValue ?? items[0]?.value) : undefined}>
      <TabsList aria-label={label} wrap={wrap}>
        {items.map((it) => (
          <TabsTab key={it.value} value={it.value} count={it.count} leading={it.leading} disabled={it.disabled} href={it.href} render={it.render}>
            {it.label}
          </TabsTab>
        ))}
      </TabsList>
      {panels &&
        items.map((it) => (
          <TabsPanel key={it.value} value={it.value}>
            {it.content}
          </TabsPanel>
        ))}
    </TabsRoot>
  );
}

export const Tabs = Object.assign(TabsSimple, { Root: TabsRoot, List: TabsList, Tab: TabsTab, Panel: TabsPanel });
