/* Hana UI React: SegmentedControl (값 하나 고르기). 탭과 고르는 기준은 packages/ui/guidelines/tabs.md */
import * as React from 'react';
import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { cx, mergeRefs, useControllableState } from '../internal';

export type SegmentedControlItem = {
  value: string;
  label?: React.ReactNode;
  /** 앞 아이콘. 아이콘만 쓸 때는 aria-label을 준다 */
  icon?: React.ReactNode;
  count?: React.ReactNode;
  disabled?: boolean;
  'aria-label'?: string;
};

export type SegmentedControlProps = {
  items: SegmentedControlItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** @deprecated onValueChange */
  onChange?: (value: string) => void;
  size?: 'sm' | 'md';
  /** 칸을 가득 채워 같은 폭으로 */
  block?: boolean;
  /** 넘치면 가로로 민다 */
  scrollable?: boolean;
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

export function SegmentedControl({
  items,
  value,
  defaultValue,
  onValueChange,
  onChange,
  size = 'md',
  block,
  scrollable,
  disabled,
  className,
  style,
  ref,
  ...rest
}: SegmentedControlProps) {
  const [cur, setCur] = useControllableState<string>({
    value,
    defaultValue: defaultValue ?? items[0]?.value ?? '',
    onChange: (v) => {
      onValueChange?.(v);
      onChange?.(v);
    },
  });
  const own = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const el = own.current;
    if (!scrollable || !el || el.scrollWidth <= el.clientWidth) return;
    const on = el.querySelector<HTMLElement>('[data-pressed]');
    if (!on) return;
    if (on.offsetLeft < el.scrollLeft) el.scrollTo({ left: on.offsetLeft - 8 });
    else if (on.offsetLeft + on.offsetWidth > el.scrollLeft + el.clientWidth) el.scrollTo({ left: on.offsetLeft + on.offsetWidth - el.clientWidth + 8 });
  }, [cur, scrollable]);
  return (
    <ToggleGroup
      ref={mergeRefs(ref, own)}
      className={cx('h-seg', className)}
      style={style}
      data-size={size}
      data-block={block || undefined}
      data-scrollable={scrollable || undefined}
      aria-label={rest['aria-label']}
      disabled={disabled}
      value={[cur]}
      onValueChange={(v) => {
        if (!v.length) return;
        setCur(v[v.length - 1] as string);
      }}
    >
      {items.map((it) => (
        <Toggle key={it.value} value={it.value} disabled={it.disabled} className="h-seg-item" aria-label={it['aria-label']} data-icon-only={!it.label || undefined}>
          {it.icon && <span className="h-seg-icon">{it.icon}</span>}
          {it.label}
          {it.count !== undefined && it.count !== null && <span className="h-seg-count">{it.count}</span>}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}
