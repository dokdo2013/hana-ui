import type { ComponentDoc } from '../types';
import { tr } from '../l10n';

const doc: ComponentDoc = {
  order: 285,
  slug: 'kbd',
  name: 'Kbd',
  category: 'Data Display',
  description: { en: 'Shows a keyboard shortcut as keycaps.', ko: '단축키를 키 모양으로 보여 줍니다.' },
  preview: tr(`<div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
  <span><Kbd>⌘</Kbd><Kbd>K</Kbd></span>
  <Kbd>Esc</Kbd>
  <Button variant="outline" shortcut="K">«Keep|보존»</Button>
</div>`),
  usage: `import { Kbd } from '@dokdo2013/hana-ui-react';

<Kbd>⌘K</Kbd>`,
  examples: [
    {
      title: 'Sizes',
      code: `<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
  <Kbd size="sm">⌘K</Kbd>
  <Kbd>⌘K</Kbd>
  <span><Kbd>Shift</Kbd><Kbd>Enter</Kbd></span>
</div>`,
    },
    {
      title: 'In Text',
      code: tr(`<Text variant="callout" color="secondary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
  «Search|찾기» <Kbd size="sm">⌘K</Kbd>
</Text>`),
    },
    {
      title: 'In Button',
      description: {
        en: 'Inside a button, Kbd drops its background and takes a lighter shade of the button text color. Use the Button shortcut slot.',
        ko: '버튼 안에서는 배경 없이 버튼 텍스트 색을 옅게 따릅니다. Button의 shortcut 슬롯을 쓰면 됩니다.',
      },
      code: tr(`<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
  <Button variant="outline" shortcut="K">«Keep|보존»</Button>
  <Button variant="outline" tone="danger" shortcut="D">«Trash|휴지통»</Button>
  <Button shortcut="↵">«Send|보내기»</Button>
  <Button variant="inverse" shortcut={<><Kbd>⌘</Kbd><Kbd>↵</Kbd></>}>«Run|실행»</Button>
</div>`),
    },
  ],
  props: [
    ['size', "'sm' | 'md'", "'md'", '18 / 22px'],
    ['children', 'ReactNode', '', { en: 'Key label', ko: '키 레이블' }],
    ['ref', 'Ref<HTMLElement>', '', ''],
  ],
  accessibility: [
    { en: 'Renders <kbd>.', ko: '<kbd>로 렌더링합니다.' },
    { en: 'On a button that really has the shortcut, also set aria-keyshortcuts.', ko: '단축키가 실제로 있는 버튼에는 aria-keyshortcuts를 함께 줍니다.' },
  ],
  guidelines: [
    { kind: 'do', text: { en: 'Show only shortcuts that actually work. Hide them on phones.', ko: '실제로 동작하는 단축키만 보입니다. 휴대폰 화면에서는 숨깁니다.' } },
    {
      kind: 'dont',
      text: { en: 'Don\'t write instructions such as "Press K to keep". Put just the key at the end of the button.', ko: '"K 키를 눌러 보존" 같은 안내 문장으로 쓰지 않습니다. 버튼 끝 슬롯에 키만 둡니다.' },
    },
  ],
  tokens: ['--color-surface', '--color-border-strong', '--color-text-secondary', '--radius-xs'],
};

export default doc;
