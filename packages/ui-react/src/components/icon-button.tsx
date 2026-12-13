/* Hana UI React: IconButtonProps, IconButton */
import * as React from 'react';
import { useRender } from '@base-ui/react/use-render';
import { cx } from '../internal';
import { Badge } from './badge';

/* ── IconButton ── */
export type IconButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  /** 접근성 이름(필수). 화면에 글자로 보이지 않는다 */
  label: string;
  /** 24 / 28 / 36 / 40px. 누르는 영역은 크기와 상관없이 최소 44px */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** plain 바탕 없음, soft 회색 원, filled 떠 있는 흰 원, inverse 진한 원(보내기), accent 강조 원 */
  variant?: 'plain' | 'soft' | 'filled' | 'inverse' | 'accent';
  /** 오른쪽 위 겹침 자리. 숫자면 Badge(99+)로 그린다 */
  badge?: React.ReactNode;
  /** 주면 <a href>로 그린다 */
  href?: string;
  target?: string;
  rel?: string;
  render?: useRender.RenderProp;
  ref?: React.Ref<HTMLElement>;
  children?: React.ReactNode;
};

export function IconButton({
  label,
  size = 'md',
  variant = 'plain',
  badge,
  href,
  target,
  rel,
  render,
  disabled,
  type,
  className,
  children,
  onClick,
  ref,
  ...rest
}: IconButtonProps) {
  const renderEl = render ?? (href ? <a href={href} target={target} rel={rel} /> : undefined);
  const nativeButton = !renderEl || (React.isValidElement(renderEl) && renderEl.type === 'button');
  const count = typeof badge === 'number' ? badge : undefined;
  const showBadge = count !== undefined ? count > 0 : badge != null && badge !== false;

  return useRender({
    defaultTagName: 'button',
    render: renderEl,
    ref: ref as React.Ref<HTMLButtonElement>,
    props: {
      title: label,
      ...rest,
      className: cx('h-iconbtn', className),
      'aria-label': count ? `${label} ${count}` : label,
      'data-size': size,
      'data-variant': variant,
      'data-disabled': disabled || undefined,
      type: nativeButton ? (type ?? 'button') : undefined,
      disabled: nativeButton ? disabled : undefined,
      'aria-disabled': !nativeButton && disabled ? true : undefined,
      tabIndex: !nativeButton && disabled ? -1 : rest.tabIndex,
      onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
        if (disabled) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      },
      children: (
        <>
          {children}
          {showBadge && (
            <span className="h-iconbtn-badge" aria-hidden>
              {count !== undefined ? <Badge count={count} size="sm" tone="danger" /> : badge}
            </span>
          )}
        </>
      ),
    },
  });
}
