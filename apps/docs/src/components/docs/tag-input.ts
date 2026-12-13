import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 45,
  slug: 'tag-input',
  name: 'Tag Input',
  category: 'Forms',
  description: '단어를 하나씩 칩으로 모으는 입력 필드입니다.',
  preview: `<div style={{ width: 340 }}>
  <TagInput defaultValue={['롤', '발로란트']} placeholder="키워드" aria-label="키워드" />
</div>`,
  usage: `import { TagInput } from '@dokdo2013/hana-ui-react';

<TagInput value={keywords} onValueChange={setKeywords} placeholder="키워드" />`,
  examples: [
    {
      title: 'Controlled',
      description: 'Enter·쉼표로 넣고, 쉼표·줄바꿈이 있는 텍스트를 붙여넣으면 나눠 넣습니다. 빈 필드에서 Backspace는 마지막 칩을 지웁니다. 같은 단어는 다시 넣지 않습니다.',
      align: 'stretch',
      code: `function Example() {
  const [v, setV] = useState(['롤']);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 360, width: '100%' }}>
      <TagInput value={v} onValueChange={setV} placeholder="키워드" aria-label="키워드" />
      <Text variant="caption" color="tertiary">{v.length}개</Text>
    </div>
  );
}`,
    },
    {
      title: 'Max',
      description: 'max에 닿으면 더 받지 않습니다.',
      align: 'stretch',
      code: `<div style={{ maxWidth: 360, width: '100%' }}>
  <TagInput defaultValue={['web', 'android', 'ios']} max={3} aria-label="플랫폼" />
</div>`,
    },
    {
      title: 'Invalid',
      align: 'stretch',
      code: `function Example() {
  const [v, setV] = useState([]);
  return (
    <div style={{ maxWidth: 360, width: '100%' }}>
      <TagInput value={v} onValueChange={setV} aria-invalid={v.length === 0} placeholder="하나 이상" leading={<MagnifyingGlass />} aria-label="검색어" />
    </div>
  );
}`,
    },
    {
      title: 'Small And Disabled',
      align: 'stretch',
      code: `<div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 360, width: '100%' }}>
  <TagInput size="sm" defaultValue={['오늘']} aria-label="태그" />
  <TagInput disabled defaultValue={['잠김']} aria-label="태그" />
</div>`,
    },
  ],
  anatomy: [
    ['Field', '칩과 입력이 함께 줄바꿈되는 필드'],
    ['Chip', 'variant="input" 칩. ✕로 지웁니다.'],
    ['Input', '새 단어를 치는 곳'],
  ],
  props: [
    ['value', 'string[]', '', '칩 값(제어형)'],
    ['defaultValue', 'string[]', '[]', ''],
    ['onValueChange', '(value: string[]) => void', '', ''],
    ['inputValue', 'string', '', '치는 중인 텍스트(제어형)'],
    ['onInputValueChange', '(text: string) => void', '', ''],
    ['placeholder', 'string', '', '칩이 없을 때만 보입니다.'],
    ['max', 'number', '', '칩 최대 개수'],
    ['allowDuplicates', 'boolean', 'false', ''],
    ['validate', '(tag: string) => boolean', '', 'false면 넣지 않습니다.'],
    ['delimiters', 'string[]', "[',']", '치면 칩이 되는 문자'],
    ['size', "'sm' | 'md'", "'md'", ''],
    ['aria-invalid', 'boolean', '', '빨간 테두리'],
    ['leading', 'ReactNode', '', '필드 앞 아이콘'],
    ['name', 'string', '', '폼 제출용 hidden input을 칩마다 만듭니다.'],
    ['disabled', 'boolean', 'false', ''],
    ['ref', 'Ref<HTMLInputElement>', '', '입력 요소'],
  ],
  keyboard: [
    ['Enter', '친 텍스트를 칩으로 넣습니다(한글 조합 중에는 무시).'],
    [',', '친 텍스트를 칩으로 넣습니다.'],
    ['Backspace', '빈 필드에서 마지막 칩을 지웁니다.'],
    ['Tab', '칩의 ✕로 옮겨 가 Enter·Backspace로 지웁니다.'],
  ],
  accessibility: ['입력에 aria-label이나 연결된 label을 줍니다.', 'aria-invalid는 입력 요소에 붙습니다.'],
  guidelines: [
    { kind: 'do', text: '키워드·수신자처럼 개수가 정해지지 않은 짧은 값에 씁니다.' },
    { kind: 'dont', text: '선택할 수 있는 값이 정해져 있으면 ChipGroup multiple이나 Select를 씁니다.' },
  ],
  tokens: ['--color-surface', '--color-border-strong', '--color-focus-ring', '--color-danger', '--size-control-md', '--radius-sm'],
};

export default doc;
