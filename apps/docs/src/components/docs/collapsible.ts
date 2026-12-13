import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 195,
  slug: 'collapsible',
  name: 'Collapsible',
  category: 'Layout',
  description: '헤더 하나를 눌러 아래 내용을 펼치고 접습니다. 헤더에는 무엇이든 넣을 수 있습니다.',
  primitive: 'Collapsible',
  preview: `<div style={{ width: '100%', maxWidth: 400 }}>
  <Collapsible title="3분 12초 동안 작업함">
    <List>
      <ListRow density="compact" title="포털 배포" trailing="끝" />
      <ListRow density="compact" title="KB 기록" trailing="끝" />
    </List>
  </Collapsible>
</div>`,
  previewAlign: 'start',
  usage: `import { Collapsible } from '@dokdo2013/hana-ui-react';

<Collapsible title="끝남 4개">…</Collapsible>

<Collapsible.Root open={open} onOpenChange={setOpen}>
  <Collapsible.Trigger>…</Collapsible.Trigger>
  <Collapsible.Panel>…</Collapsible.Panel>
</Collapsible.Root>`,
  examples: [
    {
      title: 'Free Header',
      description: '헤더에 상태 점, 개수, Tag를 넣습니다.',
      align: 'start',
      code: `<div style={{ width: '100%', maxWidth: 400 }}>
  <Collapsible.Root defaultOpen>
    <Collapsible.Trigger indicator="down" indicatorPosition="end">
      <StatusDot tone="success" />
      <Text variant="label">끝남</Text>
      <Text variant="caption" color="tertiary" tabular>4</Text>
    </Collapsible.Trigger>
    <Collapsible.Panel>
      <Text color="secondary" as="div">포털 배포, KB 기록, 아침 정리, 막힘 순찰</Text>
    </Collapsible.Panel>
  </Collapsible.Root>
</div>`,
    },
    {
      title: 'Controlled',
      align: 'start',
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ width: '100%', maxWidth: 400, display: 'grid', gap: 8 }}>
      <Button variant="secondary" size="sm" onClick={() => setOpen(!open)} style={{ justifySelf: 'start' }}>{open ? '접기' : '펴기'}</Button>
      <Collapsible title="하네스가 연 작업" open={open} onOpenChange={setOpen}>
        <Text color="secondary" as="div">아침 정리, 막힘 순찰</Text>
      </Collapsible>
    </div>
  );
}`,
    },
  ],
  anatomy: [
    ['Root', '열림(open)을 쥡니다.'],
    ['Trigger', '헤더 버튼. 화살표(right ›, down ⌄)가 돌아갑니다.'],
    ['Panel', '펼쳐지는 내용. 높이가 움직입니다.'],
  ],
  guidelines: [
    { kind: 'do', text: '한 덩어리 내용(작업 단계, 끝난 항목 목록, 긴 코드)을 접어 둘 때 씁니다.' },
    { kind: 'do', text: '접힌 헤더만 보고도 안을 짐작하게 개수나 상태를 넣습니다.' },
    { kind: 'dont', text: '같은 형식의 제목 여러 개를 나란히 접을 때는 Accordion을 씁니다.' },
    { kind: 'dont', text: '헤더에 버튼을 넣지 않습니다. 헤더 자체가 버튼입니다.' },
  ],
  props: [
    ['title', 'ReactNode', '', '간단한 형태의 헤더'],
    ['open', 'boolean', '', '제어형'],
    ['defaultOpen', 'boolean', 'false', '비제어형'],
    ['onOpenChange', '(open: boolean, details) => void', '', ''],
    ['disabled', 'boolean', 'false', ''],
    ['indicator', "'right' | 'down' | 'none'", "'right'", '화살표 모양'],
    ['indicatorPosition', "'start' | 'end'", "'start'", '화살표 위치'],
    ['Collapsible.Trigger render', 'ReactElement', '', '다른 요소로 렌더링할 때'],
    ['Collapsible.Panel keepMounted', 'boolean', 'false', '접혀도 DOM에 남깁니다.'],
  ],
  keyboard: [['Enter / Space', '펴고 접습니다.']],
  accessibility: ['헤더는 aria-expanded가 붙은 버튼입니다.', '움직임 줄이기 설정에서는 바로 열리고 닫힙니다.'],
  tokens: ['--color-text-secondary', '--color-text-tertiary', '--duration-base', '--easing-out'],
};

export default doc;
