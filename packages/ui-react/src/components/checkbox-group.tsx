/* Hana UI React: CheckboxGroup. 여러 값을 배열로 쥔다. 전체 선택(부모) 체크박스를 둘 수 있다(Base UI CheckboxGroup). */
import * as React from 'react';
import { CheckboxGroup as BCheckboxGroup } from '@base-ui/react/checkbox-group';
import { cx, useControllableState } from '../internal';
import { Checkbox } from './checkbox';

export type CheckboxGroupItem = { value: string; label: React.ReactNode; description?: React.ReactNode; disabled?: boolean };

export function CheckboxGroup({
  items,
  value,
  defaultValue,
  onValueChange,
  label,
  description,
  error,
  selectAll,
  orientation = 'vertical',
  disabled,
  className,
  style,
  ref,
  children,
}: {
  /** 항목 목록. children으로 Checkbox를 직접 넣어도 된다(Checkbox에 name 대신 value를 준다) */
  items?: CheckboxGroupItem[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** 묶음 이름(legend 역할) */
  label?: React.ReactNode;
  description?: React.ReactNode;
  error?: React.ReactNode;
  /** 전체 선택 체크박스의 이름. 주면 맨 위에 둔다(일부만 골라지면 indeterminate) */
  selectAll?: React.ReactNode;
  orientation?: 'vertical' | 'horizontal';
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
  children?: React.ReactNode;
}) {
  const id = React.useId();
  const [cur, setCur] = useControllableState<string[]>({ value, defaultValue: defaultValue ?? [], onChange: onValueChange });
  const all = (items ?? []).filter((i) => !i.disabled).map((i) => i.value);
  const invalid = error != null && error !== false;
  return (
    <BCheckboxGroup
      ref={ref}
      className={cx('h-choice-group', className)}
      style={style}
      value={cur}
      onValueChange={(v) => setCur(v as string[])}
      allValues={selectAll != null ? all : undefined}
      disabled={disabled}
      data-orientation={orientation}
      data-invalid={invalid || undefined}
      aria-labelledby={label != null ? `${id}-l` : undefined}
      aria-describedby={[description != null && `${id}-d`, invalid && `${id}-e`].filter(Boolean).join(' ') || undefined}
    >
      {label != null && (
        <div id={`${id}-l`} className="h-choice-group-label">
          {label}
        </div>
      )}
      {description != null && (
        <div id={`${id}-d`} className="h-field-desc">
          {description}
        </div>
      )}
      <div className="h-choice-group-items">
        {selectAll != null && <Checkbox parent label={selectAll} />}
        {items?.map((it) => (
          <Checkbox key={it.value} value={it.value} label={it.label} description={it.description} disabled={it.disabled} data-child={selectAll != null ? '' : undefined} />
        ))}
        {children}
      </div>
      {invalid && error !== true && (
        <div id={`${id}-e`} className="h-field-error" role="alert">
          {error}
        </div>
      )}
    </BCheckboxGroup>
  );
}
