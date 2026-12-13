import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 125,
  slug: 'chip',
  name: 'Chip',
  category: 'Forms',
  description: '눌러서 켜고 끄는 필터 칩, ✕로 지우는 입력 칩, 동작 하나를 가진 어시스트 칩입니다.',
  primitive: 'ToggleGroup',
  preview: `<ChipGroup defaultValue={['all']} dim aria-label="플랫폼">
  <Chip value="all" count={48}>전체</Chip>
  <Chip value="soop" count={21}>SOOP</Chip>
  <Chip value="chzzk" count={19}>치지직</Chip>
  <Chip value="cime" count={8}>씨미</Chip>
</ChipGroup>`,
  usage: `import { Chip, ChipGroup } from '@dokdo2013/hana-ui-react';

<ChipGroup value={filter} onValueChange={setFilter}>
  <Chip value="all">전체</Chip>
  <Chip value="open">열림</Chip>
</ChipGroup>`,
  examples: [
    {
      title: 'Filter Group',
      description: '단일 선택이 기본이고, 켜진 칩을 다시 누르면 풀립니다. dim이면 하나라도 켜졌을 때 나머지를 흐리게 합니다.',
      code: `function Example() {
  const [v, setV] = useState(['soop']);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
      <ChipGroup value={v} onValueChange={setV} dim aria-label="플랫폼">
        <Chip value="soop" count={21}>SOOP</Chip>
        <Chip value="chzzk" count={19}>치지직</Chip>
        <Chip value="cime" count={8}>씨미</Chip>
      </ChipGroup>
      <Text variant="caption" color="tertiary">{v.join(', ') || '전체'}</Text>
    </div>
  );
}`,
    },
    {
      title: 'Multiple',
      code: `<ChipGroup multiple defaultValue={['open', 'mine']} aria-label="필터">
  <Chip value="open" leading={<Funnel />}>열림</Chip>
  <Chip value="mine">내 것</Chip>
  <Chip value="today">오늘</Chip>
  <Chip value="failed">실패</Chip>
</ChipGroup>`,
    },
    {
      title: 'Scroll',
      description: 'layout="scroll"은 한 줄로 두고 옆으로 밉니다. 휴대폰 헤더 아래 필터에 씁니다.',
      align: 'stretch',
      code: `<div style={{ maxWidth: 320, width: '100%' }}>
  <ChipGroup layout="scroll" defaultValue={['all']} size="sm" aria-label="종류">
    {['전체', '대화', 'KB', '결정', '사실', '통화', '집', '식단'].map((t, i) => (
      <Chip key={t} value={i ? t : 'all'}>{t}</Chip>
    ))}
  </ChipGroup>
</div>`,
    },
    {
      title: 'Standalone Filter',
      description: '그룹 없이 하나만 쓸 때는 selected·onSelectedChange로 다룹니다.',
      code: `function Example() {
  const [on, setOn] = useState(false);
  return <Chip selected={on} onSelectedChange={setOn} leading={<Check />}>안 읽음만</Chip>;
}`,
    },
    {
      title: 'Input',
      description: 'variant="input"은 ✕로 지웁니다. 여러 개를 받는 필드는 TagInput을 씁니다.',
      code: `function Example() {
  const [tags, setTags] = useState(['롤', '발로란트', '배그']);
  return (
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {tags.map((t) => (
        <Chip key={t} variant="input" onRemove={() => setTags(tags.filter((x) => x !== t))}>{t}</Chip>
      ))}
    </div>
  );
}`,
    },
    {
      title: 'Assist',
      description: 'variant="assist"는 동작 하나입니다. href·render로 링크가 됩니다.',
      code: `<div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
  <Chip variant="assist" leading={<Calendar />}>일정에 넣기</Chip>
  <Chip variant="assist" leading={<Copy />}>복사</Chip>
  <Chip variant="assist" href="#/components/chip" leading={<ArrowSquareOut />}>원본</Chip>
</div>`,
    },
    {
      title: 'Leading Avatar',
      code: `<ChipGroup multiple defaultValue={['a']}>
  <Chip value="a" leading={<Avatar name="하나" />}>하나</Chip>
  <Chip value="b" leading={<Avatar name="Hermes" />}>Hermes</Chip>
</ChipGroup>`,
    },
  ],
  anatomy: [
    ['Container', '32px(sm 28px) pill 모양, 테두리'],
    ['Leading', '선택 사항. 아이콘·아바타'],
    ['Label', '한두 단어'],
    ['Count', '선택 사항. 흐린 숫자'],
    ['Remove', 'input에서 ✕ 버튼'],
  ],
  props: [
    ['variant', "'filter' | 'input' | 'assist'", "'filter'", ''],
    ['selected', 'boolean', '', 'filter 켜짐(제어형). ChipGroup 안에서는 그룹이 쥡니다.'],
    ['defaultSelected', 'boolean', 'false', ''],
    ['onSelectedChange', '(selected: boolean) => void', '', ''],
    ['value', 'string', '', 'ChipGroup 안에서 값'],
    ['count', 'ReactNode', '', '레이블 뒤 개수'],
    ['leading', 'ReactNode', '', '앞 아이콘·아바타'],
    ['dim', 'boolean', 'false', '흐리게'],
    ['onRemove', '() => void', '', 'input ✕'],
    ['removeLabel', 'string', "'Remove'", '✕ 버튼 접근성 이름에 붙는 말'],
    ['size', "'sm' | 'md'", "'md'", '28 / 32px. 그룹 안에서는 그룹 값'],
    ['href / render', 'string / ReactElement', '', 'assist 링크'],
    ['disabled', 'boolean', 'false', ''],
  ],
  keyboard: [
    ['Space / Enter', 'filter 켜고 끄기, assist 실행'],
    ['←/→', 'ChipGroup 안에서 칩 사이로 포커스를 옮깁니다.'],
    ['Backspace / Delete', 'input의 ✕에 포커스가 있을 때 지웁니다.'],
  ],
  accessibility: [
    'filter는 <button aria-pressed>, ChipGroup은 role="group"입니다. aria-label을 줍니다.',
    'input의 ✕ 버튼은 칩 이름과 removeLabel을 합친 접근성 이름을 가집니다.',
  ],
  guidelines: [
    { kind: 'do', text: '목록 필터에 ChipGroup을 씁니다. 개수가 있으면 count에 둡니다.' },
    { kind: 'dont', text: '상태 표시에 쓰지 않습니다(누를 수 없으면 Tag). 화면 전환은 Tabs·SegmentedControl입니다.' },
    { kind: 'dont', text: '칩 안에 설명 문장을 넣지 않습니다. 한두 단어.' },
  ],
  tokens: ['--color-surface', '--color-surface-inverse', '--color-text-inverse', '--color-border-strong', '--size-control-sm', '--radius-full'],
};

export default doc;
