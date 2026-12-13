/* Hana UI React: LineChart·BarChart가 함께 쓰는 축·눈금·툴팁·범례. export에서 빠진다. 외부 차트 라이브러리 없이 svg. */
import * as React from 'react';

export type Format = (v: number) => string;
export const defaultFormat: Format = (v) => v.toLocaleString(undefined, { maximumFractionDigits: 2 });
export const seriesColor = (i: number, c?: string) => c ?? `var(--color-data-${(i % 8) + 1})`;

/** 축·기준선 글자 크기(px). CSS .h-chart-axis·.h-chart-ref-label과 같게 둔다 */
export const LABEL_SIZE = 12;
/** 글자 폭 대강: 한글·한자는 1em, 나머지 0.6em */
export const labelWidth = (s: string, size = LABEL_SIZE) => [...s].reduce((a, ch) => a + (/[\u1100-\u11ff\u3130-\u318f\uac00-\ud7af\u4e00-\u9fff]/.test(ch) ? size : size * 0.6), 0);

export type Rect = { x: number; y: number; w: number; h: number };
const hit = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** 선 위 점들을 촘촘히 펴서 장애물로(라벨이 선을 덮지 않게) */
/** 축 눈금 글자 자리(옆에 기준선 이름이 붙어 겹쳐 보이지 않게 8px 더 넓힌다) */
export const tickObstacle = (x0: number, x1: number, y: number): Rect => ({ x: x0, y: y - LABEL_SIZE * 0.7, w: x1 - x0 + 8, h: LABEL_SIZE * 1.4 });

export function pathObstacles(pts: Array<[number, number] | null>, step = 4): Rect[] {
  const out: Rect[] = [];
  let prev: [number, number] | null = null;
  for (const p of pts) {
    if (!p) {
      prev = null;
      continue;
    }
    if (prev) {
      const n = Math.max(1, Math.ceil(Math.hypot(p[0] - prev[0], p[1] - prev[1]) / step));
      for (let k = 1; k <= n; k++) out.push({ x: prev[0] + ((p[0] - prev[0]) * k) / n - 1.5, y: prev[1] + ((p[1] - prev[1]) * k) / n - 1.5, w: 3, h: 3 });
    } else out.push({ x: p[0] - 3, y: p[1] - 3, w: 6, h: 6 });
    prev = p;
  }
  return out;
}

/**
 * 기준선 이름 자리. 선 오른쪽 위·아래 → 왼쪽 위·아래 → 가운데(3/4·1/2·1/4) 위·아래 중
 * 데이터(선·점·띠 끝·막대), 축 눈금 글자, 다른 라벨에 겹치지 않는 첫 자리. 다 겹치면 오른쪽 위.
 */
export function placeRefLabel({
  y,
  text,
  left,
  right,
  top,
  bottom,
  obstacles,
  taken,
}: {
  y: number;
  text: string;
  left: number;
  right: number;
  top: number;
  bottom: number;
  obstacles: Rect[];
  taken: Rect[];
}): { x: number; y: number; anchor: 'start' | 'middle' | 'end' } {
  const w = labelWidth(text) + 4;
  const asc = LABEL_SIZE * 0.85;
  const above = y - 5;
  const below = y + asc + 4;
  const cands: Array<{ x: number; y: number; anchor: 'start' | 'middle' | 'end' }> = [
    { x: right - 4, y: above, anchor: 'end' },
    { x: right - 4, y: below, anchor: 'end' },
    { x: left + 4, y: above, anchor: 'start' },
    { x: left + 4, y: below, anchor: 'start' },
    ...[0.75, 0.5, 0.25].flatMap((f) => [
      { x: left + (right - left) * f, y: above, anchor: 'middle' as const },
      { x: left + (right - left) * f, y: below, anchor: 'middle' as const },
    ]),
  ];
  const boxOf = (c: (typeof cands)[number]): Rect => ({
    x: c.anchor === 'end' ? c.x - w : c.anchor === 'middle' ? c.x - w / 2 - 1 : c.x - 2,
    y: c.y - asc - 2,
    w: w + 2,
    h: asc + LABEL_SIZE * 0.25 + 4,
  });
  for (const c of cands) {
    const b = boxOf(c);
    if (b.y < top - 2 || b.y + b.h > bottom + 2) continue;
    if (obstacles.some((o) => hit(b, o)) || taken.some((t) => hit(b, t))) continue;
    taken.push(b);
    return c;
  }
  taken.push(boxOf(cands[0]));
  return cands[0];
}

/** 바깥 폭을 재서 svg를 실제 픽셀로 그린다(글자가 늘어나지 않게) */
export function useWidth<T extends HTMLElement>(fallback = 600): [React.RefObject<T | null>, number] {
  const ref = React.useRef<T>(null);
  const [w, setW] = React.useState(fallback);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => setW(Math.max(120, Math.round(el.clientWidth)));
    set();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

/** 보기 좋은 눈금(1·2·2.5·5 × 10^n) */
export function niceTicks(min: number, max: number, count = 4): { ticks: number[]; min: number; max: number } {
  if (!isFinite(min) || !isFinite(max)) return { ticks: [0, 1], min: 0, max: 1 };
  if (min === max) {
    const d = Math.abs(min) || 1;
    min -= d / 2;
    max += d / 2;
  }
  const raw = (max - min) / Math.max(1, count);
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= raw) ?? 10 * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Math.round(v / step) * step);
  return { ticks, min: lo, max: hi };
}

export type Domain = [number | 'auto', number | 'auto'];
export function resolveDomain(values: number[], domain: Domain | undefined, ticks: number, zero: boolean) {
  let lo = Math.min(...values);
  let hi = Math.max(...values);
  if (!values.length) {
    lo = 0;
    hi = 1;
  }
  if (zero) {
    lo = Math.min(0, lo);
    hi = Math.max(0, hi);
  }
  const n = niceTicks(domain?.[0] === 'auto' || domain?.[0] == null ? lo : domain[0], domain?.[1] === 'auto' || domain?.[1] == null ? hi : domain[1], ticks);
  const fixedLo = typeof domain?.[0] === 'number' ? domain[0] : n.min;
  const fixedHi = typeof domain?.[1] === 'number' ? domain[1] : n.max;
  return { min: fixedLo, max: fixedHi, ticks: n.ticks.filter((t) => t >= fixedLo - 1e-9 && t <= fixedHi + 1e-9) };
}

/** 글자 폭 대강(축 여백 계산용) */
export const textWidth = (s: string) => labelWidth(s) + 6;

export type LegendItem = { name: string; color: string; shape: 'line' | 'dashed' | 'band' | 'point' | 'bar' };
export function ChartLegend({ items }: { items: LegendItem[] }) {
  return (
    <div className="h-chart-legend">
      {items.map((it) => (
        <span key={it.name} className="h-chart-legend-item">
          <span className="h-chart-swatch" data-shape={it.shape} style={{ '--h-swatch': it.color } as React.CSSProperties} />
          {it.name}
        </span>
      ))}
    </div>
  );
}

export type TooltipRow = { name: string; color: string; value: string; shape?: LegendItem['shape'] };
export function ChartTooltip({ x, width, title, rows }: { x: number; width: number; title: React.ReactNode; rows: TooltipRow[] }) {
  const left = x > width / 2;
  return (
    <div className="h-chart-tooltip" style={left ? { right: width - x + 12 } : { left: x + 12 }} role="status" aria-live="polite">
      <div className="h-chart-tooltip-title">{title}</div>
      {rows.map((r) => (
        <div key={r.name} className="h-chart-tooltip-row">
          <span className="h-chart-swatch" data-shape={r.shape ?? 'point'} style={{ '--h-swatch': r.color } as React.CSSProperties} />
          <span className="h-chart-tooltip-name">{r.name}</span>
          <span className="h-chart-tooltip-value">{r.value}</span>
        </div>
      ))}
    </div>
  );
}

/** 기준선(목표·평균). y 값과 이름 */
export type ReferenceLineProps = {
  y: number;
  label?: string;
  /** 오른쪽 Y축 기준(LineChart) */
  axis?: 'left' | 'right';
  color?: string;
  dashed?: boolean;
};
export function ReferenceLine(_: ReferenceLineProps): React.ReactElement | null {
  return null;
}

export function collect<P>(children: React.ReactNode, type: React.ElementType): P[] {
  const out: P[] = [];
  React.Children.forEach(children, (c) => {
    if (React.isValidElement(c)) {
      if (c.type === type) out.push(c.props as P);
      else if (c.type === React.Fragment) out.push(...collect<P>((c.props as { children?: React.ReactNode }).children, type));
    }
  });
  return out;
}

/** x 라벨을 겹치지 않게 건너뛰는 간격 */
export const labelEvery = (n: number, plotW: number, labels: string[]) => {
  const longest = Math.max(1, ...labels.map((l) => textWidth(l)));
  return Math.max(1, Math.ceil(n / Math.max(1, Math.floor(plotW / (longest + 12)))));
};

/** 오른쪽·왼쪽 화살표로 지점 옮기기 */
export function useActiveIndex(n: number) {
  const [active, setActive] = React.useState<number | null>(null);
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') setActive((a) => Math.min(n - 1, a == null ? 0 : a + 1));
    else if (e.key === 'ArrowLeft') setActive((a) => Math.max(0, a == null ? n - 1 : a - 1));
    else if (e.key === 'Home') setActive(0);
    else if (e.key === 'End') setActive(n - 1);
    else if (e.key === 'Escape') setActive(null);
    else return false;
    e.preventDefault();
    return true;
  };
  return { active, setActive, onKeyDown };
}
