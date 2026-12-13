import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 485,
  slug: 'typing-indicator',
  name: 'Typing Indicator',
  category: 'Chat',
  description: '상대가 답을 쓰는 중임을 점 세 개로 보입니다.',
  preview: `<div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
  <TypingIndicator />
  <TypingIndicator variant="bubble" />
</div>`,
  usage: `import { TypingIndicator } from '@dokdo2013/hana-ui-react';

<TypingIndicator label="하나 입력 중" />`,
  examples: [
    {
      title: '크기',
      code: `<div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
  <TypingIndicator size="sm" />
  <TypingIndicator size="md" />
</div>`,
    },
    {
      title: '메신저형 말풍선',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 480 }}>
  <Message.Root role="assistant">
    <Message.Avatar><Avatar name="하나" size="sm" /></Message.Avatar>
    <TypingIndicator variant="bubble" label="하나 입력 중" />
  </Message.Root>
</div>`,
    },
  ],
  props: [
    ['label', 'string', "'Typing'", '화면 읽기 이름'],
    ['variant', "'plain' | 'bubble'", "'plain'", ''],
    ['size', "'sm' | 'md'", "'md'", ''],
  ],
  accessibility: ['role="status"와 label로 읽힙니다.', '움직임 줄이기에서는 점이 멈춥니다.'],
  guidelines: [
    { kind: 'do', text: '첫 문자가 오기 전까지만 보이고, 텍스트가 오기 시작하면 본문으로 바꿉니다.' },
    { kind: 'dont', text: '도구 실행처럼 오래 걸리는 일에는 쓰지 않습니다. WorkingLine을 씁니다.' },
  ],
  tokens: ['--color-text-tertiary', '--color-surface-secondary', '--radius-xl'],
};

export default doc;
