import { tr } from '../components/l10n';
import { PHONE } from './_shared';
import type { PatternDoc } from './types';

/** Phone settings screen. frame: the outer style (PHONE on the pattern page, the showcase fills its screen). */
export const settingsScreen = (frame: string) =>
  tr(`function SettingsScreen() {
  const [push, setPush] = useState(true);
  const [lock, setLock] = useState(true);
  const [skip, setSkip] = useState(true);
  return (
    <div style={${frame}}>
      <PageHeader title="«Settings|설정»" />
      <div style={{ padding: '0 var(--space-6) var(--space-9)' }}>
        <SectionTitle as="h2">«Notifications|알림»</SectionTitle>
        <Card padding="none">
          <ListRow title="«Push notifications|푸시 알림»" trailing={<Switch aria-label="«Push notifications|푸시 알림»" checked={push} onCheckedChange={setPush} />} />
          <Divider inset />
          <ListRow title="«Quiet hours|방해 금지 시간»" trailing="23:00" chevron onClick={() => {}} />
        </Card>
        <SectionTitle as="h2">«Security|보안»</SectionTitle>
        <Card padding="none">
          <ListRow title="«App lock|앱 잠금»" trailing={<Switch aria-label="«App lock|앱 잠금»" checked={lock} onCheckedChange={setLock} />} />
          <Divider inset />
          <ListRow
            title="«Skip at home and work|집과 회사에서는 잠그지 않기»"
            dim={!lock}
            trailing={<Switch aria-label="«Skip at home and work|집과 회사에서는 잠그지 않기»" checked={skip} onCheckedChange={setSkip} disabled={!lock} />}
          />
        </Card>
        <SectionTitle as="h2">«General|일반»</SectionTitle>
        <Card padding="none">
          <ListRow title="«Appearance|화면 모드»" trailing="«System|시스템»" chevron onClick={() => {}} />
          <Divider inset />
          <ListRow title="«Language|언어»" trailing="«English|한국어»" chevron onClick={() => {}} />
        </Card>
      </div>
    </div>
  );
}`);

const form = tr(`function HeatingSettings() {
  const start = { name: '«Weekday mornings|평일 아침»', low: 21, high: 24, wake: '06:30' };
  const [saved, setSaved] = useState(start);
  const [v, setV] = useState(start);
  const dirty = JSON.stringify(v) !== JSON.stringify(saved);
  const set = (key) => (value) => setV({ ...v, [key]: value });
  return (
    <div style={{ width: '100%', maxWidth: 560, height: 440, margin: '0 auto', display: 'flex', flexDirection: 'column', background: 'var(--color-background)', border: 'var(--border-width-thin) solid var(--color-border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 var(--space-6) var(--space-8)' }}>
        <SectionTitle as="h2">«Schedule|일정»</SectionTitle>
        <Card>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-7)' }}>
            <TextField size="md" label="«Name|이름»" value={v.name} onValueChange={set('name')} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)' }}>
              <NumberField size="md" label="«Low|최저»" unit="°C" min={16} max={28} value={v.low} onValueChange={set('low')} />
              <NumberField size="md" label="«High|최고»" unit="°C" min={16} max={28} value={v.high} onValueChange={set('high')} />
            </div>
            <TextField size="md" type="time" label="«Wake up|기상»" value={v.wake} onValueChange={set('wake')} />
          </div>
        </Card>
        <SectionTitle as="h2">«Away|외출»</SectionTitle>
        <Card>
          <Select size="md" label="«Turn off after leaving|나간 뒤 끄기»" defaultValue="10" items={[{ value: '5', label: '«5 min|5분»' }, { value: '10', label: '«10 min|10분»' }, { value: '30', label: '«30 min|30분»' }]} />
        </Card>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)', padding: 'var(--space-5) var(--space-6)', borderTop: 'var(--border-width-thin) solid var(--color-border)', background: 'var(--color-surface)' }}>
        <Button variant="secondary" disabled={!dirty} onClick={() => setV(saved)}>«Cancel|취소»</Button>
        <Button disabled={!dirty} onClick={() => { setSaved(v); toast.success('«Saved|저장함»'); }}>«Save|저장»</Button>
      </div>
    </div>
  );
}`);

const doc: PatternDoc = {
  order: 10,
  slug: 'settings',
  title: { en: 'Settings', ko: '설정' },
  description: {
    en: 'A screen where people change preferences for the app or a feature. Most settings take effect the moment they change; use a form with a Save button only when several values must be checked together.',
    ko: '앱이나 기능의 선호를 바꾸는 화면입니다. 대부분의 설정은 바꾸는 순간 적용합니다. 여러 값을 함께 확인해야 할 때만 저장 버튼이 있는 폼을 씁니다.',
  },
  examples: [
    {
      title: { en: 'Instant Settings', ko: '즉시 적용' },
      description: {
        en: 'Phone. Each group is a SectionTitle over one Card of ListRows. Switches apply at once; rows with a value open the next screen.',
        ko: '휴대폰. 그룹마다 SectionTitle 하나와 ListRow를 담은 Card 하나입니다. Switch는 즉시 적용하고, 값이 있는 행은 다음 화면을 엽니다.',
      },
      code: settingsScreen(PHONE),
    },
    {
      title: { en: 'Form Settings', ko: '폼 설정' },
      description: {
        en: 'Web. Values that only make sense together (a range, a schedule) are saved at once from a bar fixed to the bottom.',
        ko: '웹. 함께여야 뜻이 있는 값(범위, 일정)은 맨 아래에 고정한 저장 바에서 한 번에 저장합니다.',
      },
      code: form,
    },
  ],
  structure: [
    ['PageHeader', { en: 'Screen content title. Keeps title and page actions inline on the same row instead of stacking an iOS-style action row above the title.', ko: '화면 본문 제목. iOS식 상단 버튼 줄을 쌓지 않고 제목과 페이지 액션을 같은 가로 행에 둡니다.' }],
    ['SectionTitle', { en: 'One per group, as="h2". Directly above its Card.', ko: '그룹마다 하나, as="h2". 자기 Card 바로 위.' }],
    ['Card padding="none"', { en: 'One per group. Holds the rows edge to edge.', ko: '그룹마다 하나. 행을 가장자리까지 담습니다.' }],
    ['ListRow + Divider inset', { en: 'One setting per row. Switch, value text or chevron in trailing.', ko: '행마다 설정 하나. trailing에 Switch, 값 텍스트, chevron.' }],
    ['Field, TextField, NumberField, Select', { en: 'Form settings only, inside a padded Card.', ko: '폼 설정에서만, 여백 있는 Card 안에.' }],
    ['Button (bottom bar)', { en: 'Form settings only: Cancel then Save, fixed to the bottom.', ko: '폼 설정에서만: 취소, 저장 순서로 맨 아래에 고정.' }],
  ],
  specs: [
    [{ en: 'Content width', ko: '본문 폭' }, { en: 'Phone: full width with `--space-6` (16px) side padding. Web: one column, `--container-narrow` (720px) at most.', ko: '휴대폰: 양옆 `--space-6`(16px) 여백의 전체 폭. 웹: 한 열, 최대 `--container-narrow`(720px).' }],
    [{ en: 'Group spacing', ko: '그룹 간격' }, { en: 'No extra margin. SectionTitle carries the rhythm: 16px above, 6px below, text starting 16px in, on the same line as ListRow text.', ko: '따로 여백을 주지 않습니다. SectionTitle이 간격을 가집니다: 위 16px, 아래 6px, 텍스트 시작 16px로 ListRow 텍스트와 같은 선.' }],
    [{ en: 'Rows', ko: '행' }, { en: 'ListRow default height 56px. Divider inset between rows (starts at the text, 16px). No divider above the first or below the last row.', ko: 'ListRow 기본 높이 56px. 행 사이 Divider inset(텍스트 시작 16px부터). 첫 행 위와 마지막 행 아래에는 구분선이 없습니다.' }],
    [{ en: 'Trailing', ko: '뒤쪽 슬롯' }, { en: 'One item: Switch (applies at once, aria-label = row title), value text + chevron (opens a screen or picker), or nothing.', ko: '하나만: Switch(즉시 적용, aria-label = 행 제목), 값 텍스트 + chevron(화면이나 선택지를 엶), 또는 없음.' }],
    [{ en: 'Rows per group', ko: '그룹당 행 수' }, { en: '2 to 6. Split longer groups or move them to a sub screen.', ko: '2~6개. 더 길면 나누거나 하위 화면으로 옮깁니다.' }],
    [{ en: 'Form fields', ko: '폼 필드' }, { en: 'Inside a Card with default padding (20px). `--space-7` (20px) between fields, `--space-6` (16px) between fields on one row.', ko: '기본 여백(20px) Card 안. 필드 사이 `--space-7`(20px), 한 행에 놓인 필드 사이 `--space-6`(16px).' }],
    [{ en: 'Save bar', ko: '저장 바' }, { en: 'Fixed to the bottom of the screen, `--space-5` `--space-6` padding, top border. Web: buttons at the end, Cancel (secondary) then Save (primary), size md. Phone: one Save Button block size lg.', ko: '화면 맨 아래 고정, 여백 `--space-5` `--space-6`, 위 테두리. 웹: 버튼을 끝에 취소(secondary), 저장(primary) 순서로, size md. 휴대폰: 저장 Button 하나를 block, size lg.' }],
    [{ en: 'Save state', ko: '저장 상태' }, { en: 'Save and Cancel are disabled until something changes. After saving, a Toast with one word ("Saved").', ko: '바뀐 것이 없으면 저장과 취소를 비활성화합니다. 저장한 뒤 한 단어 Toast("저장함").' }],
  ],
  density: true,
  guidelines: [
    { kind: 'do', text: { en: 'Apply a Switch the moment it changes. No Save button and no Toast for each toggle.', ko: 'Switch는 바꾸는 순간 적용합니다. 저장 버튼도, 바꿀 때마다 Toast도 두지 않습니다.' } },
    { kind: 'do', text: { en: 'Turn dependent rows dim and disabled when their parent setting is off, instead of hiding them.', ko: '상위 설정이 꺼지면 딸린 행은 숨기지 않고 dim, disabled로 둡니다.' } },
    { kind: 'do', text: { en: 'Put a destructive setting (Sign out, Delete account) alone in the last group.', ko: '위험한 동작(로그아웃, 계정 삭제)은 마지막 그룹에 따로 둡니다.' } },
    { kind: 'dont', text: { en: 'Mix instant Switches and fields that wait for Save in one Card.', ko: '즉시 적용되는 Switch와 저장을 기다리는 필드를 한 Card에 섞지 않습니다.' } },
    { kind: 'dont', text: { en: 'Write a description under every row. Leave subtitle for a current state ("On at 23:00"), not for instructions.', ko: '행마다 설명을 달지 않습니다. subtitle은 안내 문장이 아니라 지금 상태("23:00에 켬")에만 씁니다.' } },
    { kind: 'dont', text: { en: 'Put an icon box in front of every row or a Card inside a Card.', ko: '행마다 아이콘 박스를 두거나 Card 안에 Card를 넣지 않습니다.' } },
  ],
  components: ['page-header', 'section-title', 'card', 'list-row', 'divider', 'switch', 'text-field', 'number-field', 'select', 'button', 'toast'],
};

export default doc;
