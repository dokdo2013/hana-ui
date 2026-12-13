/* Hana UI React: 입력 부품이 함께 쓰는 틀(label·description·error). export에서 빠진다. */
import * as React from 'react';
import { Field as BField } from '@base-ui/react/field';
import { cx } from '../internal';

/** 입력 부품 공통 자리. error가 있으면 invalid가 되고 description 대신 보인다. error={true}는 글 없이 invalid만. */
export type FieldParts = {
  label?: React.ReactNode;
  description?: React.ReactNode;
  error?: React.ReactNode;
  required?: boolean;
};

export const hasFrame = (p: FieldParts) => p.label != null || p.description != null || (p.error != null && p.error !== false);

export function FieldFrame({
  label,
  description,
  error,
  required,
  disabled,
  nativeLabel = true,
  htmlFor,
  name,
  className,
  style,
  ref,
  children,
}: FieldParts & {
  disabled?: boolean;
  /** Select·Combobox 트리거처럼 label 요소가 아닌 것을 가리킬 때 false */
  nativeLabel?: boolean;
  htmlFor?: string;
  name?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
  children: React.ReactNode;
}) {
  const invalid = error != null && error !== false;
  return (
    <BField.Root ref={ref} className={cx('h-field', className)} style={style} invalid={invalid || undefined} disabled={disabled} name={name}>
      {label != null && (
        <BField.Label className="h-field-label" htmlFor={htmlFor} nativeLabel={nativeLabel} render={nativeLabel ? undefined : <div />}>
          {label}
          {required && (
            <span className="h-field-required" aria-hidden>
              *
            </span>
          )}
        </BField.Label>
      )}
      {children}
      {description != null && !invalid && <BField.Description className="h-field-desc">{description}</BField.Description>}
      {invalid && error !== true && (
        <BField.Error className="h-field-error" match>
          {error}
        </BField.Error>
      )}
    </BField.Root>
  );
}

/** 칸 안 작은 버튼(지우기·보기·더하기). IconButton과 따로 두어 칸 높이에 맞춘다. */
export function ControlButton({ label, className, children, ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button type="button" className={cx('h-control-btn', className)} aria-label={label} title={label} {...rest}>
      {children}
    </button>
  );
}

/** 칸 빈 곳을 눌러도 입력에 포커스 */
export function focusInputOnPointerDown(e: React.PointerEvent<HTMLElement>) {
  const t = e.target as HTMLElement;
  if (t.closest('input, textarea, button, a, [role="button"]')) return;
  const input = e.currentTarget.querySelector<HTMLInputElement>('input:not([type="hidden"]), textarea');
  if (input && !input.disabled) {
    e.preventDefault();
    input.focus();
  }
}
