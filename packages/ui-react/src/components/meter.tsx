/* Hana UI React: Meter. 정해진 범위 안의 양(사용량·저장 공간·한도). 막대·원·이어 그린 조각·겹친 원 */
import * as React from 'react';
import { Meter as BMeter } from '@base-ui/react/meter';
import { cx, type Tone } from '../internal';
import {
  BarHead,
  BarMarker,
  BarSegments,
  RingBody,
  RingSvg,
  SegmentLegend,
  clampPct,
  plain,
  resolveRingMarker,
  segmentsText,
  sumSegments,
  toneColor,
  type ProgressMarker,
  type ProgressSegment,
  type ProgressShape,
} from './_bar';

export type MeterSegment = ProgressSegment;

export type MeterProps = {
  /** 지금 양. segments를 주면 그 합 */
  value?: number;
  min?: number;
  max?: number;
  /** bar: 가로 막대. ring: 원(가운데에 값) */
  shape?: ProgressShape;
  /** 분류별 양을 한 막대·한 원에 이어 그린다(저장 공간: 영상·사진·기타) */
  segments?: MeterSegment[];
  /** segments 범례 */
  legend?: boolean;
  label?: React.ReactNode;
  /** 막대: 라벨 줄 오른쪽 값. 원: children이 없으면 가운데 */
  valueText?: React.ReactNode;
  /** 원 가운데 자리 */
  children?: React.ReactNode;
  /** 색을 직접 정한다. 주면 thresholds를 쓰지 않는다 */
  tone?: Tone;
  /** 이 값부터 warning·danger. 기본 danger = 범위의 90% */
  thresholds?: { warning?: number; danger?: number };
  /** 막대 두께 3·6·10px, 원 지름 32·56·96px */
  size?: 'sm' | 'md' | 'lg';
  /** 경과 표시선(막대·원 꼴, 창의 지난 시각) */
  marker?: ProgressMarker;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

function MeterBase({
  value = 0,
  min = 0,
  max = 100,
  shape = 'bar',
  segments,
  legend,
  label,
  valueText,
  children,
  tone,
  thresholds,
  size = 'md',
  marker,
  'aria-label': ariaLabel,
  className,
  style,
  ref,
}: MeterProps) {
  const stacked = !!segments?.length;
  const v = stacked ? min + sumSegments(segments!) : value;
  const th = thresholds ?? { danger: min + (max - min) * 0.9 };
  const t: Tone = tone ?? (th.danger != null && v >= th.danger ? 'danger' : th.warning != null && v >= th.warning ? 'warning' : 'accent');
  return (
    <BMeter.Root
      ref={ref}
      value={v}
      min={min}
      max={max}
      className={cx('h-progress h-meter', className)}
      style={style}
      data-shape={shape}
      data-tone={t}
      data-size={size}
      data-stacked={stacked || undefined}
      data-filled={v > min ? '' : undefined}
      aria-label={label == null ? ariaLabel : undefined}
      getAriaValueText={stacked ? () => segmentsText(segments!) : plain(valueText) != null ? () => plain(valueText)! : undefined}
    >
      {shape === 'ring' ? (
        <RingBody size={size} value={v} segments={segments} min={min} max={max} marker={marker} label={label} valueText={valueText} center={children} legend={legend} Label={BMeter.Label} />
      ) : (
        <>
          <BarHead label={label} valueText={valueText} Label={BMeter.Label} />
          <div className="h-progress-bar">
            {stacked ? (
              <BarSegments segments={segments!} min={min} max={max} />
            ) : (
              <BMeter.Track className="h-progress-track">
                <BMeter.Indicator className="h-progress-ind" />
              </BMeter.Track>
            )}
            <BarMarker marker={marker} min={min} max={max} />
          </div>
          {legend && stacked && <SegmentLegend segments={segments!} />}
        </>
      )}
    </BMeter.Root>
  );
}

/** 겹친 원 한 겹(바깥부터) */
export type MeterRing = {
  value: number;
  min?: number;
  /** 이 겹의 끝 값(목표). 기본 100 */
  max?: number;
  tone?: Tone;
  color?: string;
  /** 범례·읽기 프로그램 이름 */
  label: React.ReactNode;
  /** 범례 오른쪽 값 글자(320 / 500kcal) */
  valueText?: React.ReactNode;
  /** 경과 표시선(이 겹의 지난 시각·기준값) */
  marker?: ProgressMarker;
  key?: React.Key;
};

/** 지름·두께·겹 사이(px) */
const RINGS_SIZE: Record<'sm' | 'md' | 'lg', [number, number, number]> = { sm: [64, 7, 2], md: [96, 10, 2], lg: [144, 14, 3] };
const RING_TONES: Tone[] = ['danger', 'success', 'info', 'violet', 'warning'];


export type MeterRingsProps = {
  /** 바깥부터 안쪽 순서. 겹마다 범위가 따로다(움직이기·운동·서기) */
  rings: MeterRing[];
  size?: 'sm' | 'md' | 'lg';
  /** 원 옆 범례(색·이름·값) */
  legend?: boolean;
  /** 원 가운데 자리 */
  children?: React.ReactNode;
  /** 묶음 이름 */
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

/** 동심원 여러 겹. 겹마다 다른 목표를 가진 양을 한눈에(활동 링) */
function MeterRings({ rings, size = 'md', legend, children, 'aria-label': ariaLabel, className, style, ref }: MeterRingsProps) {
  const [S, W, G] = RINGS_SIZE[size];
  const color = (r: MeterRing, i: number) => (r.tone ? toneColor(r.tone) : (r.color ?? toneColor(RING_TONES[i % RING_TONES.length])));
  return (
    <div ref={ref} role="group" aria-label={ariaLabel} className={cx('h-progress h-meter-rings', className)} style={style} data-shape="rings" data-size={size}>
      <span className="h-ring" style={{ width: S, height: S }}>
        {rings.map((r, i) => {
          const d = S - i * 2 * (W + G);
          if (d <= W * 2) return null;
          const p = clampPct(r.value, r.min ?? 0, r.max ?? 100);
          const ringMarker = resolveRingMarker(r.marker, r.min ?? 0, r.max ?? 100);
          return (
            <span key={r.key ?? i} className="h-ring-layer" style={{ '--h-ring-color': color(r, i), inset: i * (W + G) } as React.CSSProperties}>
              <RingSvg size={d} stroke={W} arcs={p > 0 ? [{ start: 0, len: Math.max(p, 0.5) }] : []} marker={ringMarker} markerBleed={0.5} className="h-ring-svg" />
            </span>
          );
        })}
        {children != null && <span className="h-ring-center">{children}</span>}
      </span>
      {legend && (
        <ul className="h-progress-legend" data-orientation="vertical" aria-hidden>
          {rings.map((r, i) => (
            <li key={r.key ?? i} className="h-progress-legend-item">
              <span className="h-progress-swatch" style={{ background: color(r, i) }} />
              <span className="h-progress-legend-label">{r.label}</span>
              {r.valueText != null && <span className="h-progress-legend-value">{r.valueText}</span>}
            </li>
          ))}
        </ul>
      )}
      {rings.map((r, i) => (
        <span
          key={r.key ?? i}
          className="h-progress-sr"
          role="meter"
          aria-label={plain(r.label) ?? undefined}
          aria-valuenow={r.value}
          aria-valuemin={r.min ?? 0}
          aria-valuemax={r.max ?? 100}
          aria-valuetext={plain(r.valueText) ?? undefined}
        />
      ))}
    </div>
  );
}

/**
 * `<Meter value>` 막대·원, `segments`로 이어 그린 조각,
 * `Meter.Rings`로 겹친 원을 준다.
 */
export const Meter = Object.assign(MeterBase, { Rings: MeterRings });
