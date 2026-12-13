import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 395,
  slug: 'context-menu',
  name: 'Context Menu',
  category: 'Overlays',
  description: '우클릭이나 길게 누르기로 누른 위치에 메뉴를 엽니다. 터치 화면에서는 ActionSheet로 열 수 있습니다.',
  primitive: 'ContextMenu',
  preview: `<ContextMenu
  items={[
    { label: '복사', leading: <Copy />, shortcut: '⌘C' },
    { label: '공유', leading: <ShareNetwork /> },
    'separator',
    { label: '삭제', leading: <Trash />, tone: 'danger' },
  ]}
>
  <Card style={{ width: 240, height: 120, display: 'grid', placeItems: 'center' }}>
    <Text color="secondary">우클릭</Text>
  </Card>
</ContextMenu>`,
  usage: `import { ContextMenu } from '@dokdo2013/hana-ui-react';

<ContextMenu items={items}>{children}</ContextMenu>

<ContextMenu.Root>
  <ContextMenu.Trigger>{children}</ContextMenu.Trigger>
  <ContextMenu.Content>
    <ContextMenu.Item>복사</ContextMenu.Item>
  </ContextMenu.Content>
</ContextMenu.Root>`,
  examples: [
    {
      title: 'Compound',
      description: '항목은 Menu와 같은 컴포넌트입니다(ContextMenu.Item === Menu.Item).',
      code: `function Demo() {
  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger>
        <Card style={{ width: 260, padding: 16 }}>
          <Text variant="headline">주간 정리</Text>
          <Text color="tertiary">{pinned ? '고정됨' : '12월 12일'}</Text>
        </Card>
      </ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.CheckboxItem checked={pinned} onCheckedChange={setPinned}>고정</ContextMenu.CheckboxItem>
        <ContextMenu.Item leading={<PencilSimple />}>이름 바꾸기</ContextMenu.Item>
        <ContextMenu.Separator />
        <ContextMenu.Item leading={<Trash />} tone="danger">삭제</ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu.Root>
  );
}`,
    },
    {
      title: 'Sheet On Touch',
      description: "sheet=\"auto\"면 터치 화면(pointer: coarse)에서 길게 누를 때 ActionSheet로 엽니다. 이 예시는 'always'로 마우스 화면에서도 시트를 보입니다.",
      code: `<ContextMenu
  sheet="always"
  sheetTitle="사진 1장"
  items={[
    { label: '저장', leading: <DownloadSimple /> },
    { label: '복사', leading: <Copy /> },
    'separator',
    { label: '삭제', leading: <Trash />, tone: 'danger' },
  ]}
>
  <Card style={{ width: 240, height: 120, display: 'grid', placeItems: 'center' }}>
    <Image size={32} />
  </Card>
</ContextMenu>`,
    },
    {
      title: 'Controlled',
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <ContextMenu open={open} onOpenChange={setOpen} items={[{ label: '복사' }, { label: '붙여넣기', disabled: true }]}>
        <Card style={{ width: 240, height: 100, display: 'grid', placeItems: 'center' }}>
          <Text color="secondary">길게 누르기</Text>
        </Card>
      </ContextMenu>
      <Text color="tertiary">{open ? '열림' : '닫힘'}</Text>
    </div>
  );
}`,
    },
  ],
  anatomy: [
    ['ContextMenu.Root', '열림 상태. open, defaultOpen, onOpenChange, disabled'],
    ['ContextMenu.Trigger', '우클릭·길게 누르기를 받는 영역'],
    ['ContextMenu.Content', '누른 위치에 뜨는 패널'],
    ['ContextMenu.Item 등', 'Menu.Item, CheckboxItem, RadioItem, Group, Separator, Submenu와 같음'],
  ],
  props: [
    ['ContextMenu (preset) items', 'MenuEntry[]', '', 'Menu 프리셋과 같은 형식'],
    ['ContextMenu (preset) sheet', "'auto' | 'always' | 'never'", "'never'", 'ActionSheet로 열기'],
    ['ContextMenu (preset) sheetTitle', 'ReactNode', '', ''],
    ['ContextMenu (preset) open / defaultOpen / onOpenChange / disabled', '', '', ''],
    ['ContextMenu.Content align / alignOffset / maxHeight / minWidth / container', '', '', 'Menu.Content와 같음'],
  ],
  keyboard: [
    ['Shift + F10 / ContextMenu 키', '키보드로 엽니다(브라우저 contextmenu 이벤트).'],
    ['ArrowDown / ArrowUp', '항목 사이를 옮깁니다.'],
    ['Escape', '닫습니다.'],
  ],
  accessibility: ['우클릭·길게 누르기는 찾기 어렵습니다. 같은 동작을 보이는 버튼(Menu)으로도 둡니다.'],
  guidelines: [
    { kind: 'do', text: '보이는 Menu 버튼과 같은 항목을 씁니다. 컨텍스트 메뉴는 바로 가기입니다.' },
    { kind: 'dont', text: '컨텍스트 메뉴에만 있는 동작을 만들지 않습니다.' },
  ],
  tokens: ['--color-surface-overlay', '--color-border-overlay', '--radius-lg', '--shadow-lg', '--z-index-popover'],
};

export default doc;
