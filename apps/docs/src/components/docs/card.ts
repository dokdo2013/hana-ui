import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 170,
  slug: 'card',
  name: 'Card',
  category: 'Layout',
  description: '관련된 내용을 한 면으로 묶습니다. 헤더, 본문, 푸터 세 영역만 둡니다.',
  preview: `<Card
  style={{ width: '100%', maxWidth: 400 }}
  title="AI 리뷰 결정"
  trailing={<Tag tone="warning">대기 3</Tag>}
  description="지난 7일"
  action={<Button variant="secondary" size="sm">모두 보기</Button>}
>
  <Text color="secondary">결정 12개, 승인 9개</Text>
</Card>`,
  usage: `import { Card } from '@dokdo2013/hana-ui-react';

<Card title="이번 주" description="작업" action={<Button size="sm">모두 보기</Button>} footer={…}>
  본문
</Card>`,
  examples: [
    {
      title: 'Variants',
      description: 'filled는 기본 면, outline은 배경 위 테두리, inset은 카드 안 한 단계 낮은 면입니다.',
      code: `<div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
  <Card variant="filled" title="Filled" style={{ width: 180 }}><Text color="secondary">면</Text></Card>
  <Card variant="outline" title="Outline" style={{ width: 180 }}><Text color="secondary">테두리</Text></Card>
  <Card variant="inset" title="Inset" style={{ width: 180 }}><Text color="secondary">낮은 면</Text></Card>
</div>`,
    },
    {
      title: 'Header and Footer',
      description: 'title 옆에는 하나(개수나 Tag)만 둡니다. footer는 아래쪽 동작 행입니다.',
      code: `<Card
  style={{ width: '100%', maxWidth: 400 }}
  title="SOOP 계정"
  trailing={<Tag tone="success">연결됨</Tag>}
  description="쿠키는 12월 30일까지 유효"
  footer={<><Button variant="ghost" size="sm">연결 끊기</Button><Button size="sm">다시 연결</Button></>}
>
  <Text color="secondary">hana_live</Text>
</Card>`,
    },
    {
      title: 'Size',
      description: 'sm은 여백과 제목이 작아 숫자 카드를 여러 개 놓을 때 씁니다.',
      code: `<div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
  <Card size="sm" title="저장 공간" style={{ width: 160 }}><Stat label="사용" value="61.2" unit="GB" /></Card>
  <Card size="sm" title="녹화" style={{ width: 160 }}><Stat label="이번 주" value="12" /></Card>
  <Card size="md" title="기본" style={{ width: 200 }}><Text color="secondary">md</Text></Card>
</div>`,
    },
    {
      title: 'Link Card',
      description: 'href나 render를 주면 카드 전체가 링크가 되고, 커서를 올리면 배경이 바뀝니다. 링크 카드 안에는 다른 버튼을 넣지 않습니다.',
      code: `function Demo() {
  const [path, setPath] = useState('');
  return (
    <div style={{ display: 'grid', gap: 12, width: '100%', maxWidth: 400 }}>
      <Card title="난방" description="실내 22.5도" render={<RouterLink href="/home/heating" onNavigate={setPath} />} />
      <Card variant="outline" title="위치" description="회사" href="#/components/card" />
      <Text variant="caption" color="tertiary">{path}</Text>
    </div>
  );
}

function RouterLink({ href, onNavigate, onClick, ...rest }) {
  return <a href={href} {...rest} onClick={(e) => { e.preventDefault(); onClick?.(e); onNavigate(href); }} />;
}`,
    },
    {
      title: 'List Card',
      description: 'padding="none"이면 본문이 가장자리까지 닿고, 헤더와 푸터는 자기 여백을 가집니다.',
      code: `<Card padding="none" style={{ width: '100%', maxWidth: 400 }} title="최근 통화" action={<Button variant="ghost" size="sm">모두</Button>}>
  <ListRow meta="통화, 3분 전" title="김지훈" subtitle="다음 주 일정 다시 잡기로 함" chevron onClick={() => {}} />
  <Divider inset />
  <ListRow meta="통화, 어제" title="이서연" subtitle="견적서 보내 주기로 함" chevron onClick={() => {}} />
</Card>`,
    },
    {
      title: 'Clickable',
      description: 'onClick만 있으면 버튼처럼 Enter와 Space로 누를 수 있습니다. onLongPress는 길게 누르기와 우클릭에서 불립니다.',
      code: `function Demo() {
  const [n, setN] = useState(0);
  const [held, setHeld] = useState(false);
  return (
    <Card style={{ width: '100%', maxWidth: 240 }} onClick={() => setN(n + 1)} onLongPress={() => setHeld(true)}>
      <Stat label="누른 횟수" value={String(n)} />
      {held && <Tag tone="violet">길게 누르기</Tag>}
    </Card>
  );
}`,
    },
  ],
  anatomy: [
    ['Header', 'title, trailing(title 옆 하나), description, action(오른쪽)'],
    ['Body', 'children'],
    ['Footer', '아래쪽 동작 행, 오른쪽 정렬'],
  ],
  guidelines: [
    { kind: 'do', text: '헤더, 본문, 푸터 세 영역 안에서 구성합니다. 더 나누어야 하면 카드를 나눕니다.' },
    { kind: 'do', text: '목록을 담을 때는 padding="none"에 ListRow를 넣습니다.' },
    { kind: 'do', text: 'variant는 놓이는 배경에 따라 선택합니다: 배경 위 filled, 흰 면 위 outline, 카드 안 inset.' },
    { kind: 'dont', text: 'title 옆에 Tag와 개수를 함께 늘어놓지 않습니다. 하나만.' },
    { kind: 'dont', text: '링크 카드 안에 버튼을 넣지 않습니다. 동작이 따로 필요하면 action이 있는 일반 카드로.' },
    { kind: 'dont', text: '카드 안에 카드를 겹쳐 넣지 않습니다(inset 면 하나는 괜찮습니다).' },
  ],
  props: [
    ['variant', "'filled' | 'outline' | 'inset'", "'filled'", ''],
    ['size', "'sm' | 'md'", "'md'", '여백·제목 크기'],
    ['padding', "'none' | 'sm' | 'md'", 'size', 'none이면 본문이 가장자리까지'],
    ['title', 'ReactNode', '', ''],
    ['trailing', 'ReactNode', '', 'title 옆 하나(개수, Tag)'],
    ['description', 'ReactNode', '', 'title 아래 한 줄'],
    ['action', 'ReactNode', '', '헤더 오른쪽 동작'],
    ['footer', 'ReactNode', '', '아래쪽 동작 행'],
    ['href', 'string', '', '카드 전체를 <a>로'],
    ['render', 'ReactElement', '', '라우터 링크: render={<Link href="/x" />}'],
    ['onClick', 'MouseEventHandler', '', '링크가 아니면 role="button"'],
    ['onLongPress', '(e) => void', '', '길게 누르기·우클릭'],
    ['aria-label', 'string', '', ''],
    ['className / style / ref', '', '', '바깥 요소'],
  ],
  accessibility: ['링크 카드는 카드 안 텍스트 전체가 링크 이름이 됩니다. 짧게 유지합니다.', 'onClick 카드는 Enter·Space로 누를 수 있습니다.'],
  tokens: ['--color-surface', '--color-surface-secondary', '--color-border', '--color-state-hover', '--radius-xl', '--radius-lg', '--space-6/7'],
};

export default doc;
