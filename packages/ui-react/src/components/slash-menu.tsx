/* Hana UI React: SlashMenu ('/' 명령 목록), useSlashMenu */
import * as React from 'react';
import { cx } from '../internal';

export type SlashCommand = {
  /** '/' 뒤 이름 */
  name: string;
  /** 인자 자리 글(예: '<모델>') */
  hint?: string;
  /** 오른쪽 흐린 글 */
  description?: React.ReactNode;
  leading?: React.ReactNode;
  keywords?: string[];
  disabled?: boolean;
};

export type UseSlashMenuOptions = {
  commands: SlashCommand[];
  /** 입력칸 글(PromptInput value) */
  value: string;
  /** 고르면 부른다. 보통 입력칸을 '/이름 '으로 바꾼다 */
  onSelect: (command: SlashCommand) => void;
  /** 이 정규식이 맞을 때 연다. 첫 묶음이 찾는 말(기본: 글 전체가 '/낱말') */
  pattern?: RegExp;
};

let uid = 0;

/** 입력칸 글을 보고 '/' 명령 목록을 열고, ↑↓ Enter Tab Esc를 처리한다 */
export function useSlashMenu({ commands, value, onSelect, pattern = /^\/(\S*)$/ }: UseSlashMenuOptions) {
  const [id] = React.useState(() => `h-slash-${++uid}`);
  const [active, setActive] = React.useState(0);
  const [dismissed, setDismissed] = React.useState<string | null>(null);
  const match = pattern.exec(value);
  const query = match ? (match[1] ?? '').toLowerCase() : null;
  const items = React.useMemo(() => {
    if (query == null) return [];
    const starts: SlashCommand[] = [];
    const contains: SlashCommand[] = [];
    for (const c of commands) {
      const n = c.name.toLowerCase();
      if (n.startsWith(query)) starts.push(c);
      else if (query && (n.includes(query) || c.keywords?.some((k) => k.toLowerCase().includes(query)))) contains.push(c);
    }
    return [...starts, ...contains];
  }, [commands, query]);
  const open = query != null && dismissed !== value && items.length > 0;

  React.useEffect(() => setActive(0), [query]);
  React.useEffect(() => {
    if (dismissed !== null && dismissed !== value) setDismissed(null);
  }, [value, dismissed]);

  const pick = React.useCallback(
    (c: SlashCommand | undefined) => {
      if (!c || c.disabled) return;
      onSelect(c);
    },
    [onSelect],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!open || e.nativeEvent.isComposing) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const d = e.key === 'ArrowDown' ? 1 : -1;
      setActive((a) => (a + d + items.length) % items.length);
    } else if (e.key === 'Enter' || e.key === 'Tab') {
      if (e.shiftKey) return;
      e.preventDefault();
      pick(items[active]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setDismissed(value);
    }
  };

  return {
    open,
    query: query ?? '',
    items,
    active,
    setActive,
    select: pick,
    close: () => setDismissed(value),
    listId: id,
    /** 입력칸(PromptInput.Textarea)에 펼쳐 넣는다 */
    inputProps: {
      onKeyDown,
      role: 'combobox' as const,
      'aria-autocomplete': 'list' as const,
      'aria-expanded': open,
      'aria-controls': open ? id : undefined,
      'aria-activedescendant': open && items[active] ? `${id}-${active}` : undefined,
    },
  };
}

export type SlashMenuState = ReturnType<typeof useSlashMenu>;

export type SlashMenuProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> & {
  ref?: React.Ref<HTMLDivElement>;
  /** useSlashMenu가 돌려준 값 */
  state: SlashMenuState;
  /** top은 입력창 위로 뜬다(PromptInput.Root 안에 둘 때), inline은 흐름 안에 */
  placement?: 'top' | 'inline';
  'aria-label'?: string;
};

/** 명령 목록. PromptInput.Root 안에 두면 입력창 위에 뜬다 */
export function SlashMenu({ ref, state, placement = 'top', className, 'aria-label': ariaLabel = 'Commands', ...rest }: SlashMenuProps) {
  const list = React.useRef<HTMLDivElement | null>(null);
  React.useEffect(() => {
    if (!state.open) return;
    const el = list.current?.querySelector<HTMLElement>(`[data-index="${state.active}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [state.active, state.open]);
  if (!state.open) return null;
  return (
    <div ref={ref} className={cx('h-slash', 'h-chat-pop', className)} data-placement={placement} {...rest}>
      <div ref={list} id={state.listId} role="listbox" aria-label={ariaLabel} className="h-slash-list">
        {state.items.map((c, i) => (
          <div
            key={c.name}
            id={`${state.listId}-${i}`}
            data-index={i}
            role="option"
            aria-selected={i === state.active}
            aria-disabled={c.disabled || undefined}
            data-highlighted={i === state.active || undefined}
            data-disabled={c.disabled || undefined}
            className="h-slash-item"
            onMouseMove={() => state.active !== i && state.setActive(i)}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => state.select(c)}
          >
            {c.leading != null && <span className="h-slash-leading">{c.leading}</span>}
            <span className="h-slash-name">/{c.name}</span>
            {c.hint && <span className="h-slash-hint">{c.hint}</span>}
            {c.description != null && <span className="h-slash-desc">{c.description}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
