/* Hana UI React: CommandPalette, useCommandPalette */
import * as React from 'react';
import { Dialog as BDialog } from '@base-ui/react/dialog';
import { Autocomplete as BAutocomplete } from '@base-ui/react/autocomplete';
import { cx, usePortal, useControllableState } from '../internal';
import { Spinner } from './spinner';
import { Kbd } from './kbd';
import { Highlight } from './highlight';
import { Icon } from './icon';
import { useRetained } from './_overlay';

export type CommandItem = {
  id: string;
  /** 찾는 글자가 맞는 부분을 강조한다 */
  label: string;
  /** 앞 아이콘 */
  leading?: React.ReactNode;
  /** 뒤 보조 글(위치·단축키 등) */
  trailing?: React.ReactNode;
  /** label 말고도 찾을 낱말 */
  keywords?: string[];
  /** 주면 링크로 그린다(⌘ 클릭 새 탭) */
  href?: string;
  onSelect?: () => void;
  disabled?: boolean;
};

export type CommandGroup = {
  id: string;
  label?: React.ReactNode;
  items: CommandItem[];
  /** 묶음 끝 '더 보기' 줄. 고르면 onSelect를 부르고 닫지 않는다 */
  more?: { label?: React.ReactNode; onSelect: () => void };
};

export type CommandPaletteProps = {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  groups: CommandGroup[];
  /** 입력 글자 */
  query?: string;
  defaultQuery?: string;
  onQueryChange?: (query: string) => void;
  /** true(기본)면 안에서 label·keywords로 거른다. 서버가 거른 결과를 주면 false */
  filter?: boolean;
  /** 결과를 받는 중 */
  loading?: boolean;
  /** 실패 한 줄. 있으면 다시 시도 버튼과 함께 보인다 */
  error?: React.ReactNode;
  onRetry?: () => void;
  placeholder?: string;
  /** 맞는 결과가 없을 때 */
  emptyLabel?: React.ReactNode;
  /** 아래 줄. 기본은 키 표시(↑ ↓ ↵ esc) */
  footer?: React.ReactNode;
  /** 항목을 고르면(항목 onSelect 다음에) 부른다 */
  onSelect?: (item: CommandItem) => void;
  className?: string;
  container?: BDialog.Portal.Props['container'];
};

type Row = CommandItem & { more?: true; indent?: boolean };
type RowGroup = { id: string; label?: React.ReactNode; items: Row[] };

const norm = (s: string) => s.toLocaleLowerCase();

function matches(item: CommandItem, q: string) {
  if (!q) return true;
  const n = norm(q);
  return norm(item.label).includes(n) || (item.keywords ?? []).some((k) => norm(k).includes(n));
}

export function CommandPalette({
  open,
  defaultOpen = false,
  onOpenChange,
  groups,
  query,
  defaultQuery = '',
  onQueryChange,
  filter = true,
  loading,
  error,
  onRetry,
  placeholder = 'Search',
  emptyLabel = 'No results',
  footer,
  onSelect,
  className,
  container,
}: CommandPaletteProps) {
  const scoped = usePortal();
  const [isOpen, setOpen] = useControllableState({ value: open, defaultValue: defaultOpen, onChange: onOpenChange });
  const [q, setQ] = useControllableState({ value: query, defaultValue: defaultQuery, onChange: onQueryChange });
  const hintId = React.useId();

  /* 닫히는 동안은 열려 있을 때의 결과를 그대로 그린다. 글자는 닫힘 애니메이션이 끝난 뒤 비운다 */
  const shownGroups = useRetained(isOpen, groups);
  const shownLoading = useRetained(isOpen, loading);
  const shownError = useRetained(isOpen, error);

  const rows = React.useMemo<RowGroup[]>(
    () =>
      shownGroups
        .map((g) => {
          const items: Row[] = filter ? g.items.filter((it) => matches(it, q.trim())) : g.items;
          if (items.length && g.more) items.push({ id: `${g.id}::more`, label: '', more: true, indent: items.some((it) => it.leading), onSelect: g.more.onSelect });
          return { id: g.id, label: g.label, items };
        })
        .filter((g) => g.items.length > 0),
    [shownGroups, filter, q],
  );
  const moreLabel = React.useMemo(() => new Map(shownGroups.map((g) => [`${g.id}::more`, g.more?.label ?? 'Show more'])), [shownGroups]);

  const choose = (item: Row) => {
    if (item.more) {
      item.onSelect?.();
      return;
    }
    item.onSelect?.();
    onSelect?.(item);
    setOpen(false);
  };

  return (
    <BDialog.Root
      open={isOpen}
      onOpenChange={(next) => setOpen(next)}
      onOpenChangeComplete={(next) => {
        if (!next && query === undefined) setQ('');
      }}
    >
      <BDialog.Portal container={container ?? scoped}>
        <BDialog.Backdrop className="h-backdrop" />
        <BDialog.Viewport className="h-cmdk-viewport">
          <BDialog.Popup className={cx('h-cmdk', className)} aria-label="Commands" aria-busy={shownLoading || undefined}>
            <BAutocomplete.Root
              open
              inline
              items={rows}
              value={q}
              onValueChange={(v) => setQ(v)}
              filter={null}
              autoHighlight="always"
              keepHighlight
              itemToStringValue={(it: Row) => it.label}
            >
              <div className="h-cmdk-input-row">
                <Icon name="search" size="md" className="h-cmdk-input-icon" />
                <BAutocomplete.Input className="h-cmdk-input" placeholder={placeholder} aria-label={placeholder} aria-describedby={hintId} />
                {shownLoading && <Spinner size="sm" className="h-cmdk-spinner" />}
              </div>
              <div className="h-cmdk-body">
                {shownError ? (
                  <div className="h-cmdk-status" role="alert">
                    <span>{shownError}</span>
                    {onRetry && (
                      <button type="button" className="h-cmdk-retry" onClick={onRetry}>
                        Retry
                      </button>
                    )}
                  </div>
                ) : (
                  !shownLoading && <BAutocomplete.Empty className="h-cmdk-empty">{emptyLabel}</BAutocomplete.Empty>
                )}
                <BAutocomplete.List className="h-cmdk-list">
                  {(group: RowGroup) => (
                    <BAutocomplete.Group key={group.id} items={group.items} className="h-cmdk-group">
                      {group.label && <BAutocomplete.GroupLabel className="h-cmdk-group-label">{group.label}</BAutocomplete.GroupLabel>}
                      <BAutocomplete.Collection>
                        {(item: Row) => (
                          <BAutocomplete.Item
                            key={item.id}
                            value={item}
                            disabled={item.disabled}
                            className="h-cmdk-item"
                            data-more={item.more || undefined}
                            data-indent={item.indent || undefined}
                            render={item.href ? <a href={item.href} /> : undefined}
                            onClick={(e) => {
                              if (item.href && (e.metaKey || e.ctrlKey || e.shiftKey)) return;
                              choose(item);
                            }}
                          >
                            {item.more ? (
                              <span className="h-cmdk-text">{moreLabel.get(item.id)}</span>
                            ) : (
                              <>
                                {item.leading && (
                                  <span className="h-cmdk-leading" aria-hidden>
                                    {item.leading}
                                  </span>
                                )}
                                <span className="h-cmdk-text">
                                  <Highlight query={q.trim()} variant="bold">
                                    {item.label}
                                  </Highlight>
                                </span>
                                {item.trailing && <span className="h-cmdk-trailing">{item.trailing}</span>}
                              </>
                            )}
                          </BAutocomplete.Item>
                        )}
                      </BAutocomplete.Collection>
                    </BAutocomplete.Group>
                  )}
                </BAutocomplete.List>
              </div>
              <div className="h-cmdk-footer" id={hintId}>
                {footer ?? (
                  <>
                    <Kbd size="sm">↑</Kbd>
                    <Kbd size="sm">↓</Kbd>
                    <Kbd size="sm">↵</Kbd>
                    <Kbd size="sm">esc</Kbd>
                  </>
                )}
              </div>
            </BAutocomplete.Root>
          </BDialog.Popup>
        </BDialog.Viewport>
      </BDialog.Portal>
    </BDialog.Root>
  );
}

/**
 * ⌘K(맥)·Ctrl+K로 CommandPalette를 여닫는 훅.
 * const p = useCommandPalette(); <CommandPalette open={p.open} onOpenChange={p.onOpenChange} … />
 */
export function useCommandPalette({ key = 'k', enabled = true, defaultOpen = false }: { key?: string; enabled?: boolean; defaultOpen?: boolean } = {}) {
  const [open, setOpen] = React.useState(defaultOpen);
  React.useEffect(() => {
    if (!enabled) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.isComposing || !(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return;
      if (e.key.toLowerCase() !== key.toLowerCase()) return;
      e.preventDefault();
      setOpen((o) => !o);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [key, enabled]);
  const toggle = React.useCallback(() => setOpen((o) => !o), []);
  return { open, onOpenChange: setOpen, setOpen, toggle };
}
