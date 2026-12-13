import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 110,
  slug: 'slider',
  name: 'Slider',
  category: 'Forms',
  description: '범위 안에서 값을 끌어 선택합니다. 눈금과 레이블, 간격이 일정하지 않은 눈금, 손 뗄 때 확정, 값 모름, 영상 위 얇은 변형을 둘 수 있습니다.',
  primitive: 'Slider',
  preview: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Slider label="볼륨" showValue defaultValue={60} />
</div>`,
  usage: `import { Slider } from '@dokdo2013/hana-ui-react';

<Slider label="볼륨" value={v} onValueChange={setV} onValueCommitted={save} />`,
  examples: [
    {
      title: 'Marks',
      description: '레이블이 있는 눈금은 눌러서 그 값으로 바로 옮깁니다. 팝오버나 도구줄에서는 size="sm"과 tone="neutral"(자동 추종 상태)을 조합할 수 있습니다.',
      code: `<div style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 16 }}>
  <Slider label="생각 강도" min={0} max={4} step={1} defaultValue={2} marks={[
    { value: 0, label: '끔' }, { value: 1, label: '낮음' }, { value: 2, label: '보통' }, { value: 3, label: '높음' }, { value: 4, label: '최대' },
  ]} />
  <Slider size="sm" tone="neutral" aria-label="Effort" min={0} max={3} step={1} defaultValue={2} marks={[
    { value: 0, label: 'low' }, { value: 1, label: 'medium' }, { value: 2, label: 'high' }, { value: 3, label: 'xhigh' },
  ]} />
</div>`,
    },
    {
      title: 'Uneven Stops',
      description: 'stops를 주면 그 값들에만 멈춥니다. 눈금 간격은 같게 렌더링합니다.',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Slider label="컨텍스트" showValue defaultValue={16000} stops={[1000, 4000, 16000, 64000, 200000]} formatValue={(v) => (v >= 1000 ? v / 1000 + 'k' : String(v))} marks={[
    { value: 1000, label: '1k' }, { value: 4000, label: '4k' }, { value: 16000, label: '16k' }, { value: 64000, label: '64k' }, { value: 200000, label: '200k' },
  ]} />
</div>`,
    },
    {
      title: 'Commit on Release',
      description: 'onValueChange는 끄는 동안, onValueCommitted는 손을 뗄 때 한 번 부릅니다.',
      code: `function Commit() {
  const [v, setV] = useState(40);
  const [saved, setSaved] = useState(40);
  return (
    <div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Slider label="밝기" showValue value={v} onValueChange={setV} onValueCommitted={setSaved} formatValue={(x) => x + '%'} />
      <Text variant="caption" color="secondary">저장 {saved}%</Text>
    </div>
  );
}`,
    },
    {
      title: 'Unknown Value',
      description: 'value={null}이면 트랙을 비우고 핸들을 흐리게 둡니다. 끌면 값이 생깁니다.',
      code: `function Unknown() {
  const [v, setV] = useState(null);
  return (
    <div style={{ width: '100%', maxWidth: 360 }}>
      <Slider label="실내 습도 목표" showValue value={v} onValueChange={setV} formatValue={(x) => x + '%'} />
    </div>
  );
}`,
    },
    {
      title: 'Range',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Slider label="적정 온도" showValue defaultValue={[21, 24]} min={16} max={28} step={0.5} formatValue={(x) => x + '°C'} />
</div>`,
    },
    {
      title: 'Media',
      description: '영상 위에서 쓰는 얇은 변형입니다. buffer로 받아 둔 구간을 옅게 렌더링합니다.',
      code: `<div style={{ width: '100%', maxWidth: 420, padding: '12px 16px', borderRadius: 12, background: 'var(--color-surface-inverse)', display: 'flex', flexDirection: 'column', gap: 4 }}>
  <Slider variant="media" aria-label="재생 위치" defaultValue={32} buffer={58} />
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
    <span style={{ color: 'var(--color-text-inverse)', fontSize: 12, fontVariantNumeric: 'tabular-nums' }}>4:12 / 13:05</span>
    <div style={{ width: 96 }}>
      <Slider variant="media" aria-label="볼륨" defaultValue={70} />
    </div>
  </div>
</div>`,
    },
  ],
  anatomy: [
    ['Label / Value', '선택 사항. 레이블과 지금 값'],
    ['Track', '배경 트랙'],
    ['Buffer', 'media 변형에서 받아 둔 구간'],
    ['Tick', '눈금 점'],
    ['Indicator', '선택한 구간'],
    ['Thumb', '핸들'],
    ['Mark label', '누를 수 있는 눈금 레이블'],
  ],
  guidelines: [
    { kind: 'do', text: '정확한 숫자보다 정도가 중요한 값(볼륨, 밝기, 강도)에 씁니다.' },
    { kind: 'do', text: '저장이나 서버 요청은 onValueCommitted에서 합니다.' },
    { kind: 'dont', text: '정확한 숫자를 넣어야 하면 NumberField를 씁니다.' },
  ],
  props: [
    ['value', 'number | number[] | null', '', '제어형. null은 값 모름, 배열은 범위'],
    ['defaultValue', 'number | number[]', 'min', ''],
    ['onValueChange', '(value) => void', '', '끄는 동안'],
    ['onValueCommitted', '(value) => void', '', '손을 뗄 때, 눈금 레이블을 눌렀을 때'],
    ['min / max / step / largeStep', 'number', '0 / 100 / 1 / 10', ''],
    ['marks', '(number | { value; label?: ReactNode })[]', '', '눈금'],
    ['stops', 'number[]', '', '간격이 일정하지 않은 눈금. 주면 min·max·step 무시'],
    ['label', 'ReactNode', '', ''],
    ['aria-label', 'string', '', 'label이 없을 때'],
    ['showValue', 'boolean', 'false', '레이블 줄 오른쪽 값'],
    ['formatValue', '(value: number) => string', '', '값 텍스트, aria-valuetext'],
    ['variant', "'default' | 'media'", "'default'", ''],
    ['size', "'sm' | 'md'", "'md'", 'sm은 팝오버·도구줄용 조밀 크기(16px 핸들), md는 기본(24px)'],
    ['tone', "'accent' | 'neutral'", "'accent'", 'neutral은 자동·기본값 추종 상태'],
    ['buffer', 'number', '', 'media 변형의 버퍼 끝 값'],
    ['disabled / name', '', '', ''],
  ],
  keyboard: [
    ['ArrowLeft / ArrowRight', 'step만큼'],
    ['Shift + Arrow, PageUp / PageDown', 'largeStep만큼'],
    ['Home / End', 'min / max로'],
  ],
  accessibility: ['Base UI Slider가 핸들마다 range input을 둡니다. formatValue가 aria-valuetext가 되고, 값 모름이면 "Unknown"을 읽습니다.'],
  tokens: ['--color-accent', '--color-surface-tertiary', '--color-text-tertiary', '--size-touch-target'],
};

export default doc;
