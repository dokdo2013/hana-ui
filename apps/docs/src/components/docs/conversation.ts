import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 410,
  slug: 'conversation',
  name: 'Conversation',
  category: 'Chat',
  description: '대화 스크롤 영역입니다. 맨 아래에 있으면 새 메시지를 따라 내려가고, 위로 올리면 맨 아래로 가는 버튼이 나타납니다.',
  preview: `function Preview() {
  const [items, setItems] = useState(['첫 메시지', '두 번째 답']);
  return (
    <div style={{ width: '100%', maxWidth: 600, height: 320, border: '1px solid var(--color-border)', borderRadius: 16, overflow: 'hidden' }}>
      <Conversation.Root>
        <Conversation.Content>
          {items.map((t, i) => (
            <Message.Root key={i} role={i % 2 ? 'assistant' : 'user'}>
              <Message.Content>{t}</Message.Content>
            </Message.Root>
          ))}
          <div><Button size="sm" variant="secondary" onClick={() => setItems([...items, '새 메시지 ' + (items.length + 1)])}>메시지 추가</Button></div>
        </Conversation.Content>
        <Conversation.ScrollButton />
      </Conversation.Root>
    </div>
  );
}`,
  previewAlign: 'stretch',
  usage: `import { Conversation } from '@dokdo2013/hana-ui-react';

<Conversation.Root>
  <Conversation.Content>{messages}</Conversation.Content>
  <Conversation.ScrollButton />
</Conversation.Root>`,
  examples: [
    {
      title: '스트리밍 따라가기',
      description: '맨 아래 근처(threshold, 기본 80px)에 있으면 답이 길어지는 동안 따라 내려갑니다. 위로 올려 읽는 중이면 따라가지 않습니다.',
      align: 'stretch',
      code: `function Streaming() {
  const words = '하나는 사람을 돕는 에이전트입니다. 집 기기를 다루고, 코드를 고치고, 일정을 챙깁니다. 답이 길어져도 맨 아래에 있으면 화면이 따라 내려가고, 위로 올려 읽는 중이면 그대로 둡니다. '.repeat(4).split(' ');
  const [n, setN] = useState(0);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setN((x) => Math.min(words.length, x + 1)), 60);
    return () => clearInterval(t);
  }, [on]);
  useEffect(() => { if (on && n >= words.length) setOn(false); }, [n, on]);
  return (
    <div style={{ width: '100%', maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ height: 300, border: '1px solid var(--color-border)', borderRadius: 16, overflow: 'hidden' }}>
        <Conversation.Root>
          <Conversation.Content>
            <Message.Root role="user"><Message.Content>하나가 뭐야?</Message.Content></Message.Root>
            <Message.Root role="assistant">
              <Message.Content><Markdown streaming={on}>{words.slice(0, n).join(' ')}</Markdown></Message.Content>
            </Message.Root>
          </Conversation.Content>
          <Conversation.ScrollButton />
        </Conversation.Root>
      </div>
      <div><Button size="sm" variant="secondary" onClick={() => { setN(0); setOn(true); }}>답 받기</Button></div>
    </div>
  );
}`,
    },
    {
      title: { en: 'Dates and Unread', ko: '날짜와 안 읽음' },
      description: { en: 'groupMessages() inserts a date entry when the day changes. Put UnreadDivider once, before the first unread message.', ko: 'groupMessages()가 날이 바뀌면 날짜 항목을 넣습니다. UnreadDivider는 안 읽은 첫 메시지 앞에 한 번.' },
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 600, height: 300, border: '1px solid var(--color-border)', borderRadius: 16, overflow: 'hidden' }}>
  <Conversation.Root>
    <Conversation.Content>
      <Conversation.DateDivider date={new Date(2026, 11, 15)} now={new Date(2026, 11, 16, 15, 0)} />
      <Message.Root role="user" time={new Date(2026, 11, 15, 22, 40)}><Message.Content>보일러 켜져 있어?</Message.Content></Message.Root>
      <Conversation.UnreadDivider />
      <Conversation.DateDivider date={new Date(2026, 11, 16)} now={new Date(2026, 11, 16, 15, 0)} />
      <Message.Root role="assistant" time={new Date(2026, 11, 16, 8, 10)}><Message.Content>꺼져 있습니다.</Message.Content></Message.Root>
    </Conversation.Content>
  </Conversation.Root>
</div>`,
    },
    {
      title: '빈 상태',
      description: 'Conversation.Empty는 가운데에 놓입니다. 제안 칩 같은 것을 children으로 둡니다.',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 600, height: 320, border: '1px solid var(--color-border)', borderRadius: 16, overflow: 'hidden' }}>
  <Conversation.Root>
    <Conversation.Empty title="무엇을 도와드릴까요?">
      <Suggestions layout="wrap" style={{ justifyContent: 'center' }}>
        <Suggestion>오늘 일정</Suggestion>
        <Suggestion>보일러 켜 줘</Suggestion>
        <Suggestion>어제 통화 요약</Suggestion>
      </Suggestions>
    </Conversation.Empty>
  </Conversation.Root>
</div>`,
    },
  ],
  anatomy: [
    ['Conversation.DateDivider', '날짜가 바뀌는 자리. 가운데 작은 글(오늘·어제·12월 15일 (월)·2025년 11월 6일), 줄 없음.'],
    ['Conversation.UnreadDivider', '안 읽은 첫 메시지 앞. 강조색 얇은 선과 "새 메시지".'],
    ['Conversation.Root', '스크롤 영역과 맨 아래 따라가기. 부모가 높이를 정합니다.'],
    ['Conversation.Content', '가운데 읽기 폭(--container-narrow)의 메시지 열.'],
    ['Conversation.Empty', '빈 대화 영역.'],
    ['Conversation.ScrollButton', '맨 아래에서 벗어나면 아래 가운데에 나타나는 둥근 버튼.'],
  ],
  props: [
    ['Root threshold', 'number', '80', '맨 아래로 보는 거리(px)'],
    ['Root stickToBottom', 'boolean', 'true', '맨 아래에 있을 때 새 내용을 따라갑니다.'],
    ['Root initialScroll', "'bottom' | 'top'", "'bottom'", ''],
    ['Root onAtBottomChange', '(atBottom: boolean) => void', '', ''],
    ['Root viewportProps', 'HTMLAttributes', '', '스크롤 요소에 붙일 props'],
    ['Empty leading / title / description', 'ReactNode', '', ''],
    ['DateDivider date', 'Date | string | number', '', '그날 첫 메시지 시각'],
    ['DateDivider locale / now', 'string / Date', "'ko' / 지금", ''],
    ['UnreadDivider label / locale', 'ReactNode / string', "'새 메시지'", ''],
    ['ScrollButton label', 'string', "'Scroll to bottom'", ''],
    ['useConversation()', '{ atBottom, scrollToBottom(behavior?), scrollRef }', '', '보낸 뒤 맨 아래로 내릴 때 씁니다.'],
  ],
  accessibility: ['스크롤 요소는 role="log", aria-live="polite"입니다.', '움직임 줄이기에서는 맨 아래로 이동이 바로 됩니다.'],
  guidelines: [
    { kind: 'do', text: '보낸 직후에는 useConversation().scrollToBottom()으로 내립니다.' },
    { kind: 'dont', text: '사용자가 위로 올려 읽는 중에 새 답이 왔다고 강제로 내리지 않습니다.' },
  ],
  tokens: ['--container-narrow', '--color-surface-overlay', '--shadow-md', '--z-index-sticky'],
};

export default doc;
