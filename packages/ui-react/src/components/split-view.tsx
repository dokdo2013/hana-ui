/* Hana UI React: SplitView (목록·상세). 넓으면 두 칸, 좁으면 한 칸 */
import * as React from 'react';
import { cx } from '../internal';

export type SplitViewProps = {
  list: React.ReactNode;
  detail?: React.ReactNode;
  /** 좁은 화면에서 상세를 보인다(기본: detail이 있으면) */
  showDetail?: boolean;
  /** 목록 칸 폭(px 또는 CSS 길이, 기본 320) */
  listWidth?: number | string;
  /** 오른쪽 패널(넓으면 옆 칸, 좁으면 덮기) */
  panel?: React.ReactNode;
  panelOpen?: boolean;
  onPanelOpenChange?: (open: boolean) => void;
  panelWidth?: number | string;
  /** 두 칸으로 바뀌는 폭(SplitView 자신의 폭 기준) */
  breakpoint?: 'compact' | 'medium' | 'expanded';
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

const len = (v: number | string) => (typeof v === 'number' ? `${v}px` : v);

export function SplitView({
  list,
  detail,
  showDetail,
  listWidth = 320,
  panel,
  panelOpen = false,
  onPanelOpenChange,
  panelWidth = 360,
  breakpoint = 'medium',
  className,
  style,
  ref,
}: SplitViewProps) {
  const pane = (showDetail ?? (detail !== undefined && detail !== null)) ? 'detail' : 'list';
  const open = !!panel && panelOpen;
  return (
    <div
      ref={ref}
      className={cx('h-split', className)}
      style={{ ...({ '--split-list-width': len(listWidth), '--split-panel-width': len(panelWidth) } as React.CSSProperties), ...style }}
      data-breakpoint={breakpoint}
    >
      <div className="h-split-grid" data-pane={pane} data-panel-open={open || undefined}>
        <div className="h-split-list">{list}</div>
        <div className="h-split-detail">{detail}</div>
        {panel && (
          <div
            className="h-split-panel"
            hidden={!open || undefined}
            onKeyDown={(e) => {
              if (e.key === 'Escape' && open) onPanelOpenChange?.(false);
            }}
          >
            {panel}
          </div>
        )}
      </div>
    </div>
  );
}
