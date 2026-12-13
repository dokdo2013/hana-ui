/* Hana UI React: Accordion (같은 꼴 제목 목록 접기). 한 덩어리 접기는 Collapsible */
import * as React from 'react';
import { Accordion as BAccordion } from '@base-ui/react/accordion';
import { cx } from '../internal';
import { Icon } from './icon';

export type AccordionItem = { value?: string; title: React.ReactNode; content: React.ReactNode; disabled?: boolean };

export type AccordionProps = {
  items: AccordionItem[];
  /** 펼친 항목들(value, 없으면 순번 문자열) */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** 여러 개를 함께 펼친다 */
  multiple?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

export function Accordion({ items, value, defaultValue, onValueChange, multiple, className, style, ref }: AccordionProps) {
  return (
    <BAccordion.Root
      ref={ref}
      className={cx('h-acc', className)}
      style={style}
      value={value}
      defaultValue={defaultValue}
      multiple={multiple}
      onValueChange={(v) => onValueChange?.(v as string[])}
    >
      {items.map((it, i) => (
        <BAccordion.Item key={it.value ?? i} value={it.value ?? String(i)} disabled={it.disabled} className="h-acc-item">
          <BAccordion.Header className="h-acc-header">
            <BAccordion.Trigger className="h-acc-trigger">
              <span className="h-acc-title">{it.title}</span>
              <Icon name="chevron-down" weight="bold" size="sm" />
            </BAccordion.Trigger>
          </BAccordion.Header>
          <BAccordion.Panel className="h-acc-panel">
            <div className="h-acc-inner">{it.content}</div>
          </BAccordion.Panel>
        </BAccordion.Item>
      ))}
    </BAccordion.Root>
  );
}
