/* Hana UI React: KbdProps, Kbd */
import * as React from 'react';
import { cx } from '../internal';

/* ── Kbd ── */
export type KbdProps = React.HTMLAttributes<HTMLElement> & {
  /** sm 18px, md 22px. 버튼 안에서는 버튼 글자 색을 따른다 */
  size?: 'sm' | 'md';
  ref?: React.Ref<HTMLElement>;
};

/** 단축키 글자. 여러 키는 <Kbd>⌘</Kbd><Kbd>K</Kbd>처럼 나란히 두거나 <Kbd>⌘K</Kbd> 하나로 쓴다. */
export function Kbd({ size = 'md', className, ref, ...rest }: KbdProps) {
  return <kbd ref={ref} className={cx('h-kbd', className)} data-size={size} {...rest} />;
}
