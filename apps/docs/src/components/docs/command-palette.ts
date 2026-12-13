import type { ComponentDoc } from '../types';

const GROUPS = `const groups = [
    {
      id: 'go',
      label: '내비게이션',
      items: [
        { id: 'home', label: '홈', leading: <House />, href: '#/' },
        { id: 'dialog', label: 'Dialog', leading: <File />, href: '#/components/dialog' },
        { id: 'menu', label: 'Menu', leading: <File />, href: '#/components/menu' },
      ],
    },
    {
      id: 'do',
      label: '동작',
      items: [
        { id: 'new', label: '새 대화', leading: <Plus />, trailing: '⌘N', onSelect: () => toast('새 대화') },
        { id: 'theme', label: '테마 바꾸기', leading: <Moon />, keywords: ['dark', '다크'], onSelect: () => toast('테마') },
        { id: 'settings', label: '설정', leading: <Gear />, onSelect: () => toast('설정') },
      ],
    },
  ];`;

const doc: ComponentDoc = {
  order: 430,
  slug: 'command-palette',
  name: 'Command Palette',
  category: 'Overlays',
  description: '⌘K로 여는 위쪽 검색 패널입니다. 그룹별 결과를 ↑↓로 옮기고 Enter로 선택합니다.',
  primitive: 'Autocomplete',
  preview: `function Demo() {
  const palette = useCommandPalette();
  ${GROUPS}
  return (
    <>
      <Button variant="secondary" icon={<MagnifyingGlass />} onClick={palette.toggle}>검색 ⌘K</Button>
      <CommandPalette open={palette.open} onOpenChange={palette.onOpenChange} groups={groups} />
    </>
  );
}`,
  usage: `import { CommandPalette, useCommandPalette } from '@dokdo2013/hana-ui-react';

const palette = useCommandPalette(); // ⌘K·Ctrl+K
<CommandPalette open={palette.open} onOpenChange={palette.onOpenChange} groups={groups} />`,
  examples: [
    {
      title: 'Async, Error And Retry',
      description: 'filter={false}면 받은 결과를 그대로 보입니다. loading이면 입력 필드에 Spinner, error면 오류 한 줄과 다시 시도 버튼이 나옵니다. 이 예시는 "오류"를 치면 실패합니다.',
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [state, setState] = useState({ loading: false, error: null, items: [] });
  const run = (q) => {
    setState((s) => ({ ...s, loading: true, error: null }));
    setTimeout(() => {
      if (q.includes('오류')) setState({ loading: false, error: '불러오지 못함', items: [] });
      else setState({ loading: false, error: null, items: q ? [1, 2, 3].map((i) => ({ id: q + i, label: q + ' 결과 ' + i, leading: <ChatCircle /> })) : [] });
    }, 600);
  };
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>대화 찾기</Button>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        query={query}
        onQueryChange={(q) => { setQuery(q); run(q); }}
        filter={false}
        loading={state.loading}
        error={state.error}
        onRetry={() => run(query)}
        placeholder="대화 찾기"
        groups={[{ id: 'chats', label: '대화', items: state.items }]}
      />
    </>
  );
}`,
    },
    {
      title: 'More',
      description: "그룹의 more는 끝에 'Show more' 행을 둡니다. 선택해도 닫히지 않습니다.",
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  const [count, setCount] = useState(3);
  const all = Array.from({ length: 12 }, (_, i) => ({ id: 'kb' + i, label: 'KB 문서 ' + (i + 1), leading: <File /> }));
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>KB</Button>
      <CommandPalette
        open={open}
        onOpenChange={setOpen}
        groups={[{ id: 'kb', label: 'KB', items: all.slice(0, count), more: count < all.length ? { onSelect: () => setCount((c) => c + 3) } : undefined }]}
      />
    </>
  );
}`,
    },
    {
      title: 'Custom Footer',
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="ghost" onClick={() => setOpen(true)}>열기</Button>
      <CommandPalette open={open} onOpenChange={setOpen} footer={<Text color="tertiary">v0.2</Text>}
        groups={[{ id: 'a', items: [{ id: '1', label: '홈', leading: <House /> }] }]} />
    </>
  );
}`,
    },
  ],
  anatomy: [
    ['Dialog', '위쪽에 붙는 패널(백드롭 포함)'],
    ['Input', '검색어. 앞에 돋보기, 로딩 중이면 Spinner'],
    ['Group', '그룹 레이블과 항목'],
    ['Item', 'leading, label(맞는 부분 강조), trailing. href면 링크'],
    ['More', "그룹 끝 'Show more'"],
    ['Footer', '키 표시(↑ ↓ ↵ esc)'],
  ],
  props: [
    ['groups', 'CommandGroup[]', '', '{ id, label?, items, more? }'],
    ['CommandItem', '{ id, label, leading?, trailing?, keywords?, href?, onSelect?, disabled? }', '', ''],
    ['open / defaultOpen / onOpenChange', '', '', ''],
    ['query / defaultQuery / onQueryChange', 'string', "''", ''],
    ['filter', 'boolean', 'true', 'false면 groups를 그대로(서버가 필터링한 결과)'],
    ['loading', 'boolean', 'false', ''],
    ['error', 'ReactNode', '', '있으면 오류 한 줄'],
    ['onRetry', '() => void', '', '다시 시도 버튼'],
    ['placeholder', 'string', "'Search'", ''],
    ['emptyLabel', 'ReactNode', "'No results'", ''],
    ['footer', 'ReactNode', '키 표시', ''],
    ['onSelect', '(item) => void', '', '선택하면 닫힘'],
    ['useCommandPalette({ key, enabled })', '', "key 'k'", '{ open, onOpenChange, setOpen, toggle }'],
  ],
  keyboard: [
    ['⌘K / Ctrl+K', '열고 닫습니다(useCommandPalette).'],
    ['ArrowDown / ArrowUp', '결과 사이를 옮깁니다.'],
    ['Enter', '선택합니다. 링크 항목이면 이동합니다.'],
    ['Escape', '닫습니다.'],
  ],
  accessibility: ['입력 필드는 combobox, 결과는 listbox입니다. 강조한 결과는 aria-activedescendant로 알립니다.', '키 표시 줄은 입력 필드의 aria-describedby입니다.'],
  guidelines: [
    { kind: 'do', text: '그룹 레이블은 한 단어로: 내비게이션, 대화, KB.' },
    { kind: 'do', text: '시작선은 둘입니다: 입력 돋보기·그룹 레이블·항목 아이콘이 패널 안쪽 16px 한 선, 입력 텍스트와 항목 레이블이 아이콘 열 뒤 한 선. 강조 배경만 바깥으로 넓습니다.' },
    { kind: 'dont', text: '푸터에 설명 문장을 쓰지 않습니다. 키만 둡니다.' },
  ],
  tokens: ['--color-surface-overlay', '--color-border-overlay', '--color-state-hover', '--color-accent', '--radius-xl', '--shadow-lg', '--z-index-modal'],
};

export default doc;
