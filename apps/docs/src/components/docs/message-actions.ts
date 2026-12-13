import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 405,
  slug: 'message-actions',
  name: 'Message Actions',
  category: 'Chat',
  description: '메시지 아래 아이콘 줄입니다. 마우스를 호버했을 때 보이고, 터치 기기에서는 늘 보입니다.',
  preview: `<MessageActions visibility="always" meta="09:41">
  <MessageActions.Copy value="복사할 답" />
  <MessageActions.Action label="다시 생성"><ArrowClockwise /></MessageActions.Action>
  <MessageActions.Action label="좋아요"><ThumbsUp /></MessageActions.Action>
  <MessageActions.Action label="싫어요"><ThumbsDown /></MessageActions.Action>
</MessageActions>`,
  usage: `import { MessageActions } from '@dokdo2013/hana-ui-react';

<MessageActions>
  <MessageActions.Copy value={text} />
  <MessageActions.Action label="다시 생성" onClick={regenerate}><ArrowClockwise /></MessageActions.Action>
</MessageActions>`,
  examples: [
    {
      title: '메시지에 호버했을 때',
      description: 'visibility="hover"(기본)는 Message.Root에 호버하거나 포커스가 들어오면 나타납니다. 마지막 답에는 always를 씁니다.',
      align: 'stretch',
      code: `function Hover() {
  const [like, setLike] = useState(null);
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <Message.Root role="assistant">
        <Message.Content>여기에 마우스를 올려 보세요.</Message.Content>
        <Message.Footer>
          <MessageActions meta="09:41">
            <MessageActions.Copy value="여기에 마우스를 올려 보세요." />
            <MessageActions.Action label="좋아요" pressed={like === 'up'} onClick={() => setLike(like === 'up' ? null : 'up')}>
              <ThumbsUp weight={like === 'up' ? 'fill' : 'regular'} />
            </MessageActions.Action>
            <MessageActions.Action label="싫어요" pressed={like === 'down'} onClick={() => setLike(like === 'down' ? null : 'down')}>
              <ThumbsDown weight={like === 'down' ? 'fill' : 'regular'} />
            </MessageActions.Action>
          </MessageActions>
        </Message.Footer>
      </Message.Root>
    </div>
  );
}`,
    },
    {
      title: '사용자 메시지',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 560 }}>
  <Message.Root role="user">
    <Message.Content>보일러 켜 줘</Message.Content>
    <Message.Footer>
      <MessageActions>
        <MessageActions.Action label="고치기"><PencilSimple /></MessageActions.Action>
        <MessageActions.Copy value="보일러 켜 줘" />
      </MessageActions>
    </Message.Footer>
  </Message.Root>
</div>`,
    },
  ],
  props: [
    ['visibility', "'hover' | 'always'", "'hover'", '터치 기기는 늘 보입니다.'],
    ['meta', 'ReactNode', '', '줄 끝 흐린 텍스트(시각)'],
    ['Action label', 'string', '', '접근성 이름·툴팁(필수)'],
    ['Action pressed', 'boolean', '', '켜짐 표시'],
    ['Copy value', 'string | () => string', '', ''],
    ['Copy onCopy', '() => void', '', ''],
  ],
  accessibility: ['role="toolbar"입니다. 숨어 있어도 포커스가 들어오면 보입니다.', '복사는 누른 뒤 이름이 "Copied"로 바뀝니다.'],
  guidelines: [
    { kind: 'do', text: '아이콘만 두고 텍스트는 툴팁(label)에 둡니다.' },
    { kind: 'dont', text: '줄에 다섯 개 넘게 두지 않습니다. 나머지는 ⋯ 메뉴로 모읍니다.' },
  ],
  tokens: ['--color-text-secondary', '--color-state-hover', '--size-control-sm'],
};

export default doc;
