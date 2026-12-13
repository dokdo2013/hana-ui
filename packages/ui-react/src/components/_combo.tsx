/* Hana UI React: Combobox·Autocomplete가 함께 쓰는 도우미. export에서 빠진다. */
import * as React from 'react';

export type ComboOption = {
  value: string;
  /** 거르기·칩·입력에 쓰는 글자 */
  label: string;
  /** 이름 아래 작은 줄 */
  description?: React.ReactNode;
  /** 앞 자리(아이콘·아바타) */
  leading?: React.ReactNode;
  /** 오른쪽 자리(개수) */
  trailing?: React.ReactNode;
  disabled?: boolean;
};
export type ComboGroup<T = ComboOption> = { label: string; items: T[] };

export const isGroupList = <T,>(items: readonly unknown[]): items is ComboGroup<T>[] =>
  items.length > 0 && typeof items[0] === 'object' && items[0] !== null && 'items' in (items[0] as object);

/** 맞는 부분을 <mark>로 */
export function Highlight({ text, query, on = true }: { text: string; query: string; on?: boolean }) {
  const q = query.trim();
  if (!on || !q) return <>{text}</>;
  const i = text.toLocaleLowerCase().indexOf(q.toLocaleLowerCase());
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="h-mark">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

export function OptionBody({ option, query, highlight }: { option: ComboOption; query: string; highlight: boolean }) {
  return (
    <>
      {option.leading != null && <span className="h-opt-leading">{option.leading}</span>}
      <span className="h-opt-text">
        <span className="h-opt-label">
          <Highlight text={option.label} query={query} on={highlight} />
        </span>
        {option.description != null && <span className="h-opt-desc">{option.description}</span>}
      </span>
      {option.trailing != null && <span className="h-opt-trailing">{option.trailing}</span>}
    </>
  );
}

export function MiniSpinner() {
  return (
    <svg className="h-spinner" data-size="sm" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
