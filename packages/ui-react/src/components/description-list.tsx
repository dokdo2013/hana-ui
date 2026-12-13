/* Hana UI React: DescriptionList */
import * as React from 'react';
import { cx, type Tone } from '../internal';

export type DescriptionListItem = {
  label: React.ReactNode;
  value: React.ReactNode;
  /** 고정폭 값(커밋·ID·경로) */
  mono?: boolean;
  /** 값 색 */
  tone?: Tone;
  key?: React.Key;
};

type Layout = { layout: 'inline' | 'stacked'; align: 'start' | 'end' };
const Ctx = React.createContext<Layout | null>(null);

export type DescriptionListProps = {
  items?: DescriptionListItem[];
  /** inline: 라벨 왼쪽·값 오른쪽 한 줄. stacked: 라벨 위·값 아래 */
  layout?: 'inline' | 'stacked';
  /** inline 라벨 칸 폭. 주면 값이 라벨 바로 옆에서 시작한다 */
  labelWidth?: number | string;
  /** 값 정렬. 기본은 labelWidth가 있으면 start, 없으면 end */
  align?: 'start' | 'end';
  /** 항목을 이 열 수로 나눈다 */
  columns?: number;
  size?: 'sm' | 'md';
  /** 줄 사이 가는 선 */
  divided?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDListElement>;
  children?: React.ReactNode;
};

function DescriptionListBase({ items, layout = 'inline', labelWidth, align, columns, size = 'md', divided, className, style, ref, children }: DescriptionListProps) {
  const a = align ?? (labelWidth != null ? 'start' : 'end');
  return (
    <Ctx.Provider value={{ layout, align: a }}>
      <dl
        ref={ref}
        className={cx('h-dl', className)}
        data-layout={layout}
        data-align={a}
        data-size={size}
        data-divided={divided || undefined}
        data-columns={columns && columns > 1 ? '' : undefined}
        style={{
          ...(labelWidth != null ? ({ '--h-dl-label-width': typeof labelWidth === 'number' ? `${labelWidth}px` : labelWidth } as React.CSSProperties) : null),
          ...(columns && columns > 1 ? ({ '--h-dl-columns': columns } as React.CSSProperties) : null),
          ...style,
        }}
      >
        {items?.map((it, i) => <DescriptionItem key={it.key ?? i} label={it.label} value={it.value} mono={it.mono} tone={it.tone} />)}
        {children}
      </dl>
    </Ctx.Provider>
  );
}

/** 한 줄. DescriptionList 밖에서 쓰면 혼자 dl로 감싼다(줄 단위 꼴) */
function DescriptionItem({
  label,
  value,
  mono,
  tone,
  children,
  className,
  style,
}: {
  label: React.ReactNode;
  value?: React.ReactNode;
  mono?: boolean;
  tone?: Tone;
  /** value 대신 */
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ctx = React.useContext(Ctx);
  const row = (
    <div className={cx('h-dl-item', ctx ? className : undefined)} style={ctx ? style : undefined}>
      <dt className="h-dl-label">{label}</dt>
      <dd className="h-dl-value" data-mono={mono || undefined} data-tone={tone}>
        {value ?? children}
      </dd>
    </div>
  );
  if (ctx) return row;
  return (
    <DescriptionListBase className={className} style={style}>
      {row}
    </DescriptionListBase>
  );
}

export const DescriptionList = Object.assign(DescriptionListBase, { Item: DescriptionItem });
