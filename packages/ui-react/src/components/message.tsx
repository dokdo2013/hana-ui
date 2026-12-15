/* Hana UI React: Message (대화 메시지, 조합형) */
import * as React from 'react';
import { cx, useLongPress } from '../internal';
import { ChatIcon } from './_chat';
import { formatMessageTime, toDate, type DateInput, type MessageGroup } from './group-messages';

export type MessageRole = 'user' | 'assistant' | 'system';
export type MessageStatus = 'sent' | 'pending' | 'failed';

type DivProps = React.HTMLAttributes<HTMLDivElement> & { ref?: React.Ref<HTMLDivElement> };

const MessageContext = React.createContext<{ role: MessageRole; status: MessageStatus }>({ role: 'assistant', status: 'sent' });
/** 안쪽 부품에서 지금 메시지의 role·status를 읽는다 */
export const useMessage = () => React.useContext(MessageContext);

export type MessageRootProps = DivProps & {
  /** user는 오른쪽 말풍선, assistant는 배경 없이 본문 폭 전체, system은 가운데 작은 글 */
  role: MessageRole;
  /** pending은 흐리게, failed는 흐리게 + Message.Error 자리 */
  status?: MessageStatus;
  /** 검색·링크로 연 메시지를 잠깐 표시 */
  highlighted?: boolean;
  /** 길게 누르기·우클릭(메시지 메뉴) */
  onLongPress?: (e: React.PointerEvent | React.MouseEvent) => void;
  /** 같은 보낸이 연속 메시지 묶음에서의 자리. 묶음 안은 --space-3 간격, 말풍선 모서리가 이어지고 이름·아바타는 첫 메시지에만 */
  group?: MessageGroup;
  /** 보낸 시각. 작은 글("오후 3:12")로 메시지 아래에 */
  time?: DateInput;
  /** last(기본): 묶음 마지막에만, always: 늘, hover: 마우스를 올리거나 포커스했을 때(터치는 늘) */
  timeDisplay?: 'hover' | 'last' | 'always';
  /** 시각 서식 로캘(기본 'ko') */
  locale?: string;
};

function Root({ role, status = 'sent', highlighted, onLongPress, group, time, timeDisplay = 'last', locale = 'ko', className, children, ...rest }: MessageRootProps) {
  const press = useLongPress(onLongPress);
  const ctx = React.useMemo(() => ({ role, status }), [role, status]);
  const at = toDate(time);
  const showTime = !!at && (timeDisplay !== 'last' || group === undefined || group === 'single' || group === 'last');
  return (
    <MessageContext.Provider value={ctx}>
      <div
        className={cx('h-msg', className)}
        data-role={role}
        data-status={status}
        data-highlighted={highlighted || undefined}
        data-group={group}
        data-time-display={showTime ? timeDisplay : undefined}
        aria-busy={status === 'pending' || undefined}
        {...press}
        {...rest}
      >
        {children}
        {showTime && (
          <time className="h-msg-time" dateTime={at!.toISOString()}>
            {formatMessageTime(at!, { locale })}
          </time>
        )}
      </div>
    </MessageContext.Provider>
  );
}

/** 아바타 자리. user는 오른쪽, 나머지는 왼쪽에 붙는다 */
function MessageAvatar({ className, ...rest }: DivProps) {
  return <div className={cx('h-msg-avatar', className)} {...rest} />;
}

export type MessageHeaderProps = Omit<DivProps, 'title'> & {
  /** 이름 */
  title?: React.ReactNode;
  /** 시각 등. 줄 끝에 흐린 글로 */
  meta?: React.ReactNode;
};
/** 이름·배지·시각 줄. children은 이름 뒤(모델 배지 등)에 놓인다 */
function Header({ title, meta, className, children, ...rest }: MessageHeaderProps) {
  return (
    <div className={cx('h-msg-header', className)} {...rest}>
      {title != null && <span className="h-msg-title">{title}</span>}
      {children}
      {meta != null && <span className="h-msg-meta">{meta}</span>}
    </div>
  );
}

/** 본문. user는 말풍선, assistant는 배경 없음 */
function Content({ className, ...rest }: DivProps) {
  return <div className={cx('h-msg-content', className)} {...rest} />;
}

/** 첨부 자리(Attachment 묶음) */
function Attachments({ className, ...rest }: DivProps) {
  return <div className={cx('h-msg-attachments', className)} {...rest} />;
}

export type MessageFooterProps = DivProps & {
  /** auto(기본): 뒤에 답이 더 있는 이전 답은 마우스면 hover·포커스 때만, 터치면 늘. always: 늘. hover: 늘 hover 때만 */
  visibility?: 'auto' | 'always' | 'hover';
};
/** 동작 줄 자리(MessageActions·시각) */
function Footer({ visibility = 'auto', className, ...rest }: MessageFooterProps) {
  return <div className={cx('h-msg-footer', className)} data-visibility={visibility} {...rest} />;
}

export type MessageErrorProps = DivProps & {
  /** 다시 보내기·삭제 같은 동작 */
  action?: React.ReactNode;
  /** 앞 아이콘. null이면 숨김 */
  leading?: React.ReactNode;
};
/** 보내지 못함·답 실패 한 줄(danger) */
function MessageError({ action, leading, className, children, ...rest }: MessageErrorProps) {
  return (
    <div className={cx('h-msg-error', className)} role="alert" {...rest}>
      {leading === undefined ? <ChatIcon name="warning-circle" aria-hidden weight="fill" /> : leading}
      <span className="h-msg-error-text">{children}</span>
      {action != null && <span className="h-msg-error-action">{action}</span>}
    </div>
  );
}

export const Message = {
  Root,
  Avatar: MessageAvatar,
  Header,
  Content,
  Attachments,
  Footer,
  Error: MessageError,
};
