import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 460,
  slug: 'reasoning',
  name: 'Reasoning',
  category: 'Chat',
  description: '모델의 생각 과정을 접어 둡니다. 생각하는 동안 "Thinking"이 빛나고, 끝나면 걸린 시간을 보입니다.',
  preview: `<div style={{ width: '100%', maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 4 }}>
  <Reasoning streaming>{'사용자가 보일러를 켜 달라고 했다. 지금 기록은 꺼짐.'}</Reasoning>
  <Reasoning duration={12000} defaultOpen>{'날씨 조회 결과를 보고 우산이 필요한지 판단했다.\\n오후 강수 확률 70%.'}</Reasoning>
</div>`,
  previewAlign: 'stretch',
  usage: `import { Reasoning } from '@dokdo2013/hana-ui-react';

<Reasoning streaming={thinking} duration={ms}>{thought}</Reasoning>`,
  examples: [
    {
      title: '시간 재기',
      description: 'duration이 없으면 streaming이 true에서 false로 바뀔 때 걸린 시간을 직접 잽니다.',
      align: 'stretch',
      code: `function Timed() {
  const [on, setOn] = useState(false);
  return (
    <div style={{ width: '100%', maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Reasoning streaming={on}>{'질문을 나눠 보고, 필요한 도구를 고른다.'}</Reasoning>
      <div><Button size="sm" variant="secondary" onClick={() => setOn(!on)}>{on ? '멈추기' : '생각 시작'}</Button></div>
    </div>
  );
}`,
    },
    {
      title: '제목 바꾸기와 제어형',
      align: 'stretch',
      code: `function Controlled() {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <Reasoning title="생각 과정" open={open} onOpenChange={setOpen}>{'펼침 상태를 밖에서 쥡니다.'}</Reasoning>
    </div>
  );
}`,
    },
  ],
  anatomy: [
    ['Trigger', '"Thinking"(빛남) 또는 "Thought for {d}"와 › 아이콘.'],
    ['Body', '왼쪽 세로줄, 줄바꿈을 지키는 흐린 텍스트.'],
  ],
  props: [
    ['streaming', 'boolean', 'false', ''],
    ['duration', 'number', '', '걸린 시간(ms)'],
    ['title', 'ReactNode', '', '접힌 줄의 텍스트 바꾸기'],
    ['open / defaultOpen / onOpenChange', '', 'defaultOpen false', ''],
    ['children', 'ReactNode', '', '생각 본문'],
  ],
  keyboard: [['Enter / Space', '펼치고 접습니다.']],
  accessibility: ['Base UI Collapsible을 씁니다. 움직임 줄이기에서는 빛이 멈추고 텍스트는 그대로 남습니다.'],
  guidelines: [
    { kind: 'do', text: '생각 본문은 접힌 채 시작합니다. 답이 먼저 보여야 합니다.' },
    { kind: 'dont', text: '생각 본문을 Markdown 답처럼 크게 렌더링하지 않습니다.' },
  ],
  tokens: ['--color-text-secondary', '--color-border', '--text-callout-size', '--duration-base'],
};

export default doc;
