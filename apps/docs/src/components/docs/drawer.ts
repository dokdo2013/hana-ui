import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 415,
  slug: 'drawer',
  name: 'Drawer',
  category: 'Overlays',
  description: '화면 옆에서 나오는 패널입니다. 좁은 화면의 사이드바, 상세 보기, 설정 패널에 씁니다.',
  primitive: 'Drawer',
  preview: `<Drawer trigger={<Button variant="secondary">메뉴</Button>} title="하나">
  <ListRow leading={<House />} title="홈" />
  <ListRow leading={<ChatCircle />} title="대화" />
  <ListRow leading={<Gear />} title="설정" />
</Drawer>`,
  usage: `import { Drawer } from '@dokdo2013/hana-ui-react';

<Drawer.Root open={open} onOpenChange={setOpen} side="right">
  <Drawer.Content width={400}>
    <Drawer.Header><Drawer.Title>제목</Drawer.Title></Drawer.Header>
    <Drawer.Body>…</Drawer.Body>
    <Drawer.Footer>…</Drawer.Footer>
  </Drawer.Content>
</Drawer.Root>`,
  examples: [
    {
      title: 'Right With Footer',
      code: `<Drawer
  side="right"
  width={400}
  trigger={<Button variant="secondary">상세</Button>}
  title="주간 정리"
  description="12월 2주"
  footer={
    <>
      <Drawer.Close render={<Button variant="secondary" />}>닫기</Drawer.Close>
      <Button>열기</Button>
    </>
  }
>
  {Array.from({ length: 16 }, (_, i) => (
    <ListRow key={i} title={'항목 ' + (i + 1)} />
  ))}
</Drawer>`,
    },
    {
      title: 'Controlled Without Trigger',
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>밖에서 열기</Button>
      <Drawer open={open} onOpenChange={setOpen} side="left" title="폴더">
        <ListRow leading={<Folder />} title="업무" onClick={() => setOpen(false)} />
        <ListRow leading={<Folder />} title="생활" onClick={() => setOpen(false)} />
      </Drawer>
    </>
  );
}`,
    },
    {
      title: 'Compound',
      description: 'Header·Body·Footer를 직접 조합합니다. scrim={false}면 뒤를 가리는 스크림을 두지 않습니다.',
      code: `<Drawer.Root side="right" modal={false}>
  <Drawer.Trigger render={<Button variant="secondary">패널</Button>} />
  <Drawer.Content width={320} scrim={false} closeButton>
    <Drawer.Header>
      <Drawer.Title>보기</Drawer.Title>
    </Drawer.Header>
    <Drawer.Body>
      <ListRow title="자세히" trailing={<Switch defaultChecked />} />
      <ListRow title="썸네일" trailing={<Switch />} />
    </Drawer.Body>
  </Drawer.Content>
</Drawer.Root>`,
    },
    {
      title: 'Swipe From Edge',
      description: 'swipeToOpen이면 터치 화면에서 가장자리를 밀어 엽니다(마우스 화면에는 스와이프 영역이 없습니다).',
      code: `<Drawer swipeToOpen side="left" trigger={<Button variant="secondary">왼쪽</Button>} title="최근">
  <ListRow title="어제 대화" />
</Drawer>`,
    },
  ],
  anatomy: [
    ['Drawer.Root', '열림 상태와 side. open, defaultOpen, onOpenChange, modal'],
    ['Drawer.Trigger', '선택 사항'],
    ['Drawer.SwipeArea', '가장자리를 밀어 여는 영역(터치 화면)'],
    ['Drawer.Content', 'scrim + 패널. width, scrim, closeButton, container'],
    ['Drawer.Header', 'Title·Description 그룹'],
    ['Drawer.Body', '스크롤되는 본문'],
    ['Drawer.Footer', '아래에 붙는 영역'],
    ['Drawer.Close', ''],
  ],
  props: [
    ['Drawer.Root side', "'left' | 'right'", "'left'", '나오는 쪽(끌어서 닫는 쪽)'],
    ['Drawer.Root open / defaultOpen / onOpenChange', '', '', ''],
    ['Drawer.Root modal', "boolean | 'trap-focus'", 'true', ''],
    ['Drawer.Root disablePointerDismissal', 'boolean', 'false', ''],
    ['Drawer.Content width', 'number | string', '320', '화면보다 넓어지지 않음'],
    ['Drawer.Content scrim', 'boolean', 'true', ''],
    ['Drawer.Content closeButton', 'boolean', 'false', '프리셋은 true'],
    ['Drawer.Content container', 'HTMLElement | Ref', '', ''],
    ['Drawer.SwipeArea disabled', 'boolean', 'false', ''],
    ['Drawer (preset) trigger / title / description / footer / swipeToOpen / children', '', '', ''],
  ],
  keyboard: [
    ['Escape', '닫습니다.'],
    ['Tab', 'modal이면 포커스가 패널 안에서만 돕니다.'],
  ],
  accessibility: ['role="dialog"를 씁니다. 제목이 없으면 Content에 aria-label을 줍니다.', '끌어서 닫기와 같은 일을 닫기 버튼과 Esc로도 할 수 있습니다.'],
  guidelines: [
    { kind: 'do', text: '넓은 화면에서는 늘 보이는 Sidebar로 바꾸고, 좁은 화면에서만 Drawer로 엽니다.' },
    { kind: 'do', text: 'Header·Body·Footer 텍스트는 안쪽 20px 한 선에서 시작합니다. Body의 ListRow는 배경만 바깥으로 넓습니다.' },
    { kind: 'dont', text: '확인·짧은 질문에 쓰지 않습니다. Dialog를 씁니다.' },
  ],
  tokens: ['--color-surface-overlay', '--color-border-overlay', '--color-scrim', '--radius-2xl', '--easing-sheet', '--z-index-modal'],
};

export default doc;
