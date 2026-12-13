import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 380,
  slug: 'popover',
  name: 'Popover',
  category: 'Overlays',
  description: '기준 요소 옆에 작은 패널을 엽니다. 제목 없이 자유 내용을 담을 수 있고, 화면 가장자리에 닿으면 위치를 바꿉니다.',
  primitive: 'Popover',
  preview: `<Popover trigger={<Button variant="secondary">공유</Button>} title="공유" description="링크가 있는 사람은 볼 수 있습니다." width={300}>
  <Button block icon={<Copy />}>링크 복사</Button>
</Popover>`,
  usage: `import { Popover } from '@dokdo2013/hana-ui-react';

<Popover.Root open={open} onOpenChange={setOpen}>
  <Popover.Trigger render={<Button>열기</Button>} />
  <Popover.Content side="top" align="start" arrow>…</Popover.Content>
</Popover.Root>`,
  examples: [
    {
      title: 'Free Content',
      description: '제목 없이 무엇이든 넣습니다.',
      code: `<Popover trigger={<IconButton label="밝기"><Sun /></IconButton>} width={240}>
  <Slider defaultValue={[60]} />
</Popover>`,
    },
    {
      title: 'Controlled Without Trigger',
      description: 'Trigger 없이 open과 anchor로 엽니다.',
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  const anchor = useRef(null);
  return (
    <>
      <span ref={anchor} style={{ display: 'inline-block' }}>
        <Button variant="secondary" onClick={() => setOpen((o) => !o)}>{open ? '닫기' : '밖에서 열기'}</Button>
      </span>
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Content anchor={anchor} side="bottom" arrow closeButton>
          <Popover.Title>저장함</Popover.Title>
          <Popover.Description>3개 항목</Popover.Description>
        </Popover.Content>
      </Popover.Root>
    </>
  );
}`,
    },
    {
      title: 'Side, Align And Arrow',
      code: `<div style={{ display: 'flex', gap: 8 }}>
  {['top', 'right', 'bottom', 'left'].map((side) => (
    <Popover key={side} side={side} align="center" arrow trigger={<Button variant="secondary">{side}</Button>}>
      <Text>{side}</Text>
    </Popover>
  ))}
</div>`,
    },
    {
      title: 'Collision Padding',
      description: '화면 가장자리와 띄울 거리입니다. 닿으면 반대쪽으로 뒤집습니다.',
      code: `<Popover collisionPadding={24} side="top" align="start" trigger={<Button variant="ghost">위쪽</Button>} title="위치" description="가장자리에서 24px" />`,
    },
  ],
  anatomy: [
    ['Popover.Root', '열림 상태. open, defaultOpen, onOpenChange, modal'],
    ['Popover.Trigger', '선택 사항'],
    ['Popover.Content', '패널. side, align, collisionPadding, anchor, arrow, width, closeButton, container'],
    ['Popover.Title', '선택 사항'],
    ['Popover.Description', '선택 사항'],
    ['Popover.Close', ''],
  ],
  props: [
    ['Popover.Root open / defaultOpen / onOpenChange', '', '', ''],
    ['Popover.Root modal', "boolean | 'trap-focus'", 'false', ''],
    ['Popover.Content side', "'top' | 'right' | 'bottom' | 'left' | 'inline-start' | 'inline-end'", "'bottom'", ''],
    ['Popover.Content align', "'start' | 'center' | 'end'", "'center'", ''],
    ['Popover.Content sideOffset', 'number', '8 (arrow면 10)', ''],
    ['Popover.Content alignOffset', 'number', '0', ''],
    ['Popover.Content collisionPadding', 'number', '8', ''],
    ['Popover.Content anchor', 'Element | Ref | VirtualElement', '', 'Trigger 없이 열 때'],
    ['Popover.Content arrow', 'boolean', 'false', '기준을 가리키는 화살표'],
    ['Popover.Content width', 'number | string', '내용에 맞춤', '최대 360px'],
    ['Popover.Content closeButton', 'boolean', 'false', ''],
    ['Popover.Content container', 'HTMLElement | Ref', '', ''],
    ['Popover (preset) trigger / title / description / children', '', '', ''],
  ],
  keyboard: [
    ['Escape', '닫고 Trigger로 돌아갑니다.'],
    ['Tab', '패널 안의 요소로 옮깁니다.'],
  ],
  accessibility: ['role="dialog"를 씁니다. Title·Description이 있으면 aria-labelledby·aria-describedby로 연결합니다.'],
  guidelines: [
    { kind: 'do', text: '짧은 설정·미리보기·작은 폼에 씁니다.' },
    { kind: 'dont', text: '동작 목록에 쓰지 않습니다. Menu를 씁니다.' },
    { kind: 'dont', text: '마우스를 호버했을 때만 보이는 설명에 쓰지 않습니다. Tooltip을 씁니다.' },
  ],
  tokens: ['--color-surface-overlay', '--color-border-overlay', '--shadow-lg', '--radius-lg', '--z-index-popover'],
};

export default doc;
