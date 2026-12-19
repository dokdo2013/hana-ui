/* Hana UI React: Progress·Meter가 함께 쓰는 막대·원 안쪽. export에서 빠진다. */
import * as React from 'react';
import type { Tone } from '../internal';

export type ProgressMarker = number | { value: number; label?: string };

/** 여러 값을 한 막대·한 원에 이어 그리는 조각(분류별 사용량) */
export type ProgressSegment = {
  value: number;
  /** 조각 색. tone이 없으면 color, 둘 다 없으면 --color-data-1부터 차례로 */
  tone?: Tone;
  color?: string;
  /** 범례·읽기 프로그램 이름 */
  label?: React.ReactNode;
  /** 범례 오른쪽 값 글자 */
  valueText?: React.ReactNode;
  key?: React.Key;
};

export type ProgressShape = 'bar' | 'ring';
export type ProgressSize = 'sm' | 'md' | 'lg';

export const toneColor = (t: Tone) => (t === 'neutral' ? 'var(--color-text-tertiary)' : `var(--color-${t})`);
export const segmentColor = (s: ProgressSegment, i: number) => (s.tone ? toneColor(s.tone) : (s.color ?? `var(--color-data-${(i % 8) + 1})`));

export const plain = (n: React.ReactNode): string | null => (typeof n === 'string' || typeof n === 'number' ? String(n) : null);

/** 읽기 프로그램이 읽을 조각 글(이름 값, 이름 값) */
export function segmentsText(segments: ProgressSegment[]) {
  return segments
    .map((s) => [plain(s.label), plain(s.valueText) ?? s.value.toLocaleString()].filter(Boolean).join(' '))
    .join(', ');
}

/** 조각 합(소수 오차 없이) */
export const sumSegments = (segments: ProgressSegment[]) => Math.round(segments.reduce((a, s) => a + Math.max(0, s.value), 0) * 1e6) / 1e6;

export const clampPct = (v: number, min: number, max: number) => Math.min(100, Math.max(0, ((v - min) / (max - min || 1)) * 100));

/** 라벨 줄(막대 꼴) */
export function BarHead({ label, valueText, Label }: { label?: React.ReactNode; valueText?: React.ReactNode; Label: React.ElementType }) {
  if (label == null && valueText == null) return null;
  return (
    <div className="h-progress-head">
      <Label className="h-progress-label">{label}</Label>
      {valueText != null && <span className="h-progress-value">{valueText}</span>}
    </div>
  );
}

export function BarMarker({ marker, min, max }: { marker?: ProgressMarker; min: number; max: number }) {
  if (marker == null) return null;
  const m = typeof marker === 'number' ? { value: marker } : marker;
  return <span className="h-progress-marker" style={{ left: `${clampPct(m.value, min, max)}%` }} title={m.label} aria-hidden />;
}

/** 막대 안 이어진 조각들 */
export function BarSegments({ segments, min, max }: { segments: ProgressSegment[]; min: number; max: number }) {
  const shown = segments.filter((s) => s.value > 0);
  const n = shown.length;
  const cut = n > 1 ? (2 * (n - 1)) / n : 0;
  return (
    <div className="h-progress-track" data-stacked="">
      {shown.map((s, i) => (
        <span
          key={s.key ?? i}
          className="h-progress-seg"
          style={{ width: `calc(${((s.value / (max - min || 1)) * 100).toFixed(3)}% - ${cut.toFixed(2)}px)`, background: segmentColor(s, segments.indexOf(s)) }}
        />
      ))}
    </div>
  );
}

/** 조각 범례: 색 · 이름 · 값 */
export function SegmentLegend({ segments }: { segments: ProgressSegment[] }) {
  return (
    <ul className="h-progress-legend" aria-hidden>
      {segments.map((s, i) => (
        <li key={s.key ?? i} className="h-progress-legend-item">
          <span className="h-progress-swatch" style={{ background: segmentColor(s, i) }} />
          <span className="h-progress-legend-label">{s.label}</span>
          {s.valueText != null && <span className="h-progress-legend-value">{s.valueText}</span>}
        </li>
      ))}
    </ul>
  );
}

/* ── 원 ── */

/** 지름·두께(px) */
export const RING_SIZE: Record<ProgressSize, [number, number]> = { sm: [32, 4], md: [56, 6], lg: [96, 9] };

export type RingArc = { start: number; len: number; color?: string; key?: React.Key };
export type RingMarker = { pct: number; label?: string };

export function resolveRingMarker(marker: ProgressMarker | undefined, min: number, max: number): RingMarker | null {
  if (marker == null) return null;
  const m = typeof marker === 'number' ? { value: marker } : marker;
  return { pct: clampPct(m.value, min, max), label: m.label };
}

/** 12시에서 시계 방향으로 도는 원. start·len은 0~100 */
export function RingSvg({
  size,
  stroke,
  arcs,
  marker,
  markerBleed,
  round = true,
  indeterminate,
  className,
}: {
  size: number;
  stroke: number;
  arcs: RingArc[];
  marker?: RingMarker | null;
  /** 원호 안팎으로 눈금이 삐져나오는 길이(px). 기본 단일 원은 1.5~2.5px, 겹친 원은 0.5px */
  markerBleed?: number;
  round?: boolean;
  indeterminate?: boolean;
  className?: string;
}) {
  const c = size / 2;
  const r = (size - stroke) / 2;
  const markerGeo = (() => {
    if (!marker) return null;
    const rad = (marker.pct / 100) * Math.PI * 2;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const bleed = markerBleed ?? Math.min(2.5, Math.max(1.5, stroke * 0.3));
    const sw = stroke <= 4 ? 1.5 : stroke <= 7 ? 1.75 : 2;
    const r1 = Math.max(0, r - stroke / 2 - bleed + sw / 2);
    const r2 = r + stroke / 2 + bleed - sw / 2;
    return {
      x1: (c + r1 * cos).toFixed(2),
      y1: (c + r1 * sin).toFixed(2),
      x2: (c + r2 * cos).toFixed(2),
      y2: (c + r2 * sin).toFixed(2),
      sw,
      label: marker.label,
    };
  })();
  return (
    <svg className={className ?? 'h-ring-svg'} width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden data-indeterminate={indeterminate || undefined}>
      <g transform={`rotate(-90 ${c} ${c})`}>
        <circle className="h-ring-track" cx={c} cy={c} r={r} fill="none" strokeWidth={stroke} />
        {arcs.map((a, i) =>
          a.len <= 0 ? null : (
            <circle
              key={a.key ?? i}
              className="h-ring-arc"
              cx={c}
              cy={c}
              r={r}
              fill="none"
              strokeWidth={stroke}
              pathLength={100}
              strokeDasharray={`${a.len.toFixed(3)} 100`}
              strokeDashoffset={(-a.start).toFixed(3)}
              strokeLinecap={round ? 'round' : 'butt'}
              style={a.color ? { stroke: a.color } : undefined}
              data-indeterminate={indeterminate || undefined}
            />
          ),
        )}
        {markerGeo && (
          <line
            className="h-ring-marker"
            x1={markerGeo.x1}
            y1={markerGeo.y1}
            x2={markerGeo.x2}
            y2={markerGeo.y2}
            strokeWidth={markerGeo.sw}
            strokeLinecap="round"
          >
            {markerGeo.label ? <title>{markerGeo.label}</title> : null}
          </line>
        )}
      </g>
    </svg>
  );
}

/** 값 하나 또는 조각들을 원 하나에 */
export function ringArcs({ value, segments, min, max, size, stroke }: { value: number | null; segments?: ProgressSegment[]; min: number; max: number; size: number; stroke: number }): {
  arcs: RingArc[];
  round: boolean;
} {
  if (segments && segments.length) {
    const shown = segments.filter((s) => s.value > 0);
    const circ = Math.PI * (size - stroke);
    const gap = shown.length > 1 ? (2 / circ) * 100 : 0;
    let at = 0;
    const arcs = shown.map((s, i) => {
      const len = (s.value / (max - min || 1)) * 100;
      const start = at;
      at += len;
      return { key: s.key ?? i, start: Math.min(100, start), len: Math.max(0, Math.min(100 - start, len) - gap), color: segmentColor(s, segments.indexOf(s)) };
    });
    return { arcs, round: false };
  }
  if (value == null) return { arcs: [{ start: 0, len: 28 }], round: true };
  const p = clampPct(value, min, max);
  return { arcs: p > 0 ? [{ start: 0, len: Math.max(p, 0.5) }] : [], round: true };
}

/** 원 꼴 몸통: 원(가운데 자리) + 오른쪽 이름·값 */
export function RingBody({
  size,
  value,
  segments,
  min,
  max,
  marker,
  label,
  valueText,
  center,
  legend,
  Label,
}: {
  size: ProgressSize;
  value: number | null;
  segments?: ProgressSegment[];
  min: number;
  max: number;
  marker?: ProgressMarker;
  label?: React.ReactNode;
  valueText?: React.ReactNode;
  center?: React.ReactNode;
  legend?: boolean;
  Label: React.ElementType;
}) {
  const [S, W] = RING_SIZE[size];
  const { arcs, round } = ringArcs({ value, segments, min, max, size: S, stroke: W });
  const ringMarker = resolveRingMarker(marker, min, max);
  const mid = center ?? valueText;
  const side = center != null ? valueText : null;
  return (
    <>
      <span className="h-ring" style={{ width: S, height: S }}>
        <RingSvg size={S} stroke={W} arcs={arcs} marker={ringMarker} round={round} indeterminate={value == null && !segments?.length} />
        {mid != null && <span className="h-ring-center">{mid}</span>}
      </span>
      {(label != null || side != null || (legend && segments?.length)) && (
        <span className="h-ring-text">
          {label != null && <Label className="h-progress-label">{label}</Label>}
          {side != null && <span className="h-progress-value">{side}</span>}
          {legend && segments?.length ? <SegmentLegend segments={segments} /> : null}
        </span>
      )}
    </>
  );
}
