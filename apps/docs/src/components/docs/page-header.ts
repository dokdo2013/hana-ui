import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 160,
  slug: 'page-header',
  name: 'Page Header',
  category: 'Navigation',
  description: '화면 맨 위 제목 영역입니다. 최상위 화면은 large, 하위 화면은 small(가운데 제목 + 뒤로 가기)을 씁니다.',
  preview: `<div style={{ width: '100%', maxWidth: 380 }}>
  <PageHeader title="설정" actions={<IconButton label="검색"><MagnifyingGlass /></IconButton>} />
</div>`,
  previewAlign: 'start',
  usage: `import { PageHeader } from '@dokdo2013/hana-ui-react';

<PageHeader title="설정" />
<PageHeader variant="small" title="알림" leading={<BackButton />} />`,
  examples: [
    {
      title: 'Small',
      align: 'start',
      code: `<div style={{ width: '100%', maxWidth: 380 }}>
  <PageHeader
    variant="small"
    title="알림"
    leading={<IconButton label="뒤로"><CaretLeft weight="bold" /></IconButton>}
    actions={<Button variant="ghost" size="sm">편집</Button>}
  />
</div>`,
    },
    {
      title: 'Links in Slots',
      description: 'leading과 actions는 ReactNode라 링크도 넣을 수 있습니다.',
      align: 'start',
      code: `<div style={{ width: '100%', maxWidth: 380 }}>
  <PageHeader
    variant="small"
    title="장소"
    leading={<Link href="#/components/tabs" variant="quiet" aria-label="뒤로" style={{ display: 'inline-flex', padding: 8 }}><CaretLeft weight="bold" size={20} /></Link>}
    actions={<Link href="#/components/list-row" variant="quiet">목록</Link>}
  />
</div>`,
    },
    {
      title: 'With Subtitle',
      align: 'start',
      code: `<div style={{ width: '100%', maxWidth: 380 }}>
  <PageHeader title="저장 공간" subtitle="61.2GB 사용 중" />
</div>`,
    },
  ],
  props: [
    ['title', 'ReactNode', '', ''],
    ['variant', "'large' | 'small'", "'large'", ''],
    ['leading', 'ReactNode', '', '뒤로 가기 버튼이나 링크'],
    ['actions', 'ReactNode', '', '오른쪽 동작(버튼, 링크)'],
    ['subtitle', 'ReactNode', '', 'large에서만'],
    ['className / style / ref', '', '', 'header 요소에 붙습니다.'],
  ],
  tokens: ['--text-title-1-*', '--text-headline-*'],
};

export default doc;
