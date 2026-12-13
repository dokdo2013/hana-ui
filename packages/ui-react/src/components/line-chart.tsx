/* Hana UI React: LineChart. 선·범위 띠·실측 점·기준선을 겹쳐 그리는 조립형(svg) */
import * as React from 'react';
import { cx } from '../internal';
import {
  ChartLegend,
  ChartTooltip,
  ReferenceLine,
  collect,
  defaultFormat,
  labelEvery,
  pathObstacles,
  placeRefLabel,
  tickObstacle,
  resolveDomain,
  seriesColor,
  textWidth,
  useActiveIndex,
  useWidth,
  type Domain,
  type Format,
  type LegendItem,
  type Rect,
  type ReferenceLineProps,
  type TooltipRow,
} from './_chart';

type Axis = 'left' | 'right';
type Values = Array<number | null>;

export type LineChartLineProps = {
  name: string;
  values: Values;
  color?: string;
  /** 오른쪽 Y축에 그린다 */
  axis?: Axis;
  dashed?: boolean;
  /** 선 아래를 옅게 채운다 */
  area?: boolean;
  /** 마지막 점 표시. 기본 true */
  endPoint?: boolean;
};
export type LineChartBandProps = { name: string; lower: Values; upper: Values; color?: string; axis?: Axis };
export type LineChartPointsProps = { name: string; values: Values; color?: string; axis?: Axis };

function Line(_: LineChartLineProps): React.ReactElement | null {
  return null;
}
function Band(_: LineChartBandProps): React.ReactElement | null {
  return null;
}
function Points(_: LineChartPointsProps): React.ReactElement | null {
  return null;
}

export type LineChartProps = {
  /** x축 이름(날짜·달) */
  labels: string[];
  /** 선만 그릴 때의 줄임 꼴. children의 LineChart.Line과 같다 */
  series?: LineChartLineProps[];
  /** LineChart.Line·Band·Points·ReferenceLine */
  children?: React.ReactNode;
  height?: number;
  /** 왼쪽 Y축 값 글자(만·억, kg) */
  yFormat?: Format;
  /** 오른쪽 Y축 값 글자 */
  y2Format?: Format;
  yDomain?: Domain;
  y2Domain?: Domain;
  /** 눈금 수(대략) */
  yTicks?: number;
  /** 0을 범위에 넣는다 */
  includeZero?: boolean;
  /** 범례. 기본은 계열이 둘 이상일 때 */
  legend?: boolean;
  tooltip?: boolean;
  grid?: boolean;
  /** Y축 글자. false면 숨긴다 */
  yAxis?: boolean;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

function segments(values: Values, X: (i: number) => number, Y: (v: number) => number) {
  const out: string[] = [];
  let cur = '';
  values.forEach((v, i) => {
    if (v == null || !isFinite(v)) {
      if (cur) out.push(cur);
      cur = '';
      return;
    }
    cur += `${cur ? 'L' : 'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`;
  });
  if (cur) out.push(cur);
  return out;
}

function LineChartBase({
  labels,
  series,
  children,
  height = 200,
  yFormat = defaultFormat,
  y2Format,
  yDomain,
  y2Domain,
  yTicks = 4,
  includeZero = false,
  legend,
  tooltip = true,
  grid = true,
  yAxis = true,
  'aria-label': ariaLabel,
  className,
  style,
  ref,
}: LineChartProps) {
  const [wrap, W] = useWidth<HTMLDivElement>();
  const lines = [...(series ?? []), ...collect<LineChartLineProps>(children, Line)];
  const bands = collect<LineChartBandProps>(children, Band);
  const points = collect<LineChartPointsProps>(children, Points);
  const refs = collect<ReferenceLineProps>(children, ReferenceLine);
  const n = labels.length;
  const { active, setActive, onKeyDown } = useActiveIndex(n);

  /* 계열마다 색을 순서대로 */
  let ci = 0;
  const lineC = lines.map((l) => seriesColor(ci++, l.color));
  const bandC = bands.map((b) => seriesColor(ci++, b.color));
  const pointC = points.map((p) => seriesColor(ci++, p.color));

  const nums = (axis: Axis) =>
    [
      ...lines.filter((l) => (l.axis ?? 'left') === axis).flatMap((l) => l.values),
      ...bands.filter((b) => (b.axis ?? 'left') === axis).flatMap((b) => [...b.lower, ...b.upper]),
      ...points.filter((p) => (p.axis ?? 'left') === axis).flatMap((p) => p.values),
      ...refs.filter((r) => (r.axis ?? 'left') === axis).map((r) => r.y),
    ].filter((v): v is number => v != null && isFinite(v));
  const hasRight = [...lines, ...bands, ...points].some((s) => s.axis === 'right');
  const L = resolveDomain(nums('left'), yDomain, yTicks, includeZero);
  const R = hasRight ? resolveDomain(nums('right'), y2Domain, yTicks, includeZero) : null;
  const fmtR = y2Format ?? yFormat;

  const padL = yAxis ? Math.max(...L.ticks.map((t) => textWidth(yFormat(t)))) + 4 : 4;
  const padR = R && yAxis ? Math.max(...R.ticks.map((t) => textWidth(fmtR(t)))) + 4 : 8;
  const pad = { t: 10, b: 24 };
  const plotW = Math.max(10, W - padL - padR);
  const plotH = height - pad.t - pad.b;
  const X = (i: number) => padL + (n <= 1 ? plotW / 2 : (i * plotW) / (n - 1));
  const YL = (v: number) => pad.t + (1 - (v - L.min) / (L.max - L.min || 1)) * plotH;
  const YR = R ? (v: number) => pad.t + (1 - (v - R.min) / (R.max - R.min || 1)) * plotH : YL;
  const Yof = (axis?: Axis) => (axis === 'right' ? YR : YL);
  const fmtOf = (axis?: Axis) => (axis === 'right' ? fmtR : yFormat);
  const every = labelEvery(n, plotW, labels);

  const legendItems: LegendItem[] = [
    ...bands.map((b, i) => ({ name: b.name, color: bandC[i], shape: 'band' as const })),
    ...lines.map((l, i) => ({ name: l.name, color: lineC[i], shape: l.dashed ? ('dashed' as const) : ('line' as const) })),
    ...points.map((p, i) => ({ name: p.name, color: pointC[i], shape: 'point' as const })),
  ];
  const showLegend = legend ?? legendItems.length > 1;

  /* 기준선 이름 자리: 선·점·띠 끝과 겹치지 않는 쪽 */
  const obstacles: Rect[] = [
    ...lines.flatMap((l) => pathObstacles(l.values.map((v, i) => (v == null ? null : ([X(i), Yof(l.axis)(v)] as [number, number]))))),
    ...bands.flatMap((b) => [
      ...pathObstacles(b.upper.map((v, i) => (v == null ? null : ([X(i), Yof(b.axis)(v)] as [number, number])))),
      ...pathObstacles(b.lower.map((v, i) => (v == null ? null : ([X(i), Yof(b.axis)(v)] as [number, number])))),
    ]),
    ...points.flatMap((p) => p.values.flatMap((v, i) => (v == null ? [] : [{ x: X(i) - 5, y: Yof(p.axis)(v) - 5, w: 10, h: 10 }]))),
    ...(yAxis ? L.ticks.map((t) => tickObstacle(0, padL, YL(t))) : []),
    ...(yAxis && R ? R.ticks.map((t) => ({ ...tickObstacle(W - padR - 8, W, YR(t)) })) : []),
  ];
  const taken: Rect[] = [];
  const refPlaced = refs.map((r) => {
    const y = Yof(r.axis)(r.y);
    return { r, y, at: r.label ? placeRefLabel({ y, text: r.label, left: padL, right: W - padR, top: pad.t, bottom: pad.t + plotH, obstacles, taken }) : null };
  });

  const pick = (clientX: number) => {
    const rect = wrap.current?.getBoundingClientRect();
    if (!rect || n === 0) return;
    const x = clientX - rect.left;
    setActive(Math.max(0, Math.min(n - 1, Math.round(((x - padL) / plotW) * (n - 1)))));
  };

  const rows: TooltipRow[] =
    active == null
      ? []
      : [
          ...lines.map((l, i) => ({ name: l.name, color: lineC[i], v: l.values[active], axis: l.axis, shape: 'line' as const })),
          ...bands.map((b, i) => ({
            name: b.name,
            color: bandC[i],
            v: b.lower[active] != null && b.upper[active] != null ? ([b.lower[active], b.upper[active]] as [number, number]) : null,
            axis: b.axis,
            shape: 'band' as const,
          })),
          ...points.map((p, i) => ({ name: p.name, color: pointC[i], v: p.values[active], axis: p.axis, shape: 'point' as const })),
        ]
          .filter((r) => r.v != null)
          .map((r) => ({
            name: r.name,
            color: r.color,
            shape: r.shape,
            value: Array.isArray(r.v) ? `${fmtOf(r.axis)(r.v[0])} ~ ${fmtOf(r.axis)(r.v[1])}` : fmtOf(r.axis)(r.v as number),
          }));

  return (
    <div ref={ref} className={cx('h-chart-root', className)} style={style}>
      {showLegend && <ChartLegend items={legendItems} />}
      <div
        ref={wrap}
        className="h-chart-plot"
        tabIndex={tooltip ? 0 : undefined}
        aria-label={ariaLabel}
        onKeyDown={tooltip ? onKeyDown : undefined}
        onPointerMove={tooltip ? (e) => pick(e.clientX) : undefined}
        onPointerLeave={tooltip ? () => setActive(null) : undefined}
        onBlur={() => setActive(null)}
      >
        <svg className="h-chart" width={W} height={height} viewBox={`0 0 ${W} ${height}`} role="img" aria-label={ariaLabel}>
          {grid &&
            L.ticks.map((t) => <line key={`g${t}`} className="h-chart-grid" x1={padL} x2={W - padR} y1={YL(t)} y2={YL(t)} />)}
          {yAxis &&
            L.ticks.map((t) => (
              <text key={`l${t}`} className="h-chart-axis" x={padL - 6} y={YL(t)} dy="0.32em" textAnchor="end">
                {yFormat(t)}
              </text>
            ))}
          {yAxis &&
            R?.ticks.map((t) => (
              <text key={`r${t}`} className="h-chart-axis" x={W - padR + 6} y={YR(t)} dy="0.32em" textAnchor="start">
                {fmtR(t)}
              </text>
            ))}
          {bands.map((b, bi) => {
            const Y = Yof(b.axis);
            const idx = labels.map((_, i) => i).filter((i) => b.lower[i] != null && b.upper[i] != null);
            if (idx.length < 2) return null;
            const top = idx.map((i) => `${X(i).toFixed(1)},${Y(b.upper[i] as number).toFixed(1)}`);
            const bot = idx
              .slice()
              .reverse()
              .map((i) => `${X(i).toFixed(1)},${Y(b.lower[i] as number).toFixed(1)}`);
            return <polygon key={b.name} className="h-chart-band" points={[...top, ...bot].join(' ')} fill={bandC[bi]} />;
          })}
          {lines.map((l, li) =>
            l.area
              ? segments(l.values, X, Yof(l.axis)).map((d, si) => {
                  const xs = d.match(/[ML]([\d.-]+),/g)!.map((m) => m.slice(1, -1));
                  return <path key={`${l.name}a${si}`} className="h-chart-area" d={`${d}L${xs[xs.length - 1]},${pad.t + plotH}L${xs[0]},${pad.t + plotH}Z`} fill={lineC[li]} />;
                })
              : null,
          )}
          {refPlaced.map(({ r, y }) => (
            <line key={`ref${r.y}${r.label}`} className="h-chart-ref" x1={padL} x2={W - padR} y1={y} y2={y} stroke={r.color ?? 'var(--color-text-tertiary)'} strokeDasharray={r.dashed === false ? undefined : '4 4'} />
          ))}
          {lines.map((l, li) =>
            segments(l.values, X, Yof(l.axis)).map((d, si) => (
              <path key={`${l.name}${si}`} className="h-chart-line" d={d} stroke={lineC[li]} strokeDasharray={l.dashed ? '5 4' : undefined} />
            )),
          )}
          {points.map((p, pi) =>
            p.values.map((v, i) => (v == null ? null : <circle key={`${p.name}${i}`} className="h-chart-point" cx={X(i)} cy={Yof(p.axis)(v)} r={3.5} fill={pointC[pi]} />)),
          )}
          {refPlaced.map(({ r, at }) =>
            at ? (
              <text key={`refl${r.y}${r.label}`} className="h-chart-ref-label" x={at.x} y={at.y} textAnchor={at.anchor} fill={r.color ?? 'var(--color-text-secondary)'}>
                {r.label}
              </text>
            ) : null,
          )}
          {active == null &&
            lines.map((l, li) => {
              if (l.endPoint === false) return null;
              let i = l.values.length - 1;
              while (i >= 0 && l.values[i] == null) i--;
              if (i < 0) return null;
              return <circle key={`${l.name}end`} className="h-chart-dot" cx={X(i)} cy={Yof(l.axis)(l.values[i] as number)} r={4} fill={lineC[li]} />;
            })}
          {active != null && (
            <g>
              <line className="h-chart-guide" x1={X(active)} x2={X(active)} y1={pad.t} y2={pad.t + plotH} />
              {lines.map((l, li) =>
                l.values[active] == null ? null : <circle key={`${l.name}act`} className="h-chart-dot" cx={X(active)} cy={Yof(l.axis)(l.values[active] as number)} r={4} fill={lineC[li]} />,
              )}
            </g>
          )}
          {labels.map((lab, i) =>
            i % every === 0 || i === n - 1 ? (
              <text key={`x${i}`} className="h-chart-axis" x={X(i)} y={height - 6} textAnchor={i === 0 && n > 1 ? 'start' : i === n - 1 && n > 1 ? 'end' : 'middle'}>
                {lab}
              </text>
            ) : null,
          )}
        </svg>
        {tooltip && active != null && rows.length > 0 && <ChartTooltip x={X(active)} width={W} title={labels[active]} rows={rows} />}
      </div>
    </div>
  );
}

export const LineChart = Object.assign(LineChartBase, { Line, Band, Points, ReferenceLine });
