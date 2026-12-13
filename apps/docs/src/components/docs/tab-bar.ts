import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 140,
  slug: 'tab-bar',
  name: 'Tab Bar',
  category: 'Navigation',
  description: '휴대폰 화면 아래의 최상위 내비게이션입니다. 목적지 3~5개를 둡니다.',
  preview: `function Demo() {
  const [tab, setTab] = useState('today');
  return (
    <div style={{ width: '100%', maxWidth: 380, borderRadius: 16, overflow: 'hidden' }}>
      <TabBar
        aria-label="주 메뉴"
        value={tab}
        onValueChange={setTab}
        items={[
          { value: 'chat', label: '대화', icon: <ChatCircle /> },
          { value: 'today', label: '오늘', icon: <Calendar />, badge: 3 },
          { value: 'home', label: '집', icon: <House /> },
          { value: 'talk', label: '하나톡', icon: <Microphone />, badge: true },
          { value: 'all', label: '전체', icon: <SquaresFour /> },
        ]}
      />
    </div>
  );
}`,
  usage: `import { TabBar } from '@dokdo2013/hana-ui-react';

<TabBar value={tab} onValueChange={setTab} items={items} hideAbove="medium" fixed />`,
  examples: [
    {
      title: 'Links',
      description: '항목을 링크로 렌더링합니다. value를 지금 주소로 두면 그 항목에 aria-current="page"가 붙습니다. 라우터 링크는 render로 넘깁니다.',
      code: `function Demo() {
  const [path, setPath] = useState('/home');
  const items = [['/chat', '대화', <ChatCircle />], ['/today', '오늘', <Calendar />], ['/home', '집', <House />], ['/all', '전체', <SquaresFour />]];
  return (
    <div style={{ width: '100%', maxWidth: 380, borderRadius: 16, overflow: 'hidden' }}>
      <TabBar
        aria-label="주 메뉴"
        value={path}
        items={items.map(([href, label, icon]) => ({ value: href, label, icon, render: <RouterLink href={href} onNavigate={setPath} /> }))}
      />
    </div>
  );
}

function RouterLink({ href, onNavigate, onClick, ...rest }) {
  return <a href={href} {...rest} onClick={(e) => { e.preventDefault(); onClick?.(e); onNavigate(href); }} />;
}`,
    },
    {
      title: 'Badge',
      description: '숫자면 숫자 배지, true면 점입니다. max를 넘으면 99+로 줄입니다.',
      code: `<div style={{ width: '100%', maxWidth: 380, borderRadius: 16, overflow: 'hidden' }}>
  <TabBar
    defaultValue="chat"
    items={[
      { value: 'chat', label: '대화', icon: <ChatCircle />, badge: 128 },
      { value: 'today', label: '오늘', icon: <Calendar />, badge: 2 },
      { value: 'home', label: '집', icon: <House />, badge: true },
      { value: 'all', label: '전체', icon: <SquaresFour /> },
    ]}
  />
</div>`,
    },
    {
      title: 'Active Icon',
      description: 'Phosphor 아이콘은 켜지면 저절로 fill이 됩니다. 다른 아이콘을 쓰려면 iconActive를 줍니다.',
      code: `<div style={{ width: '100%', maxWidth: 380, borderRadius: 16, overflow: 'hidden' }}>
  <TabBar
    defaultValue="home"
    items={[
      { value: 'home', label: '집', icon: <House />, iconActive: <House weight="duotone" /> },
      { value: 'files', label: '파일', icon: <Folder /> },
      { value: 'settings', label: '설정', icon: <Gear /> },
    ]}
  />
</div>`,
    },
  ],
  anatomy: [
    ['Bar', 'nav 요소. safe-area 아래 여백이 들어갑니다.'],
    ['Item', '아이콘과 레이블. href·render면 링크'],
    ['Badge', '아이콘 오른쪽 위 숫자 또는 점'],
  ],
  guidelines: [
    { kind: 'do', text: '앱의 최상위 목적지만 둡니다. 3~5개.' },
    { kind: 'do', text: '넓은 화면에서 Sidebar로 바뀌면 hideAbove로 숨깁니다.' },
    { kind: 'dont', text: '화면 안의 보기 전환에는 쓰지 않습니다. Tabs나 Segmented Control을 씁니다.' },
    { kind: 'dont', text: '배지를 모든 항목에 달지 않습니다. 사람이 봐야 할 새 것이 있을 때만.' },
  ],
  props: [
    ['items', '{ value; label; icon; iconActive?; badge?; href?; render?; onClick? }[]', '', ''],
    ['value', 'string', '', '제어형. 링크면 지금 주소'],
    ['defaultValue', 'string', 'items[0].value', '비제어형'],
    ['onValueChange', '(value: string) => void', '', ''],
    ['onChange', '(value: string) => void', '', '옛 이름. onValueChange를 씁니다.'],
    ['hideAbove', "'compact' | 'medium' | 'expanded'", '', '이 폭(600, 840, 1200) 이상에서 숨깁니다.'],
    ['fixed', 'boolean', 'false', '화면 아래에 붙입니다.'],
    ['max', 'number', '99', '배지 숫자 최대'],
    ['aria-label', 'string', '', ''],
  ],
  accessibility: [
    '선택한 항목에 aria-current="page"를 붙입니다.',
    '숫자 배지가 있으면 접근성 이름에 숫자가 들어갑니다(오늘 3).',
  ],
  tokens: ['--color-surface', '--color-border', '--color-text-tertiary', '--color-danger', '--size-icon-lg', '--z-index-nav'],
};

export default doc;
