/* Hana UI React: MediaThumbnail */
import * as React from 'react';
import { cx } from '../internal';
import { Icon } from './icon';
import { Skeleton, toAspectRatio } from './skeleton';
import { MediaCardContext, useReducedMotion } from './_media-context';

export type MediaLoadingStatus = 'loading' | 'loaded' | 'error';

export type MediaThumbnailProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> & {
  src?: string;
  alt?: string;
  /** 비율. '16/9'(기본)·'9/16'·'1/1'·'4/3' 또는 숫자 */
  aspectRatio?: number | string;
  /** cover = 꽉 채워 자름, contain = 다 보이게 여백 */
  fit?: 'cover' | 'contain';
  /** 그림 주소가 아직 없을 때 자리 표시 */
  loading?: boolean;
  /** 그림이 없거나 실패했을 때 대신 보일 것(이니셜·아이콘) */
  fallback?: React.ReactNode;
  /** 오른쪽 아래 길이 표시 */
  duration?: React.ReactNode;
  /** 왼쪽 위 겹침 자리 */
  topStart?: React.ReactNode;
  /** 오른쪽 위 겹침 자리 */
  topEnd?: React.ReactNode;
  /** 재생 진행 0~1. 아래에 얇은 막대 */
  progress?: number;
  /** 가리키면 재생할 짧은 미리보기 영상. 움직임 줄이기에서는 재생하지 않는다 */
  previewSrc?: string;
  /** 미리보기를 밖에서 켜고 끈다. 없으면 가리킬 때(MediaCard 안이면 카드를 가리킬 때) */
  previewing?: boolean;
  selected?: boolean;
  dimmed?: boolean;
  radius?: string;
  onLoadingStatusChange?: (status: MediaLoadingStatus) => void;
  /** <img>에 그대로 넘길 속성(referrerPolicy·crossOrigin·sizes…) */
  imageProps?: Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'>;
  /** 그 밖의 겹침 내용(꽉 찬 층) */
  children?: React.ReactNode;
  ref?: React.Ref<HTMLDivElement>;
};

export function MediaThumbnail({
  src,
  alt = '',
  aspectRatio = '16/9',
  fit = 'cover',
  loading,
  fallback,
  duration,
  topStart,
  topEnd,
  progress,
  previewSrc,
  previewing,
  selected,
  dimmed,
  radius,
  onLoadingStatusChange,
  imageProps,
  children,
  className,
  style,
  onPointerEnter,
  onPointerLeave,
  ref,
  ...rest
}: MediaThumbnailProps) {
  const card = React.useContext(MediaCardContext);
  const reduce = useReducedMotion();
  const [state, setState] = React.useState<{ src?: string; status: MediaLoadingStatus }>({ src, status: 'loading' });
  const status: MediaLoadingStatus = !src ? 'error' : state.src === src ? state.status : 'loading';
  const report = React.useRef(onLoadingStatusChange);
  report.current = onLoadingStatusChange;
  React.useEffect(() => {
    if (src) report.current?.(status);
  }, [src, status]);

  const set = (s: MediaLoadingStatus) => setState((p) => (p.src === src && p.status === s ? p : { src, status: s }));
  const imgRef = React.useCallback(
    (img: HTMLImageElement | null) => {
      if (img && img.complete) set(img.naturalWidth > 0 ? 'loaded' : 'error');
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [src],
  );

  const [hovered, setHovered] = React.useState(false);
  const wantPreview = previewing ?? (card ? card.hovered : hovered);
  const showPreview = !!previewSrc && wantPreview && !reduce && !loading;
  const [playing, setPlaying] = React.useState(false);
  React.useEffect(() => {
    if (!showPreview) setPlaying(false);
  }, [showPreview]);

  const isSelected = selected ?? card?.selected ?? false;
  const isDimmed = dimmed ?? false;
  const pct = progress == null ? undefined : Math.min(1, Math.max(0, progress));
  const showSkeleton = loading || (!!src && status === 'loading');
  const failed = !loading && status === 'error';

  return (
    <div
      ref={ref}
      className={cx('h-media', className)}
      data-fit={fit}
      data-status={loading ? 'loading' : status}
      data-selected={isSelected || undefined}
      data-dimmed={isDimmed || undefined}
      data-previewing={(showPreview && playing) || undefined}
      style={{ aspectRatio: toAspectRatio(aspectRatio), borderRadius: radius, ...style }}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') setHovered(true);
        onPointerEnter?.(e);
      }}
      onPointerLeave={(e) => {
        setHovered(false);
        onPointerLeave?.(e);
      }}
      {...rest}
    >
      {src && !loading && status !== 'error' && (
        <img
          key={src}
          ref={imgRef}
          className="h-media-img"
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          draggable={false}
          {...imageProps}
          onLoad={(e) => {
            set('loaded');
            imageProps?.onLoad?.(e);
          }}
          onError={(e) => {
            set('error');
            imageProps?.onError?.(e);
          }}
        />
      )}
      {showSkeleton && <Skeleton className="h-media-skeleton" width="100%" height="100%" radius="0" />}
      {failed && (
        <div className="h-media-fallback" role={alt ? 'img' : undefined} aria-label={alt || undefined}>
          {fallback ?? <Icon name="image-broken" size={28} />}
        </div>
      )}
      {showPreview && (
        <video
          className="h-media-preview"
          src={previewSrc}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          aria-hidden
          onPlaying={() => setPlaying(true)}
        />
      )}
      {children != null && <div className="h-media-layer">{children}</div>}
      {topStart != null && <div className="h-media-slot" data-position="top-start">{topStart}</div>}
      {topEnd != null && <div className="h-media-slot" data-position="top-end">{topEnd}</div>}
      {duration != null && (
        <div className="h-media-slot" data-position="bottom-end">
          <span className="h-media-duration">
            {duration}
          </span>
        </div>
      )}
      {pct != null && (
        <div className="h-media-progress" aria-hidden>
          <div className="h-media-progress-ind" style={{ width: `${pct * 100}%` }} />
        </div>
      )}
    </div>
  );
}
