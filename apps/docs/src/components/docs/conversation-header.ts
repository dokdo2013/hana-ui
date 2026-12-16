import { tr } from '../l10n';
import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 414,
  slug: 'conversation-header',
  name: 'Conversation Header',
  category: 'Chat',
  description: {
    en: 'The head of a conversation in the centre of AppShell.Bar: avatar 24, name and one status line. Fixed height; only the width changes.',
    ko: 'AppShell.Bar 가운데에 두는 대화 머리입니다. 아바타 24, 이름, 상태 한 줄. 높이는 고정, 폭만 바뀝니다.',
  },
  preview: tr(`<div style={{ display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'center' }}>
  <ConversationHeader title="«Hana|하나»" status="«Replying|답하는 중»" onClick={() => {}} />
  <ConversationHeader title="«Duet|듀엣»" onClick={() => {}} />
</div>`),
  usage: `import { AppShell, ConversationHeader } from '@dokdo2013/hana-ui-react';

<AppShell.Bar variant="overlay" center={<ConversationHeader title={room.name} status={room.status} onClick={openSettings} />} />`,
  examples: [],
  anatomy: [
    ['leading', { en: 'Avatar 24. Defaults to an initials Avatar of the title.', ko: '아바타 24. 기본은 제목의 이니셜 Avatar.' }],
    ['title', { en: 'Name, one line.', ko: '이름, 한 줄.' }],
    ['status', { en: 'Optional second line. Without it the name sits alone, same height.', ko: '선택 둘째 줄. 없으면 이름만, 높이는 같음.' }],
  ],
  props: [
    ['title', 'ReactNode', '', ''],
    ['status', 'ReactNode', '', ''],
    ['leading', 'ReactNode | null', 'Avatar xs', ''],
    ['onClick', '(e) => void', '', { en: 'Renders a button (room settings)', ko: '버튼으로 그립니다(방 설정)' }],
    ['href / render', '', '', ''],
  ],
  accessibility: [{ en: 'A button when clickable, otherwise plain text.', ko: '누를 수 있으면 버튼, 아니면 글.' }],
  guidelines: [
    { kind: 'do', text: { en: 'Put it in AppShell.Bar center so it stays truly centred.', ko: 'AppShell.Bar center에 두어 정확히 가운데에 오게 합니다.' } },
    { kind: 'do', text: { en: 'For the floating profile head of a messenger room (large avatar circle and name capsule), use PersonaHeader.', ko: '메신저 방의 떠 있는 프로필 머리(큰 아바타 원과 이름 캡슐)는 PersonaHeader를 씁니다.' } },
  ],
  tokens: ['--size-control-md', '--color-state-hover', '--color-text-tertiary'],
};

export default doc;
