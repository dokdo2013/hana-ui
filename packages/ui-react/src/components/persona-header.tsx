/* Hana UI React: PersonaHeader (메신저 대화 화면 머리: 대화 위에 떠 있는 56 프로필 원 + 그 아래 이름 캡슐, 좌우 자리) */
import * as React from 'react';
import { cx } from '../internal';
import { Avatar } from './avatar';
import { Text } from './text';

export type PersonaHeaderProps = {
  /** 방·상대 이름 */
  title: React.ReactNode;
  /** 상태 한 줄(답하는 중 등). 없으면 캡슐이 이름 한 줄 높이로 조인다 */
  status?: React.ReactNode;
  /** 56 원 안에 들어갈 그림(기본: title이 글이면 이니셜 Avatar 48). null이면 빈 원 */
  avatar?: React.ReactNode;
  /** 왼쪽 자리(사이드바 여는 버튼 등) */
  start?: React.ReactNode;
  /** 오른쪽 자리(더 보기 등). 이 자리의 IconButton은 원형이다 */
  end?: React.ReactNode;
  /** 이름 태그(기본 h1) */
  titleAs?: React.ElementType;
  /** 머리 뒤에 본문 배경색에서 투명으로 사라지는 띠를 깐다(기본 false: 승인 디자인 그대로, 띠 없음) */
  scrim?: boolean;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLElement>;
};

/**
 * 메신저 대화 화면 머리(현우님 승인 디자인, 톡모아와 같은 모양).
 * 대화 영역 위에 떠 있다: 부모 요소에 position: relative가 있어야 하고, 바로 뒤 형제 안의 Conversation.Content가 머리 아래에서 시작한다.
 */
export function PersonaHeader({ title, status, avatar, start, end, titleAs = 'h1', scrim = false, className, style, ref, ...aria }: PersonaHeaderProps) {
  const face = avatar === undefined ? (typeof title === 'string' ? <Avatar name={title} size={48} /> : null) : avatar;
  const hasStatus = status != null && status !== '' && status !== false;
  return (
    <header
      ref={ref as React.Ref<HTMLElement>}
      className={cx('h-persona-header', className)}
      style={style}
      data-scrim={scrim ? '' : undefined}
      aria-label={aria['aria-label']}
      aria-labelledby={aria['aria-labelledby']}
      aria-describedby={aria['aria-describedby']}
    >
      <div className="h-persona-header-start">{start}</div>
      <div className="h-persona-header-center">
        <span className="h-persona-header-avatar">{face}</span>
        <span className="h-persona-header-cap" data-status={hasStatus ? 'active' : undefined}>
          <Text as={titleAs} variant="label" weight="semibold" truncate className="h-persona-header-title">
            {title}
          </Text>
          {hasStatus && (
            <Text variant="caption" color="tertiary" truncate className="h-persona-header-status">
              {status}
            </Text>
          )}
        </span>
      </div>
      <div className="h-persona-header-end">{end}</div>
    </header>
  );
}
