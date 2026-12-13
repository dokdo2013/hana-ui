import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 465,
  slug: 'tool-steps',
  name: 'Tool Steps',
  category: 'Chat',
  description: '에이전트의 도구 호출 단계 목록입니다. 하는 동안 "Working"과 경과 시간을, 끝나면 걸린 시간을 한 줄로 접어 둡니다.',
  preview: `<div style={{ width: '100%', maxWidth: 600 }}>
  <ToolSteps status="done" duration={72000} defaultOpen>
    <ToolCall name="읽기" target="packages/ui-react/CONVENTIONS.md" meta="0.2초" />
    <ToolCall name="shell" target="pnpm typecheck" input="pnpm typecheck" output="barrels: 60 components" meta="4초" />
    <ToolCall name="검색" target="Base UI combobox" status="failed" error="시간 초과" />
  </ToolSteps>
</div>`,
  previewAlign: 'stretch',
  usage: `import { ToolSteps, ToolCall } from '@dokdo2013/hana-ui-react';

<ToolSteps status="running" startedAt={start}>
  <ToolCall name="shell" target="pnpm build" status="running" />
</ToolSteps>`,
  examples: [
    {
      title: '실행 중',
      description: 'startedAt을 주면 경과 시간을 1초마다 셉니다.',
      align: 'stretch',
      code: `function Running() {
  const [start] = useState(() => Date.now() - 42000);
  return (
    <div style={{ width: '100%', maxWidth: 600 }}>
      <ToolSteps status="running" startedAt={start} defaultOpen>
        <ToolCall name="읽기" target="BUILD-BRIEF.md" />
        <ToolCall name="shell" target="pnpm build" status="running" />
        <ToolCall name="PR 만들기" status="pending" />
      </ToolSteps>
    </div>
  );
}`,
    },
    {
      title: '상태',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 4 }}>
  <ToolSteps status="done" duration={8000} />
  <ToolSteps status="failed" />
  <ToolSteps status="stopped" />
  <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
    <ToolCall name="대기" status="pending" />
    <ToolCall name="실행 중" status="running" />
    <ToolCall name="끝남" status="done" />
    <ToolCall name="실패" status="failed" />
    <ToolCall name="중지됨" status="stopped" />
  </ul>
</div>`,
    },
    {
      title: '입력과 출력 펼치기',
      description: '문자열이면 코드 박스로, 노드면 그대로 렌더링합니다. 없으면 펼치지 않는 줄입니다.',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 600 }}>
  <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
    <ToolCall
      name="home_act"
      target="보일러 on"
      defaultOpen
      input={'{ "device": "보일러", "action": "on" }'}
      output={'{ "ok": true, "state": "on" }'}
      meta="0.8초"
    />
  </ul>
</div>`,
    },
  ],
  anatomy: [
    ['ToolSteps', '헤더(Working 42s, Worked for 1m 12s)와 접히는 단계 목록.'],
    ['ToolCall icon', '상태 아이콘: 대기 점선 원, 실행 중 스피너, 끝남 체크, 실패 ✕, 중지 ■.'],
    ['ToolCall name · target', '동사와 대상(고정폭, 넘치면 말줄임).'],
    ['ToolCall detail', '입력·출력·오류.'],
  ],
  props: [
    ['ToolSteps status', "'running' | 'done' | 'failed' | 'stopped'", "'running'", ''],
    ['ToolSteps startedAt', 'number', '', '시작 시각(ms)'],
    ['ToolSteps duration', 'number', '', '걸린 시간(ms)'],
    ['ToolSteps title', 'ReactNode', '', '헤더 바꾸기'],
    ['ToolSteps open / defaultOpen / onOpenChange', '', '', ''],
    ['ToolCall name', 'ReactNode', '', ''],
    ['ToolCall target', 'ReactNode', '', ''],
    ['ToolCall status', "'pending' | 'running' | 'done' | 'failed' | 'stopped'", "'done'", ''],
    ['ToolCall input / output', 'ReactNode', '', '문자열이면 코드 박스'],
    ['ToolCall error', 'ReactNode', '', ''],
    ['ToolCall meta', 'ReactNode', '', '오른쪽 흐린 텍스트'],
    ['ToolCall leading', 'ReactNode', '', '상태 아이콘 바꾸기'],
    ['ToolCall open / defaultOpen / onOpenChange', '', '', ''],
  ],
  keyboard: [['Enter / Space', '헤더와 펼칠 수 있는 단계를 펼치고 접습니다.']],
  accessibility: ['상태 아이콘에는 상태 이름(Running, Failed …)이 붙습니다.', '실행 중 헤더는 aria-live="polite"입니다.'],
  guidelines: [
    { kind: 'do', text: '이름은 동사 하나, 대상은 경로·명령 그대로 씁니다.' },
    { kind: 'dont', text: '단계마다 설명 문장을 붙이지 않습니다. 필요하면 펼친 출력에 둡니다.' },
  ],
  tokens: ['--font-mono', '--color-success-text', '--color-danger-text', '--color-text-tertiary', '--color-state-hover'],
};

export default doc;
