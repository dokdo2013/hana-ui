/* Hana UI React: HighlightProps, Highlight */
import * as React from 'react';
import { cx } from '../internal';

/* ── Highlight ── */
export type HighlightProps = {
  /** 칠할 글. 문자열만 받는다 */
  children: string;
  /** 찾는 말. 문자열이면 띄어쓰기로 나눠 낱말마다 칠한다 */
  query: string | readonly string[];
  /** 대소문자 무시(기본 true) */
  ignoreCase?: boolean;
  /** fill 노란 바탕(기본), bold 굵은 글자만 */
  variant?: 'fill' | 'bold';
  className?: string;
  ref?: React.Ref<HTMLSpanElement>;
};

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function Highlight({ children, query, ignoreCase = true, variant = 'fill', className, ref }: HighlightProps) {
  const parts = React.useMemo(() => {
    const terms = (typeof query === 'string' ? query.split(/\s+/) : [...query])
      .map((t) => t.trim())
      .filter(Boolean)
      .sort((a, b) => b.length - a.length);
    if (!terms.length || !children) return [children];
    return children.split(new RegExp(`(${terms.map(escape).join('|')})`, ignoreCase ? 'giu' : 'gu'));
  }, [children, query, ignoreCase]);
  return (
    <span ref={ref} className={cx('h-highlight', className)}>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <mark key={i} className="h-mark" data-variant={variant}>
            {p}
          </mark>
        ) : (
          p
        ),
      )}
    </span>
  );
}
