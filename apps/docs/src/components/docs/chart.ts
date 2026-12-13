import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 290,
  slug: 'chart',
  name: 'Chart',
  category: 'Data Display',
  description: '추세는 LineChart, 비교는 BarChart로 나타냅니다. 선, 범위 띠, 실측 점, 기준선을 겹쳐 조립하고 축, 툴팁, 범례를 갖습니다.',
  preview: `<Card style={{ width: '100%', maxWidth: 560 }}>
  <LineChart
    aria-label="월별 건수"
    labels={['1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월']}
    series={[
      { name: '올해', values: [14, 18, 17, 22, 21, 26, 24, 29, 31, 28, 33, 36] },
      { name: '작년', values: [10, 12, 15, 14, 16, 15, 19, 18, 21, 22, 21, 24], color: 'var(--color-text-tertiary)' },
    ]}
  />
</Card>`,
  previewAlign: 'stretch',
  usage: `import { LineChart, BarChart } from '@dokdo2013/hana-ui-react';

<LineChart labels={days} yFormat={(v) => v + 'kg'}>
  <LineChart.Band name="예상 범위" lower={lo} upper={hi} />
  <LineChart.Line name="예상" values={trend} dashed />
  <LineChart.Points name="실측" values={weights} />
  <LineChart.ReferenceLine y={70} label="목표 70kg" />
</LineChart>`,
  examples: [
    {
      title: 'Band, Points and Reference',
      description: '체중처럼 예상 범위 띠 위에 실측 점을 찍고 목표선을 긋습니다.',
      align: 'stretch',
      code: `<Card style={{ width: '100%', maxWidth: 560 }}>
  <LineChart aria-label="체중" height={220} labels={['1주','2주','3주','4주','5주','6주','7주','8주']} yFormat={(v) => v + 'kg'}>
    <LineChart.Band name="예상 범위" lower={[73.6, 73.1, 72.6, 72.1, 71.6, 71.1, 70.6, 70.1]} upper={[74.4, 74.1, 73.8, 73.5, 73.2, 72.9, 72.6, 72.3]} />
    <LineChart.Line name="예상" values={[74, 73.6, 73.2, 72.8, 72.4, 72, 71.6, 71.2]} dashed endPoint={false} />
    <LineChart.Points name="실측" values={[74.1, 73.4, 73.5, 72.6, null, null, null, null]} />
    <LineChart.ReferenceLine y={71} label="목표 71kg" color="var(--color-success-text)" />
  </LineChart>
</Card>`,
    },
    {
      title: 'Two Axes and Format',
      description: '오른쪽 Y축은 axis="right"로 지정합니다. yFormat으로 만·억 단위를 붙입니다.',
      align: 'stretch',
      code: `function Finance() {
  const won = (v) => (Math.abs(v) >= 1e8 ? (v / 1e8).toFixed(1) + '억' : Math.round(v / 1e4) + '만');
  return (
    <Card style={{ width: '100%', maxWidth: 560 }}>
      <LineChart aria-label="자산과 수익률" labels={['7월','8월','9월','10월','11월','12월']} yFormat={won} y2Format={(v) => v + '%'}>
        <LineChart.Line name="순자산" values={[82000000, 86000000, 91000000, 89000000, 97000000, 104000000]} area />
        <LineChart.Line name="수익률" axis="right" values={[1.2, 2.4, 3.1, 1.8, 4.2, 5.0]} color="var(--color-data-5)" />
        <LineChart.ReferenceLine y={100000000} label="1억" />
      </LineChart>
    </Card>
  );
}`,
    },
    {
      title: 'Bar Chart',
      align: 'stretch',
      code: `<Card style={{ width: '100%', maxWidth: 560 }}>
  <BarChart labels={['월','화','수','목','금','토','일']} values={[4, 7, 5, 9, 6, 2, 3]} highlight={3} />
</Card>`,
    },
    {
      title: 'Selectable Stacked Bars',
      description: '막대를 누르면 onSelect로 그 날을 알려 줍니다. series는 계열마다 색이 다르고 양수는 위로, 음수는 아래로 쌓습니다.',
      align: 'stretch',
      code: `function Storage() {
  const [sel, setSel] = useState(null);
  const labels = ['12/6','12/7','12/8','12/9','12/10','12/11','12/12'];
  return (
    <Card style={{ width: '100%', maxWidth: 560 }}>
      <BarChart aria-label="날짜별 저장량" yAxis height={200} labels={labels} selected={sel} onSelect={setSel} yFormat={(v) => v + 'GB'} series={[
        { name: 'SOOP', values: [3.2, 4.1, 2.8, 5.0, 3.6, 1.2, 2.4] },
        { name: '치지직', values: [1.1, 0.8, 1.6, 0.9, 1.4, 0.6, 0.9] },
        { name: '정리', values: [-0.5, 0, -1.2, 0, -0.4, 0, -2.0], color: 'var(--color-data-8)' },
      ]}>
        <BarChart.ReferenceLine y={5} label="하루 한도" />
      </BarChart>
      <Text variant="caption" color="secondary">{sel == null ? '선택한 날짜 없음' : labels[sel] + ' 선택됨'}</Text>
    </Card>
  );
}`,
    },
  ],
  anatomy: [
    ['Legend', '계열 이름과 모양(선, 점선, 띠, 점, 막대)'],
    ['Y axis', '눈금과 값 레이블. 왼쪽, 오른쪽'],
    ['Grid', '가로 눈금선'],
    ['Band / Line / Points', 'LineChart 계열'],
    ['Bar', 'BarChart 막대. 선택하면 나머지는 --color-data-muted(여러 계열은 제 색을 섞어)'],
    ['ReferenceLine', '기준선과 이름. 이름은 선 오른쪽 위에 두되 선·점·막대와 겹치면 아래, 왼쪽으로 옮깁니다'],
    ['Tooltip', '가리킨 지점의 값'],
  ],
  guidelines: [
    { kind: 'do', text: '색은 --color-data-1부터 순서대로 두고, 비교 대상(작년, 예상)은 옅은 색이나 점선으로 둡니다.' },
    { kind: 'do', text: '값 레이블은 yFormat으로 단위까지 붙입니다(72kg, 1.2억).' },
    { kind: 'do', text: '시간에 따른 변화는 차트, 지금 한 범위를 나눠 쓴 비율(저장 공간 분류)은 Meter segments를 씁니다.' },
    { kind: 'dont', text: '한 차트에 계열을 다섯 개 넘게 겹치지 않습니다.' },
    { kind: 'dont', text: '축과 눈금선을 장식으로 늘리지 않습니다. 작은 카드 막대는 yAxis 없이 씁니다.' },
  ],
  props: [
    ['LineChart.labels', 'string[]', '', 'x축'],
    ['LineChart.series', '{ name; values; color?; axis?; dashed?; area? }[]', '', '선만 렌더링할 때 쓰는 축약형'],
    ['LineChart.children', 'Line | Band | Points | ReferenceLine', '', ''],
    ['LineChart.Line', '{ name; values: (number | null)[]; color?; axis?; dashed?; area?; endPoint? }', '', 'null은 끊김'],
    ['LineChart.Band', '{ name; lower; upper; color?; axis? }', '', '범위 띠'],
    ['LineChart.Points', '{ name; values; color?; axis? }', '', '실측 점'],
    ['ReferenceLine', '{ y; label?; axis?; color?; dashed? }', '', 'LineChart.ReferenceLine, BarChart.ReferenceLine'],
    ['yFormat / y2Format', '(v: number) => string', 'toLocaleString', '왼쪽 / 오른쪽 축과 툴팁'],
    ['yDomain / y2Domain', "[number | 'auto', number | 'auto']", 'auto', ''],
    ['yTicks', 'number', '4', '눈금 수(대략)'],
    ['includeZero', 'boolean', 'false', 'LineChart'],
    ['legend', 'boolean', '계열 2개 이상', ''],
    ['tooltip', 'boolean', 'true', ''],
    ['grid / yAxis', 'boolean', 'true', 'LineChart'],
    ['height', 'number', '200 / 160', ''],
    ['BarChart.values', 'number[]', '', '한 계열'],
    ['BarChart.series', '{ name; values; color? }[]', '', '부호별 쌓기'],
    ['BarChart.color', 'string', '--color-data-1', '한 계열 색'],
    ['BarChart.selected / defaultSelected', 'number | null', '', '선택한 막대'],
    ['BarChart.onSelect', '(index: number | null) => void', '', '다시 누르면 null'],
    ['BarChart.highlight', 'number', '', '강조만(누르기 없음)'],
    ['BarChart.yAxis', 'boolean', 'false', ''],
    ['aria-label', 'string', '', '차트 이름'],
  ],
  keyboard: [
    ['ArrowLeft / ArrowRight', '지점을 옮기며 툴팁을 보입니다.'],
    ['Home / End', '처음 / 끝'],
    ['Enter / Space', 'BarChart에서 막대 선택'],
    ['Escape', '툴팁 닫기'],
  ],
  accessibility: ['svg는 role="img"와 aria-label을 받고, 툴팁은 aria-live로 값을 읽습니다.'],
  tokens: ['--color-data-1 … --color-data-8', '--color-data-muted', '--color-border', '--color-text-tertiary', '--color-surface-overlay', '--shadow-md'],
};

export default doc;
