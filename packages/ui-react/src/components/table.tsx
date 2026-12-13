/* Hana UI React: Table. 조합 꼴(Table.Root·Header·Body·Row·Head·Cell·Empty)과 columns/rows 간단 꼴 */
import * as React from 'react';
import { cx, type Tone } from '../internal';

type Align = 'start' | 'center' | 'end';
type CellLook = {
  align?: Align;
  /** 숫자 칸: 오른쪽 정렬 + 같은 폭 숫자 */
  num?: boolean;
  mono?: boolean;
  /** false면 한 줄로 두고 넘치면 말줄임(maxWidth와 함께) */
  wrap?: boolean;
  maxWidth?: number | string;
  width?: number | string;
};
const cellAttrs = ({ align, num, mono, wrap, maxWidth, width }: CellLook, style?: React.CSSProperties) => ({
  'data-align': align ?? (num ? 'end' : undefined),
  'data-num': num || undefined,
  'data-mono': mono || undefined,
  'data-nowrap': wrap === false || undefined,
  style: maxWidth != null || width != null ? { maxWidth, width, ...style } : style,
});

function TableRoot({
  'aria-label': ariaLabel,
  density = 'md',
  scroll = true,
  minWidth,
  className,
  style,
  ref,
  children,
}: {
  'aria-label'?: string;
  /** 칸 높이 */
  density?: 'sm' | 'md';
  /** 좁은 화면에서 가로로 민다 */
  scroll?: boolean;
  /** 이보다 좁아지면 가로 스크롤 */
  minWidth?: number | string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
  children: React.ReactNode;
}) {
  return (
    <div ref={ref} className={cx('h-table-wrap', className)} style={style} data-scroll={scroll || undefined} tabIndex={scroll ? 0 : undefined} role={scroll ? 'region' : undefined} aria-label={scroll ? ariaLabel : undefined}>
      <table className="h-table" data-density={density} aria-label={ariaLabel} style={minWidth != null ? { minWidth } : undefined}>
        {children}
      </table>
    </div>
  );
}

function TableHeader({ hidden, children }: { /** 머리를 숨긴다(읽기 프로그램에는 남김) */ hidden?: boolean; children: React.ReactNode }) {
  return (
    <thead className="h-table-head" data-hidden={hidden || undefined}>
      {children}
    </thead>
  );
}
function TableBody({ children }: { children: React.ReactNode }) {
  return <tbody>{children}</tbody>;
}
function TableRow({
  tone,
  dim,
  selected,
  onClick,
  className,
  style,
  children,
}: {
  /** 행 색(실패 행 danger 등) */
  tone?: Tone;
  /** 흐린 행(닫힘·지난 것) */
  dim?: boolean;
  selected?: boolean;
  onClick?: (e: React.MouseEvent<HTMLTableRowElement>) => void;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <tr className={className} style={style} data-tone={tone} data-dim={dim || undefined} data-selected={selected || undefined} aria-selected={selected} data-clickable={onClick ? '' : undefined} onClick={onClick}>
      {children}
    </tr>
  );
}
function TableHead({ children, className, style, ...look }: CellLook & { children?: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <th scope="col" className={className} {...cellAttrs(look, style)}>
      {children}
    </th>
  );
}
function TableCell({
  children,
  colSpan,
  className,
  style,
  ...look
}: CellLook & { children?: React.ReactNode; colSpan?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <td className={className} colSpan={colSpan} {...cellAttrs(look, style)}>
      {wrapEllipsis(children, look)}
    </td>
  );
}
const wrapEllipsis = (children: React.ReactNode, look: CellLook) => (look.wrap === false && look.maxWidth != null ? <span className="h-table-clip">{children}</span> : children);

/** 빈 표 한 행 */
function TableEmpty({ colSpan, children = 'No data' }: { colSpan: number; children?: React.ReactNode }) {
  return (
    <tr className="h-table-empty-row">
      <td colSpan={colSpan} className="h-table-empty">
        {children}
      </td>
    </tr>
  );
}

export type TableColumn<T> = CellLook & {
  key: string;
  label?: React.ReactNode;
  /** 칸 내용. 없으면 row[key] */
  render?: (row: T, index: number) => React.ReactNode;
};

export type TableProps<T> = {
  columns: TableColumn<T>[];
  rows: T[];
  /** 행 key. 문자열이면 그 필드, 함수면 반환값 */
  rowKey?: keyof T | ((row: T, index: number) => React.Key);
  rowTone?: (row: T, index: number) => Tone | undefined;
  rowDim?: (row: T, index: number) => boolean;
  onRowClick?: (row: T, index: number) => void;
  /** 행이 없을 때 */
  empty?: React.ReactNode;
  hideHeader?: boolean;
  density?: 'sm' | 'md';
  minWidth?: number | string;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

function TableSimple<T>({ columns, rows, rowKey, rowTone, rowDim, onRowClick, empty = 'No data', hideHeader, density, minWidth, 'aria-label': ariaLabel, className, style, ref }: TableProps<T>) {
  const keyOf = (r: T, i: number): React.Key =>
    typeof rowKey === 'function' ? rowKey(r, i) : rowKey != null ? (r[rowKey] as unknown as React.Key) : i;
  return (
    <TableRoot aria-label={ariaLabel} density={density} minWidth={minWidth} className={className} style={style} ref={ref}>
      <TableHeader hidden={hideHeader}>
        <tr>
          {columns.map(({ key, label, render: _r, ...look }) => (
            <TableHead key={key} {...look}>
              {label}
            </TableHead>
          ))}
        </tr>
      </TableHeader>
      <TableBody>
        {rows.length === 0 ? (
          <TableEmpty colSpan={columns.length}>{empty}</TableEmpty>
        ) : (
          rows.map((r, i) => (
            <TableRow key={keyOf(r, i)} tone={rowTone?.(r, i)} dim={rowDim?.(r, i)} onClick={onRowClick ? () => onRowClick(r, i) : undefined}>
              {columns.map(({ key, label: _l, render, width: _w, ...look }) => (
                <TableCell key={key} {...look}>
                  {render ? render(r, i) : ((r as Record<string, unknown>)[key] as React.ReactNode)}
                </TableCell>
              ))}
            </TableRow>
          ))
        )}
      </TableBody>
    </TableRoot>
  );
}

export const Table = Object.assign(TableSimple, {
  Root: TableRoot,
  Header: TableHeader,
  Body: TableBody,
  Row: TableRow,
  Head: TableHead,
  Cell: TableCell,
  Empty: TableEmpty,
});
