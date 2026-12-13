import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 330,
  slug: 'progress',
  name: 'Progress',
  category: 'Feedback',
  description: '끝이 있는 작업이 얼마나 진행됐는지 바나 링으로 보여 줍니다. 끝을 모르면 value={null}로 흐르는 바, 회전하는 링을 씁니다.',
  primitive: 'Progress',
  preview: `<div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 24 }}>
  <Progress value={64} label="업로드 중" valueText="64%" />
  <Progress shape="ring" value={64} label="업로드 중">64%</Progress>
</div>`,
  usage: `import { Progress } from '@dokdo2013/hana-ui-react';

<Progress value={64} label="업로드 중" valueText="64%" />
<Progress shape="ring" value={64}>64%</Progress>`,
  examples: [
    {
      title: 'Tone',
      code: `<div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 16 }}>
  <Progress value={100} tone="success" label="빌드" valueText="끝" />
  <Progress value={72} tone="warning" label="Stint" valueText="36 / 50" />
  <Progress value={40} tone="danger" label="실패한 단계" valueText="2 / 5" />
  <Progress value={55} tone="violet" label="기록" valueText="55%" />
  <Progress value={30} tone="neutral" aria-label="대기" />
</div>`,
    },
    {
      title: 'Sizes',
      code: `<div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 16 }}>
  <Progress size="sm" value={30} aria-label="얇게" />
  <Progress size="md" value={50} aria-label="보통" />
  <Progress size="lg" value={70} aria-label="두껍게" />
</div>`,
    },
    {
      title: 'Ring',
      description: 'shape="ring"은 좁은 영역이나 카드 헤더에 둡니다. children이 링 가운데에 들어가고, 없으면 valueText가 들어갑니다. 지름은 sm 32, md 56, lg 96px입니다.',
      code: `<div style={{ display: 'flex', alignItems: 'center', gap: 32, flexWrap: 'wrap' }}>
  <Progress shape="ring" size="sm" value={40} aria-label="동기화" />
  <Progress shape="ring" size="md" value={64} valueText="64%" aria-label="업로드" />
  <Progress shape="ring" size="lg" value={82} tone="success" label="오늘 할 일" valueText="9 / 11">82%</Progress>
</div>`,
    },
    {
      title: 'Ring Center',
      description: '가운데 슬롯은 ReactNode라 아이콘이나 두 줄 텍스트도 넣을 수 있습니다.',
      code: `<div style={{ display: 'flex', alignItems: 'center', gap: 32, flexWrap: 'wrap' }}>
  <Progress shape="ring" size="lg" value={100} tone="success" aria-label="빌드 끝">
    <Icon name="check" weight="bold" />
  </Progress>
  <Progress shape="ring" size="lg" value={36} max={50} label="Stint" valueText="36 / 50">
    <span>36<br /><small style={{ fontSize: 11, fontWeight: 500, color: 'var(--color-text-secondary)' }}>/ 50</small></span>
  </Progress>
</div>`,
    },
    {
      title: 'Segments',
      description: '단계의 결과처럼 여러 값을 한 바·한 링에 이어서 렌더링합니다. 세그먼트마다 tone을 주고, legend로 레이블과 값을 아래에 둡니다.',
      code: `<div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 24 }}>
  <Progress
    label="테스트"
    valueText="42 / 60"
    max={60}
    legend
    segments={[
      { value: 38, tone: 'success', label: '통과', valueText: '38' },
      { value: 4, tone: 'danger', label: '실패', valueText: '4' },
    ]}
  />
  <Progress
    shape="ring"
    size="lg"
    max={60}
    label="테스트"
    legend
    segments={[
      { value: 38, tone: 'success', label: '통과', valueText: '38' },
      { value: 4, tone: 'danger', label: '실패', valueText: '4' },
    ]}
  >
    42
  </Progress>
</div>`,
    },
    {
      title: 'Marker',
      description: '창의 지난 시각처럼 기준 위치를 세로선으로 표시합니다. 바 모양에서만 씁니다.',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Progress value={48} marker={{ value: 62, label: '지난 시각' }} label="5시간 창 사용량" valueText="48%" />
</div>`,
    },
    {
      title: 'Indeterminate',
      description: '끝을 모르면 바는 옅은 색 배경 위로 흐르고, 링은 회전합니다. 움직임 줄이기 설정에서는 멈춘 옅은 바·링으로 보입니다.',
      code: `<div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 20 }}>
  <Progress value={null} label="로딩 중" />
  <Progress value={null} size="sm" aria-label="로딩 중" />
  <Progress shape="ring" value={null} label="로딩 중" />
</div>`,
    },
    {
      title: 'Small Values',
      description: '값이 0보다 크면 바가 최소 폭을 가져 보입니다.',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Progress value={0.4} label="사용" valueText="0.4%" />
</div>`,
    },
  ],
  anatomy: [
    ['Label / Value', '선택 사항. 레이블과 값 텍스트. 링 모양은 링 오른쪽'],
    ['Track', '배경'],
    ['Indicator', '진행. 바 또는 원호'],
    ['Segments', '선택 사항. 이어서 렌더링하는 세그먼트'],
    ['Center', '링 모양의 가운데 슬롯(children)'],
    ['Legend', '선택 사항. 세그먼트 레이블과 값'],
    ['Marker', '선택 사항. 바 모양의 기준선'],
  ],
  guidelines: [
    { kind: 'do', text: '작업 진행은 Progress, 정해진 범위 안의 양(사용량, 저장 공간)은 Meter를 씁니다.' },
    { kind: 'do', text: '목록 행, 폼, 넓은 카드에는 바를 씁니다. 길이를 비교하기 쉽고 레이블과 값이 한 줄에 들어갑니다.' },
    { kind: 'do', text: '좁은 영역, 카드 헤더, 숫자 하나를 크게 보일 때는 링을 씁니다. 값은 링 가운데에 둡니다.' },
    { kind: 'do', text: '결과가 둘 이상으로 나뉘면(통과와 실패) segments로 한 바에 이어서 렌더링하고 legend를 켭니다.' },
    { kind: 'dont', text: '링을 여러 개 늘어놓아 비교하지 않습니다. 비교는 바가 낫습니다.' },
    { kind: 'dont', text: 'tone을 장식으로 바꾸지 않습니다. 상태가 바뀔 때만 씁니다.' },
  ],
  props: [
    ['value', 'number | null', '', 'null이면 끝 모름. segments를 주면 그 합'],
    ['min / max', 'number', '0 / 100', ''],
    ['shape', "'bar' | 'ring'", "'bar'", ''],
    ['segments', '{ value; tone?; color?; label?; valueText?; key? }[]', '', '이어서 렌더링하는 세그먼트. 색은 tone, color, --color-data-1부터 차례'],
    ['legend', 'boolean', 'false', 'segments 범례'],
    ['label', 'ReactNode', '', ''],
    ['valueText', 'ReactNode', '', '바: 오른쪽 값 텍스트. 링: children이 없으면 가운데'],
    ['children', 'ReactNode', '', '링 가운데 슬롯'],
    ['tone', 'Tone', "'accent'", 'neutral, success, warning, danger, info, violet'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", '바 3 / 6 / 10px, 링 32 / 56 / 96px'],
    ['marker', 'number | { value; label? }', '', '바 모양의 기준선'],
    ['aria-label', 'string', '', 'label이 없을 때'],
  ],
  accessibility: [
    'role="progressbar"와 aria-valuenow가 붙고, 끝 모름이면 값을 빼서 알립니다.',
    'segments를 주면 aria-valuetext가 "통과 38, 실패 4"처럼 세그먼트를 읽습니다.',
    '링 가운데 텍스트와 범례는 화면용이라 읽기 프로그램은 aria 값을 읽습니다.',
  ],
  tokens: ['--color-accent', '--color-success', '--color-warning', '--color-danger', '--color-surface-tertiary', '--color-data-1 … --color-data-8', '--duration-slow'],
};

export default doc;
