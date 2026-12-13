import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 260,
  slug: 'status-dot',
  name: 'Status Dot',
  category: 'Data Display',
  description: '작업·연결 상태를 작은 점이나 회전하는 링으로 보여 줍니다. 옆에 텍스트를 함께 둡니다.',
  preview: `<div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
  <Text variant="callout" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><StatusDot state="running" />실행 중</Text>
  <Text variant="callout" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><StatusDot state="waiting" />대기</Text>
  <Text variant="callout" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><StatusDot state="done" />끝</Text>
  <Text variant="callout" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><StatusDot state="failed" />실패</Text>
  <Text variant="callout" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><StatusDot state="stopped" />멈춤</Text>
</div>`,
  usage: `import { StatusDot } from '@dokdo2013/hana-ui-react';

<StatusDot state="running" /> 실행 중`,
  examples: [
    {
      title: 'Agent States',
      description: 'running(파랑)·waiting(노랑)은 회전하는 링, done(초록)·failed(빨강)·stopped(회색)는 점입니다. 움직임 줄이기에서는 링이 멈추고 모양 차이로 뜻이 남습니다.',
      code: `<div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
  {[['running', '포털 배포'], ['waiting', '승인 대기'], ['done', 'KB 정리'], ['failed', '러너 연결'], ['stopped', '옛 작업']].map(([s, t]) => (
    <Text key={s} variant="callout" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <StatusDot state={s} />{t}
    </Text>
  ))}
</div>`,
    },
    {
      title: 'Sizes',
      description: '6 · 8 · 10px. 대화 목록의 안 읽음 표시는 6, 줄 앞 상태는 8, 링은 10이 기본입니다.',
      code: `<div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
  <StatusDot state="done" size={6} />
  <StatusDot state="done" size={8} />
  <StatusDot state="done" size={10} />
  <StatusDot state="running" size={6} />
  <StatusDot state="running" size={8} />
  <StatusDot state="running" size={10} />
</div>`,
    },
    {
      title: 'Tones And Pulse',
      description: 'state가 없으면 일반 tone으로 씁니다. pulse는 숨쉬는 점입니다.',
      code: `<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
  <StatusDot tone="success" />
  <StatusDot tone="warning" />
  <StatusDot tone="danger" />
  <StatusDot tone="info" />
  <StatusDot tone="accent" pulse />
  <StatusDot tone="violet" />
  <StatusDot tone="neutral" />
</div>`,
    },
    {
      title: 'Standalone',
      description: '옆에 텍스트가 없으면 label로 접근성 이름을 줍니다.',
      code: `<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
  <Avatar name="하나" size="sm" />
  <StatusDot state="running" label="실행 중" />
</div>`,
    },
  ],
  anatomy: [
    ['Dot', '채운 원(done·failed·stopped·tone)'],
    ['Ring', '오른쪽이 빈 링이 회전합니다(running·waiting).'],
  ],
  props: [
    ['state', "'running' | 'waiting' | 'done' | 'failed' | 'stopped'", '', '작업 상태. tone보다 앞섭니다.'],
    ['tone', "'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'violet'", "'neutral'", 'state가 없을 때 색'],
    ['size', '6 | 8 | 10', '점 8, 링 10', '지름(px)'],
    ['pulse', 'boolean', 'false', '숨쉬는 점. 움직임 줄이기에서 멈춥니다.'],
    ['label', 'string', '', '단독으로 쓸 때 접근성 이름(role="img")'],
    ['ref', 'Ref<HTMLSpanElement>', '', ''],
  ],
  accessibility: [
    '기본은 장식(aria-hidden)입니다. 뜻은 옆 텍스트가 전합니다.',
    'prefers-reduced-motion: reduce에서 링 회전과 pulse가 멈춥니다. 링과 점의 모양 차이로 진행 여부가 남습니다.',
  ],
  guidelines: [
    { kind: 'do', text: '에이전트·작업 상태는 state 다섯 가지만 씁니다. 같은 상태는 어느 화면에서나 같은 모양입니다.' },
    { kind: 'dont', text: '색 점만 두고 텍스트를 빼지 않습니다(단독이면 label).' },
    { kind: 'dont', text: '끝난 작업에 회전하는 링을 쓰지 않습니다. 움직임은 지금 진행 중일 때만.' },
  ],
  tokens: ['--color-info', '--color-warning', '--color-success', '--color-danger', '--color-text-tertiary', '--color-violet', '--easing-standard'],
};

export default doc;
