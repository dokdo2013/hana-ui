/* Hana UI React: Select */
import * as React from 'react';
import { Select as BSelect } from '@base-ui/react/select';
import { Icon } from './icon';
import { cx, usePortal, useControllableState } from '../internal';
import { FieldFrame, hasFrame, type FieldParts } from './_field';

export type SelectOption = {
  value: string;
  /** 항목 이름. 트리거에도 이것이 보인다 */
  label: React.ReactNode;
  /** 목록에서만 보이는 오른쪽 자리(개수·단축키) */
  trailing?: React.ReactNode;
  disabled?: boolean;
};
export type SelectGroup = { label: React.ReactNode; items: SelectOption[] };

const isGroup = (x: SelectOption | SelectGroup): x is SelectGroup => 'items' in x;

export type SelectProps = FieldParts & {
  items: Array<SelectOption | SelectGroup>;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placeholder?: React.ReactNode;
  /** 목록에 없는 현재 값을 트리거에 어떻게 보일지. 기본은 값 그대로 */
  formatMissing?: (value: string) => React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** 트리거 폭(px 또는 CSS 길이). 없으면 칸을 채운다 */
  width?: number | string;
  disabled?: boolean;
  readOnly?: boolean;
  name?: string;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

export function Select({
  items,
  value,
  defaultValue,
  onValueChange,
  open,
  defaultOpen,
  onOpenChange,
  placeholder = 'Select',
  formatMissing,
  size = 'lg',
  width,
  disabled,
  readOnly,
  name,
  label,
  description,
  error,
  required,
  'aria-label': ariaLabel,
  className,
  style,
  ref,
}: SelectProps) {
  const container = usePortal();
  const [cur, setCur] = useControllableState<string | null>({ value, defaultValue: defaultValue ?? null, onChange: onValueChange });
  const flat = items.flatMap((x) => (isGroup(x) ? x.items : [x]));
  const missing = cur != null && !flat.some((o) => o.value === cur) ? { value: cur, label: formatMissing ? formatMissing(cur) : cur } : null;
  const lookup = missing ? [missing, ...flat] : flat;
  const framed = hasFrame({ label, description, error });
  const invalid = error != null && error !== false;

  const renderItem = (o: SelectOption, hidden?: boolean) => (
    <BSelect.Item key={o.value} value={o.value} className="h-opt h-opt-row" disabled={o.disabled} data-missing={hidden ? '' : undefined}>
      <span className="h-opt-check-slot">
        <BSelect.ItemIndicator className="h-opt-check">
          <Icon name="check" weight="bold" size="" />
        </BSelect.ItemIndicator>
      </span>
      <BSelect.ItemText className="h-opt-text">{o.label}</BSelect.ItemText>
      {o.trailing != null && <span className="h-opt-trailing">{o.trailing}</span>}
    </BSelect.Item>
  );

  const select = (
    <BSelect.Root
      items={lookup.map(({ value: v, label: l }) => ({ value: v, label: l }))}
      value={cur}
      onValueChange={(v) => setCur(v as string | null)}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (o) => onOpenChange(o) : undefined}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      name={name}
    >
      <BSelect.Trigger
        ref={framed ? undefined : (ref as React.Ref<HTMLButtonElement>)}
        className={cx('h-select-trigger', !framed && className)}
        style={{ ...(width != null ? { width } : null), ...(framed ? null : style) }}
        data-size={size}
        {...(invalid ? { 'data-invalid': '', 'aria-invalid': true } : null)}
        aria-label={ariaLabel}
      >
        <BSelect.Value className="h-select-value" placeholder={placeholder} />
        <BSelect.Icon className="h-select-icon">
          <Icon name="chevron-up-down" size="" />
        </BSelect.Icon>
      </BSelect.Trigger>
      <BSelect.Portal container={container}>
        <BSelect.Positioner sideOffset={6} alignItemWithTrigger={false} className="h-select-positioner">
          <BSelect.Popup className="h-pop h-select-popup">
            <BSelect.List>
              {missing && renderItem(missing, true)}
              {items.map((x, i) =>
                isGroup(x) ? (
                  <BSelect.Group key={`g${i}`} className="h-opt-group">
                    <BSelect.GroupLabel className="h-opt-group-label">{x.label}</BSelect.GroupLabel>
                    {x.items.map((o) => renderItem(o))}
                  </BSelect.Group>
                ) : (
                  renderItem(x)
                ),
              )}
            </BSelect.List>
          </BSelect.Popup>
        </BSelect.Positioner>
      </BSelect.Portal>
    </BSelect.Root>
  );

  if (!framed) return select;
  return (
    <FieldFrame ref={ref} label={label} description={description} error={error} required={required} disabled={disabled} nativeLabel={false} className={className} style={style}>
      {select}
    </FieldFrame>
  );
}
