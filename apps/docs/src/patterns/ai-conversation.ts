import { tr } from '../components/l10n';
import type { PatternDoc } from './types';

/** frame: outer style of the chat screen (a flex column with a height). */
export const chatCode = (frame: string, withAttach = true) =>
  tr(`function HanaChat() {
  const [msgs, setMsgs] = useState([
    { id: 1, role: 'user', text: '«Is the boiler on?|보일러 켜져 있어?»' },
    {
      id: 2, role: 'assistant', thinkMs: 4000, toolMs: 1200,
      thought: '«The last command was off at 08:10. Check the room temperature too.|마지막 명령은 08:10 꺼짐. 실내 온도도 본다.»',
      tools: [['home_status', '«boiler|보일러»'], ['home_history', '«boiler, last 3|보일러, 최근 3개»']],
      text: '«It is **off**. It was turned off at 08:10 when you left, and the room is 21.5°C.|**꺼져** 있습니다. 08:10에 나가실 때 껐고, 실내는 21.5°C입니다.»',
    },
  ]);
  const [status, setStatus] = useState('idle');
  const timer = useRef(null);
  const send = (value) => {
    const id = Date.now();
    setMsgs((m) => [
      ...m,
      { id, role: 'user', text: value },
      { id: id + 1, role: 'assistant', pending: true, startedAt: id, thought: '«Turn the boiler on, then confirm.|보일러를 켜고 확인한다.»', tools: [['home_act', '«boiler on|보일러 켜기»']], text: '' },
    ]);
    setStatus('streaming');
    timer.current = setTimeout(() => {
      setMsgs((m) => m.map((x) => (x.id === id + 1 ? { ...x, pending: false, toolMs: Date.now() - id, text: '«Turned the boiler **on**.|보일러를 **켰습니다**.»' } : x)));
      setStatus('idle');
    }, 1800);
  };
  const stop = () => {
    clearTimeout(timer.current);
    setStatus('idle');
    setMsgs((m) => m.map((x) => (x.pending ? { ...x, pending: false, stopped: true, toolMs: Date.now() - x.startedAt } : x)));
  };
  return (
    <div style={${frame}}>
      <div style={{ flex: 1, minHeight: 0 }}>
        <Conversation.Root>
          <Conversation.Content>
            {msgs.map((m) =>
              m.role === 'user' ? (
                <Message.Root key={m.id} role="user">
                  <Message.Content>{m.text}</Message.Content>
                </Message.Root>
              ) : (
                <Message.Root key={m.id} role="assistant">
                  <Reasoning streaming={m.pending} duration={m.thinkMs}>{m.thought}</Reasoning>
                  <ToolSteps status={m.pending ? 'running' : m.stopped ? 'stopped' : 'done'} startedAt={m.startedAt} duration={m.toolMs}>
                    {m.tools.map(([name, target]) => (
                      <ToolCall key={name} name={name} target={target} status={m.pending ? 'running' : m.stopped ? 'stopped' : 'done'} />
                    ))}
                  </ToolSteps>
                  {m.text && (
                    <Message.Content>
                      <Markdown>{m.text}</Markdown>
                    </Message.Content>
                  )}
                  {m.text && (
                    <Message.Footer>
                      <MessageActions>
                        <MessageActions.Copy value={m.text} />
                        <MessageActions.Action label="«Regenerate|다시 생성»"><ArrowClockwise /></MessageActions.Action>
                      </MessageActions>
                    </Message.Footer>
                  )}
                </Message.Root>
              ),
            )}
          </Conversation.Content>
          <Conversation.ScrollButton />
        </Conversation.Root>
      </div>
      <div style={{ width: '100%', maxWidth: 'var(--container-narrow)', margin: '0 auto', padding: '0 var(--space-6) var(--space-6)', boxSizing: 'border-box' }}>
        <PromptInput.Root onSubmit={send} status={status} onStop={stop}>
          <PromptInput.Textarea placeholder="«Ask Hana|하나에게 묻기»" />
          <PromptInput.Toolbar>
            <PromptInput.ToolbarStart>${withAttach ? '<PromptInput.AttachButton />' : ''}</PromptInput.ToolbarStart>
            <PromptInput.ToolbarEnd>
              <PromptInput.Submit />
            </PromptInput.ToolbarEnd>
          </PromptInput.Toolbar>
        </PromptInput.Root>
      </div>
    </div>
  );
}`);

const CHAT_FRAME = `{ width: '100%', height: 560, display: 'flex', flexDirection: 'column', background: 'var(--color-background)', border: 'var(--border-width-thin) solid var(--color-border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }`;

const empty = tr(`<div style={{ width: '100%', height: 360, display: 'flex', flexDirection: 'column', background: 'var(--color-background)', border: 'var(--border-width-thin) solid var(--color-border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
  <div style={{ flex: 1, minHeight: 0 }}>
    <Conversation.Root>
      <Conversation.Empty title="«What can I help with?|무엇을 도와드릴까요?»">
        <Suggestions layout="wrap" style={{ justifyContent: 'center' }}>
          <Suggestion>«Today's schedule|오늘 일정»</Suggestion>
          <Suggestion>«Turn on the boiler|보일러 켜 줘»</Suggestion>
          <Suggestion>«Summarize yesterday's calls|어제 통화 요약»</Suggestion>
        </Suggestions>
      </Conversation.Empty>
    </Conversation.Root>
  </div>
  <div style={{ width: '100%', maxWidth: 'var(--container-narrow)', margin: '0 auto', padding: '0 var(--space-6) var(--space-6)', boxSizing: 'border-box' }}>
    <PromptInput.Root>
      <PromptInput.Textarea placeholder="«Ask Hana|하나에게 묻기»" />
      <PromptInput.Toolbar>
        <PromptInput.ToolbarEnd>
          <PromptInput.Submit />
        </PromptInput.ToolbarEnd>
      </PromptInput.Toolbar>
    </PromptInput.Root>
  </div>
</div>`);

const doc: PatternDoc = {
  order: 70,
  slug: 'ai-conversation',
  title: { en: 'AI Conversation', ko: 'AI 대화' },
  description: {
    en: 'A chat with an agent that thinks, calls tools and answers. The answer comes first; thinking and tool steps stay folded above it.',
    ko: '생각하고, 도구를 부르고, 답하는 에이전트와의 대화입니다. 답이 먼저 보이고, 생각과 도구 단계는 그 위에 접혀 있습니다.',
  },
  examples: [
    {
      title: { en: 'Conversation', ko: '대화' },
      description: { en: 'Send a message: thinking and the tool step run, then the answer arrives. Stop is available while it runs.', ko: '메시지를 보내면 생각과 도구 단계가 실행된 뒤 답이 옵니다. 실행 중에는 Stop으로 멈출 수 있습니다.' },
      code: chatCode(CHAT_FRAME),
      align: 'stretch',
    },
    {
      title: { en: 'Empty Conversation', ko: '빈 대화' },
      description: { en: 'Before the first message: a short title and a few suggestions, centered.', ko: '첫 메시지 전: 짧은 제목과 제안 몇 개를 가운데에.' },
      code: empty,
      align: 'stretch',
    },
  ],
  structure: [
    ['Conversation.Root > Conversation.Content', { en: 'The scrolling column. Follows new text while at the bottom.', ko: '스크롤되는 열. 맨 아래에 있으면 새 텍스트를 따라갑니다.' }],
    ['Message.Root role="user"', { en: 'Bubble on the right.', ko: '오른쪽 말풍선.' }],
    ['Message.Root role="assistant"', { en: 'Full width, no background. Inside, in this order:', ko: '전체 폭, 배경 없음. 안에 이 순서로:' }],
    ['Reasoning', { en: 'Folded. Glows while thinking, then shows the time it took.', ko: '접힘. 생각하는 동안 빛나고, 끝나면 걸린 시간.' }],
    ['ToolSteps > ToolCall', { en: 'Folded to one line with the elapsed time.', ko: '경과 시간과 함께 한 줄로 접힘.' }],
    ['Message.Content > Markdown', { en: 'The answer.', ko: '답.' }],
    ['Message.Footer > MessageActions', { en: 'Copy and Regenerate under a finished answer.', ko: '끝난 답 아래 복사, 다시 생성.' }],
    ['Conversation.ScrollButton', { en: 'Appears when scrolled up.', ko: '위로 올리면 나타남.' }],
    ['PromptInput', { en: 'Bottom of the screen, in the same column as the messages.', ko: '화면 맨 아래, 메시지와 같은 열.' }],
  ],
  specs: [
    [{ en: 'Column', ko: '열' }, { en: 'Messages and PromptInput share one centered column, `--container-narrow` (720px) at most, `--space-6` (16px) side padding.', ko: '메시지와 PromptInput은 가운데 열 하나를 함께 씁니다. 최대 `--container-narrow`(720px), 양옆 `--space-6`(16px).' }],
    [{ en: 'Message spacing', ko: '메시지 간격' }, { en: '`--space-9` (32px) between turns, `--space-3` (6px) between messages of one group (Message.Root group). `--space-6` above the first message. Inside an assistant message the parts stack with the component spacing; add no margins.', ko: '차례 사이 `--space-9`(32px), 한 묶음 안 `--space-3`(6px, Message.Root group). 첫 메시지 위 `--space-6`. assistant 메시지 안의 요소는 컴포넌트 간격으로 쌓입니다. 여백을 더하지 않습니다.' }],
    [{ en: 'Text', ko: '글' }, { en: 'Body 15px / line height 1.7, user bubble 1.55. Inline code on the background color at callout size, regular weight.', ko: '본문 15px / 줄높이 1.7, user 말풍선 1.55. 인라인 코드는 바탕색 칸에 callout 크기, 보통 굵기.' }],
    [{ en: 'Bar', ko: 'Bar' }, { en: 'AppShell.Bar variant="overlay", 52px (`--shell-bar-height`), main surface, no border. A `--space-6` fade below once the conversation scrolls.', ko: 'AppShell.Bar variant="overlay", 52px(`--shell-bar-height`), 본문 표면, 경계선 없음. 대화가 스크롤되면 아래 `--space-6` 페이드.' }],
    [{ en: 'Earlier answers', ko: '이전 답' }, { en: 'Message.Footer of an answer with later answers below shows on hover or focus with a mouse, always on touch.', ko: '뒤에 답이 더 있는 답의 Message.Footer는 마우스면 hover·포커스 때만, 터치면 늘 보입니다.' }],
    [{ en: 'Prompt', ko: '프롬프트' }, { en: 'Pinned to the bottom with `--space-6` below. Enter sends, Shift+Enter breaks the line. status="streaming" turns Submit into Stop.', ko: '아래에 고정, 아래 여백 `--space-6`. Enter는 전송, Shift+Enter는 줄바꿈. status="streaming"이면 전송 버튼이 Stop 버튼으로 바뀝니다.' }],
    [{ en: 'Scrolling', ko: '스크롤' }, { en: 'Follow new text only while within 80px of the bottom. After sending, scroll to the bottom (useConversation().scrollToBottom()).', ko: '맨 아래에서 80px 안에 있을 때만 새 텍스트를 따라갑니다. 보낸 직후에는 맨 아래로 스크롤합니다(useConversation().scrollToBottom()).' }],
    [{ en: 'Folding', ko: '접기' }, { en: 'Reasoning and ToolSteps start folded and stay folded after the answer. People open them; the app never opens them for an answer.', ko: 'Reasoning과 ToolSteps는 접힌 채 시작하고 답이 와도 접혀 있습니다. 사람이 엽니다. 앱이 답 때문에 열지 않습니다.' }],
    [{ en: 'Failure', ko: '실패' }, { en: 'Message status="failed" with Message.Error and Retry in that message. No Toast.', ko: 'Message status="failed"와 그 메시지 안 Message.Error, 다시 시도. Toast는 쓰지 않습니다.' }],
    [{ en: 'Actions', ko: '동작' }, { en: 'Only on finished answers. Copy first, at most 4 actions.', ko: '끝난 답에만. 복사가 먼저, 최대 4개.' }],
    [{ en: 'Versus Messenger', ko: 'Messenger와의 차이' }, { en: 'AI Conversation is a thread per task: no dates, no times, a new thread for new work. Messenger is a room that lasts: list with previews and times, date dividers, grouped messages and times. Pick Messenger when the same room keeps going for days.', ko: 'AI 대화는 작업마다 스레드: 날짜·시각 없음, 새 일은 새 스레드. Messenger는 오래 이어지는 방: 미리보기와 시각이 있는 목록, 날짜 구분, 묶음과 시각. 같은 방이 며칠씩 이어지면 Messenger를 고릅니다.' }],
  ],
  guidelines: [
    { kind: 'do', text: { en: 'Show the answer as it streams (Markdown streaming) and keep the previous messages readable.', ko: '답은 오는 대로 보이고(Markdown streaming), 앞 메시지는 그대로 읽히게 둡니다.' } },
    { kind: 'do', text: { en: 'Name tool steps with a verb and the target as written (home_act, boiler on).', ko: '도구 단계는 동사와 쓰인 그대로의 대상으로 이름 짓습니다(home_act, 보일러 켜기).' } },
    { kind: 'dont', text: { en: 'Put the assistant answer in a bubble or a Card. Only the user message is a bubble.', ko: 'assistant 답을 말풍선이나 Card에 넣지 않습니다. 말풍선은 user 메시지뿐입니다.' } },
    { kind: 'dont', text: { en: 'Scroll people down while they are reading earlier messages.', ko: '앞 메시지를 읽는 중인 사람을 아래로 끌어내리지 않습니다.' } },
  ],
  components: ['conversation', 'message', 'reasoning', 'tool-steps', 'markdown', 'message-actions', 'prompt-input', 'suggestions', 'app-shell'],
};

export default doc;
