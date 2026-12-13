import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 150,
  slug: 'sidebar',
  name: 'Sidebar',
  category: 'Navigation',
  description: '넓은 화면 왼쪽의 내비게이션과 목록입니다. 그룹, 접는 그룹, 아이콘만 남는 rail, 줄마다 상태와 ⋯ 메뉴를 둘 수 있습니다.',
  preview: `function Demo() {
  const [v, setV] = useState('operator');
  const more = <IconButton label="더 보기" size="sm"><DotsThree weight="bold" /></IconButton>;
  return (
    <div style={{ height: 460, display: 'flex', borderRadius: 16, overflow: 'hidden', background: 'var(--color-surface)' }}>
      <Sidebar.Root value={v} onValueChange={setV} aria-label="대화">
        <Sidebar.Header>
          <Text variant="headline" style={{ flex: 1 }}>Hana</Text>
          <IconButton label="새 대화" size="sm"><PencilSimple /></IconButton>
        </Sidebar.Header>
        <Sidebar.Search>
          <SearchField placeholder="대화 검색" />
        </Sidebar.Search>
        <Sidebar.Content>
          <Sidebar.Group label="오늘">
            <Sidebar.Item value="operator" icon={<Crown />} trailing={<Spinner size="sm" />} action={more}>오퍼레이터</Sidebar.Item>
            <Sidebar.Item value="audit" action={more}>Hana UI 감사</Sidebar.Item>
            <Sidebar.Item value="heating" trailing={<StatusDot tone="warning" />} action={more}>난방 규칙 점검</Sidebar.Item>
          </Sidebar.Group>
          <Sidebar.Group label="어제">
            <Sidebar.Item value="deploy" trailing="0:42" action={more}>포털 배포</Sidebar.Item>
          </Sidebar.Group>
          <Sidebar.Group label="하네스가 연 작업" collapsible defaultOpen={false}>
            <Sidebar.Item value="morning">아침 정리</Sidebar.Item>
            <Sidebar.Item value="patrol">막힘 순찰</Sidebar.Item>
          </Sidebar.Group>
        </Sidebar.Content>
        <Sidebar.Footer>
          <Sidebar.Item value="settings" icon={<Gear />}>설정</Sidebar.Item>
        </Sidebar.Footer>
      </Sidebar.Root>
    </div>
  );
}`,
  previewAlign: 'start',
  usage: `import { Sidebar } from '@dokdo2013/hana-ui-react';

<Sidebar.Root value={path} aria-label="주 메뉴">
  <Sidebar.Header>…</Sidebar.Header>
  <Sidebar.Content>
    <Sidebar.Group label="관리">
      <Sidebar.Item value="/today" icon={<Calendar />} render={<Link href="/today" />}>오늘</Sidebar.Item>
    </Sidebar.Group>
  </Sidebar.Content>
  <Sidebar.Footer>…</Sidebar.Footer>
</Sidebar.Root>`,
  examples: [
    {
      title: 'Links',
      description: '항목을 링크로 렌더링합니다. Root value를 지금 주소로 두면 맞는 항목이 active가 되고 aria-current="page"가 붙습니다.',
      align: 'start',
      code: `function Demo() {
  const [path, setPath] = useState('/home');
  const go = (href) => <RouterLink href={href} onNavigate={setPath} />;
  return (
    <div style={{ display: 'flex', borderRadius: 16, overflow: 'hidden', background: 'var(--color-surface)' }}>
      <Sidebar.Root value={path} aria-label="주 메뉴">
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.Item value="/today" icon={<Calendar />} count={3} render={go('/today')}>오늘</Sidebar.Item>
            <Sidebar.Item value="/home" icon={<House />} render={go('/home')}>집</Sidebar.Item>
            <Sidebar.Item value="/location" icon={<MapPin />} render={go('/location')}>위치</Sidebar.Item>
          </Sidebar.Group>
          <Sidebar.Group label="기록">
            <Sidebar.Item value="/kb" icon={<Folder />} count={1284} render={go('/kb')}>KB</Sidebar.Item>
            <Sidebar.Item value="/archive" icon={<Archive />} render={go('/archive')}>보관함</Sidebar.Item>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar.Root>
    </div>
  );
}

function RouterLink({ href, onNavigate, onClick, ...rest }) {
  return <a href={href} {...rest} onClick={(e) => { e.preventDefault(); onClick?.(e); onNavigate(href); }} />;
}`,
    },
    {
      title: 'Rail',
      description: 'collapsed면 아이콘만 남고 이름은 툴팁으로 나옵니다. 개수는 점이 됩니다.',
      align: 'start',
      code: `function Demo() {
  const [rail, setRail] = useState(true);
  const [v, setV] = useState('today');
  return (
    <div style={{ height: 320, display: 'flex', borderRadius: 16, overflow: 'hidden', background: 'var(--color-surface)' }}>
      <Sidebar.Root collapsed={rail} value={v} onValueChange={setV} aria-label="주 메뉴">
        <Sidebar.Header>
          <IconButton label={rail ? '펼치기' : '접기'} size="sm" onClick={() => setRail(!rail)}><SidebarSimple /></IconButton>
        </Sidebar.Header>
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.Item value="today" icon={<Calendar />} count={3}>오늘</Sidebar.Item>
            <Sidebar.Item value="home" icon={<House />}>집</Sidebar.Item>
            <Sidebar.Item value="chat" icon={<ChatCircle />}>대화</Sidebar.Item>
          </Sidebar.Group>
          <Sidebar.Group label="설정">
            <Sidebar.Item value="settings" icon={<Gear />}>설정</Sidebar.Item>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar.Root>
    </div>
  );
}`,
    },
    {
      title: 'Sub Items',
      description: '하위 항목은 Sidebar.Sub로 들여 씁니다. 그룹째 접으려면 Group collapsible을 씁니다.',
      align: 'start',
      code: `function Demo() {
  const [v, setV] = useState('places');
  return (
    <div style={{ display: 'flex', borderRadius: 16, overflow: 'hidden', background: 'var(--color-surface)' }}>
      <Sidebar.Root value={v} onValueChange={setV} aria-label="위치">
        <Sidebar.Content>
          <Sidebar.Group label="위치" collapsible>
            <Sidebar.Item value="now" icon={<MapPin />}>지금</Sidebar.Item>
            <Sidebar.Sub>
              <Sidebar.Item value="places">장소</Sidebar.Item>
              <Sidebar.Item value="rules">규칙</Sidebar.Item>
              <Sidebar.Item value="history">기록</Sidebar.Item>
            </Sidebar.Sub>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar.Root>
    </div>
  );
}`,
    },
    {
      title: 'Leading and Trailing',
      description: 'leading에는 아바타나 점을, trailing에는 상태를 둡니다. action은 호버 때 trailing 슬롯에 나오고 터치 화면에서는 늘 보입니다.',
      align: 'start',
      code: `<div style={{ display: 'flex', borderRadius: 16, overflow: 'hidden', background: 'var(--color-surface)' }}>
  <Sidebar.Root aria-label="관심 채널">
    <Sidebar.Content>
      <Sidebar.Group label="관심 채널" action={<IconButton label="채널 추가" size="sm"><Plus /></IconButton>}>
        <Sidebar.Item leading={<Avatar name="하나" size="sm" />} trailing={<Tag tone="danger">REC</Tag>}>하나 방송</Sidebar.Item>
        <Sidebar.Item leading={<Avatar name="도연" size="sm" />} trailing={<StatusDot tone="success" />} action={<IconButton label="더 보기" size="sm"><DotsThree weight="bold" /></IconButton>}>도연 채널</Sidebar.Item>
        <Sidebar.Item leading={<Avatar name="지훈" size="sm" />} disabled>지훈 채널</Sidebar.Item>
      </Sidebar.Group>
    </Sidebar.Content>
  </Sidebar.Root>
</div>`,
    },
    {
      title: 'Simple Form',
      description: 'groups 하나로 렌더링하는 간단 형식입니다.',
      align: 'start',
      code: `function Demo() {
  const [v, setV] = useState('home');
  return (
    <div style={{ display: 'flex', borderRadius: 16, overflow: 'hidden', background: 'var(--color-surface)' }}>
      <Sidebar
        value={v}
        onValueChange={setV}
        groups={[
          { items: [{ value: 'home', label: '홈', icon: <House /> }, { value: 'chat', label: '대화', icon: <ChatCircle />, count: 3 }] },
          { label: '설정', collapsible: true, items: [{ value: 'settings', label: '설정', icon: <Gear /> }] },
        ]}
      />
    </div>
  );
}`,
    },
  ],
  anatomy: [
    ['Root', 'nav. 고른 값(value)과 rail(collapsed)을 쥡니다.'],
    ['Header', '로고, 새로 만들기, 접기 버튼 슬롯'],
    ['Search', '검색 필드 슬롯. rail에서는 숨습니다.'],
    ['Content', '남은 높이를 채우고 넘치면 스크롤'],
    ['Group / GroupLabel', '그룹과 그룹 레이블(날짜 그룹 포함). collapsible이면 레이블을 눌러 접습니다.'],
    ['Item', 'leading(아이콘·아바타), 이름, count, trailing(상태), action(호버 시 ⋯)'],
    ['Sub', '하위 항목 들여쓰기'],
    ['Footer', '프로필, 설정 슬롯'],
  ],
  guidelines: [
    { kind: 'do', text: '넓은 화면의 최상위 내비게이션과 대화·채널 같은 긴 목록에 씁니다. 휴대폰에서는 같은 내용을 Drawer 안에 넣습니다.' },
    { kind: 'do', text: '줄 뒤 상태는 하나만 둡니다(스피너, 점, 짧은 시간 중 하나).' },
    { kind: 'do', text: '날짜 그룹(오늘, 어제, 지난 7일)은 Group label로 씁니다.' },
    { kind: 'dont', text: '모든 줄에 아이콘을 달지 않습니다. 최상위 내비게이션에만 icon, 대화 목록은 텍스트만.' },
    { kind: 'dont', text: '항목 안에 설명 문장을 넣지 않습니다. 이름 한 줄.' },
  ],
  props: [
    ['Sidebar.Root value', 'string', '', '제어형. Item value와 같으면 active'],
    ['Sidebar.Root defaultValue', 'string', '', '비제어형'],
    ['Sidebar.Root onValueChange', '(value: string) => void', '', 'value 있는 Item을 누르면'],
    ['Sidebar.Root collapsed', 'boolean', 'false', 'rail(아이콘만, 64px)'],
    ['Sidebar.Root width', 'number | string', '240', '펼친 폭'],
    ['Sidebar.Group label', 'ReactNode', '', ''],
    ['Sidebar.Group action', 'ReactNode', '', '그룹 레이블 오른쪽 동작'],
    ['Sidebar.Group collapsible', 'boolean', 'false', ''],
    ['Sidebar.Group open / defaultOpen / onOpenChange', 'boolean', 'true', '접는 그룹 열림'],
    ['Sidebar.Item value', 'string', '', ''],
    ['Sidebar.Item active', 'boolean', '', 'value 없이 직접 정할 때'],
    ['Sidebar.Item icon', 'ReactNode', '', 'rail에서 남는 아이콘'],
    ['Sidebar.Item leading', 'ReactNode', '', '아이콘 대신 아바타·점'],
    ['Sidebar.Item trailing', 'ReactNode', '', '상태 점, 스피너, 시간'],
    ['Sidebar.Item count', 'number', '', 'pill 모양 개수(999+)'],
    ['Sidebar.Item action', 'ReactNode', '', '호버·포커스 때 나오는 동작'],
    ['Sidebar.Item href / render', 'string / ReactElement', '', '링크로 렌더링합니다.'],
    ['Sidebar.Item onClick / onLongPress', 'handler', '', '길게 누르기·우클릭'],
    ['Sidebar.Item tooltip', 'ReactNode', 'children', 'rail 툴팁 텍스트'],
    ['Sidebar.Item disabled', 'boolean', 'false', ''],
    ['Sidebar groups', '{ label?; collapsible?; defaultOpen?; items }[]', '', '간단 형식'],
    ['Sidebar header / footer', 'ReactNode', '', '간단 형식'],
    ['useSidebar()', '{ collapsed }', '', '안에서 rail 상태 읽기'],
  ],
  keyboard: [['Tab', '항목과 동작 사이를 옮깁니다.'], ['Enter / Space', '항목을 열고 그룹을 접고 폅니다.']],
  accessibility: [
    'nav에 aria-label을 줍니다. 지금 항목에 aria-current="page"가 붙습니다.',
    'rail에서는 이름이 툴팁과 접근성 이름으로 남습니다.',
    '⋯ 동작은 키보드 포커스로도 나타납니다.',
  ],
  tokens: ['--color-surface-secondary', '--color-state-hover', '--color-text-secondary', '--color-text-tertiary', '--radius-sm', '--duration-base'],
};

export default doc;
