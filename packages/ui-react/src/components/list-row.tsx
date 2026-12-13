/* Hana UI React: ListRow, List */
import * as React from 'react';
import { useRender } from '@base-ui/react/use-render';
import { cx, useLongPress } from '../internal';
import { Icon } from './icon';
import { linkRender } from './_nav-press';

export type ListRowProps = {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** 제목 위 작은 줄(종류, 시각) */
  meta?: React.ReactNode;
  /** 앞자리: 아이콘·아바타·썸네일 */
  leading?: React.ReactNode;
  /** 앞자리 크기: sm 아이콘, md 아바타, lg 썸네일 */
  leadingSize?: 'sm' | 'md' | 'lg';
  /** 뒤 자리: 값·Switch·Tag·버튼. 버튼은 줄 누르기와 따로 눌린다 */
  trailing?: React.ReactNode;
  chevron?: boolean;
  titleMaxLines?: 1 | 2 | 3;
  subtitleMaxLines?: 1 | 2 | 3;
  /** 고른 줄(목록·상세에서 열린 항목) */
  selected?: boolean;
  /** 흐리게(읽은 줄, 쓸 수 없는 항목) */
  dim?: boolean;
  density?: 'compact' | 'default';
  /** 줄 전체를 링크로. 라우터 링크는 render로 */
  href?: string;
  render?: React.ReactElement;
  onClick?: React.MouseEventHandler<HTMLElement>;
  onLongPress?: (e: React.PointerEvent | React.MouseEvent) => void;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

export function ListRow({
  title,
  subtitle,
  meta,
  leading,
  leadingSize = 'md',
  trailing,
  chevron,
  titleMaxLines = 1,
  subtitleMaxLines = 1,
  selected,
  dim,
  density = 'default',
  href,
  render,
  onClick,
  onLongPress,
  disabled,
  className,
  style,
  ref,
}: ListRowProps) {
  const link = linkRender(render, href);
  const interactive = !!(link || onClick) && !disabled;
  const lp = useLongPress(disabled ? undefined : onLongPress);
  const main = useRender({
    render: interactive ? link : undefined,
    defaultTagName: interactive ? 'button' : 'div',
    props: {
      className: 'h-row-main',
      type: interactive && !link ? 'button' : undefined,
      onClick: interactive ? onClick : undefined,
      'aria-current': interactive && selected ? 'true' : undefined,
      children: (
        <>
          {meta !== undefined && <span className="h-row-meta">{meta}</span>}
          <span className="h-row-title" data-lines={titleMaxLines}>{title}</span>
          {subtitle !== undefined && <span className="h-row-sub" data-lines={subtitleMaxLines}>{subtitle}</span>}
        </>
      ),
    },
  });
  return (
    <div
      ref={ref}
      {...lp}
      className={cx('h-row', className)}
      style={style}
      data-interactive={interactive ? '' : undefined}
      data-selected={selected || undefined}
      data-dim={dim || undefined}
      data-disabled={disabled || undefined}
      data-density={density}
    >
      {leading !== undefined && <span className="h-row-leading" data-size={leadingSize}>{leading}</span>}
      {main}
      {(trailing !== undefined || chevron) && (
        <span className="h-row-trailing">
          {trailing}
          {chevron && <Icon name="chevron-right" className="h-row-chevron" weight="bold" size="sm" />}
        </span>
      )}
    </div>
  );
}

export type ListProps = {
  /** plain: 줄만, inset: 테두리 묶음(둥근 테두리 + 줄 사이 선) */
  variant?: 'plain' | 'inset';
  /** 줄 사이 선(inset은 기본 켜짐) */
  divided?: boolean;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
  children?: React.ReactNode;
};

export function List({ variant = 'plain', divided, className, style, ref, children, ...rest }: ListProps) {
  return (
    <div
      ref={ref}
      role="list"
      aria-label={rest['aria-label']}
      className={cx('h-list', className)}
      style={style}
      data-variant={variant}
      data-divided={(divided ?? variant === 'inset') || undefined}
    >
      {React.Children.map(children, (c) => (c === null || c === undefined || c === false ? c : <div role="listitem" className="h-list-item">{c}</div>))}
    </div>
  );
}
