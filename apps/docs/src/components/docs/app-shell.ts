import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 165,
  slug: 'app-shell',
  name: 'App Shell',
  category: 'Navigation',
  description: '화면 틀입니다. 위에 붙는 바, 넓은 화면의 왼쪽 사이드바, 본문 최대 폭, 건너뛰기 링크, safe-area를 잡습니다.',
  preview: `function Demo() {
  const [path, setPath] = useState('today');
  return (
    <div style={{ width: '100%', height: 440, borderRadius: 16, overflow: 'hidden', boxShadow: 'inset 0 0 0 1px var(--color-border)' }}>
      <AppShell
        contained
        bar={<AppShell.Bar start={<MenuButton />} center={<SearchField placeholder="찾기" />} end={<IconButton label="알림"><Bell /></IconButton>} />}
        sidebar={
          <Sidebar.Root value={path} onValueChange={setPath} aria-label="주 메뉴">
            <Sidebar.Content>
              <Sidebar.Group>
                <Sidebar.Item value="today" icon={<Calendar />} count={3}>오늘</Sidebar.Item>
                <Sidebar.Item value="home" icon={<House />}>집</Sidebar.Item>
                <Sidebar.Item value="location" icon={<MapPin />}>위치</Sidebar.Item>
              </Sidebar.Group>
            </Sidebar.Content>
          </Sidebar.Root>
        }
        bottomBar={<TabBar hideAbove="medium" value={path} onValueChange={setPath} items={[{ value: 'today', label: '오늘', icon: <Calendar /> }, { value: 'home', label: '집', icon: <House /> }, { value: 'location', label: '위치', icon: <MapPin /> }]} />}
      >
        <PageHeader title="오늘" />
        <div style={{ display: 'grid', gap: 12 }}>
          {['난방', '위치', '결정', '통화', '녹화', 'KB'].map((t) => <Card key={t} title={t} description="방금" />)}
        </div>
      </AppShell>
    </div>
  );
}

function MenuButton() {
  const shell = useAppShell();
  return (
    <>
      <IconButton label="메뉴" onClick={shell?.toggleSidebar}><SidebarSimple /></IconButton>
      <Text variant="headline">Hana</Text>
    </>
  );
}`,
  previewAlign: 'stretch',
  usage: `import { AppShell, useAppShell } from '@dokdo2013/hana-ui-react';

<AppShell
  bar={<AppShell.Bar start={<Logo />} center={<Search />} end={<Profile />} />}
  sidebar={<Sidebar.Root>…</Sidebar.Root>}
  drawer={(shell) => (
    <Drawer open={shell.drawerOpen} onOpenChange={shell.setDrawerOpen}>…</Drawer>
  )}
  bottomBar={<TabBar hideAbove="medium" items={tabs} />}
>
  {page}
</AppShell>`,
  examples: [
    {
      title: 'Workspace Surface (White Main + Tinted Chrome)',
      description: '정보 밀도가 높은 보관함·표·편집기 화면은 surface="workspace"로 본문을 화이트(--color-surface)로 두고 크롬만 따뜻한 톤으로 유지합니다. surface="editorial"이나 chromeSurface/mainSurface 조합으로 대비를 유연하게 바꿀 수 있습니다.',
      align: 'stretch',
      code: `function Demo() {
  const [mode, setMode] = useState('workspace');
  return (
    <div style={{ width: '100%', height: 300, borderRadius: 16, overflow: 'hidden', boxShadow: 'inset 0 0 0 1px var(--color-border)' }}>
      <AppShell
        contained
        surface={mode}
        bar={
          <AppShell.Bar
            start={<Text variant="headline">Vault</Text>}
            end={
              <SegmentedControl
                size="sm"
                value={mode}
                onValueChange={setMode}
                items={[
                  { value: 'workspace', label: 'Workspace' },
                  { value: 'canvas', label: 'Canvas' },
                  { value: 'editorial', label: 'Editorial' },
                  { value: 'clean', label: 'Clean' },
                ]}
              />
            }
          />
        }
        sidebar={<Sidebar value="all" onValueChange={() => {}} groups={[{ items: [{ value: 'all', label: '전체 항목', icon: <Folder /> }, { value: 'otp', label: '인증기', icon: <Key /> }] }]} />}
      >
        <PageHeader title="전체 항목" />
        <Text color="secondary">제품 성격에 따라 크롬과 본문 표면 대비를 선택합니다.</Text>
      </AppShell>
    </div>
  );
}`,
    },
    {
      title: 'Bar Only',
      description: 'AppShell.Bar는 따로 써도 됩니다. 창이 스크롤되면 그림자와 흐림이 생깁니다.',
      align: 'stretch',
      code: `<div style={{ width: '100%', borderRadius: 12, overflow: 'hidden', boxShadow: 'inset 0 0 0 1px var(--color-border)' }}>
  <AppShell.Bar
    start={<Text variant="headline">Studio</Text>}
    center={<SearchField placeholder="채널 찾기" />}
    end={<><IconButton label="알림"><Bell /></IconButton><Avatar name="도연" size="sm" /></>}
  />
</div>`,
    },
    {
      title: 'Sidebar Closed, Narrow Content',
      description: 'sidebarOpen으로 넓은 화면의 사이드바를 닫고, maxWidth로 본문 폭을 줄입니다.',
      align: 'stretch',
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ width: '100%', height: 280, borderRadius: 16, overflow: 'hidden', boxShadow: 'inset 0 0 0 1px var(--color-border)' }}>
      <AppShell
        contained
        maxWidth="narrow"
        sidebarOpen={open}
        onSidebarOpenChange={setOpen}
        bar={<AppShell.Bar start={<IconButton label="메뉴" onClick={() => setOpen(!open)}><SidebarSimple /></IconButton>} end={<Button size="sm">저장</Button>} />}
        sidebar={<Sidebar groups={[{ items: [{ value: 'a', label: '문서', icon: <File /> }, { value: 'b', label: '폴더', icon: <Folder /> }] }]} />}
      >
        <Card title="본문" description="720px까지" />
      </AppShell>
    </div>
  );
}`,
    },
    {
      title: 'Mobile Drawer',
      description: '좁은 화면에서는 사이드바 대신 같은 목록을 Drawer로 엽니다. 메뉴 버튼의 toggleSidebar가 폭에 따라 사이드바나 드로어를 엽니다. 이 예시는 넓은 화면에서도 드로어를 열어 봅니다.',
      align: 'stretch',
      code: `function Demo() {
  const [path, setPath] = useState('today');
  const groups = [{ items: [
    { value: 'today', label: '오늘', icon: <Calendar /> },
    { value: 'home', label: '집', icon: <House /> },
    { value: 'location', label: '위치', icon: <MapPin /> },
  ] }];
  return (
    <div style={{ width: '100%', height: 320, borderRadius: 16, overflow: 'hidden', boxShadow: 'inset 0 0 0 1px var(--color-border)' }}>
      <AppShell
        contained
        sidebarBreakpoint="expanded"
        bar={<AppShell.Bar start={<DrawerButton />} />}
        sidebar={<Sidebar value={path} onValueChange={setPath} groups={groups} />}
        drawer={(shell) => (
          <Drawer.Root open={shell.drawerOpen} onOpenChange={shell.setDrawerOpen}>
            <Drawer.Content width={280}>
              <Sidebar value={path} onValueChange={(v) => { setPath(v); shell.setDrawerOpen(false); }} groups={groups} />
            </Drawer.Content>
          </Drawer.Root>
        )}
      >
        <PageHeader title={groups[0].items.find((i) => i.value === path).label} />
      </AppShell>
    </div>
  );
}

function DrawerButton() {
  const shell = useAppShell();
  return <IconButton label="메뉴" onClick={() => shell?.setDrawerOpen(true)}><SidebarSimple /></IconButton>;
}`,
    },
  ],
  anatomy: [
    ['Skip link', '키보드 Tab을 처음 누르면 나타나는 본문 건너뛰기 링크'],
    ['Bar', '높이 --shell-bar-height(52px), Sidebar.Header와 같은 기준선. start(메뉴·로고), center(검색·대화 머리), end(알림·프로필). sticky, 스크롤하면 그림자와 흐림'],
    ['SidebarToggle', '사이드바 열고 닫기 버튼 하나. 열림이면 사이드바 머리, 닫힘·좁은 화면이면 Bar start'],
    ['Sidebar', '넓은 화면에서 왼쪽에 고정. 좁으면 숨고 drawer를 씁니다.'],
    ['Main', '본문. maxWidth로 폭을 잡고 가운데 둡니다.'],
    ['Bottom bar', '아래에 붙는 TabBar 슬롯'],
    ['Drawer', '좁은 화면용 드로어 슬롯(Drawer 컴포넌트를 넣습니다)'],
  ],
  guidelines: [
    { kind: 'do', text: '앱마다 AppShell 하나를 맨 바깥에 둡니다.' },
    { kind: 'do', text: '메뉴 버튼은 useAppShell().toggleSidebar를 부릅니다. 넓으면 사이드바, 좁으면 드로어를 엽니다.' },
    { kind: 'do', text: '정보 밀도가 높은 작업 공간은 surface="workspace"나 surface="clean"으로 본문을 화이트로 두고, 카드 중심 화면은 surface="canvas", 읽기 중심 화면은 surface="editorial"을 선택합니다.' },
    { kind: 'dont', text: '모든 제품 화면을 무조건 따뜻한 베이지(--color-background) 한 톤으로만 채우지 않습니다.' },
    { kind: 'dont', text: '바에 동작을 많이 두지 않습니다. 검색, 알림, 프로필 정도.' },
    { kind: 'dont', text: '사이드바와 아래 탭을 같은 폭에서 함께 보이지 않게 합니다(TabBar hideAbove).' },
  ],
  props: [
    ['bar', 'ReactNode', '', 'AppShell.Bar'],
    ['sidebar', 'ReactNode', '', '넓은 화면 왼쪽'],
    ['sidebarOpen / defaultSidebarOpen / onSidebarOpenChange', 'boolean', 'true', '넓은 화면 사이드바 열림'],
    ['sidebarBreakpoint', "'compact' | 'medium' | 'expanded'", "'medium'", '이 폭(600, 840, 1200) 이상에서 사이드바 고정'],
    ['drawer', 'ReactNode | (shell) => ReactNode', '', '좁은 화면 드로어'],
    ['drawerOpen / onDrawerOpenChange', 'boolean', 'false', '드로어 열림'],
    ['bottomBar', 'ReactNode', '', '아래 바(TabBar)'],
    ['maxWidth', "'narrow' | 'wide' | 'full' | number", "'wide'", '본문 최대 폭(720, 1120)'],
    ['surface', "'canvas' | 'workspace' | 'editorial' | 'clean'", "'canvas'", '크롬·본문 표면 위계 프리셋'],
    ['chromeSurface', "'canvas' | 'subtle' | 'surface'", '', '상단 바·사이드바 표면 톤 직접 지정'],
    ['mainSurface', "'canvas' | 'subtle' | 'surface'", '', '본문 영역 표면 톤 직접 지정'],
    ['flush', 'boolean', 'false', '본문 바깥 여백과 최대 폭 제거(SplitView 워크스페이스용)'],
    ['skipLabel', 'string', "'Skip to content'", ''],
    ['contained', 'boolean', 'false', '창 대신 틀 안에서 스크롤'],
    ['barPlacement', "'top' | 'main'", "'top'", 'main: 사이드바는 위에서 아래까지, 바는 본문 열 위(대화 화면)'],
    ['AppShell.Bar start / center / end', 'ReactNode', '', '바 슬롯. center가 있으면 양옆 칸이 같은 폭이라 정확히 가운데'],
    ['AppShell.Bar variant', "'default' | 'overlay'", "'default'", 'overlay: 본문 표면, 경계선 없음, 스크롤하면 아래 --space-6 페이드'],
    ['AppShell.SidebarToggle placement', "'sidebar' | 'bar'", '', 'bar는 사이드바가 닫혔거나 좁은 화면에서만 보입니다. sm plain'],
    ['useAppShell()', '{ sidebarOpen; setSidebarOpen; drawerOpen; setDrawerOpen; toggleSidebar; scrolled } | null', '', ''],
  ],
  keyboard: [['Tab (처음)', '본문으로 건너뛰기 링크가 나타납니다.']],
  accessibility: ['header, aside, main 랜드마크를 씁니다.', '건너뛰기 링크는 main으로 포커스를 옮깁니다.', '위·아래·옆 safe-area 여백을 넣습니다.'],
  tokens: ['--color-background', '--color-surface', '--color-surface-subtle', '--color-border', '--shadow-sm', '--container-narrow', '--container-wide', '--z-index-nav'],
};

export default doc;
