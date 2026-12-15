import { tr } from '../l10n';
import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 412,
  slug: 'conversation-list-item',
  name: 'Conversation List Item',
  category: 'Chat',
  description: {
    en: 'One row of a conversation list: avatar, title, last time, one line of preview, unread count and running state. Always 64px tall.',
    ko: '대화 목록 한 행입니다. 아바타, 제목, 마지막 시각, 미리보기 한 줄, 안 읽음, 실행 중 상태. 높이는 늘 64px입니다.',
  },
  preview: tr(`function Preview() {
  const NOW = new Date(2026, 11, 16, 15, 0);
  return (
    <div style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 1 }}>
      <ConversationListItem title="«Hana|하나»" preview="«Turned the boiler on.|보일러를 켰습니다.»" time={new Date(2026, 11, 16, 14, 52)} running now={NOW} locale="«en|ko»" active />
      <ConversationListItem title="«Duet|듀엣»" preview="«Two drafts are ready.|초안 두 개를 준비했습니다.»" time={new Date(2026, 11, 15, 9, 10)} unread={2} now={NOW} locale="«en|ko»" />
      <ConversationListItem title="«Dr. Talk|톡톡박사»" locale="«en|ko»" />
    </div>
  );
}`),
  usage: `import { ConversationListItem } from '@dokdo2013/hana-ui-react';

<Sidebar.Group label="Conversations">
  {rooms.map((r) => (
    <ConversationListItem key={r.id} value={r.id} title={r.name} preview={r.last?.text} time={r.last?.at} unread={r.unread} />
  ))}
</Sidebar.Group>`,
  examples: [
    {
      title: 'Action',
      description: { en: 'An action (a ⋯ Menu) takes the place of the time on hover and focus. On touch it is always there.', ko: 'action(⋯ Menu)은 hover·포커스 때 시각 자리에 나옵니다. 터치에서는 늘 보입니다.' },
      code: tr(`<div style={{ width: '100%', maxWidth: 320 }}>
  <ConversationListItem title="«Hana|하나»" preview="«Turned the boiler on.|보일러를 켰습니다.»" time={new Date(2026, 11, 16, 14, 52)} now={new Date(2026, 11, 16, 15, 0)} locale="«en|ko»" action={<IconButton label="«More|더 보기»" size="xs"><DotsThree /></IconButton>} />
</div>`),
    },
  ],
  anatomy: [
    ['leading', { en: 'Avatar 40. Defaults to an initials Avatar of the title.', ko: '아바타 40. 기본은 제목의 이니셜 Avatar.' }],
    ['title + time', { en: 'One line, time on the right.', ko: '한 줄, 시각은 오른쪽.' }],
    ['preview + meta', { en: 'One line of the last message, unread Badge and running StatusDot on the right.', ko: '마지막 메시지 한 줄, 오른쪽에 안 읽음 Badge와 실행 중 StatusDot.' }],
    ['action', { en: 'Shown on hover or focus in place of the time.', ko: 'hover·포커스 때 시각 자리에.' }],
  ],
  props: [
    ['title', 'ReactNode', '', ''],
    ['preview', 'ReactNode', '', { en: 'Empty: emptyPreview in tertiary text at the same height', ko: '없으면 같은 높이에 tertiary 글 emptyPreview' }],
    ['time', 'Date | string | number', '', { en: 'Today 3:12 PM, this year Dec 15, older 11/6/2025', ko: '오늘 오후 3:12, 올해 12/15, 그 전 2025. 11. 6.' }],
    ['timeLabel', 'ReactNode', '', ''],
    ['leading', 'ReactNode | null', 'Avatar', ''],
    ['unread', 'number', '0', ''],
    ['running', 'boolean', 'false', ''],
    ['action', 'ReactNode', '', ''],
    ['active / value', 'boolean / string', '', { en: 'Selected. value matches Sidebar.Root value', ko: '고른 행. Sidebar.Root value와 맞으면' }],
    ['emptyPreview', 'ReactNode', "'No messages'", ''],
    ['locale / now', 'string / Date', "'ko' / now", ''],
    ['href / render / onClick / onLongPress', '', '', ''],
  ],
  accessibility: [
    { en: 'A button (or link with href/render) with aria-current="page" when active.', ko: '버튼(href·render면 링크), 고른 행은 aria-current="page".' },
    { en: 'The time is a <time> with an ISO dateTime.', ko: '시각은 ISO dateTime을 가진 <time>.' },
  ],
  guidelines: [
    { kind: 'do', text: { en: 'Give every row a preview and a time. Fix missing data in the data, not in the row.', ko: '모든 행에 미리보기와 시각을 둡니다. 모자란 데이터는 데이터에서 고칩니다.' } },
    { kind: 'dont', text: { en: 'Mix row anatomies in one group (some with previews, some name only).', ko: '한 묶음에 해부가 다른 행을 섞지 않습니다(어떤 행은 미리보기, 어떤 행은 이름만).' } },
    { kind: 'dont', text: { en: 'Use the app logo as the avatar of another entity.', ko: '다른 개체의 아바타로 앱 로고를 쓰지 않습니다.' } },
  ],
  tokens: ['--color-state-hover', '--color-surface-secondary', '--color-text-tertiary', '--color-avatar-1-bg'],
};

export default doc;
