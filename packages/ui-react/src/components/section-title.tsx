/* Hana UI React: SectionTitle (목록·카드 묶음 위 작은 제목) */
import * as React from 'react';
import { cx } from '../internal';

export type SectionTitleProps = {
  children: React.ReactNode;
  /** 제목 옆 작은 글(개수·기간) */
  note?: React.ReactNode;
  /** 오른쪽 끝 동작(모두 보기 등) */
  trailing?: React.ReactNode;
  /** 제목 요소(기본 div). 문서 구조에 맞춰 h2·h3 */
  as?: 'div' | 'h2' | 'h3' | 'h4';
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

export function SectionTitle({ children, note, trailing, as: As = 'div', className, style, ref }: SectionTitleProps) {
  return (
    <div ref={ref} className={cx('h-section-title', className)} style={style}>
      <As className="h-section-title-text">{children}</As>
      {note !== undefined && <span className="h-section-title-note">{note}</span>}
      {trailing !== undefined && <span className="h-section-title-trailing">{trailing}</span>}
    </div>
  );
}
