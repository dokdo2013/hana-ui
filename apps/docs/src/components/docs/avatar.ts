import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 280,
  slug: 'avatar',
  name: 'Avatar',
  category: 'Data Display',
  description: '사람·방·채널을 사진이나 이니셜로 보여 줍니다.',
  primitive: 'Avatar',
  preview: `<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
  <Avatar name="하나" />
  <Avatar name="Hyeonwoo Kim" />
  <Avatar name="Studio" shape="square" />
  <Avatar name="깨진 이미지" src="/missing.png" />
</div>`,
  usage: `import { Avatar } from '@dokdo2013/hana-ui-react';

<Avatar src={user.photo} name={user.name} />`,
  examples: [
    {
      title: 'Sizes',
      description: 'xs 24, sm 32, md 40, lg 56px. 숫자를 주면 그 px 크기로 렌더링합니다. 텍스트 크기는 지름을 따라갑니다.',
      code: `<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
  <Avatar name="하나" size="xs" />
  <Avatar name="하나" size="sm" />
  <Avatar name="하나" size={34} />
  <Avatar name="하나" size="md" />
  <Avatar name="하나" size="lg" />
  <Avatar name="하나" size={72} />
</div>`,
    },
    {
      title: 'Fallback',
      description: '이미지가 없거나 불러오지 못하면 이니셜을 보여 줍니다. 한글은 첫 문자, 로마자는 두 단어의 첫 문자입니다. fallback으로 로고·아이콘을 넣을 수 있습니다.',
      code: `<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
  <Avatar name="김하나" src="/missing.png" />
  <Avatar name="Base UI" />
  <Avatar name="집" fallback={<House />} />
</div>`,
    },
    {
      title: 'Shape',
      code: `<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
  <Avatar name="SOOP" shape="square" size="sm" />
  <Avatar name="SOOP" shape="square" />
  <Avatar name="SOOP" shape="square" size="lg" />
</div>`,
    },
    {
      title: 'Decorative',
      description: 'name이 없으면 장식(aria-hidden)입니다. 옆에 이름 텍스트가 있는 행에서 씁니다.',
      code: `<Text variant="label" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
  <Avatar size="sm" fallback={<User />} />하나
</Text>`,
    },
  ],
  props: [
    ['src', 'string', '', '이미지 주소'],
    ['name', 'string', '', '접근성 이름과 이니셜. 없으면 장식'],
    ['size', "'xs' | 'sm' | 'md' | 'lg' | number", "'md'", '24 / 32 / 40 / 56px 또는 px'],
    ['shape', "'circle' | 'square'", "'circle'", ''],
    ['fallback', 'ReactNode', '', '이니셜 대신 렌더링할 내용'],
    ['tone', "'auto' | 'neutral' | 1..8", "'auto'", '이니셜 바탕. auto는 이름 해시로 --color-avatar-1..8 중 하나'],
    ['ref', 'Ref<HTMLSpanElement>', '', ''],
  ],
  accessibility: ['name이 있으면 role="img"와 aria-label, 없으면 aria-hidden입니다.', '이미지 alt는 비웁니다(이름은 바깥이 가집니다).'],
  guidelines: [
    { kind: 'do', text: '사람·방·채널처럼 주체가 있는 행에만 씁니다.' },
    { kind: 'dont', text: '아이콘 박스 대용으로 행마다 두지 않습니다.' },
    { kind: 'dont', text: '서로 다른 사람·방에 같은 앱 로고를 대체 이미지로 쓰지 않습니다. 이미지가 없으면 이니셜 톤을 씁니다.' },
  ],
  tokens: ['--color-avatar-1-bg … --color-avatar-8-bg', '--color-avatar-1-fg … --color-avatar-8-fg', '--color-surface-tertiary', '--color-text-secondary', '--radius-full', '--radius-xs/sm/lg'],
};

export default doc;
