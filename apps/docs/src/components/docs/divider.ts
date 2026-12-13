import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 190,
  slug: 'divider',
  name: 'Divider',
  category: 'Layout',
  description: '같은 면 안의 항목을 나눕니다. 가로와 세로가 있습니다.',
  primitive: 'Separator',
  preview: `<div style={{ width: '100%', maxWidth: 300 }}>
  <Text as="div">위</Text>
  <Divider />
  <Text as="div">아래</Text>
</div>`,
  usage: `import { Divider } from '@dokdo2013/hana-ui-react';

<Divider inset />
<Divider orientation="vertical" />`,
  examples: [
    {
      title: 'Inset',
      description: '목록 안에서는 inset으로 왼쪽을 텍스트 시작에 맞춥니다.',
      align: 'stretch',
      code: `<Card padding="none" style={{ width: '100%', maxWidth: 360 }}>
  <ListRow title="알림" />
  <Divider inset />
  <ListRow title="잠금" />
</Card>`,
    },
    {
      title: 'Vertical',
      code: `<div style={{ display: 'flex', alignItems: 'center', gap: 12, height: 32 }}>
  <Text variant="label">오늘</Text>
  <Divider orientation="vertical" />
  <Text variant="label" color="secondary">22.5도</Text>
  <Divider orientation="vertical" inset />
  <Text variant="label" color="secondary">맑음</Text>
</div>`,
    },
  ],
  guidelines: [
    { kind: 'do', text: '목록 행 사이, 툴바 그룹 사이에 씁니다.' },
    { kind: 'dont', text: '카드와 카드 사이에는 쓰지 않습니다. 간격으로 나눕니다.' },
  ],
  props: [
    ['orientation', "'horizontal' | 'vertical'", "'horizontal'", ''],
    ['inset', 'boolean', 'false', '가로: 왼쪽 16px 들여쓰기, 세로: 위아래 8px'],
    ['className / style / ref', '', '', ''],
  ],
  accessibility: ['separator 역할과 aria-orientation이 붙습니다.'],
  tokens: ['--color-border', '--border-width-thin'],
};

export default doc;
