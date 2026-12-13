import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 350,
  slug: 'spinner',
  name: 'Spinner',
  category: 'Feedback',
  description: '끝을 모르는 대기를 회전하는 원호로 보여 줍니다. 색은 부모 텍스트 색을 따릅니다.',
  preview: `<div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
  <Spinner size="xs" />
  <Spinner size="sm" />
  <Spinner size="md" />
  <Spinner size="lg" />
</div>`,
  usage: `import { Spinner } from '@dokdo2013/hana-ui-react';

<Spinner label="로딩 중" />`,
  examples: [
    {
      title: 'Sizes',
      description: 'xs 12, sm 16, md 20, lg 28px.',
      code: `<div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
  <Spinner size="xs" />
  <Spinner size="sm" />
  <Spinner size="md" />
  <Spinner size="lg" />
</div>`,
    },
    {
      title: 'Color',
      description: 'currentColor를 씁니다. 사진 위에서는 부모 텍스트 색을 밝게 둡니다.',
      code: `<div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
  <span style={{ color: 'var(--color-text-tertiary)' }}><Spinner /></span>
  <span style={{ color: 'var(--color-accent-text)' }}><Spinner /></span>
  <span style={{ color: 'var(--color-info)' }}><Spinner /></span>
</div>`,
    },
    {
      title: 'Inline',
      code: `<Text variant="callout" color="secondary" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
  <Spinner size="sm" label="로딩 중" />로딩 중
</Text>`,
    },
  ],
  props: [
    ['size', "'xs' | 'sm' | 'md' | 'lg'", "'md'", '12 / 16 / 20 / 28px'],
    ['label', 'string', '', '주면 role="status"와 접근성 이름. 없으면 장식'],
    ['className', 'string', '', ''],
    ['ref', 'Ref<SVGSVGElement>', '', ''],
  ],
  accessibility: [
    '옆에 텍스트가 없으면 label을 줍니다.',
    'prefers-reduced-motion: reduce에서 회전을 멈춥니다. 멈춘 원호와 label로 대기 상태를 전합니다.',
  ],
  guidelines: [
    { kind: 'do', text: '1초 넘게 걸릴 수 있는 짧은 대기에 씁니다. 버튼 안 대기는 Button loading을 씁니다.' },
    { kind: 'dont', text: '화면 모양을 아는 첫 로딩에는 쓰지 않습니다. Skeleton을 씁니다.' },
  ],
  tokens: ['currentColor'],
};

export default doc;
