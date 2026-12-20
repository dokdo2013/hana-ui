/* Hana UI React: Container */
import * as React from 'react';
import { cx } from '../internal';

export type ContainerSize = 'narrow' | 'wide' | 'full';
export type ContainerInset = 'page' | 'inline' | 'none';

export type ContainerProps = {
  /** 폭 단계: narrow 720(목록·문서·대화·설정), wide 1120(대시보드·카드 격자), full(지도·표·작업 화면). 숫자 폭은 받지 않는다 */
  size?: ContainerSize;
  /** 여백: page(좌우 여백 + 위 16·아래 32), inline(좌우 여백만), none */
  inset?: ContainerInset;
  /** 그릴 요소 */
  as?: 'div' | 'main' | 'section' | 'article';
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLElement>;
  children?: React.ReactNode;
};

/** 화면 본문 틀. 폭 단계와 좌우 여백을 한 곳에서 정해 모든 화면의 본문 시작선을 맞춘다 */
export function Container({ size = 'wide', inset = 'page', as = 'div', id, className, style, ref, children }: ContainerProps) {
  const Tag = as as React.ElementType;
  return (
    <Tag ref={ref} id={id} className={cx('h-container', className)} style={style} data-size={size} data-inset={inset}>
      {children}
    </Tag>
  );
}
