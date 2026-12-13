import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 90,
  slug: 'radio-group',
  name: 'Radio Group',
  category: 'Forms',
  description: '여러 항목 중 하나를 선택합니다. 항목 설명, 영역 전체를 누르는 card 변형, 이미지 선택지 격자를 둘 수 있습니다.',
  primitive: 'RadioGroup',
  preview: `<RadioGroup defaultValue="new" items={[{ value: 'new', label: '최신순' }, { value: 'old', label: '오래된순' }, { value: 'name', label: '이름순' }]} />`,
  usage: `import { RadioGroup } from '@dokdo2013/hana-ui-react';

<RadioGroup label="말투" value={tone} onValueChange={setTone} items={items} />`,
  examples: [
    {
      title: 'Description',
      code: `<RadioGroup label="확정 방식" defaultValue="keep" items={[
  { value: 'keep', label: '그대로 확정', description: '후보 문장을 고치지 않고 사실로 둡니다.' },
  { value: 'edit', label: '고쳐서 확정', description: '문장을 고친 뒤 사실로 둡니다.' },
  { value: 'drop', label: '기각', disabled: true },
]} />`,
    },
    {
      title: 'Card',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <RadioGroup variant="card" label="말투" defaultValue="calm" items={[
    { value: 'calm', label: '차분하게', description: '결과 먼저, 짧게' },
    { value: 'warm', label: '다정하게', description: '인사와 공감을 조금 더' },
  ]} />
</div>`,
    },
    {
      title: 'Image Choices',
      description: 'media를 주면 이미지가 위로 가고, 테두리로 선택한 것을 보입니다. columns로 격자를 만듭니다.',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <RadioGroup variant="card" columns={3} label="아바타" defaultValue="b" items={[
    { value: 'a', label: '노을', media: <div style={{ aspectRatio: '1', background: 'var(--chart-4)' }} /> },
    { value: 'b', label: '바다', media: <div style={{ aspectRatio: '1', background: 'var(--chart-2)' }} /> },
    { value: 'c', label: '숲', media: <div style={{ aspectRatio: '1', background: 'var(--chart-3)' }} /> },
  ]} />
</div>`,
    },
    {
      title: 'Controlled',
      code: `function Controlled() {
  const [v, setV] = useState('1');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <RadioGroup orientation="horizontal" value={v} onValueChange={setV} items={[{ value: '1', label: '1배' }, { value: '1.5', label: '1.5배' }, { value: '2', label: '2배' }]} />
      <Text variant="caption" color="secondary">{v}배</Text>
    </div>
  );
}`,
    },
  ],
  anatomy: [
    ['Label', '선택 사항. 그룹 레이블'],
    ['Item', '동그라미, 레이블, 설명'],
    ['Media', '선택 사항. card 변형의 이미지'],
    ['Error', '선택 사항. 그룹 오류'],
  ],
  guidelines: [
    { kind: 'do', text: '항목이 다섯 개 안쪽이고 모두 보여야 할 때 씁니다. 많으면 Select를 씁니다.' },
    { kind: 'do', text: '설명이 길거나 이미지로 선택하는 선택지는 card 변형을 씁니다.' },
    { kind: 'dont', text: '켜고 끄는 두 값에는 쓰지 않습니다. Switch를 씁니다.' },
  ],
  props: [
    ['items', '{ value; label; description?; media?; disabled? }[]', '', ''],
    ['value', 'string | null', '', '제어형'],
    ['defaultValue', 'string | null', '', ''],
    ['onValueChange', '(value: string) => void', '', ''],
    ['variant', "'default' | 'card'", "'default'", ''],
    ['columns', 'number', '', '격자 열 수'],
    ['orientation', "'vertical' | 'horizontal'", "'vertical'", ''],
    ['label / description / error', 'ReactNode', '', ''],
    ['disabled / name / required', '', '', ''],
  ],
  keyboard: [
    ['Arrow keys', '항목을 옮기며 선택합니다.'],
    ['Tab', '그룹 밖으로'],
  ],
  accessibility: ['Base UI RadioGroup이 radiogroup 역할을 붙이고 그룹 레이블을 aria-labelledby로 잇습니다. 이미지 선택지도 레이블 텍스트가 접근성 이름입니다.'],
  tokens: ['--color-accent', '--color-accent-subtle', '--color-border', '--radius-md'],
};

export default doc;
