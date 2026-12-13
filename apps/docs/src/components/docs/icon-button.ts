import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 10,
  slug: 'icon-button',
  name: 'Icon Button',
  category: 'Actions',
  description: '아이콘만으로 동작을 나타내는 버튼입니다. 화면에 텍스트가 없어도 label은 반드시 줍니다.',
  preview: `<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
  <IconButton label="보내기" variant="inverse"><ArrowUp weight="bold" /></IconButton>
  <IconButton label="중지" variant="inverse"><Stop weight="fill" /></IconButton>
  <IconButton label="첨부" variant="soft"><Plus /></IconButton>
  <IconButton label="알림" badge={128}><Bell /></IconButton>
  <IconButton label="닫기" size="sm"><X /></IconButton>
</div>`,
  usage: `import { IconButton } from '@dokdo2013/hana-ui-react';
import { DotsThree } from '@phosphor-icons/react';

<IconButton label="더 보기"><DotsThree weight="bold" /></IconButton>`,
  examples: [
    {
      title: 'Variants',
      description: 'plain은 헤더·행 끝 동작, soft는 회색 원, filled는 내용 위에 떠 있는 원, inverse는 보내기·중지용 반전 원, accent는 액센트 원입니다.',
      code: `<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
  <IconButton label="검색" variant="plain"><MagnifyingGlass /></IconButton>
  <IconButton label="첨부" variant="soft"><Plus /></IconButton>
  <IconButton label="맨 아래로" variant="filled"><ArrowUp style={{ transform: 'rotate(180deg)' }} /></IconButton>
  <IconButton label="보내기" variant="inverse"><ArrowUp weight="bold" /></IconButton>
  <IconButton label="녹음" variant="accent"><Microphone /></IconButton>
</div>`,
    },
    {
      title: 'Sizes',
      description: 'xs 24, sm 28, md 36, lg 40px. 보이는 크기와 상관없이 터치 영역은 웹 최소 44px입니다(앱은 48dp).',
      code: `<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
  <IconButton label="닫기" size="xs"><X /></IconButton>
  <IconButton label="닫기" size="sm"><X /></IconButton>
  <IconButton label="닫기" size="md"><X /></IconButton>
  <IconButton label="닫기" size="lg"><X /></IconButton>
  <IconButton label="보내기" size="sm" variant="inverse"><ArrowUp weight="bold" /></IconButton>
  <IconButton label="보내기" size="lg" variant="inverse"><ArrowUp weight="bold" /></IconButton>
</div>`,
    },
    {
      title: 'Badge',
      description: '숫자를 주면 오른쪽 위에 Badge를 겹칩니다(99 넘으면 99+). 0이면 숨깁니다. 다른 표시는 ReactNode로 넣습니다.',
      code: `<div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
  <IconButton label="알림" badge={3}><Bell /></IconButton>
  <IconButton label="검수" badge={128}><CheckCircle /></IconButton>
  <IconButton label="대화" badge={<Badge dot />}><ChatCircle /></IconButton>
  <IconButton label="알림" badge={0}><Bell /></IconButton>
</div>`,
    },
    {
      title: 'Send And Stop',
      description: '입력창 보내기 원은 텍스트가 없으면 disabled, 답을 받는 중에는 중지로 바꿉니다.',
      code: `function Example() {
  const [busy, setBusy] = useState(false);
  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <IconButton label="보내기" variant="inverse" disabled><ArrowUp weight="bold" /></IconButton>
      <IconButton label={busy ? '중지' : '보내기'} variant="inverse" onClick={() => setBusy(!busy)}>
        {busy ? <Stop weight="fill" /> : <ArrowUp weight="bold" />}
      </IconButton>
    </div>
  );
}`,
    },
    {
      title: 'Link',
      code: `<div style={{ display: 'flex', gap: 12 }}>
  <IconButton label="설정" href="#/components/icon-button"><Gear /></IconButton>
  <IconButton label="홈" render={<a href="#/" />}><House /></IconButton>
</div>`,
    },
  ],
  anatomy: [
    ['Container', '정사각(plain은 둥근 사각, 나머지는 원). 보이지 않는 44px 터치 영역을 함께 가집니다.'],
    ['Icon', '자식으로 넣는 아이콘 하나.'],
    ['Badge', '선택 사항. 오른쪽 위에 겹치는 숫자·점.'],
  ],
  props: [
    ['label', 'string', '', '필수. aria-label과 title'],
    ['variant', "'plain' | 'soft' | 'filled' | 'inverse' | 'accent'", "'plain'", ''],
    ['size', "'xs' | 'sm' | 'md' | 'lg'", "'md'", '24 / 28 / 36 / 40px'],
    ['badge', 'number | ReactNode', '', '숫자면 Badge(99+), 0이면 숨김'],
    ['href', 'string', '', '주면 <a>로 렌더링합니다.'],
    ['render', 'ReactElement | (props, state) => ReactElement', '', '라우터 Link 등 다른 요소로 렌더링합니다.'],
    ['aria-pressed', 'boolean', '', '눌린 상태 스타일'],
    ['disabled', 'boolean', 'false', ''],
    ['ref', 'Ref<HTMLElement>', '', ''],
  ],
  keyboard: [
    ['Enter', '실행합니다.'],
    ['Space', '실행합니다.'],
  ],
  accessibility: [
    'label이 접근성 이름이 됩니다. 숫자 배지가 있으면 "알림 3"처럼 숫자를 이름에 더합니다.',
    '터치 영역은 보이는 크기와 상관없이 최소 44px(--size-touch-target)입니다. Compose·SwiftUI는 48dp·44pt를 씁니다.',
  ],
  guidelines: [
    { kind: 'do', text: '모두가 아는 아이콘(닫기, 더 보기, 검색, 보내기)에만 씁니다.' },
    { kind: 'dont', text: '뜻이 모호한 아이콘에 쓰지 않습니다. 레이블이 있는 Button을 씁니다.' },
    { kind: 'do', text: '보내기·중지처럼 입력창의 주된 동작은 variant="inverse" 원으로 씁니다.', code: `<IconButton label="보내기" variant="inverse"><ArrowUp weight="bold" /></IconButton>` },
    { kind: 'dont', text: '행마다 soft 원을 두어 아이콘 박스처럼 쓰지 않습니다. 행 끝 동작은 plain입니다.' },
  ],
  tokens: ['--color-icon-secondary', '--color-state-hover', '--color-state-pressed', '--color-surface-secondary', '--color-surface-overlay', '--color-surface-inverse', '--color-accent', '--size-touch-target', '--size-icon-sm/md/lg'],
};

export default doc;
