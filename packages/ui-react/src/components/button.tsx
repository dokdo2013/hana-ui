/* Hana UI React: ButtonProps, Button */
import * as React from 'react';
import { useRender } from '@base-ui/react/use-render';
import { cx } from '../internal';
import { Spinner } from './spinner';
import { Kbd } from './kbd';

/* ── Button ── */
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'inverse';
export type ButtonTone = 'neutral' | 'danger' | 'on-media';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export type ButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  /** 강조 수준. outline은 테두리만 있는 버튼 */
  variant?: ButtonVariant;
  /** 글자·테두리 색. danger는 빨간 글자(ghost·outline·secondary), on-media는 영상·사진 위 어두운 바탕 */
  tone?: ButtonTone;
  /** 높이 28 / 32 / 40 / 52px */
  size?: ButtonSize;
  /** pill이면 알약 모양 */
  shape?: 'default' | 'pill';
  loading?: boolean;
  block?: boolean;
  /** 글자 앞 아이콘 */
  icon?: React.ReactNode;
  /** 글자 뒤 아이콘 */
  iconEnd?: React.ReactNode;
  /** 끝 단축키 자리. 문자열이면 Kbd로 그린다 */
  shortcut?: React.ReactNode;
  /** 주면 <a href>로 그린다. 라우터 링크는 render로 */
  href?: string;
  target?: string;
  rel?: string;
  /** 다른 요소로 그린다(Base UI useRender). 예: render={<Link href="/kb" />} */
  render?: useRender.RenderProp;
  ref?: React.Ref<HTMLElement>;
  children?: React.ReactNode;
};

const SPINNER_SIZE = { xs: 'xs', sm: 'sm', md: 'sm', lg: 'md' } as const;

export function Button({
  variant = 'primary',
  tone = 'neutral',
  size = 'md',
  shape = 'default',
  loading,
  block,
  icon,
  iconEnd,
  shortcut,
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
}: ButtonProps) {
  const renderEl = render ?? (href ? <a href={href} target={target} rel={rel} /> : undefined);
  const nativeButton = !renderEl || (React.isValidElement(renderEl) && renderEl.type === 'button');
  const inactive = !!(disabled || loading);
  const iconOnly = children == null && !!(icon || iconEnd) && !shortcut;

  return useRender({
    defaultTagName: 'button',
    render: renderEl,
    ref: ref as React.Ref<HTMLButtonElement>,
    props: {
      ...rest,
      className: cx('h-btn', className),
      'data-variant': variant,
      'data-tone': tone === 'neutral' ? undefined : tone,
      'data-size': size,
      'data-shape': shape === 'pill' ? 'pill' : undefined,
      'data-loading': loading || undefined,
      'data-block': block || undefined,
      'data-icon-only': iconOnly || undefined,
      'data-disabled': disabled || undefined,
      'aria-busy': loading || undefined,
      type: nativeButton ? (type ?? 'button') : undefined,
      disabled: nativeButton ? disabled : undefined,
      'aria-disabled': !nativeButton && disabled ? true : undefined,
      tabIndex: !nativeButton && disabled ? -1 : rest.tabIndex,
      onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
        if (inactive) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      },
      children: (
        <>
          {icon}
          {children != null && <span className="h-btn-label">{children}</span>}
          {iconEnd}
          {shortcut != null && (typeof shortcut === 'string' ? <Kbd>{shortcut}</Kbd> : shortcut)}
          {loading && <Spinner size={SPINNER_SIZE[size]} />}
        </>
      ),
    },
  });
}
