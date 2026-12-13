import { tr } from '../components/l10n';
import { PHONE } from './_shared';
import type { PatternDoc } from './types';

/** The same screen code at two widths: the grid wraps by itself. */
const body = `const [period, setPeriod] = useState('month');
  const days = ['«Mon|월»', '«Tue|화»', '«Wed|수»', '«Thu|목»', '«Fri|금»', '«Sat|토»', '«Sun|일»'];
  const recent = [
    { id: 1, title: '«Grocery store|마트»', meta: '«Food|식비»', amount: '«−$42.10|−42,100»' },
    { id: 2, title: '«Subway|지하철»', meta: '«Transport|교통»', amount: '«−$1.50|−1,500»' },
    { id: 3, title: '«Salary|월급»', meta: '«Income|수입»', amount: '«+$3,200|+3,200,000»' },
    { id: 4, title: '«Coffee|카페»', meta: '«Food|식비»', amount: '«−$4.80|−4,800»' },
  ];`;

/** English amounts carry the currency sign, so the empty unit is dropped. */
const screen = (wrapper: string) => {
  const c = code(wrapper) as { en: string; ko: string };
  return { en: c.en.replaceAll(' unit=""', ''), ko: c.ko };
};

const code = (wrapper: string) =>
  tr(`function FinanceDashboard() {
  ${body}
  return (
    <div style={${wrapper}}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-5)' }}>
        <Heading level={2} variant="title-2">«Finance|가계부»</Heading>
        <SegmentedControl size="sm" aria-label="«Period|기간»" value={period} onValueChange={setPeriod} items={[{ value: 'week', label: '«Week|주»' }, { value: 'month', label: '«Month|월»' }, { value: 'year', label: '«Year|년»' }]} />
      </div>
      <Card>
        <StatGroup columns="auto" divided>
          <Stat label="«Spent|지출»" value="«$1,284|1,284,000»" unit="«|원»" note="«12% less than last month|지난달보다 12% 적음»" />
          <Stat label="«Income|수입»" value="«$3,200|3,200,000»" unit="«|원»" />
          <Stat label="«Left|남음»" value="«$1,916|1,916,000»" unit="«|원»" tone="success" />
        </StatGroup>
      </Card>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: 'var(--space-6)', alignItems: 'start' }}>
        <Card title="«Daily spending|일별 지출»">
          <BarChart aria-label="«Daily spending|일별 지출»" labels={days} values={[38, 52, 41, 96, 60, 24, 30]} highlight={3} height={160} />
        </Card>
        <Card padding="none" title="«Recent|최근»" action={<Button size="sm" variant="ghost">«See all|모두 보기»</Button>}>
          {recent.map((r, i) => (
            <React.Fragment key={r.id}>
              {i > 0 && <Divider inset />}
              <ListRow title={r.title} subtitle={r.meta} trailing={r.amount} density="compact" onClick={() => {}} />
            </React.Fragment>
          ))}
        </Card>
      </div>
    </div>
  );
}`);

const WIDE = `{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }`;
const NARROW = PHONE.replace(/\}$/, `, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', padding: 'var(--space-6)' }`);

export const dashboardWide = screen(WIDE);
export const dashboardNarrow = screen(NARROW);

const doc: PatternDoc = {
  order: 20,
  slug: 'dashboard',
  title: { en: 'Dashboard', ko: '대시보드' },
  description: {
    en: 'A screen that answers "how am I doing" at a glance: a few key numbers, one chart and the latest items. Personal finance, health and usage screens use it.',
    ko: '"지금 어떤가"에 한눈에 답하는 화면입니다: 핵심 숫자 몇 개, 차트 하나, 최근 항목. 가계부, 건강, 사용량 화면이 씁니다.',
  },
  examples: [
    {
      title: { en: 'Wide', ko: '넓은 화면' },
      description: { en: 'The chart and the list sit side by side when there is room for two 300px columns.', ko: '300px 열 두 개가 들어갈 폭이면 차트와 목록이 나란히 놓입니다.' },
      code: dashboardWide,
      align: 'stretch',
    },
    {
      title: { en: 'Narrow', ko: '좁은 화면' },
      description: { en: 'The same code on a phone: everything stacks in one column, in the same order.', ko: '같은 코드를 휴대폰에서: 같은 순서로 한 열에 쌓입니다.' },
      code: dashboardNarrow,
    },
  ],
  structure: [
    ['Heading + SegmentedControl', { en: 'Screen title on the left, the period (Week, Month, Year) on the right. The period changes every number on the screen.', ko: '왼쪽 화면 제목, 오른쪽 기간(주, 월, 년). 기간은 화면의 모든 숫자를 바꿉니다.' }],
    ['Card > StatGroup > Stat', { en: '2 to 4 key numbers in one Card, divided.', ko: '핵심 숫자 2~4개를 Card 하나에, divided로.' }],
    ['Card title + BarChart or LineChart', { en: 'One main chart. The Card title names what is measured.', ko: '주 차트 하나. Card title이 무엇을 재는지 말합니다.' }],
    ['Card padding="none" + ListRow', { en: 'Latest items, 3 to 5 rows, amount in trailing. "See all" in the Card action.', ko: '최근 항목 3~5행, 금액은 trailing. "모두 보기"는 Card action.' }],
  ],
  specs: [
    [{ en: 'Order', ko: '순서' }, { en: 'Title and period, numbers, chart, list. Keep the order at every width.', ko: '제목과 기간, 숫자, 차트, 목록. 어느 폭에서나 순서를 지킵니다.' }],
    [{ en: 'Grid', ko: '그리드' }, { en: "`repeat(auto-fit, minmax(min(100%, 300px), 1fr))`, gap `--space-6` (16px), `align-items: start`. Two columns from about 616px, one below.", ko: "`repeat(auto-fit, minmax(min(100%, 300px), 1fr))`, 간격 `--space-6`(16px), `align-items: start`. 약 616px부터 두 열, 그보다 좁으면 한 열." }],
    [{ en: 'Vertical rhythm', ko: '세로 간격' }, { en: '`--space-6` (16px) between the header row and each Card. Phone: `--space-6` screen padding.', ko: '헤더 행과 각 Card 사이 `--space-6`(16px). 휴대폰: 화면 여백 `--space-6`.' }],
    [{ en: 'Numbers', ko: '숫자' }, { en: 'StatGroup columns="auto" (each at least 140px) with divided. Stat size md; lg only when the screen has a single number. Units in unit, comparisons in note.', ko: 'StatGroup columns="auto"(열마다 최소 140px), divided. Stat size md, 화면에 숫자가 하나뿐일 때만 lg. 단위는 unit, 비교는 note.' }],
    [{ en: 'Chart', ko: '차트' }, { en: 'Height 160px (120px when it shares a row with three or more Cards). Highlight the current day or bar. aria-label equal to the Card title.', ko: '높이 160px(Card 셋 이상과 한 행에 있으면 120px). 오늘이나 현재 막대를 강조합니다. aria-label은 Card 제목과 같게.' }],
    [{ en: 'List', ko: '목록' }, { en: 'ListRow density="compact" (44px), Divider inset between rows, amounts right-aligned in trailing (tabular numbers).', ko: 'ListRow density="compact"(44px), 행 사이 Divider inset, 금액은 trailing에 오른쪽 정렬(고정폭 숫자).' }],
    [{ en: 'Control size', ko: '컨트롤 크기' }, { en: 'Period SegmentedControl and Card actions size="sm". Admin dashboards keep sm for every control.', ko: '기간 SegmentedControl과 Card action은 size="sm". 관리자 대시보드는 모든 컨트롤을 sm으로.' }],
  ],
  density: true,
  guidelines: [
    { kind: 'do', text: { en: 'Lead with the number people came for. Everything else supports it.', ko: '사람들이 보러 온 숫자를 맨 앞에 둡니다. 나머지는 그 숫자를 돕습니다.' } },
    { kind: 'do', text: { en: 'Use tone on a Stat only when the value itself is good or bad (left over, overspent).', ko: 'Stat의 tone은 값 자체가 좋거나 나쁠 때(남음, 초과)만 씁니다.' } },
    { kind: 'dont', text: { en: 'Put an icon box next to every Stat or give each Card its own background color.', ko: 'Stat마다 아이콘 박스를 두거나 Card마다 다른 배경색을 주지 않습니다.' } },
    { kind: 'dont', text: { en: 'Show more than 4 Stats in a row or more than one chart per Card.', ko: '한 행에 Stat을 4개 넘게, Card 하나에 차트를 둘 이상 두지 않습니다.' } },
  ],
  components: ['stat', 'card', 'chart', 'segmented-control', 'list-row', 'divider', 'text'],
};

export default doc;
