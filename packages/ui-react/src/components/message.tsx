/* Hana UI React: Message (대화 메시지, 조합형) */
import * as React from 'react';
import { cx, useLongPress } from '../internal';
import { ChatIcon } from './_chat';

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
};

function Root({ role, status = 'sent', highlighted, onLongPress, className, children, ...rest }: MessageRootProps) {
  const press = useLongPress(onLongPress);
  const ctx = React.useMemo(() => ({ role, status }), [role, status]);
  return (
    <MessageContext.Provider value={ctx}>
      <div
        className={cx('h-msg', className)}
        data-role={role}
        data-status={status}
        data-highlighted={highlighted || undefined}
        aria-busy={status === 'pending' || undefined}
        {...press}
        {...rest}
      >
        {children}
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

/** 동작 줄 자리(MessageActions·시각) */
function Footer({ className, ...rest }: DivProps) {
  return <div className={cx('h-msg-footer', className)} {...rest} />;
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
