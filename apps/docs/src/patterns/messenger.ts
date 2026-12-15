import { tr } from '../components/l10n';
import type { PatternDoc } from './types';

/** Fixed clock so the example (and the screenshot tests) render the same on every run. */
const CLOCK = `const NOW = new Date(2026, 11, 16, 15, 0);
  const at = (d, h, m) => new Date(2026, 11, d, h, m);`;

const FRAME = `{ width: '100%', height: 600, borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'inset 0 0 0 var(--border-width-thin) var(--color-border)' }`;

const messenger = tr(`function Messenger() {
  ${CLOCK}
  const rooms = [
    { id: 'hana', title: '«Hana|하나»', preview: '«Turned the boiler on.|보일러를 켰습니다.»', time: at(16, 14, 52), running: true },
    { id: 'duet', title: '«Duet|듀엣»', preview: '«Two drafts are ready.|초안 두 개를 준비했습니다.»', time: at(16, 9, 10), unread: 2 },
    { id: 'cube', title: '«Ieum Cube|이음큐브»', preview: '«Meeting moved to Friday.|회의가 금요일로 옮겨졌습니다.»', time: at(12, 18, 0) },
    { id: 'dr', title: '«Dr. Talk|톡톡박사»' },
  ];
  const [room, setRoom] = useState('hana');
  const messages = [
    { id: 1, sender: 'me', time: at(15, 22, 40), text: '«Is the boiler on?|보일러 켜져 있어?»' },
    { id: 2, sender: 'hana', time: at(15, 22, 41), text: '«It is off. It was turned off at 08:10.|꺼져 있습니다. 08:10에 껐습니다.»' },
    { id: 3, sender: 'me', time: at(16, 14, 50), text: '«Turn it on|켜 줘»' },
    { id: 4, sender: 'me', time: at(16, 14, 50), text: '«I will be home at 7|7시에 도착해»' },
    { id: 5, sender: 'hana', time: at(16, 14, 52), text: '«Turned the boiler on.|보일러를 켰습니다.»' },
    { id: 6, sender: 'hana', time: at(16, 14, 52), text: '«The room is 19°C now.|지금 실내는 19°C입니다.»' },
  ];
  const current = rooms.find((r) => r.id === room);
  return (
    <div style={${FRAME}}>
      <AppShell
        contained
        flush
        surface="workspace"
        barPlacement="main"
        sidebar={
          <Sidebar.Root value={room} onValueChange={setRoom} aria-label="«Conversations|대화»">
            <Sidebar.Header>
              <Text variant="headline" style={{ flex: 1 }}>«Messages|메시지»</Text>
              <IconButton label="«New|새 대화»" size="sm"><Plus /></IconButton>
              <AppShell.SidebarToggle placement="sidebar" />
            </Sidebar.Header>
            <Sidebar.Content>
              <Sidebar.Group label="«Pinned|고정»">
                {rooms.slice(0, 1).map((r) => <ConversationListItem key={r.id} value={r.id} title={r.title} preview={r.preview} time={r.time} unread={r.unread} running={r.running} now={NOW} locale="«en|ko»" />)}
              </Sidebar.Group>
              <Sidebar.Group label="«Conversations|대화»">
                {rooms.slice(1).map((r) => <ConversationListItem key={r.id} value={r.id} title={r.title} preview={r.preview} time={r.time} unread={r.unread} running={r.running} now={NOW} locale="«en|ko»" />)}
              </Sidebar.Group>
            </Sidebar.Content>
          </Sidebar.Root>
        }
        bar={
          <AppShell.Bar
            variant="overlay"
            start={<AppShell.SidebarToggle placement="bar" />}
            center={<ConversationHeader title={current.title} status={current.running ? '«Replying|답하는 중»' : undefined} onClick={() => {}} />}
            end={<IconButton label="«More|더 보기»" size="sm"><DotsThree /></IconButton>}
          />
        }
      >
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1, minHeight: 0 }}>
            <Conversation.Root>
              <Conversation.Content>
                {room !== 'hana' ? null : groupMessages(messages).map((e) =>
                  e.type === 'date' ? (
                    <Conversation.DateDivider key={e.key} date={e.date} now={NOW} locale="«en|ko»" />
                  ) : (
                    <Message.Root key={e.key} role={e.item.sender === 'me' ? 'user' : 'assistant'} group={e.group} time={e.item.time} locale="«en|ko»">
                      <Message.Content>{e.item.text}</Message.Content>
                    </Message.Root>
                  ),
                )}
              </Conversation.Content>
              {room !== 'hana' && <Conversation.Empty title={current.title} />}
            </Conversation.Root>
          </div>
          <div style={{ width: '100%', maxWidth: 'var(--container-narrow)', margin: '0 auto', padding: 'var(--space-4) var(--space-6) var(--space-7)', boxSizing: 'border-box' }}>
            <PromptInput.Root>
              <PromptInput.Textarea placeholder="«Message|메시지»" />
              <PromptInput.Toolbar>
                <PromptInput.ToolbarStart><PromptInput.AttachButton /></PromptInput.ToolbarStart>
                <PromptInput.ToolbarEnd><PromptInput.Submit /></PromptInput.ToolbarEnd>
              </PromptInput.Toolbar>
            </PromptInput.Root>
          </div>
        </div>
      </AppShell>
    </div>
  );
}`);

const firstLoad = tr(`<div style={{ width: '100%', maxWidth: 720, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-9)', padding: 'var(--space-6)', boxSizing: 'border-box' }} aria-busy="true" aria-label="«Loading messages|메시지 불러오는 중»">
  <div style={{ display: 'flex', justifyContent: 'flex-end' }}><Skeleton width="42%" height={40} radius="var(--radius-xl)" /></div>
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
    <Skeleton variant="text" lines={1} width="88%" />
    <Skeleton variant="text" lines={1} width="64%" />
  </div>
  <div style={{ display: 'flex', justifyContent: 'flex-end' }}><Skeleton width="30%" height={40} radius="var(--radius-xl)" /></div>
</div>`);

const listRows = tr(`function Rows() {
  ${CLOCK}
  return (
    <div style={{ width: '100%', maxWidth: 320, display: 'flex', flexDirection: 'column', gap: 1 }}>
      <ConversationListItem title="«Hana|하나»" preview="«Turned the boiler on.|보일러를 켰습니다.»" time={at(16, 14, 52)} running now={NOW} locale="«en|ko»" active />
      <ConversationListItem title="«Duet|듀엣»" preview="«Two drafts are ready.|초안 두 개를 준비했습니다.»" time={at(16, 9, 10)} unread={2} now={NOW} locale="«en|ko»" action={<IconButton label="«More|더 보기»" size="xs"><DotsThree /></IconButton>} />
      <ConversationListItem title="«Ieum Cube|이음큐브»" preview="«Meeting moved to Friday.|회의가 금요일로 옮겨졌습니다.»" time={new Date(2025, 10, 6)} now={NOW} locale="«en|ko»" />
      <ConversationListItem title="«Dr. Talk|톡톡박사»" locale="«en|ko»" />
    </div>
  );
}`);

const doc: PatternDoc = {
  order: 75,
  slug: 'messenger',
  title: { en: 'Messenger', ko: '메신저' },
  description: {
    en: 'A room that lasts: people and agents talk in it for days. The list shows every room with a preview and a time, and the conversation shows dates, grouped messages and times.',
    ko: '오래 이어지는 방입니다. 사람과 에이전트가 며칠씩 이야기합니다. 목록은 방마다 미리보기와 시각을, 대화는 날짜, 묶인 메시지, 시각을 보입니다.',
  },
  examples: [
    { title: { en: 'Messenger', ko: '메신저' }, description: { en: 'Pick a room on the left. Rooms without messages keep the same row anatomy.', ko: '왼쪽에서 방을 고릅니다. 메시지가 없는 방도 행 해부가 같습니다.' }, code: messenger, align: 'stretch' },
    { title: { en: 'Conversation List', ko: '대화 목록' }, description: { en: 'Today shows the time, this year the date, older the full date. Running and unread sit at the bottom right.', ko: '오늘은 시각, 올해는 날짜, 그 전은 연도까지. 실행 중과 안 읽음은 오른쪽 아래.' }, code: listRows, align: 'center' },
    { title: { en: 'First Load', ko: '첫 로딩' }, description: { en: 'Before the first page of messages: Skeleton in the shape of three messages.', ko: '메시지 첫 페이지 전: 메시지 세 개 모양의 Skeleton.' }, code: firstLoad, align: 'stretch' },
  ],
  structure: [
    ['AppShell barPlacement="main"', { en: 'Sidebar from top to bottom, Bar over the conversation column. Sidebar header and Bar share one 52px row.', ko: '사이드바는 위에서 아래까지, Bar는 대화 열 위. 사이드바 머리와 Bar가 52px 한 줄.' }],
    ['Sidebar.Header > AppShell.SidebarToggle', { en: 'The one sidebar button while the sidebar is open.', ko: '사이드바가 열려 있을 때의 유일한 사이드바 버튼.' }],
    ['Sidebar.Group > ConversationListItem', { en: 'Pinned rooms, then the rest by last message.', ko: '고정한 방, 그다음 마지막 메시지 순.' }],
    ['AppShell.Bar variant="overlay"', { en: 'Main surface, no border. A soft fade appears below once the conversation scrolls.', ko: '본문 표면, 경계선 없음. 대화가 스크롤되면 아래에 부드러운 페이드.' }],
    ['AppShell.Bar start > AppShell.SidebarToggle placement="bar"', { en: 'Shown only while the sidebar is closed or on narrow screens.', ko: '사이드바가 닫혔거나 좁은 화면에서만.' }],
    ['AppShell.Bar center > ConversationHeader', { en: 'Avatar 24, name and one status line. Truly centred.', ko: '아바타 24, 이름, 상태 한 줄. 정확히 가운데.' }],
    ['Conversation.DateDivider', { en: 'Before the first message of each day (groupMessages inserts it).', ko: '날마다 첫 메시지 앞(groupMessages가 넣음).' }],
    ['Conversation.UnreadDivider', { en: 'Before the first unread message, once.', ko: '안 읽은 첫 메시지 앞, 한 번.' }],
    ['Message.Root group time', { en: 'Same sender within 5 minutes forms a group. Time under the last message of the group.', ko: '같은 보낸이가 5분 안이면 한 묶음. 시각은 묶음 마지막 아래.' }],
    ['PromptInput', { en: 'One composer per app, same anatomy in every room.', ko: '앱마다 작성창 하나, 모든 방에서 같은 해부.' }],
  ],
  specs: [
    [{ en: 'Bar', ko: 'Bar' }, { en: '`--shell-bar-height` 52px, same as `Sidebar.Header`. Centre title within 1px of the real centre.', ko: '`--shell-bar-height` 52px, `Sidebar.Header`와 같음. 가운데 제목은 실제 가운데에서 1px 안.' }],
    [{ en: 'Fade', ko: '페이드' }, { en: '`--space-6` (16px) below the overlay Bar, only after the conversation scrolls. None at scroll 0.', ko: 'overlay Bar 아래 `--space-6`(16px), 대화가 스크롤된 뒤에만. 스크롤 0이면 없음.' }],
    [{ en: 'List row', ko: '목록 행' }, { en: 'Height 64, Avatar 40, title one line with time on the right, preview one line. No preview: "No messages" in tertiary text at the same height.', ko: '높이 64, 아바타 40, 제목 한 줄과 오른쪽 시각, 미리보기 한 줄. 미리보기가 없으면 같은 높이에 tertiary 글 "대화 없음".' }],
    [{ en: 'List time', ko: '목록 시각' }, { en: 'Today "3:12 PM", this year "Dec 15", older "11/6/2025" (ko: 오후 3:12, 12/15, 2025. 11. 6.).', ko: '오늘 "오후 3:12", 올해 "12/15", 그 전 "2025. 11. 6."' }],
    [{ en: 'Rhythm', ko: '리듬' }, { en: 'Body 15px / 1.65. `--space-9` (32px) between turns, `--space-3` (6px) inside a group. `--space-6` above the first message.', ko: '본문 15px / 1.65. 차례 사이 `--space-9`(32px), 묶음 안 `--space-3`(6px). 첫 메시지 위 `--space-6`.' }],
    [{ en: 'Group', ko: '묶음' }, { en: 'Same sender, at most 5 minutes apart, same day: `groupMessages(items, { gapMinutes: 5 })`.', ko: '같은 보낸이, 5분 안, 같은 날: `groupMessages(items, { gapMinutes: 5 })`.' }],
    [{ en: 'Date', ko: '날짜' }, { en: 'Today, Yesterday, "Mon, Dec 15", "Nov 6, 2025" (ko: 오늘, 어제, 12월 15일 (월), 2025년 11월 6일). Caption, no line.', ko: '오늘, 어제, 12월 15일 (월), 2025년 11월 6일. 캡션, 줄 없음.' }],
    [{ en: 'Identity', ko: '정체성' }, { en: 'A brand icon when the room has one, otherwise initials Avatar (tone from a name hash). Never the app logo for another entity.', ko: '브랜드 아이콘이 있으면 그것, 없으면 이니셜 Avatar(이름 해시 톤). 다른 개체에 앱 로고를 쓰지 않습니다.' }],
    [{ en: 'Composer', ko: '작성창' }, { en: 'Same column as the messages, `--container-narrow` (720px), padding `--space-4` `--space-6` `--space-7`.', ko: '메시지와 같은 열, `--container-narrow`(720px), 여백 `--space-4` `--space-6` `--space-7`.' }],
  ],
  guidelines: [
    { kind: 'do', text: { en: 'Fetch the last message for every room so every row has a preview and a time.', ko: '방마다 마지막 메시지를 가져와 모든 행에 미리보기와 시각을 둡니다.' } },
    { kind: 'do', text: { en: 'Show the first load as message-shaped Skeleton, never an empty column.', ko: '첫 로딩은 메시지 모양 Skeleton으로. 빈 열을 보이지 않습니다.' } },
    { kind: 'dont', text: { en: 'Float a pill or a large logo block over the conversation as its header.', ko: '대화 위에 떠 있는 알약이나 큰 로고 블록을 머리로 쓰지 않습니다.' } },
    { kind: 'dont', text: { en: 'Change the composer anatomy per room. Leave out a button the room cannot use, keep the rows.', ko: '방마다 작성창 해부를 바꾸지 않습니다. 쓸 수 없는 버튼은 빼고 줄 수는 그대로.' } },
    { kind: 'dont', text: { en: 'Use the task thread layout (AI Conversation) for a room that lasts: it has no dates or times.', ko: '오래 이어지는 방에 작업 스레드 틀(AI Conversation)을 쓰지 않습니다. 날짜와 시각이 없습니다.' } },
  ],
  components: ['app-shell', 'sidebar', 'conversation-list-item', 'conversation-header', 'conversation', 'message', 'avatar', 'prompt-input', 'skeleton'],
};

export default doc;
