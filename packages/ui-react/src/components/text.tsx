/* Hana UI React: TextVariant, TextColor, COLOR_VAR, Text, Heading */
import * as React from 'react';
import { cx } from '../internal';
import { Tag } from './tag';

/* ── Typography ── */
export type TextVariant = 'display' | 'title-1' | 'title-2' | 'title-3' | 'headline' | 'body-lg' | 'body' | 'label' | 'callout' | 'caption' | 'caption-2';

export type TextColor = 'primary' | 'secondary' | 'tertiary' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

const COLOR_VAR: Record<TextColor, string> = {
  primary: 'var(--color-text-primary)',
  secondary: 'var(--color-text-secondary)',
  tertiary: 'var(--color-text-tertiary)',
  accent: 'var(--color-accent-text)',
  success: 'var(--color-success-text)',
  warning: 'var(--color-warning-text)',
  danger: 'var(--color-danger-text)',
  info: 'var(--color-info-text)',
};

export function Text({
  as: Tag = 'span',
  variant = 'body',
  color,
  weight,
  mono,
  tabular,
  truncate,
  className,
  style,
  children,
}: {
  as?: React.ElementType;
  variant?: TextVariant;
  color?: TextColor;
  weight?: 'regular' | 'medium' | 'semibold';
  mono?: boolean;
  tabular?: boolean;
  truncate?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  return (
    <Tag
      className={cx(`h-text-${variant}`, mono && 'h-text-mono', tabular && 'h-text-num', className)}
      style={{
        margin: 0,
        color: color ? COLOR_VAR[color] : undefined,
        fontWeight: weight ? `var(--font-weight-${weight})` : undefined,
        ...(truncate ? { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } : null),
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

export function Heading({ level = 2, variant, ...rest }: { level?: 1 | 2 | 3 | 4; variant?: TextVariant } & Omit<React.ComponentProps<typeof Text>, 'as' | 'variant'>) {
  const v: TextVariant = variant ?? (level === 1 ? 'title-1' : level === 2 ? 'title-2' : level === 3 ? 'title-3' : 'headline');
  return <Text as={`h${level}`} variant={v} {...rest} />;
}
