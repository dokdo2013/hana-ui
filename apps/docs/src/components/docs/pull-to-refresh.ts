import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 60,
  slug: 'pull-to-refresh',
  name: 'PullToRefresh',
  category: 'Media',
  description: '목록 맨 위에서 아래로 당겼다 놓으면 새로 고칩니다. 터치에서만 움직입니다.',
  preview: `function Example() {
  const [stamp, setStamp] = useState(1);
  return (
    <div style={{ width: '100%', maxWidth: 360, height: 320, overflow: 'auto', borderRadius: 'var(--radius-lg)', background: 'var(--color-surface)' }}>
      <PullToRefresh onRefresh={() => new Promise((r) => setTimeout(() => { setStamp((v) => v + 1); r(); }, 1200))}>
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} style={{ padding: '14px 16px', borderBottom: '1px solid var(--color-border)' }}>
            <Text variant="callout">알림 {stamp}-{i + 1}</Text>
          </div>
        ))}
      </PullToRefresh>
    </div>
  );
}`,
  usage: `import { PullToRefresh } from '@dokdo2013/hana-ui-react';

<PullToRefresh onRefresh={() => refetch()}>
  <List … />
</PullToRefresh>`,
  examples: [
    {
      title: 'Controlled',
      description: 'refreshing을 주면 밖의 상태(예: React Query의 isRefetching)를 그대로 보입니다. 첫 로딩처럼 당기지 않고 새로 고칠 때도 같은 지표가 나옵니다.',
      code: `function Example() {
  const [refreshing, setRefreshing] = useState(false);
  const refresh = () => { setRefreshing(true); setTimeout(() => setRefreshing(false), 1500); };
  return (
    <div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div><Button variant="secondary" size="sm" onClick={refresh}>새로 고침</Button></div>
      <div style={{ height: 200, overflow: 'auto', borderRadius: 'var(--radius-lg)', background: 'var(--color-surface)' }}>
        <PullToRefresh refreshing={refreshing} onRefresh={refresh}>
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} style={{ padding: '14px 16px', borderBottom: '1px solid var(--color-border)' }}>
              <Text variant="callout">녹화 {i + 1}</Text>
            </div>
          ))}
        </PullToRefresh>
      </div>
    </div>
  );
}`,
    },
    {
      title: 'Threshold',
      description: 'threshold는 놓았을 때 새로 고칠 거리, maxPull은 당겨지는 끝입니다. 당길수록 무거워집니다.',
      code: `<div style={{ width: '100%', maxWidth: 360, height: 160, overflow: 'auto', borderRadius: 'var(--radius-lg)', background: 'var(--color-surface)' }}>
  <PullToRefresh threshold={88} maxPull={160} onRefresh={() => new Promise((r) => setTimeout(r, 1000))}>
    <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--color-border)' }}><Text variant="callout">오늘</Text></div>
    <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--color-border)' }}><Text variant="callout">어제</Text></div>
    <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--color-border)' }}><Text variant="callout">이번 주</Text></div>
  </PullToRefresh>
</div>`,
    },
  ],
  anatomy: [
    ['h-ptr', '바깥. data-state(idle·pulling·armed·refreshing), --h-ptr-pull, --h-ptr-progress'],
    ['h-ptr-indicator', '위에서 내려오는 둥근 지표. 당긴 만큼 원호가 차고, 새로 고치는 동안 Spinner'],
    ['h-ptr-content', '당긴 만큼 내려가는 내용'],
    ['h-ptr-status', '화면 읽기 도구용 상태(role=status)'],
  ],
  props: [
    ['onRefresh', '() => void | Promise', '', '필수. Promise면 끝날 때까지 지표가 회전한다'],
    ['refreshing', 'boolean', '', '제어형 상태'],
    ['threshold', 'number', '64', 'px'],
    ['maxPull', 'number', '128', 'px'],
    ['disabled', 'boolean', 'false', ''],
    ['labels', '{ refreshing }', "'Refreshing'", '화면 읽기 도구용'],
    ['className · style · ref', '', '', '바깥 요소'],
  ],
  accessibility: [
    '당기기는 터치 전용입니다. 키보드·마우스 사용자를 위해 화면 어딘가에 새로 고침 버튼을 함께 둡니다.',
    '새로 고치는 동안 aria-busy와 role="status" 텍스트가 붙습니다.',
    'prefers-reduced-motion: reduce에서는 되돌아가는 움직임과 Spinner 회전이 멈춥니다.',
  ],
  guidelines: [
    { kind: 'do', text: '맨 위가 최신인 목록(알림·통화·녹화)에 씁니다. 안쪽 스크롤 영역이 맨 위일 때만 당겨집니다.' },
    { kind: 'do', text: '앱(Compose)의 PullToRefreshBox와 같은 이름(refreshing, onRefresh)을 씁니다.' },
    { kind: 'dont', text: '데스크톱 웹에서 이것만으로 새로 고침을 맡기지 않습니다. 마우스로는 움직이지 않습니다.' },
    { kind: 'dont', text: '대화처럼 아래가 최신인 목록에는 쓰지 않습니다.' },
  ],
  tokens: ['--color-surface-overlay', '--color-border-overlay', '--shadow-md', '--color-text-secondary', '--duration-slow', '--easing-out'],
};

export default doc;
