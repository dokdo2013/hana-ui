import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 160,
  slug: 'page-header',
  name: 'Page Header',
  category: 'Navigation',
  description:
    '화면 본문 맨 위 제목 영역입니다. large는 제목과 페이지 액션을 같은 가로 행에 두며(AppShell.Bar 아래에서 이중 헤더를 만들지 않음), small은 하위 화면·좁은 패널용 가운데 제목 바입니다.',
  preview: `<div style={{ width: '100%', maxWidth: 560 }}>
  <PageHeader title="도메인" actions={<IconButton label="새로고침" size="sm" variant="soft"><ArrowClockwise /></IconButton>} />
</div>`,
  previewAlign: 'start',
  usage: `import { PageHeader } from '@dokdo2013/hana-ui-react';

<PageHeader title="도메인" actions={<IconButton label="새로고침" size="sm" variant="soft"><ArrowClockwise /></IconButton>} />
<PageHeader leading={<Link variant="quiet" href="#/domains">도메인</Link>} title="레코드" actions={<Button size="sm">추가</Button>} />
<PageHeader variant="small" title="알림" leading={<BackButton />} />`,
  examples: [
    {
      title: 'With Breadcrumb & Actions',
      description: 'leading은 브레드크럼이나 뒤로 가기 링크가 있을 때만 제목 바로 위에 콤팩트하게 붙고, actions는 항상 제목과 같은 가로 행에 놓입니다.',
      align: 'start',
      code: `<div style={{ width: '100%', maxWidth: 560 }}>
  <PageHeader
    leading={<Link href="#/components/app-shell" variant="quiet">도메인</Link>}
    title="레코드"
    subtitle="hanana.kr"
    actions={
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
        <Button size="sm">레코드 추가</Button>
        <IconButton label="새로고침" size="sm" variant="soft"><ArrowClockwise /></IconButton>
      </div>
    }
  />
</div>`,
    },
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
      code: `<div style={{ width: '100%', maxWidth: 560 }}>
  <PageHeader title="저장 공간" subtitle="61.2GB 사용 중" actions={<Button size="sm" variant="secondary">정리</Button>} />
</div>`,
    },
  ],
  anatomy: [
    ['Leading (선택)', 'large에서는 브레드크럼·뒤로 가기 링크가 있을 때만 제목 바로 위에 콤팩트하게 렌더됩니다. 값이 없으면 빈 줄을 차지하지 않습니다.'],
    ['Row (제목 + 액션)', '제목(h1)을 왼쪽에, 페이지 액션(새로고침·추가 버튼 등)을 오른쪽 같은 가로 행에 나란히 배치합니다.'],
    ['Subtitle (선택)', 'large에서 제목 행 바로 아래에 붙는 보조 상태 문구입니다.'],
  ],
  guidelines: [
    {
      kind: 'do',
      text: 'AppShell.Bar가 있는 웹 화면에서는 제목과 페이지 액션(새로고침, 추가 등)을 PageHeader의 같은 가로 행에 둡니다.',
    },
    {
      kind: 'do',
      text: 'leading(브레드크럼·뒤로 가기)은 하위 화면에 실제로 필요할 때만 넣습니다. 값이 없으면 제목이 상단 여백 바로 아래에서 시작합니다.',
    },
    {
      kind: 'dont',
      text: '웹 PageHeader에서 iOS 네비게이션 바를 흉내 내어 액션 버튼을 제목 위 별도 줄에 띄우지 않습니다. 상단 버튼 줄 아래 큰 제목을 두는 구조는 바깥 헤더가 없는 모바일 전용 HLargeHeader의 영역입니다.',
    },
    {
      kind: 'dont',
      text: 'AppShell 안에서 PageHeader 위·양옆에 중복 여백을 더하거나 별도 툴바 줄을 얹어 이중 헤더를 만들지 않습니다.',
    },
  ],
  props: [
    ['title', 'ReactNode', '', ''],
    ['variant', "'large' | 'small'", "'large'", ''],
    ['leading', 'ReactNode', '', 'small 왼쪽 자리, large 제목 바로 위 브레드크럼·뒤로 가기(없으면 미렌더)'],
    ['actions', 'ReactNode', '', '오른쪽 동작(버튼, 링크). large에서도 제목과 같은 가로 행'],
    ['subtitle', 'ReactNode', '', 'large에서만, 제목 행 바로 아래'],
    ['className / style / ref', '', '', 'header 요소에 붙습니다.'],
  ],
  tokens: ['--text-title-1-*', '--text-headline-*', '--space-2', '--space-4', '--space-5', '--space-6'],
};

export default doc;
