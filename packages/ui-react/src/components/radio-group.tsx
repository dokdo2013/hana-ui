/* Hana UI React: RadioGroup */
import * as React from 'react';
import { Radio as BRadio } from '@base-ui/react/radio';
import { RadioGroup as BRadioGroup } from '@base-ui/react/radio-group';
import { cx, useControllableState } from '../internal';

export type RadioGroupItem = {
  value: string;
  label: React.ReactNode;
  /** 이름 아래 작은 줄 */
  description?: React.ReactNode;
  /** 그림 선택지(card 꼴 위쪽 그림·색 견본·아바타) */
  media?: React.ReactNode;
  disabled?: boolean;
};

export function RadioGroup({
  items,
  value,
  defaultValue,
  onValueChange,
  variant = 'default',
  columns,
  orientation = 'vertical',
  label,
  description,
  error,
  disabled,
  name,
  required,
  className,
  style,
  ref,
}: {
  items: RadioGroupItem[];
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string) => void;
  /** default: 동그라미 + 글. card: 테두리 칸 전체를 누른다(설명·그림 선택지) */
  variant?: 'default' | 'card';
  /** 격자 열 수(card 꼴 그림 선택지) */
  columns?: number;
  orientation?: 'vertical' | 'horizontal';
  label?: React.ReactNode;
  description?: React.ReactNode;
  error?: React.ReactNode;
  disabled?: boolean;
  name?: string;
  required?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
}) {
  const id = React.useId();
  const [cur, setCur] = useControllableState<string | null>({ value, defaultValue: defaultValue ?? null, onChange: onValueChange as (v: string | null) => void });
  const invalid = error != null && error !== false;
  return (
    <div className={cx('h-radio-field', className)} style={style} ref={ref}>
      {label != null && (
        <div id={`${id}-l`} className="h-choice-group-label">
          {label}
        </div>
      )}
      {description != null && (
        <div id={`${id}-d`} className="h-field-desc">
          {description}
        </div>
      )}
      <BRadioGroup
        className="h-radio-group"
        value={cur}
        onValueChange={(v) => setCur(v as string)}
        disabled={disabled}
        name={name}
        required={required}
        data-variant={variant}
        data-orientation={orientation}
        data-invalid={invalid || undefined}
        style={columns ? ({ '--h-radio-columns': columns } as React.CSSProperties) : undefined}
        data-columns={columns ? '' : undefined}
        aria-labelledby={label != null ? `${id}-l` : undefined}
        aria-describedby={[description != null && `${id}-d`, invalid && `${id}-e`].filter(Boolean).join(' ') || undefined}
      >
        {items.map((it) => (
          <label
            key={it.value}
            className="h-choice h-radio-item"
            data-disabled={disabled || it.disabled || undefined}
            data-checked={cur === it.value || undefined}
            data-media={it.media != null || undefined}
          >
            {it.media != null && <span className="h-radio-media">{it.media}</span>}
            <BRadio.Root value={it.value} className="h-radio" disabled={it.disabled} />
            <span className="h-choice-text">
              <span className="h-choice-label">{it.label}</span>
              {it.description != null && <span className="h-choice-desc">{it.description}</span>}
            </span>
          </label>
        ))}
      </BRadioGroup>
      {invalid && error !== true && (
        <div id={`${id}-e`} className="h-field-error" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}
