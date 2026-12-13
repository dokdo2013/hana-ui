import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 360,
  slug: 'skeleton',
  name: 'Skeleton',
  category: 'Feedback',
  description: '로딩하는 동안 콘텐츠가 들어갈 영역을 같은 모양으로 미리 보여 줍니다.',
  preview: `<div style={{ width: '100%', maxWidth: 380, display: 'flex', flexDirection: 'column', gap: 16 }}>
  {[0, 1, 2].map((i) => (
    <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Skeleton variant="circle" size={36} />
      <div style={{ flex: 1 }}>
        <Skeleton variant="text" lines={2} />
      </div>
    </div>
  ))}
</div>`,
  usage: `import { Skeleton } from '@dokdo2013/hana-ui-react';

<Skeleton variant="text" lines={3} />`,
  examples: [
    {
      title: 'Variants',
      description: 'rect는 사각, circle은 원(아바타), text는 텍스트 줄입니다. text의 마지막 줄은 짧게 끝납니다.',
      code: `<div style={{ display: 'flex', gap: 24, alignItems: 'flex-start', width: '100%', maxWidth: 480 }}>
  <Skeleton width={96} height={64} />
  <Skeleton variant="circle" size={48} />
  <div style={{ flex: 1 }}><Skeleton variant="text" lines={3} /></div>
</div>`,
    },
    {
      title: 'Aspect ratio',
      description: 'aspectRatio를 주면 폭에 맞춰 높이가 정해집니다. 썸네일 영역에 씁니다.',
      code: `<div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 12, width: '100%', maxWidth: 480, alignItems: 'start' }}>
  <Skeleton aspectRatio="16/9" radius="var(--radius-md)" />
  <Skeleton aspectRatio="1/1" radius="var(--radius-md)" />
  <Skeleton aspectRatio="9/16" radius="var(--radius-md)" />
</div>`,
    },
    {
      title: 'Text size',
      description: 'text 줄 높이는 텍스트 크기를 따릅니다. 부모의 font-size를 바꾸거나 height로 정합니다.',
      code: `<div style={{ display: 'flex', flexDirection: 'column', gap: 20, width: '100%', maxWidth: 360 }}>
  <div style={{ fontSize: 'var(--text-title-2-size)' }}><Skeleton variant="text" lines={1} width="60%" /></div>
  <Skeleton variant="text" lines={3} height={10} />
</div>`,
    },
    {
      title: 'Static',
      description: 'animate={false}면 반짝이지 않습니다. 움직임 줄이기에서는 저절로 멈춥니다.',
      code: `<Skeleton animate={false} width={200} height={20} />`,
    },
  ],
  anatomy: [
    ['h-skeleton', '스켈레톤 하나. data-variant(rect·circle·text)'],
    ['h-skeleton-lines', 'text 변형에서 줄을 묶는 박스'],
  ],
  props: [
    ['variant', "'rect' | 'text' | 'circle'", "'rect'", ''],
    ['width', 'number | string', '', 'text는 여러 줄 전체의 폭'],
    ['height', 'number | string', "14 (rect), '0.8em' (text)", 'text는 줄 하나의 높이'],
    ['size', 'number | string', '32', 'circle 지름'],
    ['lines', 'number', '3', 'text 줄 수'],
    ['aspectRatio', "number | string", '', "'16/9'·'1/1'. 주면 height 대신 폭에 맞춘다"],
    ['radius', 'string', 'var(--radius-xs)', ''],
    ['animate', 'boolean', 'true', '반짝임'],
    ['className · style · ref', '', '', '바깥 요소'],
  ],
  accessibility: [
    '스켈레톤은 aria-hidden입니다. 로딩하는 영역(목록·격자)에 aria-busy를 붙여 상태를 알립니다.',
    'prefers-reduced-motion: reduce에서는 반짝임이 멈춥니다.',
  ],
  guidelines: [
    { kind: 'do', text: '실제 콘텐츠와 같은 크기와 줄 수로 둡니다. 로딩이 끝난 뒤 레이아웃이 흔들리지 않습니다.' },
    { kind: 'do', text: '목록·격자 전체를 기다릴 때 씁니다. 버튼 하나, 짧은 작업은 Spinner를 씁니다.' },
    { kind: 'dont', text: '1초 안에 끝나는 일에 깜빡이듯 띄우지 않습니다.' },
  ],
  tokens: ['--color-skeleton', '--color-skeleton-highlight', '--radius-xs', '--radius-full'],
};

export default doc;
