/* Hana UI React: MessageActions (답 아래 아이콘 줄) */
import * as React from 'react';
import { cx } from '../internal';
import { ChatIconButton, useCopy, ChatIcon } from './_chat';

export type MessageActionsProps = React.HTMLAttributes<HTMLDivElement> & {
  ref?: React.Ref<HTMLDivElement>;
  /** hover는 메시지에 마우스를 올리거나 포커스가 있을 때만(터치 기기는 늘), always는 늘 보임 */
  visibility?: 'hover' | 'always';
  /** 줄 끝 흐린 글(답한 시각) */
  meta?: React.ReactNode;
};

function MessageActionsRoot({ ref, visibility = 'hover', meta, className, children, ...rest }: MessageActionsProps) {
  return (
    <div ref={ref} className={cx('h-msg-actions', className)} data-visibility={visibility} role="toolbar" {...rest}>
      {children}
      {meta != null && <span className="h-msg-actions-meta">{meta}</span>}
    </div>
  );
}

export type MessageActionProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  ref?: React.Ref<HTMLButtonElement>;
  /** 접근성 이름·툴팁(필수) */
  label: string;
  /** 좋아요처럼 켜지는 버튼 */
  pressed?: boolean;
};
/** 아이콘 버튼 하나 */
function MessageAction({ label, pressed, children, ...rest }: MessageActionProps) {
  return (
    <ChatIconButton label={label} pressed={pressed} {...rest}>
      {children}
    </ChatIconButton>
  );
}

export type MessageCopyActionProps = Omit<MessageActionProps, 'label' | 'children' | 'value'> & {
  /** 복사할 글 */
  value: string | (() => string);
  label?: string;
  onCopy?: () => void;
};
/** 복사. 누르면 잠깐 체크로 바뀐다 */
function MessageCopyAction({ value, label = 'Copy', onCopy, onClick, ...rest }: MessageCopyActionProps) {
  const { copied, copy } = useCopy();
  return (
    <ChatIconButton
      label={copied ? 'Copied' : label}
      onClick={async (e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        if (await copy(typeof value === 'function' ? value() : value)) onCopy?.();
      }}
      data-copied={copied || undefined}
      {...rest}
    >
      {copied ? <ChatIcon name="check" weight="bold" /> : <ChatIcon name="copy" />}
    </ChatIconButton>
  );
}

export const MessageActions = Object.assign(MessageActionsRoot, { Action: MessageAction, Copy: MessageCopyAction });
