import { tr } from '../components/l10n';
import { PHONE } from './_shared';
import type { PatternDoc } from './types';

const shell = tr(`function App() {
  const [path, setPath] = useState('today');
  const main = [
    { value: 'today', label: '«Today|오늘»', icon: <Calendar /> },
    { value: 'chat', label: '«Chat|대화»', icon: <ChatCircle /> },
    { value: 'home', label: '«Home|집»', icon: <House /> },
    { value: 'location', label: '«Location|위치»', icon: <MapPin /> },
  ];
  const more = [
    { value: 'files', label: '«Files|파일»', icon: <Folder /> },
    { value: 'settings', label: '«Settings|설정»', icon: <Gear /> },
  ];
  const groups = [{ items: main }, { label: '«More|더 보기»', items: more }];
  const label = [...main, ...more].find((i) => i.value === path).label;
  return (
    <div style={{ width: '100%', height: 460, borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'inset 0 0 0 var(--border-width-thin) var(--color-border)' }}>
      <AppShell
        contained
        bar={<AppShell.Bar start={<MenuButton />} end={<IconButton label="«Notifications|알림»" badge={2}><Bell /></IconButton>} />}
        sidebar={<Sidebar aria-label="«Main menu|주 메뉴»" value={path} onValueChange={setPath} groups={groups} />}
        drawer={(api) => (
          <Drawer.Root open={api.drawerOpen} onOpenChange={api.setDrawerOpen}>
            <Drawer.Content width={280}>
              <Sidebar aria-label="«Main menu|주 메뉴»" value={path} onValueChange={(v) => { setPath(v); api.setDrawerOpen(false); }} groups={groups} />
            </Drawer.Content>
          </Drawer.Root>
        )}
        bottomBar={<TabBar hideAbove="medium" aria-label="«Main menu|주 메뉴»" value={path} onValueChange={setPath} items={main} />}
      >
        <PageHeader
          title={label}
          actions={<IconButton label="«Refresh|새로고침»" size="sm" variant="soft"><ArrowClockwise /></IconButton>}
        />
        <div style={{ display: 'grid', gap: 'var(--space-6)', paddingBottom: 'var(--space-8)' }}>
          <Card title="«Heating|난방»" trailing="21.5°C" />
          <Card title="«Calls|통화»" trailing="3" />
          <Card title="«Decisions|결정»" trailing="1" />
        </div>
      </AppShell>
    </div>
  );
}

function MenuButton() {
  const api = useAppShell();
  return (
    <>
      <IconButton label="«Menu|메뉴»" onClick={api?.toggleSidebar}><SidebarSimple /></IconButton>
      <Text variant="headline">Hana</Text>
    </>
  );
}`);

const phone = tr(`function PhoneApp() {
  const [tab, setTab] = useState('today');
  const [open, setOpen] = useState(false);
  const tabs = [
    { value: 'today', label: '«Today|오늘»', icon: <Calendar /> },
    { value: 'chat', label: '«Chat|대화»', icon: <ChatCircle />, badge: true },
    { value: 'home', label: '«Home|집»', icon: <House /> },
    { value: 'all', label: '«All|전체»', icon: <SquaresFour /> },
  ];
  return (
    <div style={${PHONE.replace(/\}$/, ", height: 520, display: 'flex', flexDirection: 'column' }")}}>
      <PageHeader
        title={tabs.find((t) => t.value === tab).label}
        actions={<IconButton label="«Menu|메뉴»" onClick={() => setOpen(true)}><SidebarSimple /></IconButton>}
      />
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 var(--space-6)' }}>
        <Card padding="none">
          <ListRow title="«Boiler|보일러»" trailing="«Off|꺼짐»" chevron onClick={() => {}} />
          <Divider inset />
          <ListRow title="«Front door|현관문»" trailing="«Locked|잠김»" chevron onClick={() => {}} />
        </Card>
      </div>
      <TabBar aria-label="«Main menu|주 메뉴»" value={tab} onValueChange={setTab} items={tabs} />
      <Drawer open={open} onOpenChange={setOpen} title="Hana">
        <ListRow leading={<Folder />} title="«Files|파일»" onClick={() => setOpen(false)} />
        <ListRow leading={<Gear />} title="«Settings|설정»" onClick={() => setOpen(false)} />
      </Drawer>
    </div>
  );
}`);

const doc: PatternDoc = {
  order: 80,
  slug: 'responsive-navigation',
  title: { en: 'Responsive Navigation', ko: '반응형 내비게이션' },
  description: {
    en: 'How people move between the main areas of an app at every width: a TabBar on phones, a Sidebar on wide screens, and a Drawer for everything else. AppShell switches between them.',
    ko: '어느 폭에서나 앱의 주요 영역 사이를 오가는 방법입니다: 휴대폰은 TabBar, 넓은 화면은 Sidebar, 나머지는 Drawer. AppShell이 이들을 바꿔 줍니다.',
  },
  examples: [
    {
      title: { en: 'App Shell', ko: 'App Shell' },
      description: {
        en: 'Resize the window. From 840px the Sidebar is fixed and the TabBar hides; below it the TabBar shows the main areas and the menu button opens the same list in a Drawer.',
        ko: '창 폭을 바꾸면 840px부터 Sidebar가 고정되고 TabBar가 숨습니다. 그보다 좁으면 TabBar가 주요 영역을 보여 주고 메뉴 버튼이 같은 목록을 Drawer로 엽니다.',
      },
      code: shell,
      align: 'stretch',
    },
    {
      title: { en: 'Phone', ko: '휴대폰' },
      description: { en: 'Four main areas in the TabBar; the rest in a Drawer from the menu button.', ko: '주요 영역 넷은 TabBar에, 나머지는 메뉴 버튼으로 여는 Drawer에.' },
      code: phone,
    },
  ],
  structure: [
    ['AppShell', { en: 'One per app, outermost. Owns the breakpoint and the open state.', ko: '앱마다 하나, 맨 바깥. 브레이크포인트와 열림 상태를 가집니다.' }],
    ['AppShell.Bar', { en: 'Top bar: menu button and app name (start), search (center), notifications and profile (end).', ko: '맨 위 바: 메뉴 버튼과 앱 이름(start), 검색(center), 알림과 프로필(end).' }],
    ['Sidebar', { en: 'Wide screens. Main areas first, then secondary groups and settings.', ko: '넓은 화면. 주요 영역 먼저, 그다음 보조 그룹과 설정.' }],
    ['Drawer', { en: 'Narrow screens. The same Sidebar content, opened by the menu button.', ko: '좁은 화면. 같은 Sidebar 내용을 메뉴 버튼으로 엽니다.' }],
    ['TabBar hideAbove="medium"', { en: 'Narrow screens. 3 to 5 main areas, fixed to the bottom.', ko: '좁은 화면. 주요 영역 3~5개, 맨 아래에 고정.' }],
  ],
  specs: [
    [{ en: 'Below 600px (compact)', ko: '600px 미만(compact)' }, { en: 'Phone. TabBar at the bottom, Drawer for the rest, PageHeader large.', ko: '휴대폰. 맨 아래 TabBar, 나머지는 Drawer, PageHeader large.' }],
    [{ en: '600 to 839px (medium)', ko: '600~839px(medium)' }, { en: 'Large phone, small tablet. Still TabBar and Drawer. Content up to `--container-narrow` (720px).', ko: '큰 휴대폰, 작은 태블릿. 여전히 TabBar와 Drawer. 본문 최대 `--container-narrow`(720px).' }],
    [{ en: '840px and up', ko: '840px 이상' }, { en: 'Fixed Sidebar (sidebarBreakpoint="medium", the default), TabBar hidden (hideAbove="medium"). The menu button collapses the Sidebar.', ko: 'Sidebar 고정(sidebarBreakpoint="medium", 기본), TabBar 숨김(hideAbove="medium"). 메뉴 버튼은 Sidebar를 접습니다.' }],
    [{ en: '1200px and up (expanded)', ko: '1200px 이상(expanded)' }, { en: 'Room for a second pane (SplitView) next to the content. Content up to `--container-wide` (1120px).', ko: '본문 옆에 두 번째 패널(SplitView)을 둘 공간. 본문 최대 `--container-wide`(1120px).' }],
    [{ en: 'Same destinations', ko: '같은 목적지' }, { en: 'TabBar items are the first Sidebar group in the same order, with the same labels and icons.', ko: 'TabBar 항목은 Sidebar 첫 그룹과 같은 순서, 같은 레이블, 같은 아이콘입니다.' }],
    [{ en: 'Drawer', ko: 'Drawer' }, { en: 'Width 280px, from the start side. Closes after a destination is chosen.', ko: '폭 280px, 시작 쪽에서. 목적지를 선택하면 닫힙니다.' }],
  ],
  guidelines: [
    { kind: 'do', text: { en: 'Keep one source of navigation items and render it as Sidebar, Drawer and TabBar.', ko: '내비게이션 항목은 한 곳에 두고 Sidebar, Drawer, TabBar로 렌더링합니다.' } },
    { kind: 'do', text: { en: 'Call useAppShell().toggleSidebar from the menu button. It opens the Sidebar or the Drawer for the current width.', ko: '메뉴 버튼은 useAppShell().toggleSidebar를 부릅니다. 지금 폭에 맞춰 Sidebar나 Drawer를 엽니다.' } },
    { kind: 'dont', text: { en: 'Show a TabBar and a fixed Sidebar at the same width.', ko: '같은 폭에서 TabBar와 고정 Sidebar를 함께 보이지 않습니다.' } },
    { kind: 'dont', text: { en: 'Use TabBar for views inside one screen. That is Tabs or SegmentedControl.', ko: '한 화면 안의 보기 전환에 TabBar를 쓰지 않습니다. Tabs나 SegmentedControl입니다.' } },
    { kind: 'dont', text: { en: 'Stack page actions in an iOS-style top row above the PageHeader title inside AppShell. Keep title and page actions inline on the same row.', ko: 'AppShell 안에서 페이지 액션을 iOS 네비게이션 바처럼 PageHeader 제목 위 별도 줄에 띄우지 않습니다. 제목과 페이지 액션은 같은 가로 행에 둡니다.' } },
  ],
  components: ['app-shell', 'sidebar', 'tab-bar', 'drawer', 'page-header', 'split-view'],
};

export default doc;
