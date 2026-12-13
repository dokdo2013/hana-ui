import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 100,
  slug: 'switch',
  name: 'Switch',
  category: 'Forms',
  description: '즉시 적용되는 설정을 켜고 끕니다. label을 주면 레이블 왼쪽, 스위치 오른쪽 행이 되고 행 전체를 눌러 바꿉니다.',
  primitive: 'Switch',
  preview: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Switch label="전기장판 자동" description="취침 시각에 켜고 기상하면 끕니다." defaultChecked />
</div>`,
  usage: `import { Switch } from '@dokdo2013/hana-ui-react';

<Switch label="알림" checked={on} onCheckedChange={setOn} />`,
  examples: [
    {
      title: 'Alone',
      description: '레이블이 옆에 따로 있으면(ListRow trailing 등) 스위치만 씁니다. 이때는 aria-label을 줍니다.',
      code: `<div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
  <Switch aria-label="알림" defaultChecked />
  <Switch aria-label="작게" size="sm" />
  <Switch aria-label="끔" disabled defaultChecked />
</div>`,
    },
    {
      title: 'Rows',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Switch label="귀가 중 미리 맞추기" defaultChecked />
  <Switch label="AI 판정 반영" description="기록만 하려면 끕니다." />
  <Switch label="자동 켜기" description="권한이 없어 바꿀 수 없습니다." disabled />
</div>`,
    },
    {
      title: 'Controlled',
      code: `function Controlled() {
  const [on, setOn] = useState(true);
  return (
    <div style={{ width: '100%', maxWidth: 360 }}>
      <Switch label="선톡" description={on ? '켜짐' : '꺼짐'} checked={on} onCheckedChange={setOn} />
    </div>
  );
}`,
    },
  ],
  anatomy: [
    ['Label', '선택 사항. 레이블'],
    ['Description', '선택 사항. 레이블 아래 줄'],
    ['Track / Thumb', '스위치'],
  ],
  guidelines: [
    { kind: 'do', text: '누르는 즉시 적용되는 설정에 씁니다.' },
    { kind: 'dont', text: '저장 버튼을 눌러야 적용되는 폼 값은 Checkbox를 씁니다.' },
  ],
  props: [
    ['label', 'ReactNode', '', '주면 행 형태'],
    ['description', 'ReactNode', '', ''],
    ['checked / defaultChecked', 'boolean', '', ''],
    ['onCheckedChange', '(checked: boolean, details) => void', '', ''],
    ['size', "'sm' | 'md'", "'md'", ''],
    ['disabled / readOnly / required / name', '', '', 'Base UI Switch'],
  ],
  keyboard: [['Space / Enter', '켜고 끕니다.']],
  accessibility: ['role="switch"와 aria-checked가 붙습니다. 행 형태는 레이블 전체가 label입니다.'],
  tokens: ['--color-accent', '--gray-5', '--duration-base', '--easing-out'],
};

export default doc;
