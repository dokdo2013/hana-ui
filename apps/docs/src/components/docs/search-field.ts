import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 60,
  slug: 'search-field',
  name: 'Search Field',
  category: 'Forms',
  description: '목록을 필터링하거나 검색어를 받습니다. Enter로 찾고, 값이 있으면 지우기 버튼이 생깁니다.',
  preview: `<div style={{ width: '100%', maxWidth: 360 }}>
  <SearchField placeholder="대화 검색" />
</div>`,
  usage: `import { SearchField } from '@dokdo2013/hana-ui-react';

<SearchField value={q} onValueChange={setQ} onSubmit={search} onClear={reset} />`,
  examples: [
    {
      title: 'Sizes and Shape',
      code: `<div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 12 }}>
  <SearchField size="lg" placeholder="KB 검색" />
  <SearchField size="md" placeholder="대화 검색" />
  <SearchField size="sm" placeholder="필터" />
  <SearchField size="md" pill={false} placeholder="둥근 사각형" />
</div>`,
    },
    {
      title: 'Submit and Clear',
      description: 'Enter는 한글 조합 중에는 부르지 않습니다. Esc로도 비웁니다.',
      code: `function Submit() {
  const [q, setQ] = useState('');
  const [done, setDone] = useState('');
  return (
    <div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <SearchField value={q} onValueChange={setQ} onSubmit={setDone} onClear={() => setDone('')} placeholder="찾을 말" />
      <Text variant="caption" color="secondary">{done ? '찾은 말: ' + done : '찾기 전'}</Text>
    </div>
  );
}`,
    },
    {
      title: 'Trailing',
      description: '오른쪽 슬롯에 검색 중 Spinner나 단축키를 둡니다.',
      code: `<div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 12 }}>
  <SearchField defaultValue="난방" trailing={<Spinner size="sm" />} />
  <SearchField placeholder="바로 가기" trailing={<kbd style={{ font: 'inherit', fontSize: 12, color: 'var(--color-text-tertiary)' }}>⌘K</kbd>} />
</div>`,
    },
    {
      title: 'Chips',
      description: '선택한 필터를 필드 안 앞쪽에 둡니다.',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <SearchField chips={<><Tag>운영</Tag><Tag tone="violet">비공개</Tag></>} placeholder="문서 검색" />
</div>`,
    },
  ],
  anatomy: [
    ['Icon', '돋보기'],
    ['Chips', '선택 사항. 필드 안 필터 칩'],
    ['Input', 'type="search"'],
    ['Clear', '값이 있을 때'],
    ['Trailing', '선택 사항. Spinner, 단축키'],
  ],
  guidelines: [
    { kind: 'do', text: '바로 필터링하는 목록은 onValueChange만, 서버에 묻는 검색은 onSubmit을 씁니다.' },
    { kind: 'do', text: '추천 목록이 필요하면 Autocomplete를 씁니다.' },
    { kind: 'dont', text: 'placeholder에 사용법을 길게 쓰지 않습니다. 무엇을 찾는지만 씁니다.' },
  ],
  props: [
    ['size', "'sm' | 'md' | 'lg'", "'md'", ''],
    ['pill', 'boolean', 'true', 'pill 모양'],
    ['value', 'string', '', '제어형'],
    ['defaultValue', 'string', "''", ''],
    ['onValueChange', '(value: string) => void', '', ''],
    ['onSubmit', '(value: string) => void', '', 'Enter'],
    ['onClear', '() => void', '', '지우기 버튼, Esc'],
    ['chips', 'ReactNode', '', '필드 안 앞 슬롯'],
    ['trailing', 'ReactNode', '', '오른쪽 슬롯'],
    ['placeholder', 'string', "'Search'", 'aria-label이 없으면 접근성 이름'],
    ['autoFocus', 'boolean', 'false', ''],
    ['clearLabel', 'string', "'Clear'", ''],
    ['inputRef', 'Ref<HTMLInputElement>', '', ''],
    ['...props', 'InputHTMLAttributes', '', 'name, aria-label 등'],
  ],
  keyboard: [
    ['Enter', 'onSubmit'],
    ['Escape', '값을 비웁니다.'],
  ],
  accessibility: ['바깥 요소가 role="search"이고, 입력은 enterKeyHint="search"입니다.'],
  tokens: ['--color-surface-secondary', '--radius-full', '--size-control-sm/md/lg', '--color-text-tertiary'],
};

export default doc;
