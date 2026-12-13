/* Hana UI React: Suggestions (제안 칩 줄), Suggestion */
import * as React from 'react';
import { useRender } from '@base-ui/react/use-render';
import { cx } from '../internal';

export type SuggestionsProps = React.HTMLAttributes<HTMLDivElement> & {
  ref?: React.Ref<HTMLDivElement>;
  /** scroll은 한 줄 가로 스크롤, wrap은 줄바꿈 */
  layout?: 'scroll' | 'wrap';
};
export function Suggestions({ ref, layout = 'scroll', className, ...rest }: SuggestionsProps) {
  return <div ref={ref} className={cx('h-suggestions', className)} data-layout={layout} {...rest} />;
}

export type SuggestionProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onSelect'> & {
  ref?: React.Ref<HTMLButtonElement>;
  /** 누르면 보낼 글. 없으면 children 글 */
  value?: string;
  onSelect?: (value: string) => void;
  leading?: React.ReactNode;
  render?: useRender.RenderProp;
};
/** 제안 칩. 누르면 onSelect(value) */
export function Suggestion({ ref, value, onSelect, leading, render, className, children, onClick, type = 'button', ...rest }: SuggestionProps) {
  return useRender({
    render: render ?? <button type={type} />,
    ref,
    props: {
      className: cx('h-suggestion', className),
      onClick(e: React.MouseEvent<HTMLButtonElement>) {
        onClick?.(e);
        if (e.defaultPrevented) return;
        onSelect?.(value ?? (typeof children === 'string' ? children : ''));
      },
      children: (
        <>
          {leading}
          <span className="h-suggestion-label">{children}</span>
        </>
      ),
      ...rest,
    },
  });
}
