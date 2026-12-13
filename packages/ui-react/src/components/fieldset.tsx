/* Hana UI React: Fieldset. 여러 칸을 legend 하나로 묶고 묶음 오류를 단다(Base UI Fieldset). */
import * as React from 'react';
import { Fieldset as BFieldset } from '@base-ui/react/fieldset';
import { cx } from '../internal';

export function Fieldset({
  legend,
  description,
  error,
  disabled,
  gap = 'md',
  className,
  style,
  ref,
  children,
}: {
  legend?: React.ReactNode;
  description?: React.ReactNode;
  /** 묶음 전체의 오류. 넘기면 data-invalid가 붙는다 */
  error?: React.ReactNode;
  disabled?: boolean;
  /** 안쪽 칸 사이 간격 */
  gap?: 'sm' | 'md' | 'lg';
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLFieldSetElement>;
  children: React.ReactNode;
}) {
  const id = React.useId();
  const invalid = error != null && error !== false;
  const describedBy = [description != null && `${id}-d`, invalid && `${id}-e`].filter(Boolean).join(' ') || undefined;
  return (
    <BFieldset.Root
      ref={ref}
      className={cx('h-fieldset', className)}
      style={style}
      disabled={disabled}
      data-invalid={invalid || undefined}
      data-gap={gap}
      aria-describedby={describedBy}
      aria-invalid={invalid || undefined}
    >
      {legend != null && <BFieldset.Legend className="h-fieldset-legend">{legend}</BFieldset.Legend>}
      {description != null && (
        <div id={`${id}-d`} className="h-field-desc h-fieldset-desc">
          {description}
        </div>
      )}
      <div className="h-fieldset-body">{children}</div>
      {invalid && error !== true && (
        <div id={`${id}-e`} className="h-field-error" role="alert">
          {error}
        </div>
      )}
    </BFieldset.Root>
  );
}
