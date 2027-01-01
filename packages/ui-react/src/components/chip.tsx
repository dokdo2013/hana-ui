/* Hana UI React: ChipProps, Chip, ChipGroupProps, ChipGroup */
import * as React from 'react';
import { Toggle as BToggle } from '@base-ui/react/toggle';
import { ToggleGroup as BToggleGroup } from '@base-ui/react/toggle-group';
import { useRender } from '@base-ui/react/use-render';
import { cx, useControllableState } from '../internal';
import { ChipGroupContext } from './_chip-context';

/* ── Chip ── */
export type ChipProps = {
  /** filter 눌러서 켜고 끔(기본), input ✕로 지움, assist 동작 하나 */
  variant?: 'filter' | 'input' | 'assist';
  /** filter: 켜짐(제어형) */
  selected?: boolean;
  /** filter: 처음 켜짐(비제어형) */
  defaultSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  /** ChipGroup 안에서 이 칩의 값 */
  value?: string;
  /** 글자 뒤 개수 */
  count?: React.ReactNode;
  /** 앞 아이콘·아바타 자리 */
  leading?: React.ReactNode;
  /** 흐리게(고를 수는 있다) */
  dim?: boolean;
  /** input: ✕를 누르거나 ✕에 포커스가 있을 때 Backspace·Delete를 누르면 부른다 */
  onRemove?: () => void;
  /** input: ✕ 버튼 접근성 이름(기본 "지우기") */
  removeLabel?: string;
  size?: 'sm' | 'md';
  disabled?: boolean;
  /** assist: 링크로 그린다 */
  href?: string;
  render?: useRender.RenderProp;
  onClick?: React.MouseEventHandler<HTMLElement>;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLElement>;
} & Omit<React.HTMLAttributes<HTMLElement>, 'onClick' | 'children' | 'className' | 'style' | 'defaultValue'>;

function ChipBody({ leading, children, count }: { leading?: React.ReactNode; children?: React.ReactNode; count?: React.ReactNode }) {
  return (
    <>
      {leading != null && <span className="h-chip-leading">{leading}</span>}
      {children != null && <span className="h-chip-label">{children}</span>}
      {count != null && <span className="h-chip-count">{count}</span>}
    </>
  );
}

const RemoveIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden>
    <path d="M4.5 4.5l7 7m0-7l-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export function Chip({
  variant = 'filter',
  selected,
  defaultSelected,
  onSelectedChange,
  value,
  count,
  leading,
  dim,
  onRemove,
  removeLabel = 'Remove',
  size,
  disabled,
  href,
  render,
  onClick,
  className,
  style,
  children,
  ref,
  ...rest
}: ChipProps) {
  const group = React.useContext(ChipGroupContext);
  const s = size ?? group?.size ?? 'md';
  const common = {
    className: cx('h-chip', className),
    style,
    'data-variant': variant,
    'data-size': s,
    'data-dim': dim || undefined,
  };

  if (variant === 'input') {
    return (
      <span
        ref={ref as React.Ref<HTMLSpanElement>}
        {...rest}
        {...common}
        data-disabled={disabled || undefined}
        onKeyDown={(e) => {
          rest.onKeyDown?.(e);
          if (!disabled && onRemove && (e.key === 'Backspace' || e.key === 'Delete')) {
            e.preventDefault();
            onRemove();
          }
        }}
      >
        <ChipBody leading={leading} count={count}>
          {children}
        </ChipBody>
        {onRemove && (
          <button
            type="button"
            className="h-chip-remove"
            aria-label={typeof children === 'string' ? `${children} ${removeLabel}` : removeLabel}
            disabled={disabled}
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
          >
            <RemoveIcon />
          </button>
        )}
      </span>
    );
  }

  if (variant === 'assist') {
    return <AssistChip {...rest} common={common} href={href} render={render} disabled={disabled} onClick={onClick} ref={ref} body={<ChipBody leading={leading} count={count}>{children}</ChipBody>} />;
  }

  // filter: Base UI Toggle. ChipGroup 안에서는 그룹이 눌림을 쥔다
  const inGroup = group !== null;
  return (
    <BToggle
      ref={ref as React.Ref<HTMLButtonElement>}
      {...(rest as Omit<BToggle.Props<string>, 'className'>)}
      {...common}
      value={value}
      pressed={inGroup ? undefined : selected}
      defaultPressed={inGroup ? undefined : defaultSelected}
      onPressedChange={inGroup ? undefined : (p) => onSelectedChange?.(p)}
      disabled={disabled}
      onClick={onClick as React.MouseEventHandler<HTMLButtonElement>}
    >
      <ChipBody leading={leading} count={count}>
        {children}
      </ChipBody>
    </BToggle>
  );
}

function AssistChip({
  common,
  href,
  render,
  disabled,
  onClick,
  ref,
  body,
  ...rest
}: {
  common: Record<string, unknown>;
  href?: string;
  render?: useRender.RenderProp;
  disabled?: boolean;
  onClick?: React.MouseEventHandler<HTMLElement>;
  ref?: React.Ref<HTMLElement>;
  body: React.ReactNode;
} & React.HTMLAttributes<HTMLElement>) {
  const renderEl = render ?? (href ? <a href={href} /> : undefined);
  const nativeButton = !renderEl || (React.isValidElement(renderEl) && renderEl.type === 'button');
  return useRender({
    defaultTagName: 'button',
    render: renderEl,
    ref: ref as React.Ref<HTMLButtonElement>,
    props: {
      ...rest,
      ...common,
      type: nativeButton ? 'button' : undefined,
      disabled: nativeButton ? disabled : undefined,
      'aria-disabled': !nativeButton && disabled ? true : undefined,
      'data-disabled': disabled || undefined,
      // 시맨틱이 아닌 커스텀 render(<div render>…)라도 onClick이 있으면 눌리는 칩: cursor: pointer
      'data-interactive': onClick || href ? '' : undefined,
      onClick: (e: React.MouseEvent<HTMLElement>) => {
        if (disabled) return e.preventDefault();
        onClick?.(e);
      },
      children: body,
    },
  });
}

/* ── ChipGroup ── 안에 <Chip value="…">(filter)를 둔다 */
export type ChipGroupProps = {
  /** 켜진 칩 값들(제어형). 하나만 고를 때도 배열 */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** 여러 개 고르기(기본 하나). 하나만 고를 때도 켜진 칩을 다시 누르면 꺼진다 */
  multiple?: boolean;
  /** scroll 한 줄 옆으로 밀기, wrap 줄바꿈(기본) */
  layout?: 'scroll' | 'wrap';
  /** 하나라도 켜지면 꺼진 칩을 흐리게 */
  dim?: boolean;
  size?: 'sm' | 'md';
  disabled?: boolean;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  ref?: React.Ref<HTMLDivElement>;
};

export function ChipGroup({
  value,
  defaultValue,
  onValueChange,
  multiple = false,
  layout = 'wrap',
  dim,
  size = 'md',
  disabled,
  className,
  style,
  children,
  ref,
  ...rest
}: ChipGroupProps) {
  const [current, setCurrent] = useControllableState<string[]>({ value, defaultValue: defaultValue ?? [], onChange: onValueChange });
  const ctx = React.useMemo(() => ({ size }), [size]);
  return (
    <ChipGroupContext.Provider value={ctx}>
      <BToggleGroup
        ref={ref}
        {...rest}
        className={cx('h-chip-group', className)}
        style={style}
        data-layout={layout}
        data-dim={dim || undefined}
        data-has-value={current.length > 0 || undefined}
        value={current}
        onValueChange={(v) => setCurrent(v)}
        multiple={multiple}
        disabled={disabled}
      >
        {children}
      </BToggleGroup>
    </ChipGroupContext.Provider>
  );
}
