/* Hana UI React: Autocomplete. 자유 입력 + 추천 목록(Base UI Autocomplete). 최근 검색·KB 찾기 */
import * as React from 'react';
import { Autocomplete as BAutocomplete } from '@base-ui/react/autocomplete';
import { Icon } from './icon';
import { cx, usePortal, useControllableState } from '../internal';
import { FieldFrame, hasFrame, type FieldParts } from './_field';
import { MiniSpinner, OptionBody, isGroupList, type ComboGroup, type ComboOption } from './_combo';

export type AutocompleteOption = ComboOption;
export type AutocompleteGroup = ComboGroup<ComboOption>;

export type AutocompleteProps = FieldParts & {
  items: AutocompleteOption[] | AutocompleteGroup[];
  /** 입력 글자 */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** 항목을 고르거나 Enter를 눌렀을 때 */
  onSubmit?: (value: string, option?: AutocompleteOption) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placeholder?: string;
  emptyText?: React.ReactNode;
  loading?: boolean;
  loadingText?: React.ReactNode;
  /** null이면 거르지 않는다(서버 결과) */
  filter?: null | ((option: AutocompleteOption, query: string) => boolean);
  highlight?: boolean;
  /** list: 목록만, both: 첫 항목을 입력에 미리 채움 */
  mode?: 'list' | 'both';
  /** 칸 왼쪽 자리. 기본 돋보기 */
  leading?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  pill?: boolean;
  disabled?: boolean;
  name?: string;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

export function Autocomplete({
  items,
  value,
  defaultValue,
  onValueChange,
  onSubmit,
  open,
  defaultOpen,
  onOpenChange,
  placeholder,
  emptyText = 'No results',
  loading,
  loadingText = 'Searching',
  filter,
  highlight = true,
  mode = 'list',
  leading = <Icon name="search" size="" />,
  size = 'lg',
  pill,
  disabled,
  name,
  label,
  description,
  error,
  required,
  'aria-label': ariaLabel,
  className,
  style,
  ref,
}: AutocompleteProps) {
  const container = usePortal();
  const [q, setQ] = useControllableState<string>({ value, defaultValue: defaultValue ?? '', onChange: onValueChange });
  const grouped = isGroupList<AutocompleteOption>(items);
  const flat: AutocompleteOption[] = grouped ? (items as AutocompleteGroup[]).flatMap((g) => g.items) : (items as AutocompleteOption[]);
  const framed = hasFrame({ label, description, error });
  const invalid = error != null && error !== false;

  const renderItem = (o: AutocompleteOption) => (
    <BAutocomplete.Item key={o.value} value={o} className="h-opt h-opt-row" disabled={o.disabled} onClick={() => onSubmit?.(o.label, o)}>
      <OptionBody option={o} query={q} highlight={highlight} />
    </BAutocomplete.Item>
  );

  const root = (
    <BAutocomplete.Root
      items={items as never}
      value={q}
      onValueChange={(v) => setQ(v)}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (o) => onOpenChange(o) : undefined}
      itemToStringValue={(o: AutocompleteOption) => o.label}
      filter={filter === null ? null : filter ? (o: AutocompleteOption, s: string) => filter(o, s) : undefined}
      mode={mode}
      disabled={disabled}
      required={required}
      name={name}
    >
      <BAutocomplete.InputGroup
        ref={framed ? undefined : ref}
        className={cx('h-control h-combo', !framed && className)}
        style={framed ? undefined : style}
        data-size={size}
        data-pill={pill ? '' : undefined}
        data-invalid={invalid ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
      >
        {leading != null && (
          <span className="h-control-slot" data-slot="leading" aria-hidden>
            {leading}
          </span>
        )}
        <BAutocomplete.Input
          className="h-control-input"
          placeholder={placeholder}
          aria-label={ariaLabel}
          {...(invalid ? { 'aria-invalid': true } : null)}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key !== 'Enter' || e.nativeEvent.isComposing || e.keyCode === 229) return;
            const active = (e.currentTarget.getAttribute('aria-activedescendant') ?? '') !== '';
            if (!active) onSubmit?.(q, flat.find((o) => o.label === q));
          }}
        />
        {loading && (
          <span className="h-control-slot">
            <MiniSpinner />
          </span>
        )}
        <BAutocomplete.Clear className="h-control-btn" aria-label="Clear">
          <Icon name="close" weight="bold" size="" />
        </BAutocomplete.Clear>
      </BAutocomplete.InputGroup>
      <BAutocomplete.Portal container={container}>
        <BAutocomplete.Positioner sideOffset={6} className="h-select-positioner">
          <BAutocomplete.Popup className="h-pop h-combo-popup" aria-busy={loading || undefined}>
            <BAutocomplete.Status className="h-combo-status">{loading ? <div className="h-combo-note">{loadingText}</div> : null}</BAutocomplete.Status>
            <BAutocomplete.Empty className="h-combo-empty">{loading || !q ? null : <div className="h-combo-note">{emptyText}</div>}</BAutocomplete.Empty>
            <BAutocomplete.List className="h-combo-list">
              {grouped
                ? (g: AutocompleteGroup) => (
                    <BAutocomplete.Group key={g.label} items={g.items} className="h-opt-group">
                      <BAutocomplete.GroupLabel className="h-opt-group-label">{g.label}</BAutocomplete.GroupLabel>
                      <BAutocomplete.Collection>{(o: AutocompleteOption) => renderItem(o)}</BAutocomplete.Collection>
                    </BAutocomplete.Group>
                  )
                : (o: AutocompleteOption) => renderItem(o)}
            </BAutocomplete.List>
          </BAutocomplete.Popup>
        </BAutocomplete.Positioner>
      </BAutocomplete.Portal>
    </BAutocomplete.Root>
  );

  if (!framed) return root;
  return (
    <FieldFrame ref={ref} label={label} description={description} error={error} required={required} disabled={disabled} className={className} style={style}>
      {root}
    </FieldFrame>
  );
}
