/* Hana UI React: Combobox. 입력해서 목록에서 고른다. 단일·다중(Base UI Combobox). */
import * as React from 'react';
import { Combobox as BCombobox } from '@base-ui/react/combobox';
import { Icon } from './icon';
import { cx, usePortal, useControllableState } from '../internal';
import { FieldFrame, hasFrame, type FieldParts } from './_field';
import { MiniSpinner, OptionBody, isGroupList, type ComboGroup, type ComboOption } from './_combo';

export type ComboboxOption = ComboOption;
export type ComboboxGroup = ComboGroup<ComboOption>;

type Common = FieldParts & {
  items: ComboboxOption[] | ComboboxGroup[];
  placeholder?: string;
  /** 맞는 항목이 없을 때 */
  emptyText?: React.ReactNode;
  /** 비동기로 찾는 중. 오른쪽에 Spinner, 목록 위에 loadingText */
  loading?: boolean;
  loadingText?: React.ReactNode;
  inputValue?: string;
  defaultInputValue?: string;
  onInputValueChange?: (value: string) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** null이면 거르지 않는다(서버가 거른 결과를 items로 줄 때). 기본은 label 포함 검색 */
  filter?: null | ((option: ComboboxOption, query: string) => boolean);
  /** 맞는 부분 강조. 기본 true */
  highlight?: boolean;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  readOnly?: boolean;
  name?: string;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};
export type ComboboxProps =
  | (Common & { multiple?: false; value?: string | null; defaultValue?: string | null; onValueChange?: (value: string | null) => void })
  | (Common & { multiple: true; value?: string[]; defaultValue?: string[]; onValueChange?: (value: string[]) => void });

export function Combobox(props: ComboboxProps) {
  const {
    items,
    placeholder,
    emptyText = 'No results',
    loading,
    loadingText = 'Searching',
    inputValue,
    defaultInputValue,
    onInputValueChange,
    open,
    defaultOpen,
    onOpenChange,
    filter,
    highlight = true,
    size = 'lg',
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
  } = props;
  const multiple = props.multiple === true;
  const container = usePortal();
  const grouped = isGroupList<ComboboxOption>(items);
  const flat: ComboboxOption[] = grouped ? (items as ComboboxGroup[]).flatMap((g) => g.items) : (items as ComboboxOption[]);

  /* 비동기 결과가 바뀌어도 고른 값의 이름을 잃지 않게 본 항목을 기억한다 */
  const seen = React.useRef(new Map<string, ComboboxOption>());
  for (const o of flat) seen.current.set(o.value, o);
  const toOption = (v: string): ComboboxOption => seen.current.get(v) ?? { value: v, label: v };

  const [values, setValues] = useControllableState<string[] | string | null>({
    value: props.value as string[] | string | null | undefined,
    defaultValue: (props.defaultValue ?? (multiple ? [] : null)) as string[] | string | null,
    onChange: props.onValueChange as ((v: string[] | string | null) => void) | undefined,
  });
  const [query, setQuery] = useControllableState<string>({ value: inputValue, defaultValue: defaultInputValue ?? '', onChange: onInputValueChange });

  const selected: ComboboxOption[] | ComboboxOption | null = multiple
    ? ((values as string[] | null) ?? []).map(toOption)
    : values == null
      ? null
      : toOption(values as string);

  const framed = hasFrame({ label, description, error });
  const invalid = error != null && error !== false;
  const chips = multiple ? (selected as ComboboxOption[]) : [];

  const renderItem = (o: ComboboxOption) => (
    <BCombobox.Item key={o.value} value={o} className="h-opt h-opt-row" disabled={o.disabled}>
      <span className="h-opt-check-slot">
        <BCombobox.ItemIndicator className="h-opt-check">
          <Icon name="check" weight="bold" size="" />
        </BCombobox.ItemIndicator>
      </span>
      <OptionBody option={o} query={query} highlight={highlight} />
    </BCombobox.Item>
  );

  const root = (
    <BCombobox.Root<ComboboxOption, boolean>
      items={items as never}
      multiple={multiple}
      value={selected as never}
      onValueChange={(next: unknown) => {
        if (multiple) setValues(((next as ComboboxOption[] | null) ?? []).map((o) => o.value));
        else setValues((next as ComboboxOption | null)?.value ?? null);
      }}
      inputValue={query}
      onInputValueChange={(v) => setQuery(v)}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (o) => onOpenChange(o) : undefined}
      itemToStringLabel={(o: ComboboxOption) => o.label}
      itemToStringValue={(o: ComboboxOption) => o.value}
      isItemEqualToValue={(a: ComboboxOption, b: ComboboxOption) => a.value === b.value}
      filter={filter === null ? null : filter ? (o: ComboboxOption, q: string) => filter(o, q) : undefined}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      name={name}
    >
      <BCombobox.InputGroup
        ref={framed ? undefined : ref}
        className={cx('h-control h-combo', !framed && className)}
        style={framed ? undefined : style}
        data-size={size}
        data-multiple={multiple ? '' : undefined}
        data-invalid={invalid ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
      >
        {multiple ? (
          <BCombobox.Chips className="h-combo-chips">
            {chips.map((o) => (
              <BCombobox.Chip key={o.value} className="h-combo-chip" aria-label={o.label}>
                {o.label}
                <BCombobox.ChipRemove className="h-combo-chip-remove" aria-label={`Remove ${o.label}`}>
                  <Icon name="close" weight="bold" size="" />
                </BCombobox.ChipRemove>
              </BCombobox.Chip>
            ))}
            <BCombobox.Input className="h-control-input" placeholder={chips.length ? undefined : placeholder} aria-label={ariaLabel} {...(invalid ? { 'aria-invalid': true } : null)} />
          </BCombobox.Chips>
        ) : (
          <BCombobox.Input className="h-control-input" placeholder={placeholder} aria-label={ariaLabel} {...(invalid ? { 'aria-invalid': true } : null)} />
        )}
        {loading && (
          <span className="h-control-slot">
            <MiniSpinner />
          </span>
        )}
        {!multiple && (
          <BCombobox.Clear className="h-control-btn" aria-label="Clear">
            <Icon name="close" weight="bold" size="" />
          </BCombobox.Clear>
        )}
        <BCombobox.Trigger className="h-control-btn" aria-label="Open list">
          <Icon name="chevron-up-down" size="" />
        </BCombobox.Trigger>
      </BCombobox.InputGroup>
      <BCombobox.Portal container={container}>
        <BCombobox.Positioner sideOffset={6} className="h-select-positioner">
          <BCombobox.Popup className="h-pop h-combo-popup" aria-busy={loading || undefined}>
            <BCombobox.Status className="h-combo-status">{loading ? <div className="h-combo-note">{loadingText}</div> : null}</BCombobox.Status>
            <BCombobox.Empty className="h-combo-empty">{loading ? null : <div className="h-combo-note">{emptyText}</div>}</BCombobox.Empty>
            <BCombobox.List className="h-combo-list">
              {grouped
                ? (g: ComboboxGroup) => (
                    <BCombobox.Group key={g.label} items={g.items} className="h-opt-group">
                      <BCombobox.GroupLabel className="h-opt-group-label">{g.label}</BCombobox.GroupLabel>
                      <BCombobox.Collection>{(o: ComboboxOption) => renderItem(o)}</BCombobox.Collection>
                    </BCombobox.Group>
                  )
                : (o: ComboboxOption) => renderItem(o)}
            </BCombobox.List>
          </BCombobox.Popup>
        </BCombobox.Positioner>
      </BCombobox.Portal>
    </BCombobox.Root>
  );

  if (!framed) return root;
  return (
    <FieldFrame ref={ref} label={label} description={description} error={error} required={required} disabled={disabled} className={className} style={style}>
      {root}
    </FieldFrame>
  );
}
