import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 300,
  slug: 'empty-state',
  name: 'Empty State',
  category: 'Data Display',
  description: '보여 줄 것이 없거나 불러오지 못했을 때 그 영역에 둡니다. 다음에 할 동작 하나를 함께 둡니다.',
  preview: `<Card padding="none" style={{ width: '100%', maxWidth: 380 }}>
  <EmptyState icon={<Folder />} title="받은 파일 없음" action={<Button variant="secondary" size="sm">업로드</Button>} />
</Card>`,
  usage: `import { EmptyState } from '@dokdo2013/hana-ui-react';

<EmptyState title="알림 없음" />
<EmptyState tone="error" title="녹화를 불러오지 못했습니다" action={<Button size="sm" onClick={retry}>다시 시도</Button>} />`,
  examples: [
    {
      title: 'Error',
      description: '실패도 같은 형식입니다. 경고 아이콘과 다시 시도 버튼을 둡니다.',
      code: `<Card padding="none" style={{ width: '100%', maxWidth: 380 }}>
  <EmptyState tone="error" title="녹화를 불러오지 못했습니다" description="서버가 답하지 않습니다." action={<Button variant="secondary" size="sm" icon={<ArrowCounterClockwise />}>다시 시도</Button>} />
</Card>`,
    },
    {
      title: 'Compact',
      description: '목록 영역 안에 들어가는 한 줄 형식입니다.',
      code: `<Card padding="none" style={{ width: '100%', maxWidth: 420 }}>
  <EmptyState size="compact" title="알림 없음" />
  <Divider />
  <EmptyState size="compact" tone="error" title="불러오지 못함" description="방금" action={<Button size="sm" variant="ghost">다시 시도</Button>} />
</Card>`,
    },
    {
      title: 'Dashed',
      code: `<div style={{ width: '100%', maxWidth: 420, display: 'flex', flexDirection: 'column', gap: 12 }}>
  <EmptyState variant="dashed" icon={<UploadSimple />} title="파일을 여기에 놓기" action={<Button size="sm" variant="secondary">파일 선택</Button>} />
  <EmptyState variant="dashed" size="compact" title="예약 없음" />
</div>`,
    },
  ],
  anatomy: [
    ['Icon', '선택 사항. 아이콘 슬롯'],
    ['Title', '무엇이 없는지, 무엇이 실패했는지'],
    ['Description', '선택 사항. 한 줄'],
    ['Action', '선택 사항. 다음 동작'],
  ],
  guidelines: [
    { kind: 'do', text: '로딩 실패는 tone="error"와 다시 시도 버튼으로 그 영역에 둡니다. Banner를 영역 안에 넣지 않습니다.' },
    { kind: 'do', text: '제목은 상태만 짧게 씁니다(알림 없음, 불러오지 못함).' },
    { kind: 'dont', text: '"여기를 눌러 ..." 같은 사용법 문장을 쓰지 않습니다.' },
  ],
  props: [
    ['title', 'ReactNode', '', ''],
    ['description', 'ReactNode', '', ''],
    ['icon', 'ReactNode | null', 'error면 경고 아이콘', ''],
    ['action', 'ReactNode', '', ''],
    ['tone', "'neutral' | 'error'", "'neutral'", 'error면 role="alert"'],
    ['size', "'default' | 'compact'", "'default'", 'compact는 한 줄'],
    ['variant', "'plain' | 'dashed'", "'plain'", '점선 박스'],
  ],
  accessibility: ['tone="error"는 role="alert"로 실패를 바로 알립니다.'],
  tokens: ['--text-headline-size', '--color-text-secondary', '--color-text-tertiary', '--color-danger-text', '--color-border'],
};

export default doc;
