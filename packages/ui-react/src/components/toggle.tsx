/* Hana UI React: ToggleProps, Toggle */
import * as React from 'react';
import { Toggle as BToggle } from '@base-ui/react/toggle';
import { cx } from '../internal';
import { ToggleLookContext } from './_toggle-context';

/* ── Toggle ── 눌림 상태가 있는 버튼(Base UI Toggle) */
export type ToggleProps = Omit<BToggle.Props<string>, 'className' | 'children'> & {
  /** 높이 28 / 32 / 40 / 52px. ToggleGroup 안에서는 그룹 값을 따른다 */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** 꺼짐 모습. 켜지면 옅은 강조 바탕 */
  variant?: 'ghost' | 'outline' | 'secondary';
  shape?: 'default' | 'pill';
  /** 글자 앞 아이콘. 글자가 없으면 정사각 아이콘 버튼 */
  icon?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLButtonElement>;
};

export function Toggle({ size, variant, shape, icon, className, children, ref, ...rest }: ToggleProps) {
  const look = React.useContext(ToggleLookContext);
  const s = size ?? look?.size ?? 'md';
  const v = variant ?? look?.variant ?? 'ghost';
  const sh = shape ?? look?.shape ?? 'default';
  return (
    <BToggle
      ref={ref}
      className={cx('h-btn', 'h-toggle', className)}
      data-variant={v}
      data-size={s}
      data-shape={sh === 'pill' ? 'pill' : undefined}
      data-icon-only={children == null && icon != null ? '' : undefined}
      {...rest}
    >
      {icon}
      {children != null && <span className="h-btn-label">{children}</span>}
    </BToggle>
  );
}
