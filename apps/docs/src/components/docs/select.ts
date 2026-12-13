import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 70,
  slug: 'select',
  name: 'Select',
  category: 'Forms',
  description: '정해진 항목 중 하나를 선택합니다. 값은 밖에서 쥘 수 있고, 항목에 개수 같은 오른쪽 슬롯을 둘 수 있습니다.',
  primitive: 'Select',
  preview: `<div style={{ width: '100%', maxWidth: 280 }}>
  <Select label="동계 판단" defaultValue="auto" items={[
    { value: 'auto', label: '외부 기온' },
    { value: 'on', label: '늘 동계' },
    { value: 'off', label: '늘 비동계' },
  ]} />
</div>`,
  usage: `import { Select } from '@dokdo2013/hana-ui-react';

const [v, setV] = useState<string | null>('auto');
<Select label="모드" value={v} onValueChange={setV} items={items} />`,
  examples: [
    {
      title: 'Controlled',
      code: `function Controlled() {
  const [v, setV] = useState('work');
  return (
    <div style={{ width: '100%', maxWidth: 280, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Select label="KB 분류" value={v} onValueChange={setV} items={[
        { value: 'ops', label: '운영 문서', trailing: 128 },
        { value: 'work', label: '작업', trailing: 412 },
        { value: 'life', label: '생활', trailing: 87 },
      ]} />
      <Text variant="caption" color="secondary">value: {String(v)}</Text>
    </div>
  );
}`,
    },
    {
      title: 'Groups',
      description: '목록 항목 오른쪽 trailing 슬롯에 개수나 단축키를 둡니다. 트리거에는 보이지 않습니다.',
      code: `<div style={{ width: '100%', maxWidth: 280 }}>
  <Select aria-label="장소" placeholder="장소" items={[
    { label: '집', items: [{ value: 'living', label: '거실', trailing: '6' }, { value: 'room', label: '방', trailing: '3' }] },
    { label: '밖', items: [{ value: 'office', label: '회사', trailing: '12' }, { value: 'gym', label: '헬스장', trailing: '0', disabled: true }] },
  ]} />
</div>`,
    },
    {
      title: 'Sizes and Width',
      description: '표 위 필터처럼 좁은 영역에는 sm과 width를 씁니다. 레이블이 보이지 않으면 aria-label을 줍니다.',
      code: `<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
  <Select size="sm" width={120} aria-label="기간" defaultValue="7d" items={[{ value: '7d', label: '7일' }, { value: '30d', label: '30일' }]} />
  <Select size="md" width={160} aria-label="정렬" defaultValue="new" items={[{ value: 'new', label: '최신순' }, { value: 'old', label: '오래된순' }]} />
</div>`,
    },
    {
      title: 'Value Not In List',
      description: '목록에 없는 값이 오면 버리지 않고 그대로 보여 줍니다.',
      code: `<div style={{ width: '100%', maxWidth: 280 }}>
  <Select label="모델" defaultValue="claude-opus-4" formatMissing={(v) => v + ' (목록에 없음)'} items={[{ value: 'claude-opus-5-5', label: 'Claude Opus 5.5' }, { value: 'gemini-4', label: 'Gemini 4' }]} />
</div>`,
    },
    {
      title: 'Error and Disabled',
      code: `<div style={{ width: '100%', maxWidth: 280, display: 'flex', flexDirection: 'column', gap: 16 }}>
  <Select label="화질" error="선택하지 않았습니다." items={[{ value: '720', label: '720p' }, { value: '1080', label: '1080p' }]} />
  <Select label="지역" defaultValue="kr" disabled items={[{ value: 'kr', label: '한국' }]} />
</div>`,
    },
  ],
  anatomy: [
    ['Label', '선택 사항. Select.Label'],
    ['Trigger', '지금 값과 화살표'],
    ['Popup', '항목 목록'],
    ['Group label', '그룹 레이블'],
    ['Item', '체크, 레이블, 오른쪽 슬롯'],
  ],
  guidelines: [
    { kind: 'do', text: '항목이 5개 넘게 늘어날 수 있고 찾아야 하면 Combobox를 씁니다.' },
    { kind: 'do', text: '두세 개 중 하나를 바로 보여 주는 곳에는 SegmentedControl이나 RadioGroup을 씁니다.' },
    { kind: 'dont', text: '동작 목록(지우기, 복사)에 쓰지 않습니다. Menu를 씁니다.' },
  ],
  props: [
    ['items', '(SelectOption | { label; items: SelectOption[] })[]', '', 'SelectOption = { value: string; label: ReactNode; trailing?: ReactNode; disabled?: boolean }'],
    ['value', 'string | null', '', '제어형'],
    ['defaultValue', 'string | null', 'null', ''],
    ['onValueChange', '(value: string | null) => void', '', ''],
    ['open / defaultOpen / onOpenChange', '', '', '목록 열림 제어'],
    ['placeholder', 'ReactNode', "'Select'", ''],
    ['formatMissing', '(value: string) => ReactNode', '', '목록에 없는 값 표시'],
    ['size', "'sm' | 'md' | 'lg'", "'lg'", '높이 32 / 40 / 52px. TextField, NumberField, SearchField, Combobox, Autocomplete와 같은 이름과 높이'],
    ['width', 'number | string', '', '트리거 폭'],
    ['label / description / error / required', 'ReactNode', '', 'Field와 같음'],
    ['aria-label', 'string', '', 'label이 없을 때'],
    ['disabled / readOnly / name', '', '', ''],
  ],
  keyboard: [
    ['Space / Enter', '목록을 열고, 항목을 선택합니다.'],
    ['ArrowUp / ArrowDown', '항목 사이를 옮깁니다.'],
    ['문자 키', '그 문자로 시작하는 항목으로'],
    ['Escape', '닫습니다.'],
  ],
  accessibility: ['Base UI Select가 listbox 역할과 aria-selected를 붙입니다. 오른쪽 슬롯 텍스트는 항목 이름에 들어가지 않습니다.'],
  tokens: ['--color-surface-overlay', '--color-border-overlay', '--shadow-lg', '--radius-lg', '--color-state-hover', '--z-index-popover'],
};

export default doc;
