import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 390,
  slug: 'menu',
  name: 'Menu',
  category: 'Overlays',
  description: '버튼이나 기준 요소 옆에 동작 목록을 엽니다. 체크·라디오 항목, 그룹, 하위 메뉴, 링크 항목을 조합형으로 씁니다.',
  primitive: 'Menu',
  preview: `<Menu
  trigger={<IconButton label="더 보기"><DotsThree weight="bold" /></IconButton>}
  items={[
    { label: '이름 바꾸기', leading: <PencilSimple /> },
    { label: '복사', leading: <Copy />, shortcut: '⌘C' },
    { label: '보관', leading: <Archive /> },
    'separator',
    { label: '삭제', leading: <Trash />, tone: 'danger' },
  ]}
/>`,
  usage: `import { Menu } from '@dokdo2013/hana-ui-react';

<Menu.Root>
  <Menu.Trigger render={<IconButton label="더 보기"><DotsThree /></IconButton>} />
  <Menu.Content>
    <Menu.Item leading={<Copy />} shortcut="⌘C" onSelect={copy}>복사</Menu.Item>
  </Menu.Content>
</Menu.Root>`,
  examples: [
    {
      title: 'Compound',
      code: `<Menu.Root>
  <Menu.Trigger render={<Button variant="secondary">보기</Button>} />
  <Menu.Content>
    <Menu.Group>
      <Menu.GroupLabel>표시</Menu.GroupLabel>
      <Menu.CheckboxItem defaultChecked>썸네일</Menu.CheckboxItem>
      <Menu.CheckboxItem>숨긴 항목</Menu.CheckboxItem>
    </Menu.Group>
    <Menu.Separator />
    <Menu.Group>
      <Menu.GroupLabel>정렬</Menu.GroupLabel>
      <Menu.RadioGroup defaultValue="recent">
        <Menu.RadioItem value="recent">최근 순</Menu.RadioItem>
        <Menu.RadioItem value="name">이름 순</Menu.RadioItem>
      </Menu.RadioGroup>
    </Menu.Group>
  </Menu.Content>
</Menu.Root>`,
    },
    {
      title: 'Controlled Radio',
      description: '재생 속도·화질·테마처럼 하나만 선택하는 값은 RadioGroup을 제어형으로 씁니다. 지금 값은 trailing으로 보입니다.',
      code: `function Demo() {
  const [speed, setSpeed] = useState('1');
  const [theme, setTheme] = useState('system');
  return (
    <Menu.Root>
      <Menu.Trigger render={<Button variant="secondary" icon={<Sliders />}>재생</Button>} />
      <Menu.Content>
        <Menu.Submenu>
          <Menu.SubmenuTrigger trailing={speed + 'x'}>속도</Menu.SubmenuTrigger>
          <Menu.Content>
            <Menu.RadioGroup value={speed} onValueChange={setSpeed}>
              {['0.5', '1', '1.5', '2'].map((s) => (
                <Menu.RadioItem key={s} value={s} closeOnClick>{s}x</Menu.RadioItem>
              ))}
            </Menu.RadioGroup>
          </Menu.Content>
        </Menu.Submenu>
        <Menu.Submenu>
          <Menu.SubmenuTrigger trailing={{ system: '시스템', light: '라이트', dark: '다크' }[theme]}>테마</Menu.SubmenuTrigger>
          <Menu.Content>
            <Menu.RadioGroup value={theme} onValueChange={setTheme}>
              <Menu.RadioItem value="system" leading={<SquaresFour />}>시스템</Menu.RadioItem>
              <Menu.RadioItem value="light" leading={<Sun />}>라이트</Menu.RadioItem>
              <Menu.RadioItem value="dark" leading={<Moon />}>다크</Menu.RadioItem>
            </Menu.RadioGroup>
          </Menu.Content>
        </Menu.Submenu>
      </Menu.Content>
    </Menu.Root>
  );
}`,
    },
    {
      title: 'Controlled Without Trigger',
      description: 'Trigger 없이 open과 anchor만으로 엽니다. 길게 누르기나 다른 컴포넌트에서 열 때 씁니다.',
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  const anchor = useRef(null);
  return (
    <>
      <div ref={anchor} style={{ display: 'inline-block' }}>
        <Button variant="secondary" onClick={() => setOpen(true)}>밖에서 열기</Button>
      </div>
      <Menu.Root open={open} onOpenChange={setOpen}>
        <Menu.Content anchor={anchor} side="bottom" align="start">
          <Menu.Item leading={<Copy />}>복사</Menu.Item>
          <Menu.Item leading={<ShareNetwork />}>공유</Menu.Item>
        </Menu.Content>
      </Menu.Root>
    </>
  );
}`,
    },
    {
      title: 'Links, Header And Max Height',
      description: 'LinkItem은 진짜 링크입니다. 라우터 링크는 render={<Link href="…" />}로 넘깁니다. Header는 자유 영역이고, maxHeight를 넘으면 스크롤됩니다.',
      code: `<Menu.Root>
  <Menu.Trigger render={<Button variant="secondary" icon={<User />}>계정</Button>} />
  <Menu.Content maxHeight={280} minWidth={240}>
    <Menu.Header>
      <Text variant="headline">하나</Text>
    </Menu.Header>
    <Menu.LinkItem href="#/components/menu" leading={<Gear />}>설정</Menu.LinkItem>
    <Menu.LinkItem href="https://github.com" target="_blank" leading={<LinkSimple />} trailing="GitHub">저장소</Menu.LinkItem>
    <Menu.Separator />
    {Array.from({ length: 8 }, (_, i) => (
      <Menu.Item key={i} leading={<Folder />} trailing={i * 3 + 2}>{'폴더 ' + (i + 1)}</Menu.Item>
    ))}
  </Menu.Content>
</Menu.Root>`,
    },
    {
      title: 'Side And Align',
      code: `<div style={{ display: 'flex', gap: 8 }}>
  {['top', 'right', 'bottom', 'left'].map((side) => (
    <Menu key={side} side={side} align="center" trigger={<Button variant="secondary">{side}</Button>}
      items={[{ label: '복사' }, { label: '공유' }]} />
  ))}
</div>`,
    },
    {
      title: 'Non-modal',
      description: 'modal={false}면 열린 동안에도 바깥을 스크롤하고 누를 수 있습니다.',
      code: `<Menu modal={false} trigger={<Button variant="ghost">정렬</Button>} items={[{ label: '최근 순' }, { label: '이름 순' }]} />`,
    },
  ],
  anatomy: [
    ['Menu.Root', '열림 상태. open, defaultOpen, onOpenChange, modal'],
    ['Menu.Trigger', '선택 사항. render로 Button을 넘긴다'],
    ['Menu.Content', '패널. side, align, sideOffset, anchor, maxHeight, container'],
    ['Menu.Header', '맨 위 자유 영역'],
    ['Menu.Item', 'leading, trailing, shortcut, tone, onSelect'],
    ['Menu.LinkItem', 'href 또는 render'],
    ['Menu.CheckboxItem', 'checked, onCheckedChange'],
    ['Menu.RadioGroup / RadioItem', 'value, onValueChange'],
    ['Menu.Group / GroupLabel', '그룹과 레이블'],
    ['Menu.Separator', ''],
    ['Menu.Submenu / SubmenuTrigger', '하위 메뉴. 안에 Menu.Content를 다시 둔다'],
  ],
  props: [
    ['Menu.Root open / defaultOpen / onOpenChange', '', '', ''],
    ['Menu.Root modal', 'boolean', 'true', ''],
    ['Menu.Content side', "'top' | 'right' | 'bottom' | 'left' | 'inline-start' | 'inline-end'", "'bottom'", '하위 메뉴는 옆'],
    ['Menu.Content align', "'start' | 'center' | 'end'", "'start'", ''],
    ['Menu.Content sideOffset', 'number', '6', ''],
    ['Menu.Content alignOffset', 'number', '0', ''],
    ['Menu.Content collisionPadding', 'number', '8', ''],
    ['Menu.Content anchor', 'Element | Ref | VirtualElement', '', 'Trigger 없이 열 때'],
    ['Menu.Content maxHeight', 'number | string', '', '넘치면 스크롤'],
    ['Menu.Content minWidth', 'number | string', '200', ''],
    ['Menu.Content container', 'HTMLElement | Ref', '', '전체 화면 요소 안 포털'],
    ['Menu.Item leading', 'ReactNode', '', '앞 아이콘'],
    ['Menu.Item trailing', 'ReactNode', '', '뒤 보조 텍스트'],
    ['Menu.Item shortcut', 'ReactNode', '', '뒤 단축키'],
    ['Menu.Item tone', "'neutral' | 'danger'", "'neutral'", ''],
    ['Menu.Item onSelect', '() => void', '', ''],
    ['Menu.Item closeOnClick', 'boolean', 'true', ''],
    ['Menu.Item disabled', 'boolean', 'false', ''],
    ['Menu (preset) items', "MenuEntry[]", '', "{ label, leading, trailing, shortcut, tone, disabled, onSelect, href } | 'separator'"],
    ['Menu (preset) trigger / side / align / modal / open / onOpenChange', '', '', "프리셋 align 기본 'end'"],
  ],
  keyboard: [
    ['Enter / Space', '항목을 선택합니다.'],
    ['ArrowDown / ArrowUp', '항목 사이를 옮깁니다.'],
    ['ArrowRight / ArrowLeft', '하위 메뉴를 열고 닫습니다.'],
    ['Escape', '닫고 Trigger로 돌아갑니다.'],
    ['문자 키', '그 문자로 시작하는 항목으로 갑니다.'],
  ],
  accessibility: ['role="menu", menuitem, menuitemcheckbox, menuitemradio를 씁니다.', 'shortcut은 보이는 표시일 뿐이므로 단축키는 따로 겁니다.'],
  guidelines: [
    { kind: 'do', text: '위험한 동작은 Separator 아래 맨 끝에 tone="danger"로 둡니다.' },
    { kind: 'do', text: '아이콘은 모든 항목에 두거나 모두 빼서 줄을 맞춥니다.' },
    { kind: 'do', text: 'Header·GroupLabel·항목 레이블(아이콘이 없으면)은 패널 안쪽 12px 한 선에서 시작합니다. 앞 아이콘이 있으면 아이콘이 그 선에 섭니다.' },
    { kind: 'dont', text: '항목마다 아이콘 박스를 씌우거나 설명 문장을 붙이지 않습니다.' },
    { kind: 'dont', text: '값 하나를 선택하는 폼 필드에는 쓰지 않습니다. Select를 씁니다.' },
  ],
  tokens: ['--color-surface-overlay', '--color-border-overlay', '--color-state-hover', '--color-danger-text', '--radius-lg', '--shadow-lg', '--z-index-popover'],
};

export default doc;
