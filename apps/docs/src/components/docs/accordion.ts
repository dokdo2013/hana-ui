import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 200,
  slug: 'accordion',
  name: 'Accordion',
  category: 'Layout',
  description: '같은 형식의 제목 여러 개를 나란히 두고 하나씩 펼쳐 봅니다.',
  primitive: 'Accordion',
  preview: `<div style={{ width: '100%', maxWidth: 380 }}>
  <Accordion
    items={[
      { value: 'in', title: '받은 파일', content: '보고서.pdf, 사진 2장' },
      { value: 'out', title: '보낸 파일', content: '없음' },
      { value: 'old', title: '이전 기록', content: '11월 30일까지 보관' },
    ]}
  />
</div>`,
  previewAlign: 'start',
  usage: `import { Accordion } from '@dokdo2013/hana-ui-react';

<Accordion value={open} onValueChange={setOpen} items={[{ value: 'in', title: '받은 파일', content: <Files /> }]} />`,
  examples: [
    {
      title: 'Controlled, Multiple',
      align: 'start',
      code: `function Demo() {
  const [open, setOpen] = useState(['in']);
  return (
    <div style={{ width: '100%', maxWidth: 380, display: 'grid', gap: 8 }}>
      <Accordion
        multiple
        value={open}
        onValueChange={setOpen}
        items={[
          { value: 'in', title: '받은 파일', content: '보고서.pdf' },
          { value: 'out', title: '보낸 파일', content: '없음' },
        ]}
      />
      <Text variant="caption" color="tertiary">{open.join(', ') || '모두 접힘'}</Text>
    </div>
  );
}`,
    },
  ],
  guidelines: [
    { kind: 'do', text: '자주 보지 않는 같은 형식의 그룹(질문과 답, 파일 목록)에 씁니다.' },
    { kind: 'dont', text: '헤더에 상태·개수 같은 자유로운 내용이 필요하면 Collapsible을 씁니다.' },
  ],
  props: [
    ['items', '{ value?; title: ReactNode; content: ReactNode; disabled? }[]', '', 'value가 없으면 순번 문자열'],
    ['value', 'string[]', '', '제어형: 펼친 항목'],
    ['defaultValue', 'string[]', '', '비제어형'],
    ['onValueChange', '(value: string[]) => void', '', ''],
    ['multiple', 'boolean', 'false', '여러 개를 함께 폅니다.'],
  ],
  keyboard: [['Enter / Space', '펴고 접습니다.'], ['ArrowUp / ArrowDown', '헤더 사이로 포커스를 옮깁니다.']],
  tokens: ['--color-border', '--duration-base', '--easing-out'],
};

export default doc;
