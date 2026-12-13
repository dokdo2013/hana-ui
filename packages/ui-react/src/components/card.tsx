/* Hana UI React: Card. 머리·본문·끝 세 칸만 둔다 */
import * as React from 'react';
import { useRender } from '@base-ui/react/use-render';
import { cx, useLongPress } from '../internal';
import { linkRender, pressableDivProps } from './_nav-press';

export type CardProps = {
  variant?: 'filled' | 'outline' | 'inset';
  size?: 'sm' | 'md';
  /** 안쪽 여백. 기본은 size를 따르고, none이면 본문이 가장자리까지 닿는다(목록 카드) */
  padding?: 'none' | 'sm' | 'md';
  title?: React.ReactNode;
  /** title 옆 하나(개수·Tag) */
  trailing?: React.ReactNode;
  description?: React.ReactNode;
  /** 머리 오른쪽 동작 */
  action?: React.ReactNode;
  footer?: React.ReactNode;
  /** 카드 전체를 링크로. 라우터 링크는 render로 */
  href?: string;
  render?: React.ReactElement;
  onClick?: React.MouseEventHandler<HTMLElement>;
  onLongPress?: (e: React.PointerEvent | React.MouseEvent) => void;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLElement>;
  'aria-label'?: string;
  children?: React.ReactNode;
};

export function Card({
  variant = 'filled',
  size = 'md',
  padding,
  title,
  trailing,
  description,
  action,
  footer,
  href,
  render,
  onClick,
  onLongPress,
  className,
  style,
  ref,
  children,
  ...rest
}: CardProps) {
  const link = linkRender(render, href);
  const interactive = !!(link || onClick);
  const lp = useLongPress(onLongPress);
  const head = title !== undefined || description !== undefined || action !== undefined;
  return useRender({
    render: link,
    defaultTagName: 'div',
    ref,
    props: {
      ...(link ? {} : pressableDivProps(onClick)),
      ...lp,
      onClick,
      className: cx('h-card', className),
      style,
      'aria-label': rest['aria-label'],
      'data-variant': variant,
      'data-size': size,
      'data-padding': padding ?? size,
      'data-interactive': interactive ? '' : undefined,
      children: (
        <>
          {head && (
            <div className="h-card-header">
              <div className="h-card-heading">
                {(title !== undefined || trailing !== undefined) && (
                  <div className="h-card-title-row">
                    {title !== undefined && <div className="h-card-title">{title}</div>}
                    {trailing !== undefined && <div className="h-card-trailing">{trailing}</div>}
                  </div>
                )}
                {description !== undefined && <div className="h-card-description">{description}</div>}
              </div>
              {action !== undefined && <div className="h-card-action">{action}</div>}
            </div>
          )}
          {children !== undefined && children !== null && children !== false && <div className="h-card-body">{children}</div>}
          {footer !== undefined && <div className="h-card-footer">{footer}</div>}
        </>
      ),
    },
  });
}
