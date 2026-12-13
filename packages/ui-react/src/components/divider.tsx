/* Hana UI React: Divider */
import * as React from 'react';
import { Separator } from '@base-ui/react/separator';
import { cx } from '../internal';

export type DividerProps = {
  orientation?: 'horizontal' | 'vertical';
  /** 가로: 왼쪽을 목록 글 시작에 맞춰 띄운다. 세로: 위아래를 조금 띄운다 */
  inset?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

export function Divider({ inset, orientation = 'horizontal', className, style, ref }: DividerProps) {
  return <Separator ref={ref} className={cx('h-divider', className)} style={style} orientation={orientation} data-inset={inset || undefined} />;
}
