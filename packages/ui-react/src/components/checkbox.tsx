/* Hana UI React: Checkbox */
import * as React from 'react';
import { Checkbox as BCheckbox } from '@base-ui/react/checkbox';
import { Icon } from './icon';
import { cx } from '../internal';

export type CheckboxProps = Omit<React.ComponentProps<typeof BCheckbox.Root>, 'className' | 'render'> & {
  label?: React.ReactNode;
  /** 이름 아래 작은 줄 */
  description?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export function Checkbox({ label, description, indeterminate, className, style, ...rest }: CheckboxProps) {
  const box = (
    <BCheckbox.Root className="h-check" indeterminate={indeterminate} {...rest}>
      <BCheckbox.Indicator className="h-check-ind" keepMounted={false}>
        {indeterminate ? <Icon name="remove" weight="bold" size="" /> : <Icon name="check" weight="bold" size="" />}
      </BCheckbox.Indicator>
    </BCheckbox.Root>
  );
  if (label == null && description == null) {
    return className || style ? (
      <span className={className} style={style}>
        {box}
      </span>
    ) : (
      box
    );
  }
  return (
    <label className={cx('h-choice', className)} style={style} data-disabled={rest.disabled || undefined} data-described={description != null || undefined}>
      {box}
      <span className="h-choice-text">
        {label != null && <span className="h-choice-label">{label}</span>}
        {description != null && <span className="h-choice-desc">{description}</span>}
      </span>
    </label>
  );
}
