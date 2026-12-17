import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 80,
  slug: 'checkbox',
  name: 'Checkbox',
  category: 'Forms',
  description: '켜고 끄는 선택 하나, 또는 CheckboxGroup으로 여러 값을 선택합니다. 레이블 아래 설명을 둘 수 있습니다.',
  primitive: 'Checkbox',
  preview: `<Checkbox label="보관함으로 옮기기" defaultChecked />`,
  usage: `import { Checkbox, CheckboxGroup } from '@dokdo2013/hana-ui-react';

<Checkbox label="보존" checked={on} onCheckedChange={setOn} />
<CheckboxGroup label="플랫폼" items={items} value={v} onValueChange={setV} />`,
  examples: [
    {
      title: 'Description',
      code: `<div style={{ display: 'flex', flexDirection: 'column' }}>
  <Checkbox label="통화 녹음 보존" description="30일 지나도 지우지 않습니다." defaultChecked />
  <Checkbox label="전사 원문 함께 저장" description="요약만 두면 용량이 줄어듭니다." />
</div>`,
    },
    {
      title: 'Size',
      description: 'sm은 본문 글 줄에 붙는 목록(할 일)에 씁니다. 상자 18px, 줄 32px. 설정·폼은 기본 md.',
      code: `<div style={{ display: 'flex', flexDirection: 'column' }}>
  <Checkbox size="sm" label="견적서 수정해서 보내기" />
  <Checkbox size="sm" label="리뷰 자료에 지표 넣기" defaultChecked />
</div>`,
    },
    {
      title: 'States',
      code: `<div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
  <Checkbox label="꺼짐" />
  <Checkbox label="켜짐" defaultChecked />
  <Checkbox label="일부" indeterminate />
  <Checkbox label="끔" disabled />
  <Checkbox label="끔 켜짐" disabled defaultChecked />
</div>`,
    },
    {
      title: 'Controlled',
      code: `function Controlled() {
  const [on, setOn] = useState(false);
  return <Checkbox label={on ? '선택됨' : '선택 안 됨'} checked={on} onCheckedChange={setOn} />;
}`,
    },
    {
      title: 'CheckboxGroup',
      description: 'selectAll을 주면 맨 위에 전체 선택이 생기고, 일부만 선택하면 indeterminate가 됩니다.',
      code: `function Group() {
  const [v, setV] = useState(['soop']);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <CheckboxGroup label="플랫폼" selectAll="전체" value={v} onValueChange={setV} items={[
        { value: 'soop', label: 'SOOP' },
        { value: 'chzzk', label: '치지직' },
        { value: 'youtube', label: 'YouTube', description: '쇼츠 제외' },
      ]} />
      <Text variant="caption" color="secondary">{v.join(', ') || '없음'}</Text>
    </div>
  );
}`,
    },
    {
      title: 'Horizontal Group',
      code: `<CheckboxGroup label="요일" orientation="horizontal" defaultValue={['mon', 'wed']} items={[
  { value: 'mon', label: '월' }, { value: 'tue', label: '화' }, { value: 'wed', label: '수' }, { value: 'thu', label: '목' }, { value: 'fri', label: '금' },
]} error="하루 이상 선택합니다." />`,
    },
  ],
  anatomy: [
    ['Box', '체크, 일부(−)'],
    ['Label', '레이블'],
    ['Description', '선택 사항. 레이블 아래 보조 줄'],
    ['Group label', 'CheckboxGroup 그룹 레이블'],
    ['Select all', '선택 사항. 부모 체크박스'],
  ],
  guidelines: [
    { kind: 'do', text: '즉시 켜지는 설정은 Switch를 쓰고, 저장 버튼과 함께 선택하는 값은 Checkbox를 씁니다.' },
    { kind: 'dont', text: '하나만 선택해야 하면 RadioGroup을 씁니다.' },
  ],
  props: [
    ['label', 'ReactNode', '', ''],
    ['description', 'ReactNode', '', '레이블 아래 줄'],
    ['checked / defaultChecked', 'boolean', '', ''],
    ['onCheckedChange', '(checked: boolean, details) => void', '', ''],
    ['indeterminate', 'boolean', 'false', '일부(−)'],
    ['disabled / readOnly / required / name / value', '', '', 'Base UI Checkbox'],
    ['CheckboxGroup.items', '{ value; label; description?; disabled? }[]', '', 'children으로 Checkbox를 직접 넣어도 됩니다.'],
    ['CheckboxGroup.value / defaultValue', 'string[]', '[]', ''],
    ['CheckboxGroup.onValueChange', '(value: string[]) => void', '', ''],
    ['CheckboxGroup.label / description / error', 'ReactNode', '', ''],
    ['CheckboxGroup.selectAll', 'ReactNode', '', '전체 선택 레이블'],
    ['CheckboxGroup.orientation', "'vertical' | 'horizontal'", "'vertical'", ''],
  ],
  keyboard: [['Space', '켜고 끕니다.']],
  accessibility: ['레이블 전체가 <label>이라 레이블을 눌러도 바뀝니다. CheckboxGroup은 그룹 레이블을 aria-labelledby로 잇습니다.'],
  tokens: ['--color-accent', '--color-border-strong', '--color-text-on-accent', '--color-text-tertiary'],
};

export default doc;
