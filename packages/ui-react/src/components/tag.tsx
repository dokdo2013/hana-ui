/* Hana UI React: TagProps, Tag */
import * as React from 'react';
import { cx, type Tone } from '../internal';

/* ── Tag ── 쓰는 기준: packages/ui/guidelines/tag.md */
export type TagProps = React.HTMLAttributes<HTMLSpanElement> & {
  /** 뜻 색. violet은 상태가 아닌 분류(비공개·등급·기록)에만 */
  tone?: Tone;
  /** subtle 옅은 바탕(기본), outline 테두리만, overlay 썸네일·영상 위 어두운 반투명 */
  variant?: 'subtle' | 'outline' | 'overlay';
  /** sm 18px, md 22px */
  size?: 'sm' | 'md';
  /** 앞에 tone 색 점 */
  dot?: boolean;
  /** 앞 아이콘 자리(dot과 함께 쓰지 않는다) */
  leading?: React.ReactNode;
  ref?: React.Ref<HTMLSpanElement>;
};

export function Tag({ tone = 'neutral', variant = 'subtle', size = 'md', dot, leading, className, children, ref, ...rest }: TagProps) {
  return (
    <span
      ref={ref}
      className={cx('h-tag', className)}
      data-tone={tone}
      data-variant={variant}
      data-size={size}
      {...rest}
    >
      {dot ? <span className="h-tag-dot" aria-hidden /> : leading}
      {children}
    </span>
  );
}
