/* Hana UI React: EmptyState. 빈 목록과 불러오기 실패를 같은 꼴로 */
import * as React from 'react';
import { Icon } from './icon';
import { cx } from '../internal';

export type EmptyStateProps = {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** 앞 그림 자리. tone="error"면 기본 경고 아이콘, null이면 없음 */
  icon?: React.ReactNode | null;
  /** 다음 동작(다시 시도·만들기) */
  action?: React.ReactNode;
  /** error: 불러오기 실패. 아이콘·제목 색이 바뀌고 role="alert" */
  tone?: 'neutral' | 'error';
  /** compact: 칸 안 한 줄(아이콘·글·동작 가로) */
  size?: 'default' | 'compact';
  /** dashed: 점선 테두리 상자(올릴 자리·빈 칸) */
  variant?: 'plain' | 'dashed';
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

export function EmptyState({ title, description, icon, action, tone = 'neutral', size = 'default', variant = 'plain', className, style, ref }: EmptyStateProps) {
  const ic = icon === undefined ? (tone === 'error' ? <Icon name="warning-circle" size="" /> : null) : icon;
  return (
    <div
      ref={ref}
      className={cx('h-empty', className)}
      style={style}
      data-tone={tone}
      data-size={size}
      data-variant={variant}
      role={tone === 'error' ? 'alert' : undefined}
    >
      {ic != null && <span className="h-empty-icon">{ic}</span>}
      <div className="h-empty-text">
        <div className="h-empty-title">{title}</div>
        {description != null && <div className="h-empty-desc">{description}</div>}
      </div>
      {action != null && <div className="h-empty-action">{action}</div>}
    </div>
  );
}
