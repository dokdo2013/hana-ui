/* Hana UI React: TagInputProps, TagInput */
import * as React from 'react';
import { cx, useControllableState } from '../internal';
import { Chip } from './chip';

/* ── TagInput ── 낱말을 칩으로 모으는 입력칸 */
export type TagInputProps = {
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** 입력 중인 글(제어형) */
  inputValue?: string;
  onInputValueChange?: (text: string) => void;
  placeholder?: string;
  /** 칩 최대 개수. 차면 더 받지 않는다 */
  max?: number;
  /** 같은 낱말 다시 받기(기본 false) */
  allowDuplicates?: boolean;
  /** 받기 전에 거른다. false면 넣지 않는다 */
  validate?: (tag: string) => boolean;
  /** 이 글자를 치면 칩으로 만든다(기본 쉼표). Enter와 붙여넣기 줄바꿈은 늘 나눈다 */
  delimiters?: string[];
  size?: 'sm' | 'md';
  disabled?: boolean;
  'aria-invalid'?: boolean | 'true' | 'false';
  'aria-label'?: string;
  'aria-describedby'?: string;
  id?: string;
  name?: string;
  /** 칸 앞 자리(아이콘) */
  leading?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLInputElement>;
};

export function TagInput({
  value,
  defaultValue,
  onValueChange,
  inputValue,
  onInputValueChange,
  placeholder,
  max,
  allowDuplicates = false,
  validate,
  delimiters = [','],
  size = 'md',
  disabled,
  'aria-invalid': ariaInvalid,
  leading,
  className,
  style,
  name,
  ref,
  ...rest
}: TagInputProps) {
  const [tags, setTags] = useControllableState<string[]>({ value, defaultValue: defaultValue ?? [], onChange: onValueChange });
  const [text, setText] = useControllableState<string>({ value: inputValue, defaultValue: '', onChange: onInputValueChange });
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const full = max !== undefined && tags.length >= max;
  const invalid = ariaInvalid === true || ariaInvalid === 'true';

  const add = (raw: string[]) => {
    let next = tags;
    for (const r of raw) {
      const t = r.trim();
      if (!t) continue;
      if (max !== undefined && next.length >= max) break;
      if (!allowDuplicates && next.includes(t)) continue;
      if (validate && !validate(t)) continue;
      next = [...next, t];
    }
    if (next !== tags) setTags(next);
  };
  const splitter = React.useMemo(
    () => new RegExp(`[${['\n', '\r', '\t', ...delimiters].map((d) => d.replace(/[\]\\^-]/g, '\\$&')).join('')}]`),
    [delimiters],
  );
  const removeAt = (i: number) => {
    setTags(tags.filter((_, j) => j !== i));
    inputRef.current?.focus();
  };

  return (
    <div
      className={cx('h-taginput', className)}
      style={style}
      data-size={size}
      data-disabled={disabled || undefined}
      data-invalid={invalid || undefined}
      data-full={full || undefined}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          e.preventDefault();
          inputRef.current?.focus();
        }
      }}
    >
      {leading != null && <span className="h-taginput-leading">{leading}</span>}
      {tags.map((t, i) => (
        <Chip key={`${t}-${i}`} variant="input" size="sm" disabled={disabled} onRemove={() => removeAt(i)}>
          {t}
        </Chip>
      ))}
      <input
        ref={(node) => {
          inputRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) (ref as React.RefObject<HTMLInputElement | null>).current = node;
        }}
        {...rest}
        className="h-taginput-field"
        value={text}
        placeholder={tags.length ? undefined : placeholder}
        disabled={disabled}
        readOnly={full}
        aria-invalid={invalid || undefined}
        onChange={(e) => {
          const v = e.target.value;
          if (splitter.test(v)) {
            const parts = v.split(splitter);
            const last = parts.pop() ?? '';
            add(parts);
            setText(last);
          } else setText(v);
        }}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing || e.keyCode === 229) return; // 한글 조합 중
          if (e.key === 'Enter') {
            if (text.trim()) {
              e.preventDefault();
              add([text]);
              setText('');
            }
          } else if (delimiters.includes(e.key)) {
            e.preventDefault();
            add([text]);
            setText('');
          } else if (e.key === 'Backspace' && text === '' && tags.length) {
            e.preventDefault();
            setTags(tags.slice(0, -1));
          }
        }}
        onPaste={(e) => {
          const pasted = e.clipboardData.getData('text');
          if (!splitter.test(pasted)) return;
          e.preventDefault();
          add([text + pasted.split(splitter)[0], ...pasted.split(splitter).slice(1)]);
          setText('');
        }}
        onBlur={() => {
          if (text.trim()) {
            add([text]);
            setText('');
          }
        }}
      />
      {name && tags.map((t, i) => <input key={i} type="hidden" name={name} value={t} />)}
    </div>
  );
}
