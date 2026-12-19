import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 340,
  slug: 'meter',
  name: 'Meter',
  category: 'Feedback',
  description: '정해진 범위 안의 양을 바나 링으로 보여 줍니다. 분류별 양은 한 바·한 링에 이어서 렌더링하고, 목표가 다른 양 여럿은 겹친 링으로 둡니다.',
  primitive: 'Meter',
  preview: `<div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 24 }}>
  <Meter value={61.2} max={128} label="저장 공간" valueText="61.2 / 128GB" />
  <Meter shape="ring" value={61.2} max={128} label="저장 공간" valueText="61.2 / 128GB">48%</Meter>
</div>`,
  usage: `import { Meter } from '@dokdo2013/hana-ui-react';

<Meter value={used} max={limit} label="사용량" thresholds={{ warning: 70, danger: 90 }} />
<Meter shape="ring" value={used} max={limit}>{percent}</Meter>
<Meter max={128} segments={[{ value: 40, label: '영상' }, { value: 12, label: '사진' }]} legend />
<Meter.Rings rings={[{ value: 320, max: 500, label: '움직이기' }]} />`,
  examples: [
    {
      title: 'Thresholds',
      description: 'thresholds의 warning·danger는 그 색이 시작되는 값입니다. 기본은 범위의 90%부터 danger입니다.',
      code: `<div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 16 }}>
  <Meter value={40} label="주간 한도" valueText="40%" thresholds={{ warning: 70, danger: 90 }} />
  <Meter value={78} label="주간 한도" valueText="78%" thresholds={{ warning: 70, danger: 90 }} />
  <Meter value={95} label="주간 한도" valueText="95%" thresholds={{ warning: 70, danger: 90 }} />
</div>`,
    },
    {
      title: 'Fixed Tone',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Meter value={82} tone="info" label="배터리" valueText="82%" />
</div>`,
    },
    {
      title: 'Marker and Size',
      description: '사용량과 지난 시각을 같이 보면 빠르게 쓰는지 알 수 있습니다. 바·원·겹친 원 모두 marker를 지원합니다.',
      code: `<div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 16 }}>
  <Meter size="lg" value={72} marker={{ value: 45, label: '지난 시각' }} label="5시간 창" valueText="72%" thresholds={{ warning: 70, danger: 90 }} />
  <div style={{ display: 'flex', alignItems: 'center', gap: 24, flexWrap: 'wrap' }}>
    <Meter shape="ring" value={81} marker={{ value: 59, label: '경과 59%' }} thresholds={{ warning: 80, danger: 95 }} label="주간 한도" valueText="81%" />
    <Meter.Rings
      aria-label="창별 한도"
      size="sm"
      rings={[
        { value: 48, max: 100, marker: 58, tone: 'info', label: '주' },
        { value: 25, max: 100, marker: 57, tone: 'success', label: '5시간' },
      ]}
    />
  </div>
</div>`,
    },
    {
      title: 'Ring',
      description: 'shape="ring"은 카드 헤더나 좁은 영역에 둡니다. 임계값 색이 링과 가운데 텍스트에 같이 적용됩니다.',
      code: `<div style={{ display: 'flex', alignItems: 'center', gap: 32, flexWrap: 'wrap' }}>
  <Meter shape="ring" size="sm" value={35} aria-label="CPU" />
  <Meter shape="ring" value={78} thresholds={{ warning: 70, danger: 90 }} label="주간 한도" valueText="78 / 100">78%</Meter>
  <Meter shape="ring" size="lg" value={95} thresholds={{ warning: 70, danger: 90 }} label="5시간 창" valueText="95%">95%</Meter>
</div>`,
    },
    {
      title: 'Segments',
      description: '저장 공간처럼 한 범위를 분류별로 나눠 쓰면 segments로 이어서 렌더링합니다. 남은 곳은 배경으로 보입니다. 색은 tone을 주지 않으면 --color-data-1부터 차례로 씁니다.',
      code: `function Storage() {
  const parts = [
    { value: 41.5, label: 'SOOP', valueText: '41.5GB' },
    { value: 12.3, label: '치지직', valueText: '12.3GB' },
    { value: 7.4, label: '기타', valueText: '7.4GB', tone: 'neutral' },
  ];
  return (
    <div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 28 }}>
      <Meter max={128} label="저장 공간" valueText="61.2 / 128GB" segments={parts} legend />
      <Meter shape="ring" size="lg" max={128} label="저장 공간" segments={parts} legend>61.2GB</Meter>
    </div>
  );
}`,
    },
    {
      title: 'Rings',
      description: 'Meter.Rings는 목표가 서로 다른 양을 동심원으로 겹칩니다. 바깥부터 rings 순서이고 링마다 max가 따로입니다.',
      code: `<div style={{ display: 'flex', alignItems: 'center', gap: 40, flexWrap: 'wrap' }}>
  <Meter.Rings
    aria-label="오늘 활동"
    size="lg"
    legend
    rings={[
      { value: 320, max: 500, label: '움직이기', valueText: '320 / 500kcal' },
      { value: 24, max: 30, label: '운동', valueText: '24 / 30분' },
      { value: 9, max: 12, label: '서기', valueText: '9 / 12시간' },
    ]}
  />
  <Meter.Rings
    aria-label="이번 주"
    size="sm"
    rings={[
      { value: 4, max: 5, label: '운동한 날' },
      { value: 6.2, max: 8, label: '수면' },
    ]}
  />
</div>`,
    },
  ],
  anatomy: [
    ['Label / Value', '선택 사항. 링 모양은 링 오른쪽'],
    ['Track', '배경. 겹친 링은 링마다 색을 옅게'],
    ['Indicator', '양. 임계값에 따라 색'],
    ['Segments', '선택 사항. 분류별 세그먼트'],
    ['Center', '링 가운데 슬롯(children)'],
    ['Legend', '선택 사항. 세그먼트·링 레이블과 값'],
    ['Marker', '선택 사항. 바·원·겹친 원의 기준선(경과 눈금)'],
  ],
  guidelines: [
    { kind: 'do', text: '임계값은 화면이 아니라 데이터 뜻에 맞춰 정합니다(한도 70%부터 주의 등).' },
    { kind: 'do', text: '목록과 설정 화면은 바, 카드 헤더나 숫자 하나를 크게 보일 때는 링을 씁니다.' },
    { kind: 'do', text: '한 범위를 나눠 쓰면(저장 공간의 분류) segments, 범위가 서로 다른 목표 여럿(움직이기, 운동, 서기)은 Meter.Rings를 씁니다.' },
    { kind: 'dont', text: 'segments를 다섯 개 넘게 나누지 않습니다. 작은 것은 기타로 묶습니다.' },
    { kind: 'dont', text: 'Meter.Rings는 링 세 개까지 씁니다. 더 많으면 바 여럿이 읽기 쉽습니다.' },
    { kind: 'dont', text: '작업 진행에는 쓰지 않습니다. Progress를 씁니다.' },
  ],
  props: [
    ['value', 'number', '0', 'segments를 주면 그 합'],
    ['min / max', 'number', '0 / 100', ''],
    ['shape', "'bar' | 'ring'", "'bar'", ''],
    ['segments', '{ value; tone?; color?; label?; valueText?; key? }[]', '', '이어서 렌더링하는 세그먼트'],
    ['legend', 'boolean', 'false', 'segments 범례'],
    ['label / valueText', 'ReactNode', '', '링 모양에서 valueText는 children이 없으면 가운데'],
    ['children', 'ReactNode', '', '링 가운데 슬롯'],
    ['tone', 'Tone', '', '직접 정하면 thresholds를 쓰지 않습니다.'],
    ['thresholds', '{ warning?: number; danger?: number }', '{ danger: 범위 90% }', '색이 시작되는 값'],
    ['size', "'sm' | 'md' | 'lg'", "'md'", '바 3 / 6 / 10px, 링 32 / 56 / 96px'],
    ['marker', 'number | { value; label? }', '', '바·원 모양의 기준선(경과 눈금)'],
    ['aria-label', 'string', '', ''],
    ['Meter.Rings rings', '{ value; min?; max?; tone?; color?; marker?; label; valueText?; key? }[]', '', '바깥부터. 색은 tone, color, 없으면 danger·success·info 차례'],
    ['Meter.Rings size', "'sm' | 'md' | 'lg'", "'md'", '지름 64 / 96 / 144px'],
    ['Meter.Rings legend / children', 'boolean / ReactNode', '', '범례, 가운데 슬롯'],
  ],
  accessibility: [
    'role="meter"와 aria-valuenow·min·max가 붙습니다.',
    'segments를 주면 aria-valuetext가 "SOOP 41.5GB, 치지직 12.3GB"처럼 세그먼트를 읽습니다.',
    'Meter.Rings는 role="group" 안에 링마다 role="meter"를 두고 label을 이름으로 읽습니다.',
  ],
  tokens: ['--color-accent', '--color-warning', '--color-danger', '--color-surface-tertiary', '--color-data-1 … --color-data-8'],
};

export default doc;
