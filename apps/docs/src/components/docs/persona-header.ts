import { tr } from '../l10n';
import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 415,
  slug: 'persona-header',
  name: 'Persona Header',
  category: 'Chat',
  description: {
    en: 'The head of a messenger room, floating over the conversation: a 56 profile circle in the centre with the name capsule under it, and start and end slots.',
    ko: '대화 위에 떠 있는 메신저 방 머리입니다. 가운데 56 프로필 원, 그 아래 이름 캡슐, 좌우 자리.',
  },
  preview: tr(`<div style={{ position: 'relative', width: '100%', height: 220, borderRadius: 'var(--radius-xl)', overflow: 'hidden', background: 'var(--color-surface)', boxShadow: 'inset 0 0 0 var(--border-width-thin) var(--color-border)' }}>
  <PersonaHeader
    title="«Hana|하나»"
    status="«Replying|답하는 중»"
    start={<IconButton label="«Open sidebar|사이드바 열기»" size="sm" variant="plain"><Icon name="menu-open" size="sm" /></IconButton>}
    end={<IconButton label="«More|더 보기»" size="sm" variant="soft"><Icon name="more-horizontal" size="sm" /></IconButton>}
  />
</div>`),
  usage: `import { Conversation, PersonaHeader } from '@dokdo2013/hana-ui-react';

// The parent needs position: relative. The header floats over the next sibling,
// and Conversation.Content inside that sibling starts below the header.
<section style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column' }}>
  <PersonaHeader title={room.name} status={room.activity} start={<AppShell.SidebarToggle placement="bar" />} end={<RoomMenu />} />
  <div style={{ flex: 1, minHeight: 0 }}>
    <Conversation.Root>
      <Conversation.Content>{messages}</Conversation.Content>
    </Conversation.Root>
  </div>
</section>`,
  examples: [
    {
      title: { en: 'Without Status', ko: '상태 없음' },
      description: { en: 'Without a status the capsule tightens to one line of the name.', ko: '상태가 없으면 캡슐이 이름 한 줄 높이로 조입니다.' },
      code: tr(`<div style={{ position: 'relative', width: '100%', height: 200, borderRadius: 'var(--radius-xl)', overflow: 'hidden', background: 'var(--color-surface)', boxShadow: 'inset 0 0 0 var(--border-width-thin) var(--color-border)' }}>
  <PersonaHeader title="«Duet|듀엣»" end={<IconButton label="«More|더 보기»" size="sm" variant="soft"><Icon name="more-horizontal" size="sm" /></IconButton>} />
</div>`),
      align: 'stretch',
    },
    {
      title: { en: 'Brand Avatar', ko: '브랜드 아바타' },
      description: { en: 'A room with a provider shows the logo inside the circle.', ko: '공급사가 있는 방은 원 안에 로고를 둡니다.' },
      code: tr(`<div style={{ position: 'relative', width: '100%', height: 200, borderRadius: 'var(--radius-xl)', overflow: 'hidden', background: 'var(--color-surface)', boxShadow: 'inset 0 0 0 var(--border-width-thin) var(--color-border)' }}>
  <PersonaHeader title="Claude" status="«Thinking|생각하는 중»" avatar={<BrandIcon name="claude" variant="color" size={36} />} />
</div>`),
      align: 'stretch',
    },
    {
      title: { en: 'Scrim', ko: '스크림' },
      description: { en: 'scrim lays a band behind the head that fades from the main background to transparent, so scrolled messages do not show through. Off by default.', ko: 'scrim은 머리 뒤에 본문 배경색에서 투명으로 사라지는 띠를 깔아, 스크롤된 메시지가 비치지 않게 합니다. 기본은 꺼짐.' },
      code: tr(`<div style={{ position: 'relative', width: '100%', height: 220, borderRadius: 'var(--radius-xl)', overflow: 'hidden', background: 'var(--color-surface)', boxShadow: 'inset 0 0 0 var(--border-width-thin) var(--color-border)' }}>
  <PersonaHeader scrim title="«Hana|하나»" status="«Replying|답하는 중»" end={<IconButton label="«More|더 보기»" size="sm" variant="soft"><Icon name="more-horizontal" size="sm" /></IconButton>} />
  <div style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
    <Text color="secondary">«Turned the boiler on. The room is 19°C now, and it will reach 22°C in about forty minutes.|보일러를 켰습니다. 지금 실내는 19°C이고, 40분쯤 뒤 22°C가 됩니다.»</Text>
    <Text color="secondary">«I will turn it off when you leave home.|집을 나가시면 끄겠습니다.»</Text>
  </div>
</div>`),
      align: 'stretch',
    },
  ],
  anatomy: [
    ['header', { en: 'Floats over the conversation (absolute, inset space-5 space-4). Three columns: minmax(0, 1fr) auto minmax(0, 1fr), so the centre stays centred.', ko: '대화 위에 떠 있습니다(absolute, inset space-5 space-4). 세 칸 minmax(0, 1fr) auto minmax(0, 1fr)이라 가운데가 늘 가운데입니다.' }],
    ['start', { en: 'Left slot, e.g. the sidebar toggle.', ko: '왼쪽 자리. 예: 사이드바 여는 버튼.' }],
    ['avatar', { en: '56 circle, padding space-1, surface, thin border and shadow-sm. Sits above the capsule.', ko: '56 원, 안쪽 space-1, surface, 얇은 테두리와 shadow-sm. 캡슐 위에 올라옵니다.' }],
    ['capsule', { en: 'Name and optional status. Overlaps the circle by space-5. Translucent surface 72% with blur 16px. radius md, lg with a status.', ko: '이름과 선택 상태. 원과 space-5만큼 겹칩니다. 반투명 surface 72%, blur 16px. radius md, 상태가 있으면 lg.' }],
    ['end', { en: 'Right slot. IconButton here is round.', ko: '오른쪽 자리. 여기의 IconButton은 원형입니다.' }],
  ],
  props: [
    ['title', 'ReactNode', '', { en: 'Name, one line (h1 by default)', ko: '이름, 한 줄(기본 h1)' }],
    ['status', 'ReactNode', '', { en: 'Optional status line. Sets data-status="active" on the capsule', ko: '선택 상태 줄. 캡슐에 data-status="active"' }],
    ['avatar', 'ReactNode | null', 'Avatar 48', { en: 'Content of the 56 circle. Defaults to an initials Avatar of the title', ko: '56 원 안 내용. 기본은 제목의 이니셜 Avatar' }],
    ['start / end', 'ReactNode', '', { en: 'Left and right slots', ko: '왼쪽·오른쪽 자리' }],
    ['titleAs', 'ElementType', "'h1'", ''],
    ['scrim', 'boolean', 'false', { en: 'Band behind the head fading from the main background to transparent. Sets data-scrim', ko: '머리 뒤 본문 배경색에서 투명으로 사라지는 띠. data-scrim'}],
  ],
  accessibility: [
    { en: 'A header landmark with the name as h1. Put it inside the conversation section so the landmark belongs to the room.', ko: 'header 랜드마크, 이름은 h1. 대화 영역 안에 두어 그 방의 머리가 되게 합니다.' },
  ],
  guidelines: [
    { kind: 'do', text: { en: 'Give the parent position: relative and put the conversation in the next sibling, so the first message starts below the head.', ko: '부모에 position: relative를 주고 대화를 바로 뒤 형제에 둡니다. 첫 메시지가 머리 아래에서 시작합니다.' } },
    { kind: 'do', text: { en: 'Use it for a room that lasts (Messenger). The top bar head of other screens is ConversationHeader.', ko: '오래 이어지는 방(Messenger)에 씁니다. 다른 화면의 위 바 머리는 ConversationHeader입니다.' } },
    { kind: 'dont', text: { en: 'Change the circle size, the capsule overlap or the glass background per app. It is an approved design.', ko: '앱마다 원 크기, 캡슐 겹침, 유리 배경을 바꾸지 않습니다. 승인된 디자인입니다.' } },
  ],
  tokens: ['--space-5', '--space-1', '--radius-full', '--radius-md', '--radius-lg', '--color-surface', '--shadow-sm', '--z-index-sticky'],
};

export default doc;
