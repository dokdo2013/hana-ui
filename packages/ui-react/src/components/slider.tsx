/* Hana UI React: Slider */
import * as React from 'react';
import { Slider as BSlider } from '@base-ui/react/slider';
import { cx, useControllableState } from '../internal';

export type SliderMark = number | { value: number; label?: React.ReactNode };
type SliderValue = number | number[];

export type SliderProps = {
  /** null이면 값 모름(막대와 손잡이를 흐리게). 배열이면 범위 */
  value?: SliderValue | null;
  defaultValue?: SliderValue;
  onValueChange?: (value: SliderValue) => void;
  /** 손을 뗄 때 한 번(생각 강도·볼륨 저장) */
  onValueCommitted?: (value: SliderValue) => void;
  min?: number;
  max?: number;
  step?: number;
  largeStep?: number;
  /** 눈금. label이 있으면 아래에 이름을 두고, 누르면 그 값이 된다 */
  marks?: SliderMark[];
  /** 고르지 않은 눈금(예: 0, 1k, 4k, 16k, 64k). 주면 이 값들에만 멈춘다(min·max·step 무시) */
  stops?: number[];
  /** 보이는 이름. 없으면 aria-label을 준다 */
  label?: React.ReactNode;
  'aria-label'?: string;
  /** 이름 줄 오른쪽에 지금 값 */
  showValue?: boolean;
  formatValue?: (value: number) => string;
  /** media: 영상 위 얇은 막대(볼륨·탐색) */
  variant?: 'default' | 'media';
  /** 밀도. sm은 팝오버·데스크톱 도구줄용(16px 핸들), md는 기본 터치 크기(24px 핸들) */
  size?: 'sm' | 'md';
  /** accent: 직접 설정한 활성 값, neutral: 자동·기본값을 따르는 중립 상태 */
  tone?: 'accent' | 'neutral';
  /** media 꼴 버퍼 구간 끝 값 */
  buffer?: number;
  disabled?: boolean;
  name?: string;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
};

const nearest = (arr: number[], v: number) => arr.reduce((bi, x, i) => (Math.abs(x - v) < Math.abs(arr[bi] - v) ? i : bi), 0);

export function Slider({
  value,
  defaultValue,
  onValueChange,
  onValueCommitted,
  min = 0,
  max = 100,
  step = 1,
  largeStep,
  marks,
  stops,
  label,
  'aria-label': ariaLabel,
  showValue,
  formatValue,
  variant = 'default',
  size = 'md',
  tone = 'accent',
  buffer,
  disabled,
  name,
  className,
  style,
  ref,
}: SliderProps) {
  const id = React.useId();
  const [cur, setCur] = useControllableState<SliderValue | null>({
    value,
    defaultValue: defaultValue ?? min,
    onChange: onValueChange as ((v: SliderValue | null) => void) | undefined,
  });
  const uneven = !!stops && stops.length > 1;
  const lo = uneven ? 0 : min;
  const hi = uneven ? stops!.length - 1 : max;
  const toInner = (v: number) => (uneven ? nearest(stops!, v) : v);
  const toOuter = (i: number) => (uneven ? stops![Math.round(i)] : i);
  const mapOut = (v: number | readonly number[]): SliderValue => (Array.isArray(v) ? (v as number[]).map(toOuter) : toOuter(v as number));
  const unknown = cur === null;
  const inner = unknown ? lo : Array.isArray(cur) ? cur.map(toInner) : toInner(cur);
  const pct = (v: number) => (hi === lo ? 0 : ((toInner(v) - lo) / (hi - lo)) * 100);
  /* 손잡이가 막대 안에 머무는 꼴(thumbAlignment="edge")과 같은 자리: 손잡이 반지름만큼 안쪽에서 시작한다 */
  const at = (v: number) => `calc(var(--h-thumb) / 2 + (100% - var(--h-thumb)) * ${(pct(v) / 100).toFixed(4)})`;
  const fmt = (v: number) => (formatValue ? formatValue(v) : v.toLocaleString());
  const markList: { value: number; label?: React.ReactNode }[] = (marks ?? (uneven ? stops! : [])).map((m) => (typeof m === 'number' ? { value: m } : m));
  const labeled = markList.some((m) => m.label != null);
  const thumbs = Array.isArray(inner) ? inner.length : 1;
  const shown = unknown ? 'Unknown' : Array.isArray(cur) ? cur.map(fmt).join(' ~ ') : fmt(cur as number);
  const isOn = (v: number) => !unknown && (Array.isArray(cur) ? v >= cur[0] && v <= cur[cur.length - 1] : v <= (cur as number));

  const pick = (v: number) => {
    if (disabled) return;
    const next = Array.isArray(cur) ? cur : v;
    if (Array.isArray(next)) return;
    setCur(next);
    onValueCommitted?.(next);
  };

  return (
    <div
      ref={ref}
      className={cx('h-slider', className)}
      style={style}
      data-variant={variant}
      data-size={size}
      data-tone={tone}
      data-unknown={unknown || undefined}
      data-disabled={disabled || undefined}
      data-marks={labeled || undefined}
    >
      {(label != null || showValue) && (
        <div className="h-slider-head">
          <span id={`${id}-l`} className="h-slider-label">
            {label}
          </span>
          {showValue && <span className="h-slider-value">{shown}</span>}
        </div>
      )}
      <BSlider.Root
        className="h-slider-root"
        thumbAlignment="edge"
        value={inner}
        onValueChange={(v) => setCur(mapOut(v))}
        onValueCommitted={(v) => onValueCommitted?.(mapOut(v))}
        min={lo}
        max={hi}
        step={uneven ? 1 : step}
        largeStep={uneven ? 1 : largeStep}
        disabled={disabled}
        name={uneven ? undefined : name}
        aria-labelledby={label != null ? `${id}-l` : undefined}
      >
        <BSlider.Control className="h-slider-control">
          <BSlider.Track className="h-slider-track">
            {buffer != null && <span className="h-slider-buffer" style={{ width: at(buffer) }} />}
            {markList.map((m) => (
              <span key={m.value} className="h-slider-tick" style={{ left: at(m.value) }} data-active={isOn(m.value) || undefined} aria-hidden />
            ))}
            <BSlider.Indicator className="h-slider-ind" />
            {Array.from({ length: thumbs }, (_, i) => (
              <BSlider.Thumb
                key={i}
                index={i}
                className="h-slider-thumb"
                aria-label={label == null ? ariaLabel : undefined}
                getAriaValueText={(_f, v) => (unknown ? 'Unknown' : fmt(toOuter(v)))}
              />
            ))}
          </BSlider.Track>
        </BSlider.Control>
      </BSlider.Root>
      {labeled && (
        <div className="h-slider-marks" aria-hidden>
          {markList.map((m) =>
            m.label == null ? null : (
              <button
                key={m.value}
                type="button"
                tabIndex={-1}
                className="h-slider-mark"
                style={{ left: at(m.value) }}
                data-edge={hi > lo ? (pct(m.value) <= 0 ? 'start' : pct(m.value) >= 100 ? 'end' : undefined) : undefined}
                data-active={(!unknown && !Array.isArray(cur) && toInner(cur as number) === toInner(m.value)) || undefined}
                disabled={disabled}
                onClick={() => pick(m.value)}
              >
                {m.label}
              </button>
            ),
          )}
        </div>
      )}
    </div>
  );
}
