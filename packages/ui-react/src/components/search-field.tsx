/* Hana UI React: SearchField */
import * as React from 'react';
import { Icon } from './icon';
import { cx, mergeRefs, useControllableState } from '../internal';
import { ControlButton, focusInputOnPointerDown } from './_field';

export type SearchFieldProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue' | 'onSubmit'> & {
  size?: 'sm' | 'md' | 'lg';
  /** 알약 모양. false면 입력칸 모서리 */
  pill?: boolean;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Enter(한글 조합 중 제외) */
  onSubmit?: (value: string) => void;
  /** 지우기 버튼이나 Esc로 비웠을 때 */
  onClear?: () => void;
  clearLabel?: string;
  /** 칸 안 입력 앞 자리. 거르기 칩을 둔다 */
  chips?: React.ReactNode;
  /** 오른쪽 자리(Spinner·Kbd) */
  trailing?: React.ReactNode;
  ref?: React.Ref<HTMLDivElement>;
  inputRef?: React.Ref<HTMLInputElement>;
};

export function SearchField({
  size = 'md',
  pill = true,
  value,
  defaultValue,
  onValueChange,
  onChange,
  onSubmit,
  onClear,
  onKeyDown,
  clearLabel = 'Clear',
  chips,
  trailing,
  placeholder = 'Search',
  disabled,
  className,
  style,
  ref,
  inputRef,
  ...rest
}: SearchFieldProps) {
  const [v, setV] = useControllableState<string>({ value, defaultValue: defaultValue ?? '', onChange: onValueChange });
  const inner = React.useRef<HTMLInputElement>(null);
  const clear = () => {
    setV('');
    onClear?.();
    inner.current?.focus();
  };
  return (
    <div
      ref={ref}
      role="search"
      className={cx('h-control h-search', className)}
      style={style}
      data-size={size}
      data-pill={pill ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      onPointerDown={focusInputOnPointerDown}
    >
      <span className="h-control-slot h-search-icon" aria-hidden>
        <Icon name="search" size="" />
      </span>
      {chips != null && <span className="h-search-chips">{chips}</span>}
      <input
        ref={mergeRefs(inner, inputRef)}
        className="h-control-input"
        type="search"
        enterKeyHint="search"
        value={v}
        placeholder={placeholder}
        aria-label={rest['aria-label'] ?? placeholder}
        disabled={disabled}
        onChange={(e) => {
          onChange?.(e);
          setV(e.target.value);
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented || e.nativeEvent.isComposing || e.keyCode === 229) return;
          if (e.key === 'Enter') {
            e.preventDefault();
            onSubmit?.(v);
          } else if (e.key === 'Escape' && v) {
            e.preventDefault();
            clear();
          }
        }}
        {...rest}
      />
      {v !== '' && !disabled && (
        <ControlButton label={clearLabel} onClick={clear}>
          <Icon name="close" weight="bold" size="" />
        </ControlButton>
      )}
      {trailing != null && (
        <span className="h-control-slot" data-slot="trailing">
          {trailing}
        </span>
      )}
    </div>
  );
}
