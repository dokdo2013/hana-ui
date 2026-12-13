import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 40,
  slug: 'text-field',
  name: 'Text Field',
  category: 'Forms',
  description: '한 줄 텍스트를 입력받습니다. 채움형이고 포커스되면 테두리가 생깁니다. 앞뒤 슬롯, 지우기, 비밀번호 보기, 단위를 둘 수 있습니다.',
  primitive: 'Field',
  preview: `<div style={{ width: '100%', maxWidth: 320 }}>
  <TextField label="이름" placeholder="홍길동" />
</div>`,
  usage: `import { TextField } from '@dokdo2013/hana-ui-react';

const [name, setName] = useState('');
<TextField label="이름" value={name} onValueChange={setName} />`,
  examples: [
    {
      title: 'Sizes',
      code: `<div style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 12 }}>
  <TextField size="lg" aria-label="큰 필드" placeholder="lg 52px" />
  <TextField size="md" aria-label="중간 필드" placeholder="md 40px" />
  <TextField size="sm" aria-label="작은 필드" placeholder="sm 32px" />
</div>`,
    },
    {
      title: 'Without Label',
      description: '표 위 필터처럼 레이블이 보이지 않는 필드는 aria-label만 줍니다.',
      code: `<div style={{ width: '100%', maxWidth: 320 }}>
  <TextField size="sm" aria-label="필터" placeholder="제목, ID, 모델로 필터" leading={<MagnifyingGlass />} clearable defaultValue="opus" />
</div>`,
    },
    {
      title: 'Password',
      description: 'type="password"면 보기 버튼이 붙습니다.',
      code: `<div style={{ width: '100%', maxWidth: 320 }}>
  <TextField label="계정 쿠키" type="password" defaultValue="sessionid=abc123" mono />
</div>`,
    },
    {
      title: 'Suffix and inputMode',
      code: `<div style={{ width: '100%', maxWidth: 200 }}>
  <TextField label="온수 시간" defaultValue="60" suffix="분" inputMode="numeric" />
</div>`,
    },
    {
      title: 'Leading and Trailing',
      code: `<div style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 12 }}>
  <TextField size="md" aria-label="사용자" leading={<User />} placeholder="사용자" />
  <TextField size="md" aria-label="저장소" defaultValue="hana-ui" trailing={<Spinner size="sm" />} />
</div>`,
    },
    {
      title: 'Controlled',
      code: `function Controlled() {
  const [v, setV] = useState('ee2ffad');
  return (
    <div style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <TextField label="커밋" mono value={v} onValueChange={setV} clearable onClear={() => setV('')} />
      <Text variant="caption" color="secondary">{v.length}자</Text>
    </div>
  );
}`,
    },
    {
      title: 'Error and Disabled',
      code: `<div style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 16 }}>
  <TextField label="코드" defaultValue="abc" error="숫자만 입력할 수 있습니다." />
  <TextField label="계정" defaultValue="me@example.com" disabled />
</div>`,
    },
  ],
  anatomy: [
    ['Label', '입력할 내용의 레이블(선택 사항)'],
    ['Leading', '앞 슬롯: 아이콘, 접두 텍스트'],
    ['Input', '입력 영역'],
    ['Suffix', '단위 텍스트'],
    ['Clear / Reveal', '지우기, 비밀번호 보기 버튼'],
    ['Trailing', '오른쪽 슬롯: Spinner, 버튼'],
    ['Description / Error', '보조 텍스트, 오류 텍스트'],
  ],
  guidelines: [
    { kind: 'do', text: '숫자만 받는 짧은 필드는 inputMode="numeric"과 suffix를 씁니다. 증가·감소 버튼이 필요하면 NumberField를 씁니다.' },
    { kind: 'do', text: 'ID, 토큰, 커밋처럼 문자 하나하나가 중요한 값은 mono로 보입니다.' },
    { kind: 'dont', text: 'placeholder를 label 대신 쓰지 않습니다. 이름을 숨길 때는 aria-label을 줍니다.' },
    { kind: 'dont', text: '여러 줄 텍스트는 Textarea를 씁니다.' },
  ],
  props: [
    ['label', 'ReactNode', '', ''],
    ['description', 'ReactNode', '', ''],
    ['error', 'ReactNode | true', '', '오류 텍스트. 넘기면 invalid'],
    ['required', 'boolean', 'false', ''],
    ['size', "'sm' | 'md' | 'lg'", "'lg'", '32 / 40 / 52px'],
    ['value', 'string', '', '제어형 값'],
    ['defaultValue', 'string', "''", ''],
    ['onValueChange', '(value: string) => void', '', ''],
    ['leading', 'ReactNode', '', '앞 슬롯'],
    ['trailing', 'ReactNode', '', '오른쪽 슬롯'],
    ['suffix', 'ReactNode', '', '단위'],
    ['clearable', 'boolean', 'false', '값이 있으면 지우기 버튼'],
    ['onClear', '() => void', '', ''],
    ['clearLabel', 'string', "'Clear'", ''],
    ['type', 'string', "'text'", "'password'면 보기 버튼"],
    ['reveal', 'boolean', 'true', '비밀번호 보기 버튼'],
    ['mono', 'boolean', 'false', '고정폭 글꼴'],
    ['inputMode', 'string', '', '휴대폰 키보드 종류'],
    ['aria-label', 'string', '', 'label이 없을 때'],
    ['ref', 'Ref<HTMLDivElement>', '', '바깥 요소'],
    ['inputRef', 'Ref<HTMLInputElement>', '', '입력 요소'],
    ['...props', 'InputHTMLAttributes', '', 'placeholder, name, autoFocus, enterKeyHint 등'],
  ],
  keyboard: [['Tab', '입력, 지우기 버튼, 보기 버튼 순서로 옮깁니다.']],
  accessibility: [
    'Base UI Field가 label, description, error를 aria-labelledby·aria-describedby로 잇습니다.',
    '보기 버튼은 aria-pressed로 켜짐을 알립니다.',
  ],
  tokens: ['--color-surface-secondary', '--color-surface-tertiary', '--color-text-tertiary', '--color-danger-text', '--color-danger-subtle', '--size-control-sm/md/lg', '--radius-md', '--font-mono'],
};

export default doc;
