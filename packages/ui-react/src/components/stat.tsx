/* Hana UI React: Stat */
import * as React from 'react';
import { cx, type Tone } from '../internal';

export type StatProps = {
  label: React.ReactNode;
  value: React.ReactNode;
  /** 값 뒤 작은 단위 */
  unit?: React.ReactNode;
  /** 값 아래 한 줄(지난달보다 12% 적음, 목표 70kg) */
  note?: React.ReactNode;
  /** 값 색 */
  tone?: Tone;
  /** 라벨 앞 자리 */
  icon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

export function Stat({ label, value, unit, note, tone, icon, size = 'md', className, style, ref }: StatProps) {
  return (
    <div ref={ref} className={cx('h-stat', className)} style={style} data-size={size} data-tone={tone}>
      <div className="h-stat-label">
        {icon != null && <span className="h-stat-icon">{icon}</span>}
        {label}
      </div>
      <div className="h-stat-value">
        {value}
        {unit != null && <small>{unit}</small>}
      </div>
      {note != null && <div className="h-stat-note">{note}</div>}
    </div>
  );
}
