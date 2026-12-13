import { tr } from '../components/l10n';
import { PHONE } from './_shared';
import type { PatternDoc } from './types';

const table = tr(`function DecisionsTable() {
  const all = [
    { id: 'd1', title: '«Reorder portal deploys|포털 배포 순서 바꾸기»', owner: '«Harness|하네스»', state: 'open', updated: '09:41' },
    { id: 'd2', title: '«Retire old runners|옛 러너 정리»', owner: '«Infra|인프라»', state: 'done', updated: '«Yesterday|어제»' },
    { id: 'd3', title: '«Heating rule for weekends|주말 난방 규칙»', owner: '«Home|집»', state: 'open', updated: '«Yesterday|어제»' },
    { id: 'd4', title: '«Move CI to home runners|CI를 집 러너로»', owner: '«Infra|인프라»', state: 'failed', updated: '«Mon|월»' },
    { id: 'd5', title: '«Close stale threads|오래된 대화 닫기»', owner: '«Harness|하네스»', state: 'done', updated: '«Sun|일»' },
  ];
  const states = { open: ['«Open|대기»', 'warning'], done: ['«Done|완료»', 'success'], failed: ['«Failed|실패»', 'danger'] };
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState(['open']);
  const [sort, setSort] = useState('new');
  const needle = q.trim().toLowerCase();
  let rows = all.filter((r) => (filter.length === 0 || filter.includes(r.state)) && r.title.toLowerCase().includes(needle));
  if (sort === 'name') rows = [...rows].sort((a, b) => a.title.localeCompare(b.title));
  const filtered = needle !== '' || filter.length > 0;
  const clear = () => { setQ(''); setFilter([]); };
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 'var(--space-4)' }}>
        <div style={{ flex: '1 1 220px', maxWidth: 360 }}>
          <SearchField size="sm" aria-label="«Search decisions|결정 검색»" placeholder="«Search|검색»" value={q} onValueChange={setQ} />
        </div>
        <ChipGroup multiple size="sm" aria-label="«State|상태»" value={filter} onValueChange={setFilter}>
          <Chip value="open">«Open|대기»</Chip>
          <Chip value="done">«Done|완료»</Chip>
          <Chip value="failed">«Failed|실패»</Chip>
        </ChipGroup>
        <div style={{ marginLeft: 'auto' }}>
          <Select size="sm" width={140} aria-label="«Sort|정렬»" value={sort} onValueChange={setSort} items={[{ value: 'new', label: '«Newest|최신순»' }, { value: 'name', label: '«Name|이름순»' }]} />
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', minHeight: 'var(--size-control-sm)' }}>
        <Text variant="callout" color="secondary">«Results|결과» {rows.length}</Text>
        {filtered && <Button size="xs" variant="ghost" onClick={clear}>«Clear|지우기»</Button>}
      </div>
      <Table
        aria-label="«Decisions|결정»"
        density="sm"
        rowKey="id"
        columns={[
          { key: 'title', label: '«Decision|결정»' },
          { key: 'owner', label: '«Owner|담당»' },
          { key: 'state', label: '«State|상태»', render: (r) => <Tag tone={states[r.state][1]} dot>{states[r.state][0]}</Tag> },
          { key: 'updated', label: '«Updated|바뀐 때»', align: 'end' },
        ]}
        rows={rows}
        empty={<EmptyState size="compact" icon={null} title="«No matches|맞는 결정 없음»" action={<Button size="sm" variant="secondary" onClick={clear}>«Clear filters|필터 지우기»</Button>} />}
      />
    </div>
  );
}`);

const mobile = tr(`function CallsSearch() {
  const all = [
    { id: 1, who: '«Mom|엄마»', note: '«Dinner on Sunday|일요일 저녁 약속»', time: '09:12', kind: 'in' },
    { id: 2, who: '«Dentist|치과»', note: '«Moved to 3 pm|오후 3시로 옮김»', time: '«Yesterday|어제»', kind: 'out' },
    { id: 3, who: '«Courier|택배»', note: '«Left at the door|문 앞에 둠»', time: '«Yesterday|어제»', kind: 'missed' },
    { id: 4, who: '«Landlord|집주인»', note: '«Boiler check|보일러 점검»', time: '«Tue|화»', kind: 'in' },
  ];
  const [q, setQ] = useState('');
  const [kind, setKind] = useState(['all']);
  const k = kind[0] ?? 'all';
  const rows = all.filter((r) => (k === 'all' || r.kind === k) && (r.who + r.note).toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div style={${PHONE}}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', padding: 'var(--space-6) var(--space-6) var(--space-3)' }}>
        <SearchField size="lg" pill aria-label="«Search calls|통화 검색»" placeholder="«Search calls|통화 검색»" value={q} onValueChange={setQ} />
        <ChipGroup layout="scroll" aria-label="«Kind|종류»" value={kind} onValueChange={(v) => setKind(v.length ? v : ['all'])}>
          <Chip value="all">«All|전체»</Chip>
          <Chip value="in">«Incoming|받은 통화»</Chip>
          <Chip value="out">«Outgoing|건 통화»</Chip>
          <Chip value="missed">«Missed|부재중»</Chip>
        </ChipGroup>
      </div>
      <div style={{ minHeight: 280 }}>
        {rows.length === 0 ? (
          <EmptyState title="«No calls found|찾은 통화 없음»" action={<Button variant="secondary" onClick={() => { setQ(''); setKind(['all']); }}>«Clear search|검색 지우기»</Button>} />
        ) : (
          rows.map((r) => <ListRow key={r.id} title={r.who} subtitle={r.note} trailing={r.time} onClick={() => {}} />)
        )}
      </div>
    </div>
  );
}`);

const doc: PatternDoc = {
  order: 30,
  slug: 'search-filter',
  title: { en: 'Search & Filter', ko: '검색과 필터' },
  description: {
    en: 'A list or table that people narrow down: a search field, a few quick filters and a sort. Results update as they type.',
    ko: '사람이 좁혀 가는 목록이나 표입니다: 검색 필드, 빠른 필터 몇 개, 정렬. 입력하는 대로 결과가 바뀝니다.',
  },
  examples: [
    {
      title: { en: 'Table', ko: '표' },
      description: { en: 'An admin table: every control is size="sm" and the Table is density="sm".', ko: '관리자 표: 모든 컨트롤은 size="sm", Table은 density="sm"입니다.' },
      code: table,
      align: 'stretch',
    },
    {
      title: { en: 'Phone List', ko: '휴대폰 목록' },
      description: { en: 'One choice at a time, chips that scroll sideways, size="lg" search.', ko: '한 번에 하나만 선택하는 칩은 옆으로 스크롤되고, 검색은 size="lg"입니다.' },
      code: mobile,
    },
  ],
  structure: [
    ['SearchField', { en: 'First, on the left. Grows, up to 360px on the web; full width on phones.', ko: '맨 앞, 왼쪽. 웹은 최대 360px까지 늘고, 휴대폰은 전체 폭.' }],
    ['ChipGroup + Chip', { en: '2 to 5 quick filters people use often.', ko: '자주 쓰는 빠른 필터 2~5개.' }],
    ['Select', { en: 'Sort, or a filter with more than 5 values. At the end of the row.', ko: '정렬, 또는 값이 5개 넘는 필터. 툴바 끝.' }],
    ['Text + Button', { en: 'Result count in callout text, a ghost Clear button while something is filtered.', ko: 'callout 텍스트로 결과 수, 필터가 적용된 동안 ghost 지우기 버튼.' }],
    ['Table or ListRow', { en: 'The results. Table on wide screens, ListRow on phones.', ko: '결과. 넓은 화면은 Table, 휴대폰은 ListRow.' }],
    ['EmptyState', { en: 'In place of the results when nothing matches, with a Clear action.', ko: '맞는 것이 없으면 결과 위치에, 지우기 동작과 함께.' }],
  ],
  specs: [
    [{ en: 'Toolbar', ko: '툴바' }, { en: 'One row, wraps when narrow. Gap `--space-4` (8px). Order: search, filters, sort at the end (`margin-left: auto`).', ko: '한 줄, 좁으면 줄바꿈. 간격 `--space-4`(8px). 순서: 검색, 필터, 끝에 정렬(`margin-left: auto`).' }],
    [{ en: 'Toolbar to results', ko: '툴바와 결과 사이' }, { en: '`--space-5` (12px).', ko: '`--space-5`(12px).' }],
    [{ en: 'When results update', ko: '결과 갱신 시점' }, { en: 'On every keystroke for local data; debounce 200 to 300ms for server queries. Enter is never required. Keep the previous results visible while new ones load.', ko: '로컬 데이터는 입력마다, 서버 조회는 200~300ms 디바운스. Enter를 요구하지 않습니다. 새 결과를 불러오는 동안 이전 결과를 그대로 둡니다.' }],
    [{ en: 'Filters', ko: '필터' }, { en: 'Chips show their own state: selected means applied. Multiple choice with ChipGroup multiple; single choice keeps one chip selected ("All").', ko: '칩이 자기 상태를 보여 줍니다: 선택됨이 곧 적용됨. 여러 개 선택은 ChipGroup multiple, 하나만 선택하는 필터는 칩 하나가 늘 선택됨("전체").' }],
    [{ en: 'No results', ko: '결과 없음' }, { en: 'EmptyState in the results area (Table empty slot, compact on dense screens) with one action that clears search and filters.', ko: '결과 영역(Table empty 슬롯, 밀도 높은 화면은 compact)에 EmptyState, 검색과 필터를 지우는 동작 하나.' }],
    [{ en: 'Control size', ko: '컨트롤 크기' }, { en: 'Admin tables and developer tools: sm (32px) with Table density="sm". Regular web: md (40px). Phone: lg (52px) search, md chips.', ko: '관리자 표와 개발 도구: sm(32px)과 Table density="sm". 일반 웹: md(40px). 휴대폰: 검색 lg(52px), 칩 md.' }],
    [{ en: 'Phone', ko: '휴대폰' }, { en: 'Search on top, chips below in one row that scrolls sideways (layout="scroll"), gap `--space-4`. More than one row of filters goes into a BottomSheet.', ko: '위에 검색, 아래에 옆으로 스크롤되는 칩 한 줄(layout="scroll"), 간격 `--space-4`. 필터가 한 줄을 넘으면 BottomSheet로.' }],
  ],
  density: true,
  guidelines: [
    { kind: 'do', text: { en: 'Keep search, filters and sort in the URL so a reload or a shared link shows the same results.', ko: '검색, 필터, 정렬을 URL에 두어 새로 고침이나 공유한 링크에서 같은 결과가 보이게 합니다.' } },
    { kind: 'do', text: { en: 'Name the empty result by what is missing ("No matches") and offer Clear.', ko: '빈 결과는 없는 것으로 이름 짓고("맞는 결정 없음") 지우기를 제공합니다.' } },
    { kind: 'dont', text: { en: 'Add a Search button next to the field, or wait for Enter to filter.', ko: '필드 옆에 검색 버튼을 두거나 Enter를 기다려 필터링하지 않습니다.' } },
    { kind: 'dont', text: { en: 'Mix control sizes in one toolbar (an md Select next to an sm SearchField).', ko: '한 툴바에 크기를 섞지 않습니다(sm SearchField 옆 md Select).' } },
  ],
  components: ['search-field', 'chip', 'select', 'table', 'text', 'list-row', 'empty-state', 'tag'],
};

export default doc;
