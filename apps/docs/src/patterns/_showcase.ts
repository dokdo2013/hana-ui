/* Three finished screens at the top of the Introduction. Each fills a .pt-screen box (patterns.css). */
import { tr } from '../components/l10n';
import { settingsScreen } from './settings';
import { chatCode } from './ai-conversation';

const FILL = `{ width: '100%' }`;
const FILL_COLUMN = `{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }`;

const finance = tr(`function Finance() {
  const [period, setPeriod] = useState('month');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)', padding: 'var(--space-6)' }}>
      <SegmentedControl block size="sm" aria-label="«Period|기간»" value={period} onValueChange={setPeriod} items={[{ value: 'week', label: '«Week|주»' }, { value: 'month', label: '«Month|월»' }, { value: 'year', label: '«Year|년»' }]} />
      <Card>
        <Stat size="lg" label="«Spent this month|이번 달 지출»" value="«$1,284|1,284,000»" unit="«|원»" note="«12% less than last month|지난달보다 12% 적음»" />
        <BarChart aria-label="«Daily spending|일별 지출»" labels={['«M|월»', '«T|화»', '«W|수»', '«T|목»', '«F|금»', '«S|토»', '«S|일»']} values={[38, 52, 41, 96, 60, 24, 30]} highlight={3} height={96} />
      </Card>
      <Card padding="none" title="«Recent|최근»">
        <ListRow density="compact" title="«Grocery store|마트»" subtitle="«Food|식비»" trailing="«−$42.10|−42,100»" />
        <Divider inset />
        <ListRow density="compact" title="«Subway|지하철»" subtitle="«Transport|교통»" trailing="«−$1.50|−1,500»" />
        <Divider inset />
        <ListRow density="compact" title="«Salary|월급»" subtitle="«Income|수입»" trailing="«+$3,200|+3,200,000»" />
      </Card>
    </div>
  );
}`);

export const SHOWCASE = [
  { slug: 'dashboard', title: { en: 'Dashboard', ko: '대시보드' }, code: { en: (finance as { en: string }).en.replaceAll(' unit=""', ''), ko: (finance as { ko: string }).ko } },
  { slug: 'settings', title: { en: 'Settings', ko: '설정' }, code: settingsScreen(FILL) },
  { slug: 'ai-conversation', title: { en: 'AI Conversation', ko: 'AI 대화' }, code: chatCode(FILL_COLUMN, false) },
];
