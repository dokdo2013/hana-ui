/* Hana UI React: ConversationListItem (대화 목록 한 행: 아바타, 제목, 시각, 미리보기, 안 읽음, 상태) */
import * as React from 'react';
import { useRender } from '@base-ui/react/use-render';
import { cx, useLongPress } from '../internal';
import { Avatar } from './avatar';
import { Badge } from './badge';
import { StatusDot } from './status-dot';
import { useSidebar } from './sidebar';
import { formatListTime, toDate, type DateInput } from './group-messages';

export type ConversationListItemProps = {
  /** 방·상대 이름. 한 줄, 넘치면 말줄임 */
  title: React.ReactNode;
  /** 마지막 메시지 한 줄. 없으면 같은 높이에 emptyPreview */
  preview?: React.ReactNode;
  /** 마지막 메시지 시각. 오늘이면 "오후 3:12", 올해면 "12/15", 아니면 "2025. 11. 6." */
  time?: DateInput;
  /** 시각 글을 직접 정할 때 */
  timeLabel?: React.ReactNode;
  /** 앞 그림(기본: title이 글이면 그 이름의 이니셜 Avatar 40). null이면 비움 */
  leading?: React.ReactNode;
  /** 안 읽은 개수. 0이면 숨김 */
  unread?: number;
  /** 답을 만드는 중(상태 점) */
  running?: boolean;
  /** hover·포커스 때 시각 자리에 나오는 동작(⋯ Menu 등) */
  action?: React.ReactNode;
  /** 고른 행. Sidebar.Root value와 value가 같아도 고른 행 */
  active?: boolean;
  value?: string;
  disabled?: boolean;
  /** 미리보기가 없을 때 글(기본 '대화 없음' / 'No messages') */
  emptyPreview?: React.ReactNode;
  /** 'ko'(기본) 또는 'en' 등 */
  locale?: string;
  /** 오늘을 가르는 기준 시각(기본 지금) */
  now?: DateInput;
  href?: string;
  render?: useRender.RenderProp;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  onLongPress?: (e: React.PointerEvent | React.MouseEvent) => void;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLElement>;
};

/** 대화 목록 한 행. 높이 64 고정, 한 묶음의 행은 같은 해부(데이터가 없어도 같은 자리) */
export function ConversationListItem({
  title,
  preview,
  time,
  timeLabel,
  leading,
  unread = 0,
  running,
  action,
  active,
  value,
  disabled,
  emptyPreview,
  locale = 'ko',
  now,
  href,
  render,
  onClick,
  onLongPress,
  className,
  style,
  ref,
}: ConversationListItemProps) {
  const sidebar = useSidebar();
  const isActive = active ?? (value !== undefined && sidebar.value === value);
  const link = render ?? (href !== undefined ? <a href={href} /> : undefined);
  const lp = useLongPress(onLongPress);
  const ko = locale.toLowerCase().startsWith('ko');
  const at = toDate(time);
  const timeText = timeLabel ?? (at ? formatListTime(at, { locale, now }) : null);
  const lead = leading === undefined ? (typeof title === 'string' ? <Avatar name={title} size="md" /> : null) : leading;
  const hasPreview = preview != null && preview !== '';
  const el = useRender({
    render: link,
    defaultTagName: 'button',
    ref,
    props: {
      ...lp,
      className: 'h-convo-item-button',
      type: link ? undefined : 'button',
      'aria-current': isActive ? 'page' : undefined,
      'aria-disabled': disabled || undefined,
      onClick: (e: React.MouseEvent<HTMLElement>) => {
        if (disabled) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
        if (!e.defaultPrevented && value !== undefined) sidebar.select(value);
      },
      children: (
        <>
          {lead != null && <span className="h-convo-item-leading">{lead}</span>}
          <span className="h-convo-item-body">
            <span className="h-convo-item-top">
              <span className="h-convo-item-title">{title}</span>
              {timeText != null && (
                <time className="h-convo-item-time" dateTime={at?.toISOString()}>
                  {timeText}
                </time>
              )}
            </span>
            <span className="h-convo-item-bottom">
              <span className="h-convo-item-preview" data-empty={hasPreview ? undefined : ''}>
                {hasPreview ? preview : (emptyPreview ?? (ko ? '대화 없음' : 'No messages'))}
              </span>
              {(running || unread > 0) && (
                <span className="h-convo-item-meta">
                  {running && <StatusDot state="running" size={8} pulse label={ko ? '실행 중' : 'Running'} />}
                  {unread > 0 && <Badge count={unread} size="sm" tone="accent" label={ko ? `안 읽음 ${unread}` : `${unread} unread`} />}
                </span>
              )}
            </span>
          </span>
        </>
      ),
    },
  });
  return (
    <div
      className={cx('h-convo-item', className)}
      style={style}
      data-active={isActive || undefined}
      data-disabled={disabled || undefined}
      data-unread={unread > 0 || undefined}
      data-has-action={action ? '' : undefined}
    >
      {el}
      {action && <span className="h-convo-item-action">{action}</span>}
    </div>
  );
}
