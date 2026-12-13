import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 475,
  slug: 'shimmer',
  name: 'Shimmer',
  category: 'Chat',
  description: '텍스트 위로 빛이 지나가는 진행 표시입니다. WorkingLine, Reasoning, ToolSteps가 씁니다.',
  preview: `<span style={{ fontSize: 17, fontWeight: 500 }}><Shimmer>답을 쓰는 중</Shimmer></span>`,
  usage: `import { Shimmer } from '@dokdo2013/hana-ui-react';

<Shimmer>생각 중</Shimmer>`,
  examples: [
    {
      title: '빠르기와 끄기',
      code: `function Toggle() {
  const [on, setOn] = useState(true);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start' }}>
      <Shimmer duration={1.2} active={on}>빠르게</Shimmer>
      <Shimmer duration={3} active={on}>천천히</Shimmer>
      <Button size="sm" variant="secondary" onClick={() => setOn(!on)}>{on ? '멈추기' : '켜기'}</Button>
    </div>
  );
}`,
    },
  ],
  props: [
    ['active', 'boolean', 'true', 'false면 보통 텍스트'],
    ['duration', 'number', '2', '한 번 지나가는 시간(초)'],
  ],
  accessibility: ['움직임 줄이기에서는 빛이 멈추고 흐린 텍스트(text-secondary)로 남습니다. 뜻은 텍스트로 전해집니다.'],
  guidelines: [
    { kind: 'do', text: '진행 중인 짧은 텍스트 하나에만 씁니다.' },
    { kind: 'dont', text: '본문 문단이나 여러 줄에 쓰지 않습니다.' },
  ],
  tokens: ['--color-text-primary', '--color-text-tertiary', '--color-text-secondary'],
};

export default doc;
