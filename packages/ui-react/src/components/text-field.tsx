/* Hana UI React: TextField */
import * as React from 'react';
import { Field as BField } from '@base-ui/react/field';
import { Icon } from './icon';
import { cx, mergeRefs, useControllableState } from '../internal';
import { ControlButton, FieldFrame, focusInputOnPointerDown, hasFrame, type FieldParts } from './_field';

export type TextFieldProps = FieldParts &
  Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue' | 'prefix'> & {
    size?: 'sm' | 'md' | 'lg';
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** 칸 안 왼쪽 자리(아이콘·접두 글자) */
    leading?: React.ReactNode;
    /** 칸 안 오른쪽 자리(Spinner·버튼). 지우기·보기 버튼 뒤에 온다 */
    trailing?: React.ReactNode;
    /** 값 뒤에 붙는 단위 글자(분, °C, 원) */
    suffix?: React.ReactNode;
    /** 값이 있으면 지우기 버튼을 보인다 */
    clearable?: boolean;
    onClear?: () => void;
    clearLabel?: string;
    /** type="password"일 때 보기 버튼. 기본 true */
    reveal?: boolean;
    /** 고정폭 글꼴(ID·토큰·커밋) */
    mono?: boolean;
    /** 바깥 요소 ref. 입력 요소는 inputRef */
    ref?: React.Ref<HTMLDivElement>;
    inputRef?: React.Ref<HTMLInputElement>;
  };

export function TextField({
  label,
  description,
  error,
  required,
  size = 'lg',
  value,
  defaultValue,
  onValueChange,
  onChange,
  leading,
  trailing,
  suffix,
  clearable,
  onClear,
  clearLabel = 'Clear',
  reveal = true,
  mono,
  type = 'text',
  disabled,
  readOnly,
  className,
  style,
  ref,
  inputRef,
  ...rest
}: TextFieldProps) {
  const [v, setV] = useControllableState<string>({ value, defaultValue: defaultValue ?? '', onChange: onValueChange });
  const [shown, setShown] = React.useState(false);
  const inner = React.useRef<HTMLInputElement>(null);
  const isPassword = type === 'password';
  const framed = hasFrame({ label, description, error });
  const invalid = error != null && error !== false;

  const control = (
    <div
      ref={framed ? undefined : ref}
      className={cx('h-control', !framed && className)}
      style={framed ? undefined : style}
      data-size={size}
      data-invalid={invalid ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      data-mono={mono ? '' : undefined}
      onPointerDown={focusInputOnPointerDown}
    >
      {leading != null && (
        <span className="h-control-slot" data-slot="leading">
          {leading}
        </span>
      )}
      <BField.Control
        ref={mergeRefs(inner, inputRef)}
        className="h-control-input"
        type={isPassword && shown ? 'text' : type}
        value={v}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
          onChange?.(e);
          setV(e.target.value);
        }}
        disabled={disabled}
        readOnly={readOnly}
        required={required}
        {...(invalid ? { 'aria-invalid': true } : null)}
        {...(rest as object)}
      />
      {suffix != null && <span className="h-control-suffix">{suffix}</span>}
      {clearable && v !== '' && !disabled && !readOnly && (
        <ControlButton
          label={clearLabel}
          onClick={() => {
            setV('');
            onClear?.();
            inner.current?.focus();
          }}
        >
          <Icon name="close" weight="bold" size="" />
        </ControlButton>
      )}
      {isPassword && reveal && (
        <ControlButton label={shown ? 'Hide' : 'Show'} aria-pressed={shown} disabled={disabled} onClick={() => setShown((s) => !s)}>
          {shown ? <Icon name="eye-off" size="" /> : <Icon name="eye" size="" />}
        </ControlButton>
      )}
      {trailing != null && (
        <span className="h-control-slot" data-slot="trailing">
          {trailing}
        </span>
      )}
    </div>
  );

  if (!framed) return control;
  return (
    <FieldFrame ref={ref} label={label} description={description} error={error} required={required} disabled={disabled} className={className} style={style}>
      {control}
    </FieldFrame>
  );
}
