import type { ComponentDoc } from '../types';

const MODELS = `const Logo = ({ c, t }) => (
    <span style={{ width: 18, height: 18, borderRadius: 5, background: c, color: 'white', fontSize: 10, fontWeight: 600, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{t}</span>
  );
  const models = [
    { value: 'auto', label: '자동', leading: <Sparkle weight="fill" />, description: '작업에 맞게 선택' },
    { value: 'opus', label: 'Claude Opus 5.5', group: 'Anthropic', leading: <Logo c="var(--chart-4)" t="A" />, trailing: '구독' },
    { value: 'sonnet', label: 'Claude Sonnet 5.5', group: 'Anthropic', leading: <Logo c="var(--chart-4)" t="A" />, trailing: '구독' },
    { value: 'flash', label: 'DeepSeek V4.1 Flash', group: 'DeepSeek', leading: <Logo c="var(--chart-1)" t="D" />, trailing: '종량' },
    { value: 'neon', label: 'Gemini 4 Neon', group: 'Google', leading: <Logo c="var(--chart-2)" t="G" />, trailing: '구독' },
    { value: 'hydrogen', label: 'Gemini 4 Hydrogen', group: 'Google', leading: <Logo c="var(--chart-2)" t="G" />, trailing: '쉬는 중', disabled: true },
  ];`;

const doc: ComponentDoc = {
  order: 440,
  slug: 'model-selector',
  name: 'Model Selector',
  category: 'Chat',
  description: '모델을 선택하는 버튼과 목록입니다. 공급사별로 그룹을 나누고, 검색 필드로 필터링하고, 선택한 모델에 체크를 둡니다.',
  primitive: 'Combobox',
  preview: `function Preview() {
  ${MODELS}
  return <ModelSelector models={models} defaultValue="opus" />;
}`,
  usage: `import { ModelSelector } from '@dokdo2013/hana-ui-react';

<ModelSelector models={models} value={model} onValueChange={setModel} />`,
  examples: [
    {
      title: '제어형',
      code: `function Controlled() {
  ${MODELS}
  const [model, setModel] = useState('flash');
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <ModelSelector models={models} value={model} onValueChange={setModel} variant="filled" />
      <code style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{model}</code>
    </div>
  );
}`,
    },
    {
      title: '그룹 없이, 검색 없이',
      description: 'group이 없으면 한 목록, searchable={false}면 검색 필드를 뺍니다.',
      code: `<ModelSelector
  searchable={false}
  defaultValue="high"
  models={[
    { value: 'low', label: '낮음' },
    { value: 'medium', label: '보통' },
    { value: 'high', label: '높음', trailing: '기본' },
  ]}
/>`,
    },
    {
      title: '푸터와 바꾼 버튼',
      description: 'footer에는 고급 스위치 같은 것을 둡니다. trigger로 버튼을 통째로 바꿉니다.',
      code: `function Custom() {
  ${MODELS}
  return (
    <ModelSelector
      models={models}
      defaultValue="auto"
      trigger={<Button variant="secondary" size="sm" />}
      footer={<label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>고급<Switch size="sm" /></label>}
    />
  );
}`,
    },
  ],
  anatomy: [
    ['Trigger', '선택한 모델의 leading과 이름, ▾.'],
    ['Search', '검색 필드(이름·값·그룹·keywords).'],
    ['Group label', '공급사 이름.'],
    ['Item', 'leading(로고 슬롯), 이름과 description, 오른쪽 보조 텍스트(trailing), 체크.'],
    ['Footer', '목록 아래 슬롯.'],
  ],
  props: [
    ['models', 'ModelOption[]', '', '{ value, label, group?, leading?, trailing?, description?, keywords?, disabled? }'],
    ['value / defaultValue', 'string | null', '', ''],
    ['onValueChange', '(value, model) => void', '', ''],
    ['open / defaultOpen / onOpenChange', '', '', '열림 제어'],
    ['searchable', 'boolean', 'true', ''],
    ['searchPlaceholder', 'string', "'Search models'", ''],
    ['emptyText', 'ReactNode', "'No matching models'", ''],
    ['placeholder', 'ReactNode', "'Model'", '선택한 것이 없을 때'],
    ['variant', "'ghost' | 'filled'", "'ghost'", ''],
    ['trigger', 'ReactElement', '', '버튼 바꾸기'],
    ['side / align', "'top' | 'bottom' / 'start' | 'center' | 'end'", "'bottom' / 'start'", '입력창 안이면 top'],
    ['footer', 'ReactNode', '', ''],
    ['disabled', 'boolean', 'false', ''],
  ],
  keyboard: [
    ['Enter / Space', '버튼에서 목록을 엽니다.'],
    ['↑ / ↓', '항목을 옮깁니다.'],
    ['Enter', '선택합니다.'],
    ['Esc', '닫습니다.'],
  ],
  accessibility: ['Base UI Combobox를 씁니다. 검색 필드에 포커스가 가고 항목은 option 역할입니다.'],
  guidelines: [
    { kind: 'do', text: '공급사 로고는 leading 슬롯에 BrandIcon으로 넣습니다.' },
    { kind: 'dont', text: '오른쪽 보조 텍스트에 여러 정보를 가운뎃점으로 이어 붙이지 않습니다. 하나만 둡니다.' },
  ],
  tokens: ['--color-surface-overlay', '--shadow-lg', '--radius-lg', '--color-state-hover', '--color-text-tertiary'],
};

export default doc;
