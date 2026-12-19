/* Hana UI React: Progress. 끝이 있는 작업의 진행. 막대(bar)와 원(ring) 두 꼴 */
import * as React from 'react';
import { Progress as BProgress } from '@base-ui/react/progress';
import { cx, type Tone } from '../internal';

import { BarHead, BarMarker, BarSegments, RingBody, SegmentLegend, plain, segmentsText, sumSegments, type ProgressMarker, type ProgressSegment, type ProgressShape } from './_bar';
export type { ProgressMarker, ProgressSegment, ProgressShape } from './_bar';

export type ProgressProps = {
  /** null이면 끝 모름(흐르는 막대·도는 원). segments를 주면 그 합 */
  value?: number | null;
  min?: number;
  max?: number;
  /** bar: 가로 막대. ring: 원(좁은 자리·카드 머리·가운데에 값) */
  shape?: ProgressShape;
  /** 여러 값을 이어 그린다(성공·실패·남음). 주면 tone 대신 조각마다 색 */
  segments?: ProgressSegment[];
  /** segments 범례 */
  legend?: boolean;
  label?: React.ReactNode;
  /** 막대: 라벨 줄 오른쪽 값 글자. 원: children이 없으면 가운데 */
  valueText?: React.ReactNode;
  /** 원 가운데 자리(값·아이콘). 막대 꼴에서는 쓰지 않는다 */
  children?: React.ReactNode;
  /** 색. 기본 accent */
  tone?: Tone;
  /** 막대 두께 3·6·10px, 원 지름 32·56·96px */
  size?: 'sm' | 'md' | 'lg';
  /** 경과 표시선(막대·원 꼴, 한도 창의 지금 시각 등) */
  marker?: ProgressMarker;
  'aria-label'?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

export function Progress({
  value,
  min = 0,
  max = 100,
  shape = 'bar',
  segments,
  legend,
  label,
  valueText,
  children,
  tone = 'accent',
  size = 'md',
  marker,
  'aria-label': ariaLabel,
  className,
  style,
  ref,
}: ProgressProps) {
  const stacked = !!segments?.length;
  const v = stacked ? min + sumSegments(segments!) : (value ?? null);
  return (
    <BProgress.Root
      ref={ref}
      value={v}
      min={min}
      max={max}
      className={cx('h-progress', className)}
      style={style}
      data-shape={shape}
      data-tone={tone}
      data-size={size}
      data-stacked={stacked || undefined}
      data-filled={v != null && v > min ? '' : undefined}
      aria-label={label == null ? ariaLabel : undefined}
      getAriaValueText={stacked ? () => segmentsText(segments!) : plain(valueText) != null ? () => plain(valueText)! : undefined}
    >
      {shape === 'ring' ? (
        <RingBody size={size} value={v} segments={segments} min={min} max={max} marker={marker} label={label} valueText={valueText} center={children} legend={legend} Label={BProgress.Label} />
      ) : (
        <>
          <BarHead label={label} valueText={valueText} Label={BProgress.Label} />
          <div className="h-progress-bar">
            {stacked ? (
              <BarSegments segments={segments!} min={min} max={max} />
            ) : (
              <BProgress.Track className="h-progress-track">
                <BProgress.Indicator className="h-progress-ind" />
              </BProgress.Track>
            )}
            <BarMarker marker={marker} min={min} max={max} />
          </div>
          {legend && stacked && <SegmentLegend segments={segments!} />}
        </>
      )}
    </BProgress.Root>
  );
}
