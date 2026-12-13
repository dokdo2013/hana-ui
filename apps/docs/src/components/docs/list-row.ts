import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 180,
  slug: 'list-row',
  name: 'List Row',
  category: 'Layout',
  description: '목록의 한 행입니다. 앞 슬롯(아이콘·아바타·썸네일), 위 meta 줄, 제목, 보조 줄, 뒤 슬롯으로 이루어집니다.',
  preview: `<Card padding="none" style={{ width: '100%', maxWidth: 400 }}>
  <ListRow leading={<Bell />} title="알림" trailing="켜짐" chevron onClick={() => {}} />
  <Divider inset />
  <ListRow leading={<Lock />} title="잠금" subtitle="어제 22:10에 변경" chevron onClick={() => {}} />
</Card>`,
  usage: `import { List, ListRow } from '@dokdo2013/hana-ui-react';

<List variant="inset">
  <ListRow title="알림" trailing="켜짐" chevron href="/settings/alerts" />
</List>`,
  examples: [
    {
      title: 'Meta, Selected',
      description: '목록과 상세를 나눈 화면에서 열린 행에 selected를 줍니다.',
      align: 'stretch',
      code: `function Demo() {
  const [sel, setSel] = useState('a');
  const rows = [
    { id: 'a', meta: '통화, 3분 전', title: '김지훈', sub: '다음 주 일정 다시 잡기로 함', todo: 2 },
    { id: 'b', meta: '통화, 어제', title: '이서연', sub: '견적서 보내 주기로 함', todo: 0 },
  ];
  return (
    <List variant="inset" style={{ maxWidth: 420 }}>
      {rows.map((r) => (
        <ListRow key={r.id} meta={r.meta} title={r.title} subtitle={r.sub} selected={sel === r.id} onClick={() => setSel(r.id)} trailing={r.todo ? <Tag>할 일 {r.todo}</Tag> : undefined} />
      ))}
    </List>
  );
}`,
    },
    {
      title: 'Leading Sizes',
      description: 'sm은 아이콘, md는 아바타, lg는 썸네일입니다.',
      align: 'stretch',
      code: `<List variant="inset" style={{ maxWidth: 420 }}>
  <ListRow leadingSize="sm" leading={<Folder />} title="문서" trailing="12" />
  <ListRow leading={<Avatar name="도연" />} title="도연" subtitle="온라인" />
  <ListRow
    leadingSize="lg"
    leading={<div style={{ width: '100%', height: '100%', background: 'linear-gradient(135deg, var(--color-surface-tertiary), var(--color-border-strong))' }} />}
    title="저녁 방송 다시 보기"
    subtitle="어제 21:04"
    trailing={<Text variant="caption" color="tertiary" tabular>1:02:11</Text>}
  />
</List>`,
    },
    {
      title: 'Danger Trailing',
      description: 'trailing 버튼은 행 누르기와 따로 눌립니다.',
      align: 'stretch',
      code: `function Demo() {
  const [rows, setRows] = useState(['아침 7시 알림', '저녁 9시 정리']);
  return (
    <List variant="inset" style={{ maxWidth: 420 }}>
      {rows.map((r) => (
        <ListRow key={r} title={r} onClick={() => {}} trailing={<Button variant="ghost" tone="danger" size="sm" onClick={() => setRows(rows.filter((x) => x !== r))}>삭제</Button>} />
      ))}
      {rows.length === 0 && <ListRow title="예약 없음" dim />}
    </List>
  );
}`,
    },
    {
      title: 'Links',
      description: 'href나 render를 주면 행 전체가 링크가 됩니다.',
      align: 'stretch',
      code: `function Demo() {
  const [path, setPath] = useState('');
  return (
    <List variant="inset" style={{ maxWidth: 420 }}>
      <ListRow title="결정" subtitle="대기 3" chevron render={<RouterLink href="/decisions" onNavigate={setPath} />} />
      <ListRow title="KB" chevron render={<RouterLink href="/kb" onNavigate={setPath} />} trailing={path || undefined} />
      <ListRow title="Card 문서" chevron href="#/components/card" />
    </List>
  );
}

function RouterLink({ href, onNavigate, onClick, ...rest }) {
  return <a href={href} {...rest} onClick={(e) => { e.preventDefault(); onClick?.(e); onNavigate(href); }} />;
}`,
    },
    {
      title: 'Lines, Dim, Density',
      description: 'titleMaxLines·subtitleMaxLines로 줄 수를 정합니다. 읽은 행은 dim으로 흐립니다.',
      align: 'stretch',
      code: `<List variant="inset" style={{ maxWidth: 420 }}>
  <ListRow title="하네스가 난방 규칙을 바꾸고 결정 보드에 올린 내용을 오늘 저녁에 함께 보기로 함" titleMaxLines={2} subtitle="오늘 09:12" />
  <ListRow title="포털 배포" subtitle="끝남" dim />
  <ListRow density="compact" title="사진" trailing="24" chevron onClick={() => {}} />
</List>`,
    },
    {
      title: 'Long Press',
      description: '길게 누르기와 우클릭은 onLongPress 하나로 받습니다.',
      align: 'stretch',
      code: `function Demo() {
  const [held, setHeld] = useState('');
  return (
    <List variant="inset" style={{ maxWidth: 420 }}>
      {['오퍼레이터', '난방 규칙 점검'].map((t) => (
        <ListRow key={t} title={t} onClick={() => {}} onLongPress={() => setHeld(t)} trailing={held === t ? <Tag tone="violet">메뉴</Tag> : undefined} />
      ))}
    </List>
  );
}`,
    },
  ],
  anatomy: [
    ['Leading', '아이콘(sm), 아바타(md), 썸네일(lg). 아이콘을 따로 박스에 넣지 않습니다.'],
    ['Meta', '제목 위 작은 줄(종류, 시각)'],
    ['Title', '기본 한 줄, titleMaxLines로 2~3줄'],
    ['Subtitle', '선택 사항. 기본 한 줄'],
    ['Trailing', '값, Switch, Tag, 버튼. 버튼은 행과 따로 눌립니다.'],
    ['Chevron', '다음 화면으로 갈 때'],
    ['List', 'plain(행만) 또는 inset(둥근 테두리 그룹, 행 사이 선)'],
  ],
  guidelines: [
    { kind: 'do', text: '테두리 그룹은 List variant="inset", 카드 안 목록은 Card padding="none"으로 묶습니다.' },
    { kind: 'do', text: 'meta에는 종류와 시각처럼 짧은 단어만. 쉼표로 나눕니다.' },
    { kind: 'dont', text: '행마다 아이콘 박스를 두지 않습니다. 아이콘이 필요 없으면 leading을 비웁니다.' },
    { kind: 'dont', text: '가운뎃점(·)으로 메타 텍스트를 길게 이어 붙이지 않습니다.' },
    { kind: 'dont', text: 'trailing에 버튼을 둘 이상 두지 않습니다. 더 많으면 ⋯ 메뉴로.' },
  ],
  props: [
    ['title', 'ReactNode', '', ''],
    ['subtitle', 'ReactNode', '', ''],
    ['meta', 'ReactNode', '', '제목 위 작은 줄'],
    ['leading', 'ReactNode', '', ''],
    ['leadingSize', "'sm' | 'md' | 'lg'", "'md'", '아이콘, 아바타, 썸네일(72x48)'],
    ['trailing', 'ReactNode', '', ''],
    ['chevron', 'boolean', 'false', ''],
    ['titleMaxLines', '1 | 2 | 3', '1', ''],
    ['subtitleMaxLines', '1 | 2 | 3', '1', ''],
    ['selected', 'boolean', 'false', '열린 행'],
    ['dim', 'boolean', 'false', '흐리게'],
    ['density', "'default' | 'compact'", "'default'", '56 / 44px'],
    ['href', 'string', '', '행 전체를 <a>로'],
    ['render', 'ReactElement', '', '라우터 링크'],
    ['onClick', 'MouseEventHandler', '', '있으면 행이 버튼'],
    ['onLongPress', '(e) => void', '', '길게 누르기·우클릭'],
    ['disabled', 'boolean', 'false', ''],
    ['List variant', "'plain' | 'inset'", "'plain'", ''],
    ['List divided', 'boolean', 'inset이면 true', '행 사이 선'],
  ],
  accessibility: [
    '누를 수 있는 행은 meta, 제목, 보조 줄을 담은 버튼이나 링크 하나입니다. trailing 버튼은 따로 포커스됩니다.',
    'selected 행에는 aria-current="true"가 붙습니다.',
    'List는 list, 행은 listitem 역할입니다.',
  ],
  tokens: ['--size-icon-lg', '--color-text-secondary', '--color-text-tertiary', '--color-state-hover', '--color-surface-secondary', '--color-border', '--space-6'],
};

export default doc;
