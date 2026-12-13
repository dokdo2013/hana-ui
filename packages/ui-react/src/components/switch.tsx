/* Hana UI React: Switch */
import * as React from 'react';
import { Switch as BSwitch } from '@base-ui/react/switch';
import { cx } from '../internal';

export type SwitchProps = Omit<React.ComponentProps<typeof BSwitch.Root>, 'className' | 'render'> & {
  size?: 'sm' | 'md';
  /** 주면 이름 왼쪽, 스위치 오른쪽 행 꼴. 행 전체를 눌러 바꾼다 */
  label?: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export function Switch({ size = 'md', label, description, className, style, ...rest }: SwitchProps) {
  const sw = (
    <BSwitch.Root className={cx('h-switch', label == null && description == null && className)} style={label == null ? style : undefined} data-size={size} {...rest}>
      <BSwitch.Thumb className="h-switch-thumb" />
    </BSwitch.Root>
  );
  if (label == null && description == null) return sw;
  return (
    <label className={cx('h-switch-row', className)} style={style} data-disabled={rest.disabled || undefined}>
      <span className="h-choice-text">
        {label != null && <span className="h-choice-label">{label}</span>}
        {description != null && <span className="h-choice-desc">{description}</span>}
      </span>
      {sw}
    </label>
  );
}
