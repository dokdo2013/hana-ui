/* Hana UI React: ConversationHeader (AppShell.Bar center에 놓는 대화 머리: 아바타 24, 이름, 상태 한 줄) */
import * as React from 'react';
import { useRender } from '@base-ui/react/use-render';
import { cx } from '../internal';
import { Avatar } from './avatar';

export type ConversationHeaderProps = {
  /** 방·상대 이름 */
  title: React.ReactNode;
  /** 상태 한 줄(입력 중·참여자 3명 등). 없으면 이름만, 높이는 같다 */
  status?: React.ReactNode;
  /** 앞 그림(기본: title이 글이면 이니셜 Avatar 24). null이면 비움 */
  leading?: React.ReactNode;
  /** 누르면(방 설정 열기 등). 주면 버튼으로 그린다 */
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  href?: string;
  render?: useRender.RenderProp;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLElement>;
};

/** 대화 화면 위 바 가운데의 머리. 높이 고정, 폭만 내용에 맞춰 바뀐다. 메신저 대화 화면의 떠 있는 프로필 머리는 PersonaHeader */
export function ConversationHeader({ title, status, leading, onClick, href, render, className, style, ref, ...rest }: ConversationHeaderProps) {
  const link = render ?? (href !== undefined ? <a href={href} /> : undefined);
  const interactive = !!link || !!onClick;
  const lead = leading === undefined ? (typeof title === 'string' ? <Avatar name={title} size="xs" /> : null) : leading;
  return useRender({
    render: link,
    defaultTagName: interactive ? 'button' : 'div',
    ref,
    props: {
      className: cx('h-convo-header', className),
      style,
      type: interactive && !link ? 'button' : undefined,
      'aria-label': rest['aria-label'],
      'data-interactive': interactive || undefined,
      'data-has-status': status != null && status !== '' ? '' : undefined,
      onClick,
      children: (
        <>
          {lead != null && <span className="h-convo-header-leading">{lead}</span>}
          <span className="h-convo-header-text">
            <span className="h-convo-header-title">{title}</span>
            {status != null && status !== '' && <span className="h-convo-header-status">{status}</span>}
          </span>
        </>
      ),
    },
  });
}
