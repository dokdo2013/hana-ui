/* Hana UI React: BarChart. 막대·부호별 쌓기·고르기·기준선(svg) */
import * as React from 'react';
import { cx, useControllableState } from '../internal';
import {
  ChartLegend,
  ChartTooltip,
  ReferenceLine,
  collect,
  defaultFormat,
  labelEvery,
  placeRefLabel,
  resolveDomain,
  tickObstacle,
  seriesColor,
  textWidth,
  useActiveIndex,
  useWidth,
  type Domain,
  type Format,
  type Rect,
  type ReferenceLineProps,
} from './_chart';

export type BarChartSeries = { name: string; values: number[]; color?: string };

export type BarChartProps = {
  labels: string[];
  /** 한 계열 막대 */
  values?: number[];
  /** 여러 계열(플랫폼별 등). 양수는 위로, 음수는 아래로 쌓는다 */
  series?: BarChartSeries[];
  /** values 한 계열의 색. 기본 --color-data-1 */
  color?: string;
  /** 고른 막대(제어형). null이면 없음 */
  selected?: number | null;
  defaultSelected?: number | null;
  /** 막대를 누르면. 고른 것을 다시 누르면 null */
  onSelect?: (index: number | null) => void;
  /** 눌러 고르지 않고 강조만(옛 이름) */
  highlight?: number;
  height?: number;
  yFormat?: Format;
  yDomain?: Domain;
  yTicks?: number;
  /** Y축 글자와 눈금선. 기본 false(작은 카드용) */
  yAxis?: boolean;
  legend?: boolean;
  tooltip?: boolean;
  /** BarChart.ReferenceLine */
  children?: React.ReactNode;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

function BarChartBase({
  labels,
  values,
  series,
  color,
  selected,
  defaultSelected,
  onSelect,
  highlight,
  height = 160,
  yFormat = defaultFormat,
  yDomain,
  yTicks = 4,
  yAxis = false,
  legend,
  tooltip = true,
  children,
  'aria-label': ariaLabel,
  className,
  style,
  ref,
}: BarChartProps) {
  const [wrap, W] = useWidth<HTMLDivElement>();
  const list: BarChartSeries[] = series ?? [{ name: '', values: values ?? [], color: color ?? 'var(--color-data-1)' }];
  const colors = list.map((s, i) => (series ? seriesColor(i, s.color) : (s.color as string)));
  const refs = collect<ReferenceLineProps>(children, ReferenceLine);
  const n = labels.length;
  const [sel, setSel] = useControllableState<number | null>({ value: selected, defaultValue: defaultSelected ?? null, onChange: onSelect });
  const focus = highlight ?? sel;
  const { active, setActive, onKeyDown } = useActiveIndex(n);
  const interactive = onSelect != null || selected !== undefined || defaultSelected !== undefined;

  /* 칸마다 양수 합·음수 합 */
  const pos = labels.map((_, i) => list.reduce((a, s) => a + Math.max(0, s.values[i] ?? 0), 0));
  const neg = labels.map((_, i) => list.reduce((a, s) => a + Math.min(0, s.values[i] ?? 0), 0));
  const D = resolveDomain([...pos, ...neg, ...refs.map((r) => r.y)], yDomain, yTicks, true);

  const padL = yAxis ? Math.max(...D.ticks.map((t) => textWidth(yFormat(t)))) + 4 : 0;
  const pad = { t: 8, b: 22, r: 0 };
  const plotW = Math.max(10, W - padL - pad.r);
  const plotH = height - pad.t - pad.b;
  const band = plotW / Math.max(1, n);
  const gap = Math.min(12, band * 0.25);
  const bw = Math.max(2, band - gap);
  const X = (i: number) => padL + i * band + gap / 2;
  const Y = (v: number) => pad.t + (1 - (v - D.min) / (D.max - D.min || 1)) * plotH;
  const every = labelEvery(n, plotW, labels);
  const r = Math.min(6, bw / 3);

  /* 막대 칸(쌓은 높이 전체)을 장애물로 두고 기준선 이름 자리를 고른다 */
  const obstacles: Rect[] = labels.flatMap((_, i) => {
    const out: Rect[] = [];
    if (pos[i] > 0) out.push({ x: X(i), y: Y(pos[i]), w: bw, h: Y(0) - Y(pos[i]) });
    if (neg[i] < 0) out.push({ x: X(i), y: Y(0), w: bw, h: Y(neg[i]) - Y(0) });
    return out;
  });
  if (yAxis) for (const t of D.ticks) obstacles.push(tickObstacle(0, padL, Y(t)));
  const taken: Rect[] = [];
  const refPlaced = refs.map((rf) => ({
    rf,
    at: rf.label ? placeRefLabel({ y: Y(rf.y), text: rf.label, left: padL, right: W - pad.r, top: pad.t, bottom: pad.t + plotH, obstacles, taken }) : null,
  }));
  const single = !series;

  const choose = (i: number) => {
    if (!interactive) return;
    setSel(sel === i ? null : i);
  };

  return (
    <div ref={ref} className={cx('h-chart-root', className)} style={style}>
      {(legend ?? !!series) && series && <ChartLegend items={series.map((s, i) => ({ name: s.name, color: colors[i], shape: 'bar' }))} />}
      <div
        ref={wrap}
        className="h-chart-plot"
        tabIndex={tooltip || interactive ? 0 : undefined}
        aria-label={ariaLabel}
        onKeyDown={(e) => {
          if (onKeyDown(e)) return;
          if ((e.key === 'Enter' || e.key === ' ') && active != null) {
            e.preventDefault();
            choose(active);
          }
        }}
        onPointerLeave={() => setActive(null)}
        onBlur={() => setActive(null)}
      >
        <svg className="h-chart" width={W} height={height} viewBox={`0 0 ${W} ${height}`} role="img" aria-label={ariaLabel}>
          {yAxis &&
            D.ticks.map((t) => (
              <g key={t}>
                <line className="h-chart-grid" x1={padL} x2={W - pad.r} y1={Y(t)} y2={Y(t)} />
                <text className="h-chart-axis" x={padL - 6} y={Y(t)} dy="0.32em" textAnchor="end">
                  {yFormat(t)}
                </text>
              </g>
            ))}
          {labels.map((_, i) => {
            let up = 0;
            let down = 0;
            const dim = focus != null && focus !== i && active !== i;
            return (
              <g
                key={i}
                className="h-chart-bar"
                data-selected={focus === i || undefined}
                data-dim={dim || undefined}
                data-active={active === i || undefined}
                onPointerEnter={tooltip ? () => setActive(i) : undefined}
                onClick={interactive ? () => choose(i) : undefined}
                style={interactive ? { cursor: 'pointer' } : undefined}
              >
                <rect className="h-chart-hit" x={padL + i * band} y={pad.t} width={band} height={plotH} fill="transparent" />
                {list.map((s, si) => {
                  const v = s.values[i] ?? 0;
                  if (v === 0) return null;
                  const from = v > 0 ? up : down;
                  const to = from + v;
                  if (v > 0) up = to;
                  else down = to;
                  const y1 = Y(Math.max(from, to));
                  const h = Math.max(2, Math.abs(Y(from) - Y(to)));
                  /* 고르지 않은 막대: 한 계열은 --color-data-muted, 여러 계열은 제 색을 muted에 섞어 계열 구분은 남긴다 */
                  const fill = dim ? (single ? 'var(--color-data-muted)' : `color-mix(in oklab, ${colors[si]} 35%, var(--color-data-muted))`) : colors[si];
                  return <rect key={si} x={X(i)} y={y1} width={bw} height={h} rx={list.length === 1 ? r : Math.min(2, r)} style={{ fill }} />;
                })}
              </g>
            );
          })}
          {D.min < 0 && <line className="h-chart-zero" x1={padL} x2={W - pad.r} y1={Y(0)} y2={Y(0)} />}
          {refPlaced.map(({ rf, at }) => (
            <g key={`ref${rf.y}${rf.label}`} className="h-chart-ref">
              <line x1={padL} x2={W - pad.r} y1={Y(rf.y)} y2={Y(rf.y)} stroke={rf.color ?? 'var(--color-text-tertiary)'} strokeDasharray={rf.dashed === false ? undefined : '4 4'} />
              {at && (
                <text className="h-chart-ref-label" x={at.x} y={at.y} textAnchor={at.anchor} fill={rf.color ?? 'var(--color-text-secondary)'}>
                  {rf.label}
                </text>
              )}
            </g>
          ))}
          {labels.map((l, i) =>
            i % every === 0 ? (
              <text key={`x${i}`} className="h-chart-axis" x={X(i) + bw / 2} y={height - 6} textAnchor="middle" data-selected={focus === i || undefined}>
                {l}
              </text>
            ) : null,
          )}
        </svg>
        {tooltip && active != null && (
          <ChartTooltip
            x={X(active) + bw / 2}
            width={W}
            title={labels[active]}
            rows={list
              .map((s, si) => ({ name: s.name || labels[active], color: colors[si], value: yFormat(s.values[active] ?? 0), shape: 'bar' as const }))
              .filter((_, si) => !series || (list[si].values[active] ?? 0) !== 0)}
          />
        )}
      </div>
    </div>
  );
}

export const BarChart = Object.assign(BarChartBase, { ReferenceLine });
