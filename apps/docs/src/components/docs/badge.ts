import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 250,
  slug: 'badge',
  name: 'Badge',
  category: 'Data Display',
  description: '읽지 않은 개수나 새 항목을 숫자·점으로 알립니다. 아이콘·아바타를 감싸면 오른쪽 위에 겹칩니다.',
  preview: `<div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
  <Badge count={3}><Bell size={24} /></Badge>
  <Badge count={1280} max={999}><ChatCircle size={24} /></Badge>
  <Badge dot overlap="circle"><Avatar name="하나" /></Badge>
</div>`,
  usage: `import { Badge } from '@dokdo2013/hana-ui-react';

<Badge count={unread} />
<Badge count={unread}><Bell /></Badge>`,
  examples: [
    {
      title: 'Count',
      description: 'max를 넘으면 99+처럼 줄입니다. 0은 숨기고, showZero면 보입니다.',
      code: `<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
  <Badge count={3} />
  <Badge count={42} />
  <Badge count={120} />
  <Badge count={1280} max={999} />
  <Badge count={0} showZero tone="neutral" />
</div>`,
    },
    {
      title: 'Tones And Sizes',
      code: `<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
  <Badge count={5} tone="danger" />
  <Badge count={5} tone="accent" />
  <Badge count={5} tone="neutral" />
  <Badge count={5} size="sm" />
  <Badge dot />
  <Badge dot tone="accent" />
</div>`,
    },
    {
      title: 'Anchor',
      description: 'children을 감싸면 오른쪽 위에 겹칩니다. 원 모양 대상(아바타)은 overlap="circle"로 가장자리에 맞춥니다.',
      code: `<div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
  <Badge count={8} size="sm"><Bell size={24} /></Badge>
  <Badge count={99} size="sm"><ChatCircle size={24} /></Badge>
  <Badge dot><Gear size={24} /></Badge>
  <Badge count={2} size="sm" overlap="circle"><Avatar name="Hyeonwoo Kim" /></Badge>
  <Badge dot tone="accent" overlap="circle"><Avatar name="하나" size="sm" /></Badge>
</div>`,
    },
  ],
  anatomy: [
    ['Anchor', '선택 사항. 감싼 대상(아이콘·아바타)'],
    ['Count', '숫자. 표 숫자 글꼴(tabular-nums)'],
    ['Dot', '숫자 없이 새 항목만 알리는 8px 점'],
  ],
  props: [
    ['count', 'number', '', '숫자. 없으면 점'],
    ['max', 'number', '99', '넘으면 `${max}+`'],
    ['dot', 'boolean', 'false', '숫자 없이 점'],
    ['showZero', 'boolean', 'false', '0도 보입니다.'],
    ['tone', "'danger' | 'accent' | 'neutral'", "'danger'", ''],
    ['size', "'sm' | 'md'", "'md'", '16 / 20px'],
    ['overlap', "'rect' | 'circle'", "'rect'", '감싼 대상 모양'],
    ['label', 'string', '', '접근성 이름. 없으면 숫자는 그대로 읽고 점은 장식'],
    ['children', 'ReactNode', '', '주면 이 대상 위에 겹칩니다.'],
    ['ref', 'Ref<HTMLSpanElement>', '', ''],
  ],
  accessibility: [
    '숫자는 텍스트로 읽힙니다. 아이콘 버튼 위 배지는 IconButton badge를 쓰면 "알림 3"처럼 이름에 숫자가 더해집니다.',
    '점만 쓸 때는 label을 주거나, 감싼 대상의 이름에 "새 항목"을 더합니다.',
  ],
  guidelines: [
    { kind: 'do', text: '읽지 않은 개수·대기 개수처럼 사용자가 처리할 양에만 씁니다.' },
    { kind: 'dont', text: '상태 이름(완료·실패)을 Badge로 쓰지 않습니다. Tag를 씁니다.' },
    { kind: 'do', text: '아이콘 버튼 위 배지는 IconButton의 badge prop을 씁니다.', code: `<IconButton label="알림" badge={3}><Bell /></IconButton>` },
  ],
  tokens: ['--color-danger', '--color-text-on-danger', '--color-accent', '--color-text-on-accent', '--color-surface-tertiary', '--color-surface', '--radius-full'],
};

export default doc;
