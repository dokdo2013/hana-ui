import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 130,
  slug: 'tabs',
  name: 'Tabs',
  category: 'Navigation',
  description: '같은 수준의 섹션이나 보기를 바꿉니다. 화면 섹션은 underline, 좁은 영역의 보기 바꾸기는 pill을 씁니다.',
  primitive: 'Tabs',
  preview: `<div style={{ width: '100%', maxWidth: 420, display: 'grid', gap: 28 }}>
  <Tabs
    aria-label="기록"
    items={[
      { value: 'overview', label: '개요' },
      { value: 'history', label: '기록' },
      { value: 'settings', label: '설정' },
    ]}
  />
  <Tabs
    variant="pill"
    aria-label="검수 대상"
    items={[
      { value: 'vod', label: '녹화', count: 12 },
      { value: 'clip', label: '클립', count: 48 },
      { value: 'trash', label: '휴지통' },
    ]}
  />
</div>`,
  previewAlign: 'start',
  usage: `import { Tabs } from '@dokdo2013/hana-ui-react';

// 간단 형식
<Tabs items={[{ value: 'all', label: '전체', count: 42 }]} value={tab} onValueChange={setTab} />

// 조합 형식
<Tabs.Root variant="pill" value={tab} onValueChange={setTab}>
  <Tabs.List aria-label="검수 대상">
    <Tabs.Tab value="vod" count={12}>녹화</Tabs.Tab>
    <Tabs.Tab value="clip" count={48}>클립</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="vod">…</Tabs.Panel>
</Tabs.Root>`,
  examples: [
    {
      title: 'Underline',
      description: '화면 위쪽에서 내용 섹션을 바꿀 때. 탭마다 패널을 붙입니다.',
      align: 'start',
      code: `<div style={{ width: '100%', maxWidth: 420 }}>
  <Tabs
    items={[
      { value: 'all', label: '전체', content: <Text color="secondary">전체 42개</Text> },
      { value: 'unread', label: '읽지 않음', count: 3, content: <Text color="secondary">읽지 않음 3개</Text> },
      { value: 'archived', label: '보관됨', content: <Text color="secondary">보관됨 12개</Text> },
    ]}
  />
</div>`,
    },
    {
      title: 'Pill',
      description: '카드·시트·툴바 안, 목록 바로 위에서 보기를 바꿀 때.',
      align: 'start',
      code: `<Card style={{ width: '100%', maxWidth: 420 }} title="최근 녹화" action={<Tabs variant="pill" size="sm" aria-label="기간" items={[{ value: 'd', label: '오늘' }, { value: 'w', label: '7일' }, { value: 'm', label: '30일' }]} />}>
  <Text color="secondary">녹화 12개</Text>
</Card>`,
    },
    {
      title: 'Controlled, List Only',
      description: '패널 없이 목록만 두고, 선택한 값으로 아래 목록을 직접 필터링합니다.',
      align: 'start',
      code: `function Demo() {
  const [tab, setTab] = useState('vod');
  const rows = { vod: ['저녁 방송', '아침 방송'], clip: ['하이라이트 1', '하이라이트 2', '하이라이트 3'], trash: [] };
  return (
    <div style={{ width: '100%', maxWidth: 420, display: 'grid', gap: 12 }}>
      <Tabs
        variant="pill"
        value={tab}
        onValueChange={setTab}
        aria-label="검수 대상"
        items={[
          { value: 'vod', label: '녹화', count: rows.vod.length },
          { value: 'clip', label: '클립', count: rows.clip.length },
          { value: 'trash', label: '휴지통' },
        ]}
      />
      <List variant="inset">
        {rows[tab].map((t) => <ListRow key={t} density="compact" title={t} />)}
        {rows[tab].length === 0 && <ListRow density="compact" title="비어 있음" dim />}
      </List>
    </div>
  );
}`,
    },
    {
      title: 'Link Tabs',
      description: '탭마다 주소가 있으면 링크로 렌더링합니다. 선택한 탭에 aria-current="page"가 붙습니다. 라우터 링크는 render로 넘깁니다.',
      align: 'start',
      code: `function Demo() {
  const [path, setPath] = useState('/location/places');
  return (
    <div style={{ width: '100%', maxWidth: 420 }}>
      <Tabs.Root value={path}>
        <Tabs.List aria-label="위치">
          {[['/location', '지금'], ['/location/places', '장소'], ['/location/rules', '규칙'], ['/location/history', '기록']].map(([href, label]) => (
            <Tabs.Tab key={href} value={href} render={<RouterLink href={href} onNavigate={setPath} />}>{label}</Tabs.Tab>
          ))}
        </Tabs.List>
      </Tabs.Root>
    </div>
  );
}

function RouterLink({ href, onNavigate, onClick, ...rest }) {
  return <a href={href} {...rest} onClick={(e) => { e.preventDefault(); onClick?.(e); onNavigate(href); }} />;
}`,
    },
    {
      title: 'Overflow',
      description: '넘치면 가로로 밀립니다. 선택한 탭은 보이는 위치로 옵니다. wrap을 주면 줄을 바꿉니다.',
      align: 'start',
      code: `<div style={{ width: '100%', maxWidth: 300, display: 'grid', gap: 24 }}>
  <Tabs defaultValue="kb" items={['오늘', '집', '위치', '결정', '통화', 'KB', '재무', '건강'].map((l, i) => ({ value: i === 5 ? 'kb' : String(i), label: l }))} />
  <Tabs variant="pill" size="sm" wrap items={['전체', '진행 중', '대기', '끝남', '실패', '보관'].map((l) => ({ value: l, label: l }))} />
</div>`,
    },
    {
      title: 'Leading Icon, Disabled',
      align: 'start',
      code: `<Tabs
  variant="pill"
  items={[
    { value: 'list', label: '목록', leading: <SquaresFour /> },
    { value: 'calendar', label: '달력', leading: <Calendar /> },
    { value: 'map', label: '지도', leading: <MapPin />, disabled: true },
  ]}
/>`,
    },
  ],
  anatomy: [
    ['Root', '선택한 값과 variant(underline, pill)를 쥡니다.'],
    ['List', '탭 그룹. 넘치면 가로 스크롤, wrap이면 줄바꿈.'],
    ['Tab', '레이블, 앞 아이콘(leading), 개수(count). href·render면 링크.'],
    ['Indicator', 'underline은 밑줄, pill은 pill 모양 배경이 선택한 탭으로 옮겨 갑니다.'],
    ['Panel', '선택 사항. 선택한 탭의 내용'],
  ],
  guidelines: [
    { kind: 'do', text: '화면 위쪽, 화면 전체 내용 섹션을 바꿀 때는 underline. 링크 탭(주소가 바뀌는 탭)도 underline.' },
    { kind: 'do', text: '카드·시트·툴바 안처럼 좁은 영역, 또는 바로 아래 목록의 보기만 바꿀 때는 pill.' },
    { kind: 'do', text: '탭 레이블 옆 개수는 count로 넣습니다. 괄호로 레이블에 붙이지 않습니다.' },
    { kind: 'dont', text: '설정값을 선택하는 데(일·주·월, 라이트·다크) 쓰지 않습니다. Segmented Control을 씁니다.' },
    { kind: 'dont', text: '여러 개를 함께 켜거나 다시 눌러 끄는 필터에는 쓰지 않습니다. Chip 그룹을 씁니다.' },
    { kind: 'dont', text: '한 화면에 underline과 pill을 같은 수준으로 나란히 두지 않습니다. 바깥은 underline, 안쪽은 pill.' },
    { kind: 'dont', text: '앱의 최상위 목적지에는 쓰지 않습니다. Tab Bar(휴대폰)나 Sidebar(넓은 화면)를 씁니다.' },
  ],
  props: [
    ['items', '{ value; label; count?; leading?; disabled?; href?; render?; content? }[]', '', '간단 형식. content가 하나도 없으면 패널 없이 목록만'],
    ['variant', "'underline' | 'pill'", "'underline'", 'Root·간단 형식'],
    ['size', "'sm' | 'md'", "'md'", ''],
    ['value', 'string', '', '제어형'],
    ['defaultValue', 'string', 'items[0].value', '비제어형'],
    ['onValueChange', '(value: string, details) => void', '', ''],
    ['wrap', 'boolean', 'false', '넘치면 줄바꿈(기본은 가로 스크롤)'],
    ['aria-label', 'string', '', 'List 이름'],
    ['Tabs.List activateOnFocus', 'boolean', 'false', '화살표로 옮기기만 해도 선택합니다.'],
    ['Tabs.Tab value', 'string', '', ''],
    ['Tabs.Tab count', 'ReactNode', '', '레이블 옆 개수'],
    ['Tabs.Tab leading', 'ReactNode', '', '레이블 앞 아이콘'],
    ['Tabs.Tab href', 'string', '', '<a>로 렌더링합니다.'],
    ['Tabs.Tab render', 'ReactElement', '', '라우터 링크: render={<Link href="/x" />}'],
    ['Tabs.Tab disabled', 'boolean', 'false', ''],
    ['Tabs.Panel value', 'string', '', ''],
    ['Tabs.Panel keepMounted', 'boolean', 'false', '숨어도 DOM에 남깁니다.'],
  ],
  keyboard: [
    ['ArrowLeft / ArrowRight', '탭 사이를 옮깁니다.'],
    ['Home / End', '처음과 마지막 탭'],
    ['Enter / Space', '포커스한 탭을 선택합니다.'],
  ],
  accessibility: [
    'tablist, tab, tabpanel 역할을 씁니다. List에 aria-label을 줍니다.',
    '링크 탭은 선택한 탭에 aria-current="page"가 붙습니다.',
    '움직임 줄이기 설정에서는 인디케이터가 바로 옮겨 갑니다.',
  ],
  tokens: ['--color-text-primary', '--color-text-tertiary', '--color-border', '--color-surface-secondary', '--color-surface', '--shadow-sm', '--radius-sm', '--duration-base'],
};

export default doc;
