import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 470,
  slug: 'working-line',
  name: 'Working Line',
  category: 'Chat',
  description: '에이전트가 일하는 중임을 알리는 한 줄입니다. 빛이 흐르는 텍스트와 경과 시간을 보입니다.',
  preview: `function Preview() {
  const [start] = useState(() => Date.now() - 42000);
  return <WorkingLine startedAt={start} />;
}`,
  usage: `import { WorkingLine } from '@dokdo2013/hana-ui-react';

<WorkingLine startedAt={start}>작업 중</WorkingLine>`,
  examples: [
    {
      title: '하는 일과 동작',
      code: `function WithStop() {
  const [start] = useState(() => Date.now() - 5000);
  const [on, setOn] = useState(true);
  return on ? (
    <WorkingLine startedAt={start} trailing={<Button size="sm" variant="ghost" onClick={() => setOn(false)}>중지</Button>}>
      PR CI 기다리는 중
    </WorkingLine>
  ) : (
    <WorkingLine active={false} elapsed={5000}>중지됨</WorkingLine>
  );
}`,
    },
    {
      title: '시간 없이',
      code: `<WorkingLine>생각 중</WorkingLine>`,
    },
  ],
  props: [
    ['children', 'ReactNode', "'Working'", ''],
    ['startedAt', 'number', '', '시작 시각(ms). 1초마다 셉니다.'],
    ['elapsed', 'number', '', '경과 시간을 직접(ms)'],
    ['leading / trailing', 'ReactNode', '', ''],
    ['active', 'boolean', 'true', 'false면 빛과 시계를 멈춤'],
  ],
  accessibility: ['role="status", aria-live="polite"입니다. 시계 숫자는 매초 읽히지 않게 숨깁니다.', '움직임 줄이기에서는 빛이 멈추고 흐린 텍스트로 남습니다.'],
  guidelines: [
    { kind: 'do', text: '하는 일을 짧게: 작업 중, PR CI 기다리는 중.' },
    { kind: 'dont', text: '"잠시만 기다려 주세요" 같은 안내 문장을 쓰지 않습니다.' },
  ],
  tokens: ['--color-text-primary', '--color-text-tertiary', '--text-body-lg-size'],
};

export default doc;
