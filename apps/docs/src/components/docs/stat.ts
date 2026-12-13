import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 240,
  slug: 'stat',
  name: 'Stat',
  category: 'Data Display',
  description: '화면에서 중요한 숫자를 크게 보여 줍니다. 단위는 작게, 아래에 짧은 한 줄을 둘 수 있고 StatGroup으로 나란히 놓습니다.',
  preview: `<Stat label="이번 달" value="128,400" unit="원" note="지난달보다 12% 적음" />`,
  usage: `import { Stat, StatGroup } from '@dokdo2013/hana-ui-react';

<Stat label="이번 달" value="128,400" unit="원" note="지난달보다 12% 적음" />`,
  examples: [
    {
      title: 'Sizes',
      code: `<div style={{ display: 'flex', gap: 32, alignItems: 'last baseline', flexWrap: 'wrap' }}>
  <Stat size="lg" label="체중" value="72.4" unit="kg" />
  <Stat label="이번 달" value="128,400" unit="원" />
  <Stat size="sm" label="걸음" value="8,412" />
</div>`,
    },
    {
      title: 'Tone and Icon',
      code: `<div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
  <Stat icon={<Thermometer />} label="실내" value="22.5" unit="°C" />
  <Stat icon={<Lightning />} label="실패" value="3" unit="건" tone="danger" note="최근 24시간" />
  <Stat label="절약" value="-18" unit="%" tone="success" />
</div>`,
    },
    {
      title: 'StatGroup',
      code: `<div style={{ width: '100%', maxWidth: 520 }}>
  <StatGroup columns={3} divided>
    <Stat size="sm" label="대화" value="1,204" />
    <Stat size="sm" label="작업" value="87" note="진행 중 4" />
    <Stat size="sm" label="실패" value="2" tone="danger" />
  </StatGroup>
</div>`,
    },
    {
      title: 'Auto Columns',
      description: 'columns="auto"는 컨테이너 폭에 맞춰 열 수를 정합니다.',
      code: `<div style={{ width: '100%' }}>
  <StatGroup columns="auto">
    <Stat size="sm" label="저장 공간" value="61.2" unit="GB" />
    <Stat size="sm" label="클립" value="342" />
    <Stat size="sm" label="오늘" value="12" />
    <Stat size="sm" label="대기" value="5" tone="warning" />
  </StatGroup>
</div>`,
    },
  ],
  anatomy: [
    ['Icon', '선택 사항. 레이블 앞'],
    ['Label', '무엇의 숫자인지'],
    ['Value / Unit', '큰 숫자와 작은 단위'],
    ['Note', '선택 사항. 아래 한 줄'],
  ],
  guidelines: [
    { kind: 'do', text: '한 화면에 lg는 하나만 둡니다.' },
    { kind: 'do', text: '색은 좋고 나쁨이 분명할 때만 tone으로 칠합니다.' },
    { kind: 'dont', text: 'note에 설명 문장을 길게 쓰지 않습니다. 비교 한 줄이면 됩니다.' },
  ],
  props: [
    ['label', 'ReactNode', '', ''],
    ['value', 'ReactNode', '', '같은 폭 숫자'],
    ['unit', 'ReactNode', '', ''],
    ['note', 'ReactNode', '', '아래 한 줄'],
    ['tone', 'Tone', '', '값 색'],
    ['icon', 'ReactNode', '', '레이블 앞'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", 'Title 3 / Title 1 / Display'],
    ['StatGroup.columns', "number | 'auto'", '2', ''],
    ['StatGroup.divided', 'boolean', 'false', '항목 사이 세로선'],
  ],
  tokens: ['--text-display-size', '--text-title-1-size', '--text-title-3-size', '--color-text-secondary', '--color-text-tertiary'],
};

export default doc;
