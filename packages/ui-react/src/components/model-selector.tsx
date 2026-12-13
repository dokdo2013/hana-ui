/* Hana UI React: ModelSelector (모델 고르기, Base UI Combobox 위) */
import * as React from 'react';
import { Combobox } from '@base-ui/react/combobox';
import { cx, usePortal } from '../internal';
import { ChatIcon } from './_chat';

export type ModelOption = {
  value: string;
  label: string;
  /** 묶음 이름(공급사). 같은 이름끼리 모인다 */
  group?: string;
  /** 앞 자리(공급사 로고) */
  leading?: React.ReactNode;
  /** 오른쪽 흐린 글(구독·종량, 문맥 길이 등) */
  trailing?: React.ReactNode;
  /** 이름 아래 짧은 글 */
  description?: React.ReactNode;
  /** 찾기에 함께 쓰는 낱말 */
  keywords?: string[];
  disabled?: boolean;
};

type Group = { value: string; items: ModelOption[] };

export type ModelSelectorProps = {
  models: ModelOption[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null, model: ModelOption | null) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 찾기 칸(기본 true) */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** 맞는 모델이 없을 때 글 */
  emptyText?: React.ReactNode;
  /** 고른 것이 없을 때 버튼 글 */
  placeholder?: React.ReactNode;
  /** 버튼을 통째로 바꾸기(Base UI render) */
  trigger?: React.ReactElement;
  /** 기본 버튼 꼴: ghost는 배경 없음(머리줄·도구줄), filled는 채움 */
  variant?: 'ghost' | 'filled';
  side?: 'top' | 'bottom';
  align?: 'start' | 'center' | 'end';
  /** 목록 아래 자리(고급 스위치 등) */
  footer?: React.ReactNode;
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
};

const norm = (s: string) => s.toLowerCase().replace(/\s+/g, '');

export function ModelSelector({
  models,
  value,
  defaultValue = null,
  onValueChange,
  open,
  defaultOpen,
  onOpenChange,
  searchable,
  searchPlaceholder = 'Search models',
  emptyText = 'No matching models',
  placeholder = 'Model',
  trigger,
  variant = 'ghost',
  side = 'bottom',
  align = 'start',
  footer,
  disabled,
  className,
  'aria-label': ariaLabel = 'Model',
}: ModelSelectorProps) {
  const container = usePortal();
  const byValue = React.useMemo(() => new Map(models.map((m) => [m.value, m])), [models]);
  const grouped = models.some((m) => m.group);
  const items = React.useMemo<ModelOption[] | Group[]>(() => {
    if (!grouped) return models;
    const map = new Map<string, ModelOption[]>();
    for (const m of models) {
      const g = m.group ?? '';
      if (!map.has(g)) map.set(g, []);
      map.get(g)!.push(m);
    }
    return Array.from(map, ([g, list]) => ({ value: g, items: list }));
  }, [models, grouped]);

  const toOption = (v: string | null | undefined) => (v == null ? null : byValue.get(v) ?? null);
  const showSearch = searchable ?? true;

  const renderItem = (m: ModelOption) => (
    <Combobox.Item key={m.value} value={m} disabled={m.disabled} className="h-model-item">
      {m.leading != null && <span className="h-model-leading">{m.leading}</span>}
      <span className="h-model-text">
        <span className="h-model-label">{m.label}</span>
        {m.description != null && <span className="h-model-desc">{m.description}</span>}
      </span>
      {m.trailing != null && <span className="h-model-trailing">{m.trailing}</span>}
      <span className="h-model-check">
        <Combobox.ItemIndicator render={<span />}>
          <ChatIcon name="check" weight="bold" />
        </Combobox.ItemIndicator>
      </span>
    </Combobox.Item>
  );

  return (
    <Combobox.Root<ModelOption>
      items={items as ModelOption[]}
      value={value === undefined ? undefined : toOption(value)}
      defaultValue={value === undefined ? toOption(defaultValue) : undefined}
      onValueChange={(v) => {
        const m = (v as ModelOption | null) ?? null;
        onValueChange?.(m ? m.value : null, m);
      }}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange ? (o) => onOpenChange(o) : undefined}
      itemToStringLabel={(m) => m.label}
      itemToStringValue={(m) => m.value}
      isItemEqualToValue={(a, b) => a.value === b.value}
      filter={(m, q) => {
        const query = norm(q);
        if (!query) return true;
        return [m.label, m.value, m.group ?? '', ...(m.keywords ?? [])].some((s) => norm(s).includes(query));
      }}
      disabled={disabled}
      autoHighlight
    >
      <Combobox.Trigger
        className={cx('h-model-trigger', className)}
        data-variant={variant}
        aria-label={ariaLabel}
        render={trigger}
      >
        {trigger ? undefined : (
          <>
            <Combobox.Value>
              {(m: ModelOption | null) =>
                m ? (
                  <>
                    {m.leading != null && <span className="h-model-leading">{m.leading}</span>}
                    <span className="h-model-trigger-label">{m.label}</span>
                  </>
                ) : (
                  <span className="h-model-trigger-label" data-placeholder="">
                    {placeholder}
                  </span>
                )
              }
            </Combobox.Value>
            <ChatIcon name="chevron-down" className="h-model-caret" weight="bold" aria-hidden />
          </>
        )}
      </Combobox.Trigger>
      <Combobox.Portal container={container}>
        <Combobox.Positioner side={side} align={align} sideOffset={6} collisionPadding={12} className="h-model-positioner">
          <Combobox.Popup className="h-chat-pop h-model-popup" aria-label={ariaLabel}>
            {showSearch && (
              <div className="h-model-search">
                <ChatIcon name="search" aria-hidden />
                <Combobox.Input placeholder={searchPlaceholder} className="h-model-input" />
              </div>
            )}
            <Combobox.Empty className="h-model-empty">{emptyText}</Combobox.Empty>
            <Combobox.List className="h-model-list">
              {grouped
                ? (g: Group) => (
                    <Combobox.Group key={g.value} items={g.items} className="h-model-group">
                      {g.value && <Combobox.GroupLabel className="h-model-group-label">{g.value}</Combobox.GroupLabel>}
                      <Combobox.Collection>{(m: ModelOption) => renderItem(m)}</Combobox.Collection>
                    </Combobox.Group>
                  )
                : (m: ModelOption) => renderItem(m)}
            </Combobox.List>
            {footer != null && <div className="h-model-footer">{footer}</div>}
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}
