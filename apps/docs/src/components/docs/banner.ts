import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 310,
  slug: 'banner',
  name: 'Banner',
  category: 'Feedback',
  description: '화면이나 영역 위에 머무는 알림입니다. 굵은 제목, 여러 줄 본문, 동작과 닫기를 둘 수 있습니다.',
  preview: `<div style={{ width: '100%', maxWidth: 480 }}>
  <Banner tone="accent" action={<Button size="sm">업데이트</Button>}>새 버전이 있습니다.</Banner>
</div>`,
  usage: `import { Banner } from '@dokdo2013/hana-ui-react';

<Banner tone="danger" title="연결 끊김" action={<Button size="sm">다시 시도</Button>} onClose={hide}>
  하네스에 닿지 않습니다.
</Banner>`,
  examples: [
    {
      title: 'Tones',
      code: `<div style={{ width: '100%', maxWidth: 480, display: 'flex', flexDirection: 'column', gap: 8 }}>
  <Banner>오늘 21시에 점검합니다.</Banner>
  <Banner tone="info">새 통화 3건이 요약됐습니다.</Banner>
  <Banner tone="success">배포했습니다.</Banner>
  <Banner tone="warning">한도의 80%를 썼습니다.</Banner>
  <Banner tone="danger">저장하지 못했습니다.</Banner>
  <Banner tone="violet">임시 대화입니다.</Banner>
</div>`,
    },
    {
      title: 'Title and Body',
      code: `<div style={{ width: '100%', maxWidth: 480 }}>
  <Banner tone="warning" title="자율 주행 멈춤" action={<Button size="sm" variant="secondary">재개</Button>} onClose={() => {}}>
    CI가 세 번 실패했습니다. 마지막 실패는 lint 단계입니다.
  </Banner>
</div>`,
    },
    {
      title: 'Custom Icon',
      code: `<div style={{ width: '100%', maxWidth: 480, display: 'flex', flexDirection: 'column', gap: 8 }}>
  <Banner tone="info" icon={<WifiSlash weight="bold" />}>오프라인입니다.</Banner>
  <Banner tone="danger" icon={null}>아이콘 없는 배너</Banner>
</div>`,
    },
    {
      title: 'Compact',
      description: '카드나 목록 영역 안에 넣는 컴팩트 변형입니다.',
      code: `<Card style={{ width: '100%', maxWidth: 420 }}>
  <Banner density="compact" tone="danger" action={<Button size="sm" variant="ghost">다시 시도</Button>}>불러오지 못했습니다.</Banner>
</Card>`,
    },
    {
      title: 'Dismissible',
      code: `function Dismiss() {
  const [open, setOpen] = useState(true);
  return open ? (
    <div style={{ width: '100%', maxWidth: 480 }}>
      <Banner tone="success" onClose={() => setOpen(false)}>저장했습니다.</Banner>
    </div>
  ) : (
    <Button size="sm" variant="secondary" onClick={() => setOpen(true)}>다시 보기</Button>
  );
}`,
    },
  ],
  anatomy: [
    ['Icon', 'tone 기본 아이콘. 바꾸거나 없앨 수 있음'],
    ['Title', '선택 사항. 굵은 첫 줄'],
    ['Body', '본문'],
    ['Action', '선택 사항. 버튼'],
    ['Close', 'onClose가 있으면'],
  ],
  guidelines: [
    { kind: 'do', text: '상태가 이어지는 동안 머무는 알림에 씁니다. 한 번 알리고 사라질 결과는 Toast를 씁니다.' },
    { kind: 'do', text: '목록이나 영역을 불러오지 못했을 때는 그 영역에 EmptyState tone="error"를 씁니다.' },
    { kind: 'dont', text: '본문에 사용법 안내를 쓰지 않습니다. 무슨 일인지와 할 수 있는 동작만 둡니다.' },
  ],
  props: [
    ['tone', 'Tone', "'neutral'", ''],
    ['title', 'ReactNode', '', ''],
    ['children', 'ReactNode', '', '본문'],
    ['icon', 'ReactNode | null', 'tone 기본', 'null이면 없음'],
    ['action', 'ReactNode', '', ''],
    ['onClose', '() => void', '', '닫기 버튼'],
    ['closeLabel', 'string', "'Close'", ''],
    ['density', "'default' | 'compact'", "'default'", ''],
  ],
  accessibility: ['danger·warning은 role="alert", 나머지는 role="status"입니다.'],
  tokens: ['--color-*-subtle', '--color-*-text', '--radius-lg', '--radius-sm'],
};

export default doc;
