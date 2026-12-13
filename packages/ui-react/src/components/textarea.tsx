/* Hana UI React: Textarea */
import * as React from 'react';
import { Field as BField } from '@base-ui/react/field';
import { cx, mergeRefs, useControllableState } from '../internal';
import { FieldFrame, hasFrame, type FieldParts } from './_field';

export type TextareaProps = FieldParts &
  Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'defaultValue' | 'rows'> & {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    /** 자동 높이의 최소 줄 수 */
    minRows?: number;
    /** 이 줄 수를 넘으면 안에서 스크롤한다. 없으면 끝없이 늘어난다 */
    maxRows?: number;
    /** false면 높이를 고정하고 손잡이로 늘린다 */
    autoResize?: boolean;
    /** 글자 크기와 안쪽 여백. 입력칸과 같은 이름 */
    size?: 'sm' | 'md' | 'lg';
    mono?: boolean;
    ref?: React.Ref<HTMLDivElement>;
    textareaRef?: React.Ref<HTMLTextAreaElement>;
  };

function useAutoHeight(el: React.RefObject<HTMLTextAreaElement | null>, value: string, minRows: number, maxRows: number | undefined, on: boolean) {
  React.useLayoutEffect(() => {
    const t = el.current;
    if (!t || !on) return;
    const cs = getComputedStyle(t);
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.5;
    const pad = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const border = parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
    t.style.height = 'auto';
    const content = t.scrollHeight - pad;
    const min = minRows * lh;
    const max = maxRows ? maxRows * lh : Infinity;
    const h = Math.min(Math.max(content, min), max);
    t.style.height = `${h + pad + border}px`;
    t.style.overflowY = content > max ? 'auto' : 'hidden';
  }, [el, value, minRows, maxRows, on]);
}

export function Textarea({
  label,
  description,
  error,
  required,
  value,
  defaultValue,
  onValueChange,
  onChange,
  minRows = 3,
  maxRows,
  autoResize = true,
  size = 'lg',
  mono,
  disabled,
  className,
  style,
  ref,
  textareaRef,
  ...rest
}: TextareaProps) {
  const [v, setV] = useControllableState<string>({ value, defaultValue: defaultValue ?? '', onChange: onValueChange });
  const inner = React.useRef<HTMLTextAreaElement>(null);
  useAutoHeight(inner, v, minRows, maxRows, autoResize);
  const framed = hasFrame({ label, description, error });
  const invalid = error != null && error !== false;

  const control = (
    <BField.Control
      ref={mergeRefs(inner, textareaRef) as React.Ref<HTMLInputElement>}
      render={<textarea rows={minRows} />}
      className={cx('h-textarea', !framed && className)}
      style={framed ? undefined : style}
      data-size={size}
      data-mono={mono ? '' : undefined}
      data-autoresize={autoResize ? '' : undefined}
      {...(invalid ? { 'data-invalid': '', 'aria-invalid': true } : null)}
      value={v}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
        onChange?.(e as unknown as React.ChangeEvent<HTMLTextAreaElement>);
        setV(e.target.value);
      }}
      disabled={disabled}
      required={required}
      {...(rest as object)}
    />
  );

  if (!framed) return control;
  return (
    <FieldFrame ref={ref} label={label} description={description} error={error} required={required} disabled={disabled} className={className} style={style}>
      {control}
    </FieldFrame>
  );
}
