import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 16,
  slug: 'toggle-group',
  name: 'Toggle Group',
  category: 'Actions',
  description: 'pill 모양 토글 그룹입니다. 하나 또는 여러 개를 선택하고, 넘치면 줄을 바꿉니다.',
  primitive: 'ToggleGroup',
  preview: `<ToggleGroup defaultValue={['1.5']} aria-label="재생 속도">
  <Toggle value="1">1x</Toggle>
  <Toggle value="1.25">1.25x</Toggle>
  <Toggle value="1.5">1.5x</Toggle>
  <Toggle value="2">2x</Toggle>
</ToggleGroup>`,
  usage: `import { ToggleGroup, Toggle } from '@dokdo2013/hana-ui-react';

<ToggleGroup value={value} onValueChange={setValue}>
  <Toggle value="low">낮음</Toggle>
  <Toggle value="high">높음</Toggle>
</ToggleGroup>`,
  examples: [
    {
      title: 'Single',
      description: '기본은 하나만 선택합니다. 선택한 것을 다시 누르면 풀립니다(SegmentedControl은 풀리지 않습니다). 값은 늘 배열입니다.',
      code: `function Example() {
  const [v, setV] = useState(['medium']);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
      <ToggleGroup value={v} onValueChange={setV} aria-label="생각 강도">
        <Toggle value="low">낮음</Toggle>
        <Toggle value="medium">보통</Toggle>
        <Toggle value="high">높음</Toggle>
        <Toggle value="max">최대</Toggle>
      </ToggleGroup>
      <Text variant="caption" color="tertiary">{v.join(', ') || '없음'}</Text>
    </div>
  );
}`,
    },
    {
      title: 'Multiple',
      code: `<ToggleGroup multiple defaultValue={['web', 'android']} aria-label="플랫폼">
  <Toggle value="web">웹</Toggle>
  <Toggle value="android">안드로이드</Toggle>
  <Toggle value="ios">iOS</Toggle>
</ToggleGroup>`,
    },
    {
      title: 'Wrap',
      description: '좁은 영역에서는 아래 줄로 내려갑니다.',
      align: 'stretch',
      code: `<div style={{ maxWidth: 260 }}>
  <ToggleGroup defaultValue={['720p']} aria-label="화질">
    {['자동', '1080p', '720p', '480p', '360p', '오디오만'].map((q) => <Toggle key={q} value={q}>{q}</Toggle>)}
  </ToggleGroup>
</div>`,
    },
    {
      title: 'Look',
      description: '그룹의 size·variant·shape가 안의 Toggle 기본값이 됩니다.',
      code: `<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
  <ToggleGroup size="xs" defaultValue={['a']}>
    <Toggle value="a">하루</Toggle><Toggle value="b">주</Toggle><Toggle value="c">달</Toggle>
  </ToggleGroup>
  <ToggleGroup variant="secondary" shape="default" defaultValue={['b']}>
    <Toggle value="a">하루</Toggle><Toggle value="b">주</Toggle><Toggle value="c">달</Toggle>
  </ToggleGroup>
</div>`,
    },
  ],
  props: [
    ['value', 'string[]', '', '켜진 값(제어형)'],
    ['defaultValue', 'string[]', '[]', '처음 값(비제어형)'],
    ['onValueChange', '(value: string[], details) => void', '', ''],
    ['multiple', 'boolean', 'false', '여러 개 선택'],
    ['size', "'xs' | 'sm' | 'md' | 'lg'", "'sm'", '안의 Toggle 기본 크기'],
    ['variant', "'ghost' | 'outline' | 'secondary'", "'outline'", '안의 Toggle 기본 모습'],
    ['shape', "'default' | 'pill'", "'pill'", ''],
    ['wrap', 'boolean', 'true', '넘치면 줄바꿈'],
    ['orientation', "'horizontal' | 'vertical'", "'horizontal'", '화살표 키 방향'],
    ['disabled', 'boolean', 'false', ''],
  ],
  keyboard: [
    ['←/→', '항목 사이를 옮깁니다(vertical은 ↑/↓).'],
    ['Space / Enter', '켜고 끕니다.'],
    ['Home / End', '처음·끝 항목'],
  ],
  accessibility: ['role="group"과 aria-label을 줍니다.', '항목은 <button aria-pressed>입니다.'],
  guidelines: [
    { kind: 'do', text: '선택이 풀려도 되는 값, 줄바꿈이 필요한 많은 선택지(속도·화질)에 씁니다.' },
    { kind: 'dont', text: '보기 전환(탭처럼 늘 하나가 선택되어 있어야 함)에는 SegmentedControl이나 Tabs를 씁니다. 목록 필터는 ChipGroup입니다.' },
  ],
  tokens: ['--color-accent-subtle', '--color-border-strong', '--radius-full', '--space-2'],
};

export default doc;
