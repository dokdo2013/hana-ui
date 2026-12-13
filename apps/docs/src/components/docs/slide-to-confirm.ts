import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 30,
  slug: 'slide-to-confirm',
  name: 'Slide to Confirm',
  category: 'Actions',
  description: '되돌릴 수 없는 동작을 실행하기 전에 의도를 확인하는 컴포넌트입니다. 확인 Dialog 대신 씁니다.',
  preview: `<div style={{ width: '100%', maxWidth: 320 }}>
  <SlideToConfirm label="밀어서 보내기" doneLabel="보냈습니다" />
</div>`,
  usage: `import { SlideToConfirm } from '@dokdo2013/hana-ui-react';

<SlideToConfirm label="밀어서 보내기" doneLabel="보냈습니다" onConfirm={send} />`,
  examples: [
    {
      title: 'Default',
      code: `<div style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 12 }}>
  <SlideToConfirm label="밀어서 열기" doneLabel="열었습니다" />
  <SlideToConfirm label="밀어서 계정 삭제" doneLabel="삭제했습니다" />
</div>`,
    },
  ],
  anatomy: [
    ['Track', '전체 너비의 pill 모양 영역'],
    ['Fill', 'thumb가 지나간 만큼 채워지는 배경'],
    ['Label', '무엇이 실행되는지 동사로 씁니다.'],
    ['Thumb', '끝까지 밀면 실행됩니다.'],
  ],
  props: [
    ['label', 'string', '', '실행 전 레이블'],
    ['doneLabel', 'string', 'label', '실행 후 잠깐 보이는 레이블'],
    ['onConfirm', '() => void', '', '끝까지 밀었을 때 호출'],
  ],
  keyboard: [['Enter', 'thumb에 포커스가 있을 때 실행합니다.']],
  accessibility: ['thumb는 role="slider"와 aria-valuenow로 진행 정도를 알립니다.'],
  guidelines: [
    { kind: 'do', text: '되돌릴 수 없는 동작(문 열기, 송금, 영구 삭제)에만 씁니다.' },
    { kind: 'dont', text: '되돌릴 수 있는 동작에는 쓰지 않습니다. 바로 실행하고 Toast로 실행 취소를 제공합니다.' },
  ],
  tokens: ['--color-accent', '--color-accent-subtle', '--color-surface-secondary', '--size-control-lg', '--easing-out'],
};

export default doc;
