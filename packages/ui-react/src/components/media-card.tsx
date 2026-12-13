/* Hana UI React: MediaCard, MediaCardSkeleton */
import * as React from 'react';
import { useRender } from '@base-ui/react/use-render';
import { cx, useLongPress } from '../internal';
import { Skeleton } from './skeleton';
import { MediaCardContext, type MediaCardState } from './_media-context';

export type MediaCardProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'title' | 'onClick'> & {
  /** vertical = 썸네일 위·글 아래, horizontal = 목록형(썸네일 왼쪽) */
  layout?: 'vertical' | 'horizontal';
  /** 보통 <MediaThumbnail /> */
  media?: React.ReactNode;
  /** 제목. titleLines 줄에서 자른다 */
  title: React.ReactNode;
  /** 제목 아래 한 줄(채널 이름 등) */
  description?: React.ReactNode;
  /** 메타 줄. 배열이면 칸 사이를 띄워 늘어놓는다 */
  meta?: React.ReactNode;
  /** 오른쪽 동작 자리(⋯ 메뉴 등). 링크 밖에 그려져 따로 눌린다 */
  action?: React.ReactNode;
  href?: string;
  /** 링크·라우터 링크로 그리기: render={<Link href="/watch/1" />} */
  render?: useRender.RenderProp;
  onClick?: (event: React.MouseEvent) => void;
  onLongPress?: (event: React.PointerEvent | React.MouseEvent) => void;
  selected?: boolean;
  dimmed?: boolean;
  titleLines?: number;
  titleAs?: 'h2' | 'h3' | 'h4' | 'div';
  /** horizontal에서 썸네일 폭 */
  mediaWidth?: number | string;
  ref?: React.Ref<HTMLDivElement>;
};

export function MediaCard({
  layout = 'vertical',
  media,
  title,
  description,
  meta,
  action,
  href,
  render,
  onClick,
  onLongPress,
  selected = false,
  dimmed = false,
  titleLines = 2,
  titleAs: TitleTag = 'h3',
  mediaWidth,
  className,
  style,
  onPointerEnter,
  onPointerLeave,
  ref,
  ...rest
}: MediaCardProps) {
  const [hovered, setHovered] = React.useState(false);
  const interactive = !!(href || render || onClick);
  const ctx = React.useMemo<MediaCardState>(() => ({ hovered, selected, dimmed }), [hovered, selected, dimmed]);
  const longPress = useLongPress(onLongPress);

  const hit = useRender({
    render: render ?? (href ? <a href={href} /> : onClick ? <button type="button" /> : undefined),
    defaultTagName: 'span',
    props: {
      className: 'h-mcard-hit',
      onClick,
      children: (
        <span className="h-mcard-title-text" style={{ WebkitLineClamp: titleLines }}>
          {title}
        </span>
      ),
    },
  });

  const metaItems = Array.isArray(meta) ? React.Children.toArray(meta) : meta != null ? [meta] : [];

  return (
    <MediaCardContext.Provider value={ctx}>
      <div
        ref={ref}
        className={cx('h-mcard', className)}
        data-layout={layout}
        data-interactive={interactive || undefined}
        data-selected={selected || undefined}
        data-dimmed={dimmed || undefined}
        style={mediaWidth != null ? ({ '--h-mcard-media-width': typeof mediaWidth === 'number' ? `${mediaWidth}px` : mediaWidth, ...style } as React.CSSProperties) : style}
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') setHovered(true);
          onPointerEnter?.(e);
        }}
        onPointerLeave={(e) => {
          setHovered(false);
          onPointerLeave?.(e);
        }}
        {...longPress}
        {...rest}
      >
        {media != null && <div className="h-mcard-media">{media}</div>}
        <div className="h-mcard-body">
          <TitleTag className="h-mcard-title">{hit}</TitleTag>
          {description != null && <div className="h-mcard-description">{description}</div>}
          {metaItems.length > 0 && (
            <div className="h-mcard-meta">
              {metaItems.map((m, i) => (
                <span key={i} className="h-mcard-meta-item">
                  {m}
                </span>
              ))}
            </div>
          )}
        </div>
        {action != null && <div className="h-mcard-action">{action}</div>}
      </div>
    </MediaCardContext.Provider>
  );
}

export type MediaCardSkeletonProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> & {
  layout?: 'vertical' | 'horizontal';
  aspectRatio?: number | string;
  mediaWidth?: number | string;
  /** 제목 아래 줄 수(설명·메타) */
  lines?: number;
  ref?: React.Ref<HTMLDivElement>;
};

/** MediaCard와 같은 꼴의 자리 표시 */
export function MediaCardSkeleton({ layout = 'vertical', aspectRatio = '16/9', mediaWidth, lines = 1, className, style, ref, ...rest }: MediaCardSkeletonProps) {
  return (
    <div
      ref={ref}
      className={cx('h-mcard', className)}
      data-layout={layout}
      data-skeleton=""
      aria-hidden
      style={mediaWidth != null ? ({ '--h-mcard-media-width': typeof mediaWidth === 'number' ? `${mediaWidth}px` : mediaWidth, ...style } as React.CSSProperties) : style}
      {...rest}
    >
      <div className="h-mcard-media">
        <Skeleton className="h-mcard-media-skeleton" width="100%" aspectRatio={aspectRatio} />
      </div>
      <div className="h-mcard-body">
        <Skeleton width="92%" height={14} />
        {Array.from({ length: Math.max(0, lines) }, (_, i) => (
          <Skeleton key={i} width={i === 0 ? '55%' : '35%'} height={12} />
        ))}
      </div>
    </div>
  );
}
