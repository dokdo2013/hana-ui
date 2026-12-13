/* Hana UI React: NumberField. stepper(−/+ 버튼)와 plain(숫자 키보드 입력칸) 두 꼴(Base UI NumberField). */
import * as React from 'react';
import { NumberField as BNumberField } from '@base-ui/react/number-field';
import { Icon } from './icon';
import { cx } from '../internal';
import { FieldFrame, hasFrame, type FieldParts } from './_field';

export type NumberFieldProps = FieldParts & {
  /** stepper: −/+ 버튼과 가운데 값(목표 온도·시간). plain: 일반 입력칸 + 숫자 키보드(금액·큰 수) */
  variant?: 'stepper' | 'plain';
  size?: 'sm' | 'md' | 'lg';
  value?: number | null;
  defaultValue?: number;
  onValueChange?: (value: number | null, details: BNumberField.Root.ChangeEventDetails) => void;
  /** 손을 떼거나 칸을 벗어날 때 한 번 */
  onValueCommitted?: (value: number | null, details: BNumberField.Root.CommitEventDetails) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Shift·PageUp/PageDown 단위 */
  largeStep?: number;
  /** Alt 단위 */
  smallStep?: number;
  /** 값 표시 형식. 기본은 천 단위 구분 */
  format?: Intl.NumberFormatOptions;
  locale?: Intl.LocalesArgument;
  /** 값 뒤 단위(°C, 분, 원) */
  unit?: React.ReactNode;
  /** plain 꼴 앞 자리(₩ 등) */
  leading?: React.ReactNode;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  name?: string;
  id?: string;
  /** 마우스 휠로 값 바꾸기 */
  allowWheelScrub?: boolean;
  mono?: boolean;
  decrementLabel?: string;
  incrementLabel?: string;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
  inputRef?: React.Ref<HTMLInputElement>;
};

export function NumberField({
  label,
  description,
  error,
  required,
  variant = 'stepper',
  size = 'lg',
  unit,
  leading,
  placeholder,
  mono,
  decrementLabel = 'Decrement',
  incrementLabel = 'Increment',
  'aria-label': ariaLabel,
  className,
  style,
  ref,
  inputRef,
  disabled,
  ...root
}: NumberFieldProps) {
  const framed = hasFrame({ label, description, error });
  const invalid = error != null && error !== false;
  const stepper = variant === 'stepper';
  const field = (
    <BNumberField.Root
      ref={framed ? undefined : ref}
      className={cx('h-number', !framed && className)}
      style={framed ? undefined : style}
      inputRef={inputRef}
      required={required}
      disabled={disabled}
      data-variant={variant}
      {...root}
    >
      <BNumberField.Group className="h-control h-number-group" data-size={size} data-variant={variant} {...(invalid ? { 'data-invalid': '' } : null)} data-disabled={disabled ? '' : undefined} data-mono={mono ? '' : undefined}>
        {stepper ? (
          <BNumberField.Decrement className="h-number-btn" aria-label={decrementLabel}>
            <Icon name="remove" weight="bold" size="" />
          </BNumberField.Decrement>
        ) : (
          leading != null && (
            <span className="h-control-slot" data-slot="leading">
              {leading}
            </span>
          )
        )}
        <span className="h-number-value">
          <BNumberField.Input className="h-control-input h-number-input" placeholder={placeholder} aria-label={ariaLabel} {...(invalid ? { 'aria-invalid': true } : null)} />
          {unit != null && (
            <span className="h-control-suffix" aria-hidden>
              {unit}
            </span>
          )}
        </span>
        {stepper && (
          <BNumberField.Increment className="h-number-btn" aria-label={incrementLabel}>
            <Icon name="add" weight="bold" size="" />
          </BNumberField.Increment>
        )}
      </BNumberField.Group>
    </BNumberField.Root>
  );
  if (!framed) return field;
  return (
    <FieldFrame ref={ref} label={label} description={description} error={error} required={required} disabled={disabled} className={className} style={style}>
      {field}
    </FieldFrame>
  );
}
