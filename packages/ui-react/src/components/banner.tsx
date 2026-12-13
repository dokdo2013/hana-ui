/* Hana UI React: Banner */
import * as React from 'react';
import { Icon } from './icon';
import { cx, type Tone } from '../internal';
import { ControlButton } from './_field';

const DEFAULT_ICON: Partial<Record<Tone, React.ReactNode>> = {
  danger: <Icon name="warning-circle" weight="fill" size="" />,
  warning: <Icon name="warning-circle" weight="fill" size="" />,
  success: <Icon name="check-circle" weight="fill" size="" />,
  info: <Icon name="info" weight="fill" size="" />,
};

export type BannerProps = {
  tone?: Tone;
  /** 굵은 첫 줄 */
  title?: React.ReactNode;
  /** 본문. 여러 줄이어도 된다 */
  children?: React.ReactNode;
  /** 앞 아이콘. 기본은 tone에 따라, null이면 없음 */
  icon?: React.ReactNode | null;
  /** 오른쪽 동작(다시 시도·열기) */
  action?: React.ReactNode;
  /** 주면 닫기 버튼 */
  onClose?: () => void;
  closeLabel?: string;
  /** compact: 칸 안에 들어가는 촘촘한 한 줄 */
  density?: 'default' | 'compact';
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

export function Banner({ tone = 'neutral', title, children, icon, action, onClose, closeLabel = 'Close', density = 'default', className, style, ref }: BannerProps) {
  const ic = icon === undefined ? DEFAULT_ICON[tone] : icon;
  return (
    <div
      ref={ref}
      className={cx('h-banner', className)}
      style={style}
      data-tone={tone}
      data-density={density}
      data-titled={title != null || undefined}
      role={tone === 'danger' || tone === 'warning' ? 'alert' : 'status'}
    >
      {ic != null && <span className="h-banner-icon">{ic}</span>}
      <div className="h-banner-main">
        {title != null && <div className="h-banner-title">{title}</div>}
        {children != null && <div className="h-banner-body">{children}</div>}
      </div>
      {(action != null || onClose) && (
        <div className="h-banner-actions">
          {action}
          {onClose && (
            <ControlButton label={closeLabel} className="h-banner-close" onClick={onClose}>
              <Icon name="close" weight="bold" size="" />
            </ControlButton>
          )}
        </div>
      )}
    </div>
  );
}
