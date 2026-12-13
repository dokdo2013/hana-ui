/* Hana UI React: Field. 아무 컨트롤에 label·description·error를 붙인다(Base UI Field). */
import * as React from 'react';
import { Field as BField } from '@base-ui/react/field';
import { cx } from '../internal';
import { FieldFrame, type FieldParts } from './_field';

export type FieldProps = FieldParts & {
  /** 묶은 컨트롤 전체를 끈다 */
  disabled?: boolean;
  /** Base UI 부품이 아닌 컨트롤(네이티브 input 등)의 id. label의 htmlFor가 된다 */
  htmlFor?: string;
  /** Select·Combobox처럼 label 요소로 누를 수 없는 컨트롤이면 false */
  nativeLabel?: boolean;
  name?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
  children: React.ReactNode;
};

function FieldBase(props: FieldProps) {
  return <FieldFrame {...props} />;
}

type ClassProp = { className?: string };
const FieldRoot = ({ className, ...p }: Omit<React.ComponentProps<typeof BField.Root>, 'className'> & ClassProp) => (
  <BField.Root className={cx('h-field', className)} {...p} />
);
const FieldLabel = ({ className, ...p }: Omit<React.ComponentProps<typeof BField.Label>, 'className'> & ClassProp) => (
  <BField.Label className={cx('h-field-label', className)} {...p} />
);
/** 맨 입력. size는 다른 입력 부품과 같은 이름·높이(sm 32, md 40, lg 52px) */
const FieldControl = ({ className, size = 'lg', ...p }: Omit<React.ComponentProps<typeof BField.Control>, 'className' | 'size'> & ClassProp & { size?: 'sm' | 'md' | 'lg' }) => (
  <BField.Control className={cx('h-input', className)} data-size={size} {...p} />
);
const FieldDescription = ({ className, ...p }: Omit<React.ComponentProps<typeof BField.Description>, 'className'> & ClassProp) => (
  <BField.Description className={cx('h-field-desc', className)} {...p} />
);
const FieldError = ({ className, ...p }: Omit<React.ComponentProps<typeof BField.Error>, 'className'> & ClassProp) => (
  <BField.Error className={cx('h-field-error', className)} {...p} />
);

/**
 * `<Field label description error>{컨트롤}</Field>` 꼴과
 * `Field.Root`·`Field.Label`·`Field.Control`·`Field.Description`·`Field.Error` 조합 꼴을 함께 준다.
 */
export const Field = Object.assign(FieldBase, {
  Root: FieldRoot,
  Label: FieldLabel,
  Control: FieldControl,
  Description: FieldDescription,
  Error: FieldError,
  Item: BField.Item,
});
