import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 370,
  slug: 'tooltip',
  name: 'Tooltip',
  category: 'Feedback',
  description: '아이콘 버튼처럼 텍스트가 없는 요소에 호버하거나 포커스하면 레이블을 보입니다.',
  primitive: 'Tooltip',
  preview: `<div style={{ display: 'flex', gap: 8 }}>
  <Tooltip content="복사"><IconButton label="복사"><Copy /></IconButton></Tooltip>
  <Tooltip content="공유"><IconButton label="공유"><ShareNetwork /></IconButton></Tooltip>
  <Tooltip content="삭제"><IconButton label="삭제"><Trash /></IconButton></Tooltip>
</div>`,
  usage: `import { Tooltip, TooltipProvider } from '@dokdo2013/hana-ui-react';

// 앱 최상위
<TooltipProvider delay={400}><App /></TooltipProvider>

<Tooltip content="복사" side="bottom"><IconButton label="복사"><Copy /></IconButton></Tooltip>`,
  examples: [
    {
      title: 'Side',
      code: `<div style={{ display: 'flex', gap: 8 }}>
  {['top', 'right', 'bottom', 'left'].map((side) => (
    <Tooltip key={side} content={side} side={side}><Button variant="secondary">{side}</Button></Tooltip>
  ))}
</div>`,
    },
    {
      title: 'Delay',
      description: 'delay는 열기까지, closeDelay는 닫기까지 기다리는 시간(ms)입니다.',
      code: `<div style={{ display: 'flex', gap: 8 }}>
  <Tooltip content="바로" delay={0}><Button variant="secondary">0ms</Button></Tooltip>
  <Tooltip content="천천히" delay={1000}><Button variant="secondary">1000ms</Button></Tooltip>
</div>`,
    },
    {
      title: 'Multiple Lines',
      description: '줄바꿈(\\n)을 지키고, 최대 260px에서 감쌉니다.',
      code: `<Tooltip content={'Claude Opus 5.5\\n구독'}><Button variant="secondary">모델</Button></Tooltip>`,
    },
    {
      title: 'Controlled',
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      <Tooltip content="여기" open={open} onOpenChange={setOpen}><IconButton label="알림"><Bell /></IconButton></Tooltip>
      <Button variant="ghost" onClick={() => setOpen((o) => !o)}>{open ? '숨기기' : '보이기'}</Button>
    </div>
  );
}`,
    },
  ],
  anatomy: [['Trigger', 'children 요소 하나'], ['Popup', 'surface-inverse, radius-xs']],
  props: [
    ['content', 'ReactNode', '', ''],
    ['children', 'ReactElement', '', '기준 요소 하나'],
    ['side', "'top' | 'right' | 'bottom' | 'left'", "'top'", ''],
    ['align', "'start' | 'center' | 'end'", "'center'", ''],
    ['sideOffset', 'number', '8', ''],
    ['delay', 'number', 'TooltipProvider 값', '열기까지 ms'],
    ['closeDelay', 'number', '0', '닫기까지 ms'],
    ['open / defaultOpen / onOpenChange', '', '', ''],
    ['disabled', 'boolean', 'false', ''],
    ['TooltipProvider delay / closeDelay', 'number', '600 / 0', '앱 전체 기본값'],
  ],
  keyboard: [['Tab', '포커스하면 보입니다.'], ['Escape', '닫습니다.']],
  accessibility: ['Tooltip은 보조입니다. IconButton은 label(aria-label)을 꼭 줍니다.', '손가락 화면에서는 보이지 않으므로 중요한 정보를 담지 않습니다.'],
  guidelines: [
    { kind: 'do', text: '레이블은 한두 단어로 씁니다: 복사, 공유.' },
    { kind: 'dont', text: '사용법 안내 문장이나 누를 수 있는 요소를 넣지 않습니다. Popover를 씁니다.' },
  ],
  tokens: ['--color-surface-inverse', '--color-text-inverse', '--radius-xs', '--z-index-tooltip'],
};

export default doc;
