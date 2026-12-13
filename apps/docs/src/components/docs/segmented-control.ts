import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 120,
  slug: 'segmented-control',
  name: 'Segmented Control',
  category: 'Forms',
  description: '몇 개의 선택지 중 값 하나를 선택합니다. 기간, 보기 방식, 화면 모드처럼 저장되거나 계산에 쓰이는 값에 씁니다.',
  primitive: 'ToggleGroup',
  preview: `<SegmentedControl
  aria-label="기간"
  defaultValue="week"
  items={[
    { value: 'day', label: '일' },
    { value: 'week', label: '주' },
    { value: 'month', label: '월' },
  ]}
/>`,
  usage: `import { SegmentedControl } from '@dokdo2013/hana-ui-react';

<SegmentedControl value={range} onValueChange={setRange} items={items} />`,
  examples: [
    {
      title: 'Full Width',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <SegmentedControl block aria-label="화면 모드" defaultValue="system" items={[{ value: 'system', label: '시스템' }, { value: 'light', label: '라이트' }, { value: 'dark', label: '다크' }]} />
</div>`,
    },
    {
      title: 'Icon and Count',
      description: '아이콘과 개수를 함께 넣을 수 있습니다. 아이콘만 쓰면 aria-label을 줍니다.',
      code: `<div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
  <SegmentedControl aria-label="검수 대상" items={[{ value: 'vod', label: '녹화', icon: <FilmStrip />, count: 12 }, { value: 'clip', label: '클립', icon: <Lightning />, count: 48 }]} />
  <SegmentedControl aria-label="보기" items={[{ value: 'grid', icon: <SquaresFour />, 'aria-label': '격자' }, { value: 'calendar', icon: <Calendar />, 'aria-label': '달력' }]} />
</div>`,
    },
    {
      title: 'Small',
      code: `<SegmentedControl size="sm" aria-label="정렬" items={[{ value: 'new', label: '최신' }, { value: 'old', label: '오래된' }, { value: 'name', label: '이름' }]} />`,
    },
    {
      title: 'Scrollable',
      description: '선택지가 많아 넘치면 가로로 밉니다. 선택한 항목은 보이는 위치로 옵니다.',
      align: 'start',
      code: `<div style={{ width: '100%', maxWidth: 300 }}>
  <SegmentedControl scrollable aria-label="섹션" defaultValue="rules" items={['개요', '녹화', '클립', '채널', '규칙', '저장 공간', '시스템'].map((l, i) => ({ value: i === 4 ? 'rules' : l, label: l }))} />
</div>`,
    },
    {
      title: 'Controlled',
      code: `function Demo() {
  const [v, setV] = useState('week');
  return (
    <div style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
      <SegmentedControl aria-label="기간" value={v} onValueChange={setV} items={[{ value: 'day', label: '일' }, { value: 'week', label: '주' }, { value: 'month', label: '월' }]} />
      <Text variant="callout" color="secondary">{v}</Text>
    </div>
  );
}`,
    },
  ],
  anatomy: [
    ['Root', 'pill 모양의 배경. block이면 가로를 채웁니다.'],
    ['Item', '앞 아이콘(icon), 레이블(label), 개수(count)'],
  ],
  guidelines: [
    { kind: 'do', text: '2~5개 선택지에서 값 하나를 선택할 때 씁니다. 늘 하나는 선택되어 있습니다.' },
    { kind: 'do', text: '선택지가 많으면 scrollable로 밀게 합니다.' },
    { kind: 'dont', text: '보여 줄 내용 영역을 바꾸는 데는 쓰지 않습니다. Tabs를 씁니다(packages/ui/guidelines/tabs.md).' },
    { kind: 'dont', text: '여러 개를 켜거나 다시 눌러 끄는 필터에는 쓰지 않습니다. Chip 그룹을 씁니다.' },
  ],
  props: [
    ['items', '{ value; label?; icon?; count?; disabled?; aria-label? }[]', '', ''],
    ['value', 'string', '', '제어형'],
    ['defaultValue', 'string', 'items[0].value', '비제어형'],
    ['onValueChange', '(value: string) => void', '', ''],
    ['onChange', '(value: string) => void', '', '옛 이름. onValueChange를 씁니다.'],
    ['size', "'sm' | 'md'", "'md'", ''],
    ['block', 'boolean', 'false', '가로를 채우고 항목을 같은 폭으로'],
    ['scrollable', 'boolean', 'false', '넘치면 가로로 밉니다.'],
    ['disabled', 'boolean', 'false', ''],
    ['aria-label', 'string', '', '그룹 이름'],
  ],
  keyboard: [['ArrowLeft / ArrowRight', '선택지 사이로 포커스를 옮깁니다.'], ['Space / Enter', '선택합니다.']],
  accessibility: ['group 역할에 aria-label을 주고, 항목마다 aria-pressed가 붙습니다.'],
  tokens: ['--color-surface-secondary', '--color-surface', '--shadow-sm', '--radius-full', '--size-control-sm'],
};

export default doc;
