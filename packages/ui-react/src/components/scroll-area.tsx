/* Hana UI React: ScrollArea (정해진 높이·폭 안에서 스크롤, 얇은 막대) */
import * as React from 'react';
import { ScrollArea as BScrollArea } from '@base-ui/react/scroll-area';
import { cx } from '../internal';

export type ScrollAreaProps = {
  /** 스크롤 방향 */
  orientation?: 'vertical' | 'horizontal' | 'both';
  /** 이 높이를 넘으면 스크롤(숫자는 px) */
  maxHeight?: number | string;
  /** 고정 높이(남은 높이를 채울 때 '100%') */
  height?: number | string;
  /** 막대: auto(스크롤·hover 때만) · always */
  scrollbar?: 'auto' | 'always';
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
  children?: React.ReactNode;
};

const px = (v: number | string | undefined) => (typeof v === 'number' ? `${v}px` : v);

export function ScrollArea({ orientation = 'vertical', maxHeight, height, scrollbar = 'auto', className, style, ref, children, ...rest }: ScrollAreaProps) {
  const v = orientation !== 'horizontal';
  const h = orientation !== 'vertical';
  return (
    <BScrollArea.Root
      ref={ref}
      className={cx('h-scroll', className)}
      style={{ height: px(height), ...style }}
      data-scrollbar={scrollbar}
      data-orientation={orientation}
    >
      <BScrollArea.Viewport className="h-scroll-viewport" style={{ maxHeight: px(maxHeight) }} aria-label={rest['aria-label']} tabIndex={rest['aria-label'] ? 0 : undefined}>
        <BScrollArea.Content className="h-scroll-content">{children}</BScrollArea.Content>
      </BScrollArea.Viewport>
      {v && (
        <BScrollArea.Scrollbar orientation="vertical" className="h-scroll-bar">
          <BScrollArea.Thumb className="h-scroll-thumb" />
        </BScrollArea.Scrollbar>
      )}
      {h && (
        <BScrollArea.Scrollbar orientation="horizontal" className="h-scroll-bar">
          <BScrollArea.Thumb className="h-scroll-thumb" />
        </BScrollArea.Scrollbar>
      )}
      {v && h && <BScrollArea.Corner />}
    </BScrollArea.Root>
  );
}
