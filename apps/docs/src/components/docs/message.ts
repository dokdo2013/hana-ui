import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 400,
  slug: 'message',
  name: 'Message',
  category: 'Chat',
  description: '대화 메시지입니다. user는 오른쪽 말풍선, assistant는 배경 없이 본문 폭 전체, system은 가운데 작은 텍스트로 렌더링합니다.',
  preview: `<div style={{ width: '100%', maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 24 }}>
  <Message.Root role="user">
    <Message.Content>어제 받은 파일 어디 있어?</Message.Content>
  </Message.Root>
  <Message.Root role="assistant">
    <Message.Content>
      <Markdown>{'받은 파일 폴더에 있습니다. **보고서.pdf**와 사진 2장입니다.'}</Markdown>
    </Message.Content>
    <Message.Footer>
      <MessageActions>
        <MessageActions.Copy value="받은 파일 폴더에 있습니다." />
        <MessageActions.Action label="다시 생성"><ArrowClockwise /></MessageActions.Action>
      </MessageActions>
    </Message.Footer>
  </Message.Root>
</div>`,
  previewAlign: 'stretch',
  usage: `import { Message } from '@dokdo2013/hana-ui-react';

<Message.Root role="assistant">
  <Message.Header title="하나" meta="09:41" />
  <Message.Content>…</Message.Content>
  <Message.Footer>…</Message.Footer>
</Message.Root>`,
  examples: [
    {
      title: 'Roles',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 24 }}>
  <Message.Root role="system">
    <Message.Content>모델을 Claude Opus 5.5로 바꿈</Message.Content>
  </Message.Root>
  <Message.Root role="user">
    <Message.Content>{'오늘 일정 정리해 줘\\n오후 회의는 빼고'}</Message.Content>
  </Message.Root>
  <Message.Root role="assistant">
    <Message.Content>
      <Markdown>{'오늘은 두 가지가 남았습니다.\\n\\n- 14:00 치과\\n- 19:30 저녁 약속'}</Markdown>
    </Message.Content>
  </Message.Root>
</div>`,
    },
    {
      title: '아바타와 헤더',
      description: 'Avatar를 넣으면 옆 열이 생깁니다. Header의 title은 이름, meta는 시각, children은 이름 뒤 배지 슬롯입니다.',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 24 }}>
  <Message.Root role="assistant">
    <Message.Avatar><Avatar name="하나" size="sm" /></Message.Avatar>
    <Message.Header title="하나" meta="09:41">
      <Tag>Opus 5.5</Tag>
    </Message.Header>
    <Message.Content>보일러를 켰습니다.</Message.Content>
  </Message.Root>
  <Message.Root role="user">
    <Message.Avatar><Avatar name="도연" size="sm" /></Message.Avatar>
    <Message.Header meta="09:42" />
    <Message.Content>고마워</Message.Content>
  </Message.Root>
</div>`,
    },
    {
      title: '첨부',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 600 }}>
  <Message.Root role="user">
    <Message.Attachments>
      <Attachment name="영수증.jpg" src="./hana-mark-color-transparent.svg" />
      <Attachment name="분기 보고서.pdf" size={26800} type="application/pdf" href="#" />
    </Message.Attachments>
    <Message.Content>이거 정리해 줘</Message.Content>
  </Message.Root>
</div>`,
    },
    {
      title: '보내는 중과 실패',
      description: 'pending은 흐리게, failed는 흐리게 렌더링하고 Message.Error 한 줄에 다시 보내기 슬롯을 둡니다.',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 24 }}>
  <Message.Root role="user" status="pending">
    <Message.Content>보일러 켜 줘</Message.Content>
  </Message.Root>
  <Message.Root role="user" status="failed">
    <Message.Content>내일 7시에 깨워 줘</Message.Content>
    <Message.Error action={<Button size="sm" variant="ghost">다시 보내기</Button>}>보내지 못함</Message.Error>
  </Message.Root>
  <Message.Root role="assistant" status="failed">
    <Message.Error action={<Button size="sm" variant="secondary">다시 시도</Button>}>답을 받지 못함</Message.Error>
  </Message.Root>
</div>`,
    },
    {
      title: '답이 오는 중',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 24 }}>
  <Message.Root role="assistant" status="pending">
    <TypingIndicator />
  </Message.Root>
  <Message.Root role="assistant">
    <Message.Content>
      <Markdown streaming>{'오늘 날씨는 **맑고'}</Markdown>
    </Message.Content>
  </Message.Root>
</div>`,
    },
    {
      title: '길게 누르기와 표시',
      description: 'onLongPress는 우클릭과 500ms 길게 누르기에서 부릅니다. highlighted는 검색으로 연 메시지를 잠깐 표시할 때 씁니다.',
      align: 'stretch',
      code: `function Press() {
  const [n, setN] = useState(0);
  return (
    <div style={{ width: '100%', maxWidth: 600 }}>
      <Message.Root role="user" highlighted={n % 2 === 1} onLongPress={() => setN(n + 1)}>
        <Message.Content>길게 누르거나 우클릭</Message.Content>
      </Message.Root>
    </div>
  );
}`,
    },
  ],
  anatomy: [
    ['Message time', '묶음 마지막 아래 작은 시각. 보낸이 쪽에 붙습니다.'],
    ['Message.Root', 'role·status를 쥐는 틀. Avatar가 있으면 옆 열이 생깁니다.'],
    ['Message.Avatar', '아바타 슬롯. user는 오른쪽, 나머지는 왼쪽.'],
    ['Message.Header', '이름(title), 배지(children), 시각(meta).'],
    ['Message.Content', '본문. user는 말풍선, assistant는 배경 없음.'],
    ['Message.Attachments', '첨부 그룹.'],
    ['Message.Footer', '동작 줄(MessageActions) 슬롯.'],
    ['Message.Error', '실패 한 줄과 action 슬롯.'],
  ],
  props: [
    ['Root role', "'user' | 'assistant' | 'system'", '', ''],
    ['Root status', "'sent' | 'pending' | 'failed'", "'sent'", ''],
    ['Root highlighted', 'boolean', 'false', '잠깐 표시'],
    ['Root onLongPress', '(e) => void', '', '길게 누르기·우클릭'],
    ['Root group', "'single' | 'first' | 'middle' | 'last'", '', '같은 보낸이 연속 묶음. 묶음 안 --space-3, 이름·아바타는 첫 메시지만, 말풍선 모서리 이어짐'],
    ['Root time', 'Date | string | number', '', '보낸 시각. 아래에 작은 글(오후 3:12)'],
    ['Root timeDisplay', "'hover' | 'last' | 'always'", "'last'", 'last는 묶음 마지막에만'],
    ['Root locale', 'string', "'ko'", '시각 서식'],
    ['Footer visibility', "'auto' | 'always' | 'hover'", "'auto'", 'auto: 뒤에 답이 더 있는 이전 답은 마우스면 hover·포커스 때만, 터치면 늘'],
    ['groupMessages(items, { gapMinutes })', 'GroupedEntry[]', 'gapMinutes 5', '같은 보낸이·5분 안이면 한 묶음, 날이 바뀌면 date 항목'],
    ['Header title', 'ReactNode', '', '이름'],
    ['Header meta', 'ReactNode', '', '시각'],
    ['Error action', 'ReactNode', '', '다시 보내기 등'],
    ['Error leading', 'ReactNode | null', '경고 아이콘', 'null이면 숨김'],
    ['useMessage()', '{ role, status }', '', '안쪽 컴포넌트가 지금 메시지를 읽습니다.'],
  ],
  accessibility: ['pending일 때 aria-busy를 붙입니다.', 'Message.Error는 role="alert"입니다.'],
  guidelines: [
    { kind: 'do', text: 'assistant 답은 Markdown으로 렌더링하고 말풍선을 씌우지 않습니다.' },
    { kind: 'dont', text: '헤더에 이름·모델·시각을 가운뎃점으로 이어 붙이지 않습니다. 이름은 title, 모델은 배지, 시각은 meta에 둡니다.' },
  ],
  tokens: ['--color-surface-secondary', '--text-body-lg-*', '--radius-xl', '--color-danger-text', '--color-accent-subtle'],
};

export default doc;
