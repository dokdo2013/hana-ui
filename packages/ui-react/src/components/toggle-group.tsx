/* Hana UI React: ToggleGroupProps, ToggleGroup */
import * as React from 'react';
import { ToggleGroup as BToggleGroup } from '@base-ui/react/toggle-group';
import { cx } from '../internal';
import { ToggleLookContext } from './_toggle-context';

/* ── ToggleGroup ── 안에 <Toggle value="…">를 둔다(Base UI ToggleGroup) */
export type ToggleGroupProps = Omit<BToggleGroup.Props<string>, 'className'> & {
  /** 안의 Toggle 기본 크기 */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** 안의 Toggle 기본 모습 */
  variant?: 'ghost' | 'outline' | 'secondary';
  /** 기본 pill(알약) */
  shape?: 'default' | 'pill';
  /** 넘치면 줄바꿈(기본 true) */
  wrap?: boolean;
  className?: string;
  ref?: React.Ref<HTMLDivElement>;
};

export function ToggleGroup({ size = 'sm', variant = 'outline', shape = 'pill', wrap = true, className, ref, ...rest }: ToggleGroupProps) {
  const look = React.useMemo(() => ({ size, variant, shape }), [size, variant, shape]);
  return (
    <ToggleLookContext.Provider value={look}>
      <BToggleGroup ref={ref} className={cx('h-toggle-group', className)} data-wrap={wrap || undefined} {...rest} />
    </ToggleLookContext.Provider>
  );
}
