import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 35,
  slug: 'field',
  name: 'Field',
  category: 'Forms',
  description: '어떤 컨트롤에든 레이블, 설명, 오류 텍스트를 붙이고 접근성 이름을 연결합니다. 여러 필드는 Fieldset으로 묶습니다.',
  primitive: 'Field',
  preview: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Field label="동계 판단" description="외부 기온이 기준보다 낮으면 동계로 봅니다.">
    <Select defaultValue="auto" items={[{ value: 'auto', label: '외부 기온' }, { value: 'on', label: '늘 동계' }, { value: 'off', label: '늘 비동계' }]} />
  </Field>
</div>`,
  usage: `import { Field, Fieldset } from '@dokdo2013/hana-ui-react';

<Field label="알림 시각" description="매일 이 시각에 보냅니다.">
  <Select items={times} />
</Field>`,
  examples: [
    {
      title: 'Error',
      description: 'error를 주면 invalid가 되고 설명 대신 오류 텍스트가 보입니다.',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Field label="재생 속도" error="선택하지 않았습니다.">
    <Select placeholder="선택" items={[{ value: '1', label: '1배' }, { value: '1.5', label: '1.5배' }]} />
  </Field>
</div>`,
    },
    {
      title: 'Any Control',
      description: 'Switch, Slider, NumberField처럼 레이블이 따로 없는 컨트롤도 같은 틀에 넣습니다.',
      code: `<div style={{ width: '100%', maxWidth: 360, display: 'flex', flexDirection: 'column', gap: 20 }}>
  <Field label="목표 온도">
    <NumberField defaultValue={21} min={16} max={28} unit="°C" />
  </Field>
  <Field label="볼륨" description="손을 떼면 저장합니다.">
    <Slider defaultValue={40} aria-label="볼륨" />
  </Field>
</div>`,
    },
    {
      title: 'Sizes Match',
      description: '입력 컴포넌트는 모두 같은 size 이름을 쓰고 높이도 같습니다(sm 32, md 40, lg 52px). 한 줄에 섞어 놓아도 맞습니다.',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 12 }}>
  {['sm', 'md', 'lg'].map((s) => (
    <div key={s} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, alignItems: 'center' }}>
      <TextField size={s} aria-label={'이름 ' + s} placeholder={s} />
      <Select size={s} aria-label={'정렬 ' + s} defaultValue="new" items={[{ value: 'new', label: '최신순' }, { value: 'old', label: '오래된순' }]} />
      <NumberField size={s} variant="plain" aria-label={'금액 ' + s} defaultValue={12000} unit="원" />
    </div>
  ))}
</div>`,
    },
    {
      title: 'Native Control',
      description: 'Base UI 컴포넌트가 아닌 입력은 Field.Control로 렌더링하거나 htmlFor에 id를 줍니다.',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Field.Root>
    <Field.Label>메모</Field.Label>
    <Field.Control placeholder="짧게" />
    <Field.Description>60자까지</Field.Description>
  </Field.Root>
</div>`,
    },
    {
      title: 'Fieldset',
      description: '여러 필드를 레이블 하나로 묶고, 그룹 전체의 오류를 아래에 둡니다.',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Fieldset legend="취침 시간" error="시작이 끝보다 늦습니다.">
    <TextField size="md" label="시작" defaultValue="23:00" />
    <TextField size="md" label="끝" defaultValue="07:00" />
  </Fieldset>
</div>`,
    },
  ],
  anatomy: [
    ['Field.Root', '컨트롤과 텍스트를 잇는 틀'],
    ['Field.Label', '레이블. 네이티브 label'],
    ['Control', '어떤 입력 컴포넌트든'],
    ['Field.Description', '선택 사항. 보조 텍스트'],
    ['Field.Error', '오류 텍스트. 있으면 설명을 대신합니다.'],
    ['Fieldset / legend', '여러 Field를 묶는 레이블'],
  ],
  guidelines: [
    { kind: 'do', text: '레이블이 보여야 하는 모든 컨트롤을 Field로 감쌉니다. TextField처럼 label prop이 있는 컴포넌트는 그 prop을 씁니다.' },
    { kind: 'do', text: '오류 텍스트는 고칠 방법이 보이게 짧게 씁니다.' },
    { kind: 'dont', text: 'Field 안에 컨트롤을 둘 이상 넣지 않습니다. 둘 이상이면 Fieldset으로 묶습니다.' },
    { kind: 'dont', text: '설명 텍스트로 사용법을 길게 풀지 않습니다.' },
  ],
  props: [
    ['label', 'ReactNode', '', '레이블'],
    ['description', 'ReactNode', '', '보조 텍스트'],
    ['error', 'ReactNode | true', '', '오류 텍스트. true면 텍스트 없이 invalid만. 안의 컨트롤(Select, TextField, NumberField, Combobox) 테두리도 오류 색이 됩니다'],
    ['required', 'boolean', 'false', '레이블 옆 * 표시'],
    ['disabled', 'boolean', 'false', '안쪽 컨트롤 전체를 끕니다.'],
    ['htmlFor', 'string', '', 'Base UI 컴포넌트가 아닌 컨트롤의 id'],
    ['nativeLabel', 'boolean', 'true', 'Select·Combobox 트리거를 가리킬 때 false'],
    ['name', 'string', '', '폼 이름'],
    ['children', 'ReactNode', '', '컨트롤 하나'],
    ['Field.Root / Label / Control / Description / Error / Item', 'Base UI Field', '', '조합형'],
    ['Field.Control size', "'sm' | 'md' | 'lg'", "'lg'", '32 / 40 / 52px, 다른 입력 컴포넌트와 같은 높이'],
    ['Fieldset.legend', 'ReactNode', '', '그룹 레이블'],
    ['Fieldset.description', 'ReactNode', '', ''],
    ['Fieldset.error', 'ReactNode | true', '', '그룹 오류. data-invalid'],
    ['Fieldset.disabled', 'boolean', 'false', ''],
    ['Fieldset.gap', "'sm' | 'md' | 'lg'", "'md'", '필드 사이 간격'],
  ],
  keyboard: [['Tab', '다음 컨트롤로 포커스를 옮깁니다.']],
  accessibility: [
    'Field.Label·Description·Error가 컨트롤의 aria-labelledby·aria-describedby로 이어집니다.',
    'Fieldset은 fieldset·legend로 렌더링하고 그룹 오류를 aria-describedby로 잇습니다.',
  ],
  tokens: ['--text-callout-size', '--text-caption-size', '--color-text-secondary', '--color-text-tertiary', '--color-danger-text', '--space-3'],
};

export default doc;
