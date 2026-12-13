import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 14,
  slug: 'toggle',
  name: 'Toggle',
  category: 'Actions',
  description: '눌러서 켜고 끄는 버튼입니다. 켜지면 옅은 액센트 배경이 됩니다.',
  primitive: 'Toggle',
  preview: `<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
  <Toggle variant="outline" icon={<SteeringWheel />} defaultPressed>자율 주행</Toggle>
  <Toggle icon={<Ghost />} aria-label="임시 채팅" />
</div>`,
  usage: `import { Toggle } from '@dokdo2013/hana-ui-react';

<Toggle pressed={auto} onPressedChange={setAuto} icon={<SteeringWheel />}>자율 주행</Toggle>`,
  examples: [
    {
      title: 'Controlled',
      code: `function Example() {
  const [on, setOn] = useState(false);
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <Toggle variant="outline" pressed={on} onPressedChange={setOn} icon={<SteeringWheel />}>자율 주행</Toggle>
      <Text variant="callout" color="secondary">{on ? '켜짐' : '꺼짐'}</Text>
    </div>
  );
}`,
    },
    {
      title: 'Variants',
      description: '꺼진 모습만 다릅니다. 켜지면 모두 같은 옅은 액센트 배경입니다.',
      code: `<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
  <Toggle variant="ghost">Ghost</Toggle>
  <Toggle variant="outline">Outline</Toggle>
  <Toggle variant="secondary">Secondary</Toggle>
  <Toggle variant="outline" defaultPressed>Pressed</Toggle>
</div>`,
    },
    {
      title: 'Icon Only',
      description: '텍스트 없이 icon만 주면 정사각 버튼입니다. aria-label을 꼭 줍니다.',
      code: `<div style={{ display: 'flex', gap: 8 }}>
  <Toggle size="sm" icon={<Ghost />} aria-label="임시 채팅" />
  <Toggle size="sm" icon={<Bell />} aria-label="알림" defaultPressed />
  <Toggle size="sm" shape="pill" icon={<Check />} aria-label="읽음" />
</div>`,
    },
    {
      title: 'Disabled',
      code: `<Toggle variant="outline" disabled>자율 주행</Toggle>`,
    },
  ],
  props: [
    ['pressed', 'boolean', '', '켜짐(제어형)'],
    ['defaultPressed', 'boolean', 'false', '처음 켜짐(비제어형)'],
    ['onPressedChange', '(pressed, details) => void', '', ''],
    ['variant', "'ghost' | 'outline' | 'secondary'", "'ghost'", '꺼진 모습'],
    ['size', "'xs' | 'sm' | 'md' | 'lg'", "'md'", '28 / 32 / 40 / 52px'],
    ['shape', "'default' | 'pill'", "'default'", ''],
    ['icon', 'ReactNode', '', '앞 아이콘. 텍스트가 없으면 정사각'],
    ['value', 'string', '', 'ToggleGroup 안에서 값'],
    ['disabled', 'boolean', 'false', ''],
    ['render', 'ReactElement | function', '', 'Base UI render'],
  ],
  keyboard: [
    ['Space', '켜고 끕니다.'],
    ['Enter', '켜고 끕니다.'],
  ],
  accessibility: ['<button aria-pressed>입니다. 켜짐은 aria-pressed="true"와 data-pressed로 드러납니다.', '텍스트 없이 쓰면 aria-label을 줍니다.'],
  guidelines: [
    { kind: 'do', text: '누르는 즉시 바뀌는 모드(자율 주행, 임시 채팅, 읽음 표시)에 씁니다.' },
    { kind: 'dont', text: '설정 화면의 켜고 끄기는 Switch를 씁니다. 여러 개 중 선택은 ToggleGroup·SegmentedControl입니다.' },
  ],
  tokens: ['--color-accent-subtle', '--color-accent-subtle-text', '--color-border-strong', '--color-state-hover'],
};

export default doc;
