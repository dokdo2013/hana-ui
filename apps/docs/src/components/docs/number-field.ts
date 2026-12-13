import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 55,
  slug: 'number-field',
  name: 'Number Field',
  category: 'Forms',
  description: '숫자를 입력받습니다. 작은 범위는 −/+ 버튼이 있는 stepper, 금액처럼 큰 수는 숫자 키보드를 띄우는 plain 변형을 씁니다.',
  primitive: 'NumberField',
  preview: `<div style={{ width: '100%', maxWidth: 240 }}>
  <NumberField label="목표 온도" defaultValue={21} min={16} max={28} unit="°C" />
</div>`,
  usage: `import { NumberField } from '@dokdo2013/hana-ui-react';

<NumberField label="목표 온도" value={t} onValueChange={setT} min={16} max={28} unit="°C" />
<NumberField variant="plain" label="한도" defaultValue={1500000} unit="원" />`,
  examples: [
    {
      title: 'Stepper',
      description: '버튼을 길게 누르면 값이 계속 바뀝니다. min·max에서 버튼이 꺼집니다.',
      code: `<div style={{ width: '100%', maxWidth: 240, display: 'flex', flexDirection: 'column', gap: 16 }}>
  <NumberField label="온수 시간" defaultValue={60} min={10} max={180} step={10} unit="분" />
  <NumberField size="md" aria-label="반복 횟수" defaultValue={3} min={1} max={9} />
  <NumberField size="sm" aria-label="배속" defaultValue={1} min={0.5} max={3} step={0.25} format={{ minimumFractionDigits: 2 }} unit="배" />
</div>`,
    },
    {
      title: 'Plain',
      description: '휴대폰에서 숫자 키보드가 뜨고, 필드를 벗어나면 천 단위 구분을 붙입니다.',
      code: `<div style={{ width: '100%', maxWidth: 280, display: 'flex', flexDirection: 'column', gap: 16 }}>
  <NumberField variant="plain" label="월 한도" defaultValue={1500000} unit="원" />
  <NumberField variant="plain" aria-label="별풍선" placeholder="0" min={0} unit="개" />
</div>`,
    },
    {
      title: 'Controlled',
      description: 'onValueCommitted는 필드를 벗어나거나 버튼에서 손을 뗄 때 한 번 부릅니다.',
      code: `function Controlled() {
  const [t, setT] = useState(21);
  const [saved, setSaved] = useState(21);
  return (
    <div style={{ width: '100%', maxWidth: 240, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <NumberField label="목표 온도" value={t} onValueChange={(v) => setT(v ?? 21)} onValueCommitted={(v) => setSaved(v ?? 21)} min={16} max={28} step={0.5} unit="°C" />
      <Text variant="caption" color="secondary">저장된 값 {saved}°C</Text>
    </div>
  );
}`,
    },
    {
      title: 'Error and Disabled',
      code: `<div style={{ width: '100%', maxWidth: 240, display: 'flex', flexDirection: 'column', gap: 16 }}>
  <NumberField label="인원" defaultValue={0} min={0} error="1명 이상이어야 합니다." />
  <NumberField label="잠긴 값" defaultValue={5} disabled />
</div>`,
    },
  ],
  anatomy: [
    ['Decrement', 'stepper 변형의 감소 버튼'],
    ['Input', '숫자 입력. 같은 폭 숫자'],
    ['Unit', '단위 텍스트'],
    ['Increment', 'stepper 변형의 증가 버튼'],
  ],
  guidelines: [
    { kind: 'do', text: '범위가 좁고 한두 단위씩 바꾸는 값(온도, 분, 횟수)은 stepper를 씁니다.' },
    { kind: 'do', text: '금액, 개수처럼 자릿수가 큰 값은 plain을 씁니다. 버튼으로 맞추기엔 너무 멉니다.' },
    { kind: 'dont', text: '전화번호, 우편번호처럼 셈하지 않는 숫자에는 쓰지 않습니다. TextField에 inputMode="numeric"을 씁니다.' },
  ],
  props: [
    ['variant', "'stepper' | 'plain'", "'stepper'", ''],
    ['size', "'sm' | 'md' | 'lg'", "'lg'", ''],
    ['value', 'number | null', '', '제어형'],
    ['defaultValue', 'number', '', ''],
    ['onValueChange', '(value: number | null, details) => void', '', '입력할 때마다'],
    ['onValueCommitted', '(value: number | null, details) => void', '', '필드를 벗어나거나 손을 뗄 때'],
    ['min / max', 'number', '', '범위. 넘으면 끝값으로 맞춥니다.'],
    ['step', 'number', '1', ''],
    ['largeStep', 'number', '10', 'Shift, PageUp/PageDown'],
    ['smallStep', 'number', '0.1', 'Alt'],
    ['format', 'Intl.NumberFormatOptions', '', '표시 형식. 기본은 천 단위 구분'],
    ['locale', 'Intl.LocalesArgument', '', ''],
    ['unit', 'ReactNode', '', '단위'],
    ['leading', 'ReactNode', '', 'plain 변형의 앞 슬롯'],
    ['label / description / error / required', 'ReactNode', '', 'Field와 같음'],
    ['allowWheelScrub', 'boolean', 'false', '휠로 값 바꾸기'],
    ['decrementLabel / incrementLabel', 'string', "'Decrement' / 'Increment'", '버튼 접근성 이름'],
    ['aria-label', 'string', '', 'label이 없을 때'],
    ['disabled / readOnly / name / id', '', '', ''],
    ['inputRef', 'Ref<HTMLInputElement>', '', ''],
  ],
  keyboard: [
    ['ArrowUp / ArrowDown', 'step만큼 올리고 내립니다.'],
    ['Shift + Arrow', 'largeStep만큼'],
    ['Alt + Arrow', 'smallStep만큼'],
    ['Home / End', 'min / max로'],
    ['−/+ 길게 누르기', '누르고 있는 동안 step만큼 계속 바뀝니다(손을 떼면 onValueCommitted).'],
  ],
  accessibility: ['Base UI NumberField가 role 없는 text 입력에 inputMode와 aria 값을 붙입니다. 단위는 aria-hidden이니 label에 단위를 넣거나 aria-label로 알립니다.'],
  tokens: ['--size-control-sm/md/lg', '--color-surface-secondary', '--color-state-hover', '--radius-sm', '--text-headline-size'],
};

export default doc;
