import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 480,
  slug: 'confirmation',
  name: 'Confirmation',
  category: 'Chat',
  description: '에이전트가 허락을 구하는 카드입니다. 정하면 결과 한 줄로 접히고, 펼치면 내용과 결과가 보입니다.',
  preview: `function Preview() {
  const [state, setState] = useState('pending');
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <Confirmation
        title="현관문 열기"
        state={state}
        onApprove={() => setState('approved')}
        onReject={() => setState('rejected')}
        result="열림"
      >
        <CodeBlock bare foldAfter={6} code={'home_act(device: "현관문", action: "press", confirm: true)'} />
      </Confirmation>
    </div>
  );
}`,
  previewAlign: 'stretch',
  usage: `import { Confirmation } from '@dokdo2013/hana-ui-react';

<Confirmation title="현관문 열기" state={state} onApprove={approve} onReject={reject}>
  …
</Confirmation>`,
  examples: [
    {
      title: '여러 선택지',
      description: 'actions에 Confirmation.Action을 몇 개든 둡니다. primary는 채움, neutral·danger는 테두리입니다.',
      align: 'stretch',
      code: `function Options() {
  const [state, setState] = useState('pending');
  const [label, setLabel] = useState('');
  const pick = (l) => { setLabel(l); setState('approved'); };
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <Confirmation
        title="결제 수단"
        description="쿠팡 주문 38,900원"
        state={state}
        stateLabel={label}
        actions={
          <>
            <Confirmation.Action tone="primary" onClick={() => pick('카드')}>저장된 카드</Confirmation.Action>
            <Confirmation.Action onClick={() => pick('쿠페이')}>쿠페이</Confirmation.Action>
            <Confirmation.Action tone="danger" onClick={() => { setLabel(''); setState('rejected'); }}>주문 취소</Confirmation.Action>
          </>
        }
      />
    </div>
  );
}`,
    },
    {
      title: '처리 중과 오류',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 560 }}>
  <Confirmation title="main에 머지" busy error="보내지 못함">
    <CodeBlock bare code="gh pr merge 12 --squash" />
  </Confirmation>
</div>`,
    },
    {
      title: '끝난 상태',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 4 }}>
  <Confirmation title="보일러 켜기" state="approved" result="켜짐">
    <CodeBlock bare code={'home_act("보일러", "on")'} />
  </Confirmation>
  <Confirmation title="DNS 레코드 지우기" state="rejected" />
  <Confirmation title="폰 재부팅" state="expired" />
</div>`,
    },
  ],
  anatomy: [
    ['Card', '제목, 짧은 텍스트(description), 내용(children), 버튼 행, 오류 한 줄.'],
    ['Resolved line', '상태 아이콘, 제목, 상태 텍스트(Approved·Rejected·Expired), 펼치면 내용과 result.'],
  ],
  props: [
    ['title', 'ReactNode', '', ''],
    ['description', 'ReactNode', '', ''],
    ['state', "'pending' | 'approved' | 'rejected' | 'expired'", "'pending'", ''],
    ['onApprove / onReject', '() => void', '', ''],
    ['approveLabel / rejectLabel', 'ReactNode', "'Approve' / 'Reject'", ''],
    ['actions', 'ReactNode', '', '기본 버튼 대신(Confirmation.Action)'],
    ['busy', 'boolean', 'false', '모든 버튼을 막습니다.'],
    ['error', 'ReactNode', '', ''],
    ['result', 'ReactNode', '', '끝난 뒤 펼친 영역'],
    ['stateLabel', 'ReactNode', '', '끝난 줄의 상태 텍스트 바꾸기'],
    ['open / defaultOpen / onOpenChange', '', '', '끝난 줄 펼침'],
    ['Confirmation.Action tone', "'primary' | 'neutral' | 'danger'", "'neutral'", ''],
    ['Confirmation.Action busy', 'boolean', '', ''],
  ],
  accessibility: ['카드는 role="group"이고 busy일 때 aria-busy를 붙입니다.', '오류는 role="alert"입니다.'],
  guidelines: [
    { kind: 'do', text: '제목은 하려는 일을 동사구로: 현관문 열기, main에 머지.' },
    { kind: 'dont', text: '"이 작업은 되돌릴 수 없습니다" 같은 설명 문단을 기본으로 붙이지 않습니다. 정말 필요할 때 description 한 줄만.' },
  ],
  tokens: ['--color-surface', '--color-border', '--radius-xl', '--color-accent', '--color-danger-text', '--color-success-text'],
};

export default doc;
