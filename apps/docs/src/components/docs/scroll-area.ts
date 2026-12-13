import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 205,
  slug: 'scroll-area',
  name: 'Scroll Area',
  category: 'Layout',
  description: '정한 높이나 폭 안에서 스크롤합니다. 얇은 스크롤바가 스크롤할 때 나타납니다.',
  primitive: 'ScrollArea',
  preview: `<Card padding="none" variant="outline" style={{ width: '100%', maxWidth: 360 }}>
  <ScrollArea maxHeight={200} aria-label="채널">
    <List divided>
      {['하나 방송', '도연 채널', '지훈 채널', '서연 채널', '민수 채널', '유진 채널', '태호 채널', '수아 채널'].map((t) => (
        <ListRow key={t} density="compact" title={t} />
      ))}
    </List>
  </ScrollArea>
</Card>`,
  usage: `import { ScrollArea } from '@dokdo2013/hana-ui-react';

<ScrollArea maxHeight={176}>…</ScrollArea>
<ScrollArea orientation="horizontal">…</ScrollArea>`,
  examples: [
    {
      title: 'Horizontal',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 400 }}>
  <ScrollArea orientation="horizontal" scrollbar="always">
    <div style={{ display: 'flex', gap: 8, paddingBottom: 12 }}>
      {Array.from({ length: 12 }, (_, i) => (
        <Card key={i} size="sm" variant="inset" style={{ width: 120, flex: 'none' }}><Text variant="label">클립 {i + 1}</Text></Card>
      ))}
    </div>
  </ScrollArea>
</div>`,
    },
    {
      title: 'Both, Fixed Height',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 400 }}>
  <ScrollArea orientation="both" height={160} scrollbar="always" aria-label="기록">
    <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 1.7 }}>
      {Array.from({ length: 16 }, (_, i) => \`\${String(i + 1).padStart(2, '0')}  2026-12-12 09:\${String(10 + i).padStart(2, '0')}  deploy ok  commit 091e7e9 main web hana-ui\`).join('\\n')}
    </pre>
  </ScrollArea>
</div>`,
    },
  ],
  guidelines: [
    { kind: 'do', text: '카드나 패널 안 긴 목록, 가로로 긴 줄(칩, 카드 띠, 표)에 씁니다.' },
    { kind: 'do', text: '스크롤 영역만 키보드로 옮겨야 하면 aria-label을 줍니다(포커스를 받습니다).' },
    { kind: 'dont', text: '화면 전체 스크롤에는 쓰지 않습니다. 창 스크롤을 그대로 씁니다.' },
  ],
  props: [
    ['orientation', "'vertical' | 'horizontal' | 'both'", "'vertical'", ''],
    ['maxHeight', 'number | string', '', '이 높이를 넘으면 스크롤'],
    ['height', 'number | string', '', '고정 높이'],
    ['scrollbar', "'auto' | 'always'", "'auto'", 'auto는 스크롤·호버 때만'],
    ['aria-label', 'string', '', '주면 영역이 포커스를 받습니다.'],
    ['className / style / ref', '', '', '바깥 요소'],
  ],
  accessibility: ['스크롤바는 꾸밈이고, 스크롤은 휠·터치·키보드로 됩니다.'],
  tokens: ['--color-border-strong', '--color-text-tertiary', '--radius-full', '--duration-base'],
};

export default doc;
