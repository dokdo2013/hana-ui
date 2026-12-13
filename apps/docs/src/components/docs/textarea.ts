import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 50,
  slug: 'textarea',
  name: 'Textarea',
  category: 'Forms',
  description: '여러 줄 텍스트를 입력받습니다. 텍스트에 맞춰 높이가 늘고 maxRows를 넘으면 안에서 스크롤합니다.',
  primitive: 'Field',
  preview: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Textarea label="방 선호도" placeholder={'예: 아침 브리핑은 3줄 이내\\n이모지는 가끔만'} />
</div>`,
  usage: `import { Textarea } from '@dokdo2013/hana-ui-react';

<Textarea label="메모" minRows={2} maxRows={6} value={v} onValueChange={setV} />`,
  examples: [
    {
      title: 'Auto Height',
      description: '1줄에서 시작해 6줄까지 늘어납니다.',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Textarea aria-label="메시지" minRows={1} maxRows={6} size="md" placeholder="여러 줄을 적어 보세요" />
</div>`,
    },
    {
      title: 'Controlled',
      code: `function Controlled() {
  const [v, setV] = useState('검증 명령\\nnpm test');
  return (
    <div style={{ width: '100%', maxWidth: 360 }}>
      <Textarea label="고칠 내용" mono value={v} onValueChange={setV} description={v.length + '자'} />
    </div>
  );
}`,
    },
    {
      title: 'Fixed Height',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Textarea label="설명" autoResize={false} minRows={4} error="비어 있습니다." />
</div>`,
    },
  ],
  anatomy: [
    ['Label', '선택 사항'],
    ['Textarea', '여러 줄 입력'],
    ['Description / Error', '보조 텍스트, 오류 텍스트'],
  ],
  guidelines: [
    { kind: 'do', text: '대화 입력처럼 짧게 시작하는 필드는 minRows={1}과 maxRows를 함께 줍니다.' },
    { kind: 'dont', text: '한 줄 값에는 쓰지 않습니다. TextField를 씁니다.' },
  ],
  props: [
    ['label / description / error / required', 'ReactNode', '', 'Field와 같음'],
    ['value', 'string', '', '제어형'],
    ['defaultValue', 'string', "''", ''],
    ['onValueChange', '(value: string) => void', '', ''],
    ['minRows', 'number', '3', '최소 줄 수'],
    ['maxRows', 'number', '', '넘으면 안에서 스크롤'],
    ['autoResize', 'boolean', 'true', 'false면 핸들로 늘립니다.'],
    ['size', "'sm' | 'md' | 'lg'", "'lg'", '텍스트 크기와 안쪽 여백. 입력 필드와 같은 이름'],
    ['mono', 'boolean', 'false', ''],
    ['textareaRef', 'Ref<HTMLTextAreaElement>', '', ''],
    ['...props', 'TextareaHTMLAttributes', '', 'placeholder, name, maxLength 등'],
  ],
  keyboard: [['Enter', '줄을 바꿉니다.']],
  accessibility: ['Base UI Field.Control을 textarea로 렌더링해 label·설명·오류가 이어집니다.'],
  tokens: ['--color-surface-secondary', '--text-body-lh', '--radius-md', '--font-mono'],
};

export default doc;
