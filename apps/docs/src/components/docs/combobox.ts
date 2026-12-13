import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 75,
  slug: 'combobox',
  name: 'Combobox',
  category: 'Forms',
  description: '입력해서 목록을 필터링하고 선택합니다. 하나 또는 여러 개를 선택하는 Combobox와, 자유 입력에 추천을 붙이는 Autocomplete가 있습니다.',
  primitive: 'Combobox',
  preview: `<div style={{ width: '100%', maxWidth: 320 }}>
  <Combobox label="담당" placeholder="이름" items={[
    { value: 'hana', label: '하나' },
    { value: 'hermes', label: 'Hermes' },
    { value: 'agy', label: 'Antigravity' },
  ]} />
</div>`,
  usage: `import { Combobox, Autocomplete } from '@dokdo2013/hana-ui-react';

<Combobox label="저장소" items={repos} value={repo} onValueChange={setRepo} />
<Combobox multiple label="태그" items={tags} value={picked} onValueChange={setPicked} />
<Autocomplete placeholder="KB 검색" items={recent} onSubmit={search} />`,
  examples: [
    {
      title: 'Multiple',
      description: '선택한 값은 필드 안의 칩이 됩니다. Backspace로 마지막 칩을 제거합니다.',
      code: `function Multiple() {
  const [v, setV] = useState(['ops']);
  return (
    <div style={{ width: '100%', maxWidth: 360 }}>
      <Combobox multiple label="분류" value={v} onValueChange={setV} placeholder="분류 추가" items={[
        { value: 'ops', label: '운영' },
        { value: 'work', label: '작업' },
        { value: 'life', label: '생활' },
        { value: 'finance', label: '재무' },
      ]} />
    </div>
  );
}`,
    },
    {
      title: 'Groups and Highlight',
      description: '맞는 부분을 강조하고, 항목에 설명과 오른쪽 슬롯을 둡니다.',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Combobox aria-label="모델" placeholder="모델 찾기" items={[
    { label: 'Anthropic', items: [
      { value: 'opus', label: 'Claude Opus 5.5', description: '구독', trailing: '기본' },
      { value: 'sonnet', label: 'Claude Sonnet 5.5', description: '구독' },
    ] },
    { label: 'Google', items: [
      { value: 'neon', label: 'Gemini 4 Neon', description: '종량' },
    ] },
  ]} />
</div>`,
    },
    {
      title: 'Async',
      description: '서버가 필터링한 결과를 items로 넘길 때는 filter={null}과 loading을 씁니다.',
      code: `function Async() {
  const all = ['web-app', 'android-app', 'hana-ui', 'api-server', 'docs-site', 'data-pipeline'];
  const [q, setQ] = useState('');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!q) { setItems([]); return; }
    setLoading(true);
    const t = setTimeout(() => {
      setItems(all.filter((r) => r.includes(q.toLowerCase())).map((r) => ({ value: r, label: r })));
      setLoading(false);
    }, 600);
    return () => clearTimeout(t);
  }, [q]);
  return (
    <div style={{ width: '100%', maxWidth: 360 }}>
      <Combobox label="저장소" placeholder="이름 입력" items={items} filter={null} inputValue={q} onInputValueChange={setQ} loading={loading} emptyText="맞는 저장소 없음" />
    </div>
  );
}`,
    },
    {
      title: 'Autocomplete',
      description: '어떤 텍스트든 입력할 수 있고, 추천은 보조 역할만 합니다. Enter를 누르거나 추천을 선택하면 onSubmit을 호출합니다.',
      code: `function Search() {
  const [last, setLast] = useState('');
  return (
    <div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Autocomplete pill size="md" placeholder="KB 검색" onSubmit={(v) => setLast(v)} items={[
        { label: '최근 검색', items: [{ value: 'r1', label: '난방 자동 조정' }, { value: 'r2', label: '러너 배치' }] },
        { label: '문서', items: [{ value: 'd1', label: '하네스 배포 순서' }, { value: 'd2', label: '난방 설정 기록' }] },
      ]} />
      <Text variant="caption" color="secondary">{last ? '찾음: ' + last : '찾기 전'}</Text>
    </div>
  );
}`,
    },
  ],
  anatomy: [
    ['Input group', '입력, 칩, Spinner, 지우기, 열기 버튼'],
    ['Chip', '다중 선택일 때 선택한 값'],
    ['Popup', '목록'],
    ['Status', '검색 중 상태(loadingText)'],
    ['Empty', '결과 없음 상태(emptyText)'],
    ['Group label', '그룹 레이블'],
    ['Item', '체크, 레이블(맞는 부분 강조), 설명, 오른쪽 슬롯'],
  ],
  guidelines: [
    { kind: 'do', text: '목록 밖 값을 받으면 안 되면 Combobox, 어떤 텍스트든 받으면 Autocomplete를 씁니다.' },
    { kind: 'do', text: '항목이 열 개 안쪽이고 찾을 일이 없으면 Select를 씁니다.' },
    { kind: 'dont', text: '빈 문구에 사용법을 쓰지 않습니다. "No results"처럼 상태만 씁니다.' },
  ],
  props: [
    ['items', 'ComboboxOption[] | { label; items }[]', '', 'ComboboxOption = { value; label: string; description?; leading?; trailing?; disabled? }'],
    ['multiple', 'boolean', 'false', '여러 개 선택'],
    ['value', 'string | null | string[]', '', '제어형(다중이면 배열)'],
    ['defaultValue', 'string | null | string[]', '', ''],
    ['onValueChange', '(value) => void', '', ''],
    ['inputValue / defaultInputValue / onInputValueChange', 'string', '', '입력 텍스트 제어'],
    ['open / defaultOpen / onOpenChange', '', '', ''],
    ['filter', 'null | (option, query) => boolean', '', 'null이면 필터링하지 않음(서버 결과)'],
    ['highlight', 'boolean', 'true', '맞는 부분 강조'],
    ['loading', 'boolean', 'false', 'Spinner와 loadingText'],
    ['loadingText', 'ReactNode', "'Searching'", ''],
    ['emptyText', 'ReactNode', "'No results'", ''],
    ['placeholder', 'string', '', ''],
    ['size', "'sm' | 'md' | 'lg'", "'lg'", ''],
    ['label / description / error / required', 'ReactNode', '', 'Field와 같음'],
    ['Autocomplete.value / onValueChange', 'string', '', '입력 텍스트'],
    ['Autocomplete.onSubmit', '(value, option?) => void', '', 'Enter 또는 추천 선택'],
    ['Autocomplete.mode', "'list' | 'both'", "'list'", 'both면 첫 추천을 미리 채움'],
    ['Autocomplete.leading', 'ReactNode', '돋보기', ''],
    ['Autocomplete.pill', 'boolean', 'false', ''],
  ],
  keyboard: [
    ['ArrowDown / ArrowUp', '목록을 열고 항목을 옮깁니다.'],
    ['Enter', '항목을 선택합니다.'],
    ['Backspace', '다중 선택에서 입력이 비었으면 마지막 칩을 제거합니다.'],
    ['Escape', '닫습니다.'],
  ],
  accessibility: ['Base UI Combobox·Autocomplete가 combobox·listbox 역할과 aria-activedescendant를 붙입니다. 검색 중 텍스트는 Status로 알립니다.'],
  tokens: ['--color-surface-overlay', '--color-warning-subtle', '--color-border', '--radius-full', '--z-index-popover'],
};

export default doc;
