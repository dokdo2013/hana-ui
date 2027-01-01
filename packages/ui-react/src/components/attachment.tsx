/* Hana UI React: Attachment (파일·그림 칩), AttachmentList */
import * as React from 'react';
import { useRender } from '@base-ui/react/use-render';
import { cx } from '../internal';
import { ChatIconButton, formatBytes, ChatIcon } from './_chat';

export type AttachmentStatus = 'ready' | 'uploading' | 'failed';

export type AttachmentProps = Omit<React.HTMLAttributes<HTMLElement>, 'children'> & {
  ref?: React.Ref<HTMLElement>;
  name: string;
  /** 바이트 수(숫자면 '26.8KB'로) 또는 그대로 보일 글 */
  size?: number | string;
  /** MIME 형식. 아이콘을 고른다 */
  type?: string;
  /** 그림 미리보기 주소. 있으면 그림 칩 */
  src?: string;
  /** file은 아이콘·이름·크기 칩, image는 정사각 썸네일. 기본은 src가 있으면 image */
  variant?: 'file' | 'image';
  status?: AttachmentStatus;
  /** 0~1. uploading일 때 진행 원 */
  progress?: number;
  /** 실패 이유 등 크기 자리를 대신하는 글 */
  description?: React.ReactNode;
  /** 아이콘 자리 바꾸기 */
  leading?: React.ReactNode;
  /** 빼기(✕). 주면 버튼이 생긴다 */
  onRemove?: () => void;
  /** 실패했을 때 다시 올리기 */
  onRetry?: () => void;
  removeLabel?: string;
  retryLabel?: string;
  /** 링크로 그린다(메시지 첨부) */
  href?: string;
  /** 다른 요소·라우터 링크로 그린다 */
  render?: useRender.RenderProp;
};

function fileIcon(type = '', name = '') {
  const n = name.toLowerCase();
  if (type.startsWith('image/')) return <ChatIcon name="image" />;
  if (type === 'application/pdf' || n.endsWith('.pdf')) return <ChatIcon name="file-text" />;
  if (/zip|compressed|tar|gzip/.test(type) || /\.(zip|tar|gz|7z|rar)$/.test(n)) return <ChatIcon name="archive" />;
  if (type.startsWith('text/') || /\.(md|txt|csv|json|log)$/.test(n)) return <ChatIcon name="file-text" />;
  return <ChatIcon name="file" />;
}

function Ring({ progress }: { progress?: number }) {
  const r = 9;
  const c = 2 * Math.PI * r;
  const p = progress == null ? 0.25 : Math.max(0.02, Math.min(1, progress));
  return (
    <svg className="h-att-ring" data-indeterminate={progress == null || undefined} viewBox="0 0 24 24" aria-hidden>
      <circle cx="12" cy="12" r={r} fill="none" strokeWidth="2.5" className="h-att-ring-track" />
      <circle cx="12" cy="12" r={r} fill="none" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={`${c * p} ${c}`} transform="rotate(-90 12 12)" />
    </svg>
  );
}

export function Attachment({
  ref,
  name,
  size,
  type,
  src,
  variant,
  status = 'ready',
  progress,
  description,
  leading,
  onRemove,
  onRetry,
  removeLabel = 'Remove',
  retryLabel = 'Retry upload',
  href,
  render,
  onClick,
  className,
  ...rest
}: AttachmentProps) {
  const kind = variant ?? (src ? 'image' : 'file');
  const sizeText = typeof size === 'number' ? formatBytes(size) : size;
  const busy = status === 'uploading';
  const pct = progress != null ? Math.round(progress * 100) : undefined;
  const link = Boolean(href || render);
  // href·render 없이 onClick만 주면 칩 본체(.h-att-main)가 버튼처럼 동작한다(동작 버튼은 형제라 버튼이 중첩되지 않는다)
  const pressable = !link && Boolean(onClick);
  const interactive = link || pressable;
  const canRetry = status === 'failed' && Boolean(onRetry);
  const actionCount = (canRetry ? 1 : 0) + (onRemove ? 1 : 0);

  const body =
    kind === 'image' ? (
      <span className="h-att-thumb">
        {src ? <img src={src} alt={name} loading="lazy" draggable={false} /> : leading ?? fileIcon(type, name)}
        {busy && (
          <span className="h-att-overlay">
            <Ring progress={progress} />
          </span>
        )}
      </span>
    ) : (
      <>
        <span className="h-att-icon">{busy ? <Ring progress={progress} /> : leading ?? fileIcon(type, name)}</span>
        <span className="h-att-text">
          <span className="h-att-name">{name}</span>
          {(description ?? sizeText) != null && <span className="h-att-desc">{description ?? sizeText}</span>}
        </span>
      </>
    );

  const element = useRender({
    render: render ?? (href ? <a href={href} target="_blank" rel="noreferrer" /> : <div />),
    props: {
      className: cx('h-att-main', interactive && 'h-focusable'),
      'aria-label': kind === 'image' ? name : undefined,
      children: body,
      ...(pressable
        ? {
            role: 'button',
            tabIndex: 0,
            onClick,
            onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
              if (e.target !== e.currentTarget) return;
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.currentTarget.click();
              }
            },
          }
        : null),
    },
  });

  return (
    <div
      ref={ref as React.Ref<HTMLDivElement>}
      className={cx('h-att', className)}
      data-variant={kind}
      data-status={status}
      data-interactive={interactive || undefined}
      onClick={link ? (onClick as React.MouseEventHandler<HTMLDivElement> | undefined) : undefined}
      data-actions={actionCount || undefined}
      aria-busy={busy || undefined}
      title={kind === 'image' ? name : undefined}
      {...(rest as React.HTMLAttributes<HTMLDivElement>)}
    >
      {element}
      {busy && pct != null && <span className="h-att-sr" role="status">{`${name} ${pct}%`}</span>}
      {actionCount > 0 && (
        <span className="h-att-actions">
          {canRetry && (
            <ChatIconButton className="h-att-action h-att-retry" size="xs" label={retryLabel} aria-label={`${name} ${retryLabel}`} onClick={onRetry}>
              <ChatIcon name="refresh" weight="bold" />
            </ChatIconButton>
          )}
          {onRemove && (
            <ChatIconButton className="h-att-action h-att-remove" size="xs" label={removeLabel} aria-label={`${name} ${removeLabel}`} onClick={onRemove}>
              <ChatIcon name="close" weight="bold" />
            </ChatIconButton>
          )}
        </span>
      )}
    </div>
  );
}

export type AttachmentListProps = React.HTMLAttributes<HTMLDivElement> & {
  ref?: React.Ref<HTMLDivElement>;
  /** scroll은 한 줄 가로 스크롤(입력창), wrap은 줄바꿈(메시지) */
  layout?: 'scroll' | 'wrap';
};
/** 첨부 묶음 */
export function AttachmentList({ layout = 'scroll', className, ...rest }: AttachmentListProps) {
  return <div className={cx('h-att-list', className)} data-layout={layout} {...rest} />;
}
