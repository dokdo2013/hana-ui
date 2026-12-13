/* Hana UI React: InfiniteScroll, LoadMore */
import * as React from 'react';
import { cx } from '../internal';
import { Button } from './button';
import { Spinner } from './spinner';

export type LoadMoreLabels = { loading?: string; error?: string; retry?: string; more?: string };
const LABELS: Required<LoadMoreLabels> = { loading: 'Loading', error: "Couldn't load", retry: 'Retry', more: 'Load more' };

type FooterProps = {
  /** 더 불러올 것이 남았는지 */
  hasMore: boolean;
  /** 다음 쪽을 불러오는 중 */
  loading?: boolean;
  /** 다음 쪽 실패. ReactNode면 그 글을 보인다 */
  error?: boolean | React.ReactNode;
  onLoadMore: () => void;
  /** 다시 시도. 없으면 onLoadMore */
  onRetry?: () => void;
  /** 끝까지 불러온 뒤 꼬리에 보일 것(기본 없음) */
  end?: React.ReactNode;
  labels?: LoadMoreLabels;
};

function ErrorLine({ error, label, retry, onRetry }: { error: React.ReactNode; label: string; retry: string; onRetry: () => void }) {
  return (
    <div className="h-loadfoot-error" role="alert">
      <span className="h-loadfoot-text">{error === true ? label : error}</span>
      <Button variant="secondary" size="sm" className="h-loadfoot-retry" onClick={onRetry}>
        {retry}
      </Button>
    </div>
  );
}

function LoadingLine({ label }: { label: string }) {
  return (
    <div className="h-loadfoot-loading" role="status">
      <Spinner size="sm" />
      <span className="h-loadfoot-text">{label}</span>
    </div>
  );
}

const hasError = (e: FooterProps['error']) => e != null && e !== false;

export type InfiniteScrollProps = FooterProps &
  Omit<React.HTMLAttributes<HTMLDivElement>, 'onError'> & {
    /** 관찰 기준 스크롤 상자. 없으면 화면 */
    root?: Element | null;
    /** 끝에서 얼마나 앞에서 미리 부를지 */
    rootMargin?: string;
    ref?: React.Ref<HTMLDivElement>;
  };

/** 목록 끝이 가까워지면 onLoadMore를 부른다. 키보드로는 꼬리의 "더 보기"(초점을 받을 때만 보임)로 부른다 */
export function InfiniteScroll({
  hasMore,
  loading = false,
  error,
  onLoadMore,
  onRetry,
  end,
  labels,
  root,
  rootMargin = '600px 0px',
  className,
  children,
  ref,
  ...rest
}: InfiniteScrollProps) {
  const l = { ...LABELS, ...labels };
  const sentinel = React.useRef<HTMLDivElement>(null);
  const load = React.useRef(onLoadMore);
  load.current = onLoadMore;
  const failed = hasError(error);
  const [supported, setSupported] = React.useState(true);

  React.useEffect(() => {
    const el = sentinel.current;
    if (typeof IntersectionObserver === 'undefined') {
      setSupported(false);
      return;
    }
    if (!el || !hasMore || loading || failed) return;
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && load.current(), { root: root ?? null, rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [hasMore, loading, failed, root, rootMargin]);

  const state = failed ? 'error' : loading ? 'loading' : hasMore ? 'idle' : 'end';
  return (
    <div ref={ref} className={cx('h-infinite', className)} aria-busy={loading || undefined} {...rest}>
      {children}
      <div className="h-loadfoot" data-state={state}>
        <div ref={sentinel} className="h-loadfoot-sentinel" aria-hidden />
        {state === 'error' && <ErrorLine error={error} label={l.error} retry={l.retry} onRetry={onRetry ?? onLoadMore} />}
        {state === 'loading' && <LoadingLine label={l.loading} />}
        {state === 'idle' && (
          <Button variant="secondary" size="sm" className="h-loadmore-btn" data-reveal={supported ? 'focus' : undefined} onClick={onLoadMore}>
            {l.more}
          </Button>
        )}
        {state === 'end' && end}
      </div>
    </div>
  );
}

export type LoadMoreProps = FooterProps &
  Omit<React.HTMLAttributes<HTMLDivElement>, 'onError'> & {
    ref?: React.Ref<HTMLDivElement>;
  };

/** 누를 때만 다음 쪽을 부르는 "더 보기" 꼬리 */
export function LoadMore({ hasMore, loading = false, error, onLoadMore, onRetry, end, labels, className, ref, ...rest }: LoadMoreProps) {
  const l = { ...LABELS, ...labels };
  const failed = hasError(error);
  const state = failed ? 'error' : hasMore ? (loading ? 'loading' : 'idle') : 'end';
  if (state === 'end' && end == null) return null;
  return (
    <div ref={ref} className={cx('h-loadfoot', className)} data-state={state} {...rest}>
      {state === 'error' && <ErrorLine error={error} label={l.error} retry={l.retry} onRetry={onRetry ?? onLoadMore} />}
      {(state === 'idle' || state === 'loading') && (
        <Button variant="secondary" size="sm" className="h-loadmore-btn" loading={loading} aria-label={loading ? l.loading : undefined} onClick={onLoadMore}>
          {l.more}
        </Button>
      )}
      {state === 'end' && end}
    </div>
  );
}
