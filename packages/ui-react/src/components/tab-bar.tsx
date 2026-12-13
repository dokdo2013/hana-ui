/* Hana UI React: TabBar (휴대폰 아래 탭) */
import * as React from 'react';
import { useRender } from '@base-ui/react/use-render';
import { cx, useControllableState } from '../internal';

export type TabBarItem = {
  value: string;
  label: React.ReactNode;
  icon: React.ReactNode;
  /** 켜졌을 때 아이콘. 없으면 Phosphor 아이콘은 weight="fill"로 바꿔 그린다 */
  iconActive?: React.ReactNode;
  /** 숫자면 숫자 배지, true면 점 */
  badge?: number | boolean;
  /** 주면 <a>로 그린다. 라우터 링크는 render로 */
  href?: string;
  render?: React.ReactElement;
  onClick?: React.MouseEventHandler<HTMLElement>;
};

export type TabBarProps = {
  items: TabBarItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** @deprecated onValueChange */
  onChange?: (value: string) => void;
  /** 이 폭 이상에서 숨긴다(medium 840px, expanded 1200px) */
  hideAbove?: 'compact' | 'medium' | 'expanded';
  /** 화면 아래에 붙인다 */
  fixed?: boolean;
  /** 배지 숫자 최대(넘으면 99+) */
  max?: number;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLElement>;
};

function activeIcon(it: TabBarItem) {
  if (it.iconActive) return it.iconActive;
  const ic = it.icon;
  if (React.isValidElement(ic) && typeof ic.type !== 'string') return React.cloneElement(ic as React.ReactElement<{ weight?: string }>, { weight: 'fill' });
  return ic;
}

function TabBarButton({ item, active, max, onSelect }: { item: TabBarItem; active: boolean; max: number; onSelect: () => void }) {
  const link = item.render ?? (item.href !== undefined ? <a href={item.href} /> : undefined);
  const count = typeof item.badge === 'number' ? item.badge : undefined;
  const label = typeof item.label === 'string' ? item.label : undefined;
  const el = useRender({
    render: link,
    defaultTagName: 'button',
    props: {
      className: 'h-tabbar-item',
      type: link ? undefined : 'button',
      'aria-current': active ? 'page' : undefined,
      'aria-label': label && count ? `${label} ${count}` : undefined,
      'data-active': active ? '' : undefined,
      onClick: (e: React.MouseEvent<HTMLElement>) => {
        item.onClick?.(e);
        if (!e.defaultPrevented) onSelect();
      },
      children: (
        <>
          <span className="h-tabbar-icon">
            {active ? activeIcon(item) : item.icon}
            {count !== undefined && count > 0 && <span className="h-tabbar-badge" aria-hidden>{count > max ? `${max}+` : count}</span>}
            {item.badge === true && <span className="h-tabbar-badge" data-dot aria-hidden />}
          </span>
          <span className="h-tabbar-label">{item.label}</span>
        </>
      ),
    },
  });
  return el;
}

export function TabBar({ items, value, defaultValue, onValueChange, onChange, hideAbove, fixed, max = 99, className, style, ref, ...rest }: TabBarProps) {
  const [cur, setCur] = useControllableState<string | undefined>({
    value,
    defaultValue: defaultValue ?? items[0]?.value,
    onChange: (v) => {
      if (v === undefined) return;
      onValueChange?.(v);
      onChange?.(v);
    },
  });
  return (
    <nav ref={ref} className={cx('h-tabbar', className)} style={style} data-hide-above={hideAbove} data-fixed={fixed || undefined} aria-label={rest['aria-label']}>
      {items.map((it) => (
        <TabBarButton key={it.value} item={it} active={it.value === cur} max={max} onSelect={() => setCur(it.value)} />
      ))}
    </nav>
  );
}
