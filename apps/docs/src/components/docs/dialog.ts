import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 400,
  slug: 'dialog',
  name: 'Dialog',
  category: 'Overlays',
  description: '화면을 막고 응답을 받아야 할 때 여는 modal입니다. 조합형(Dialog.Root·Content…)이 기본이고, 확인 한 번은 ConfirmDialog 프리셋을 씁니다.',
  primitive: 'Dialog',
  preview: `<Dialog
  trigger={<Button variant="secondary">이름 바꾸기</Button>}
  title="이름 바꾸기"
  footer={
    <>
      <Dialog.Close render={<Button variant="secondary" />}>취소</Dialog.Close>
      <Dialog.Close render={<Button />}>저장</Dialog.Close>
    </>
  }
>
  <TextField label="이름" defaultValue="주간 정리" />
</Dialog>`,
  usage: `import { Dialog, ConfirmDialog } from '@dokdo2013/hana-ui-react';

<Dialog.Root open={open} onOpenChange={setOpen}>
  <Dialog.Content>
    <Dialog.Title>제목</Dialog.Title>
    <Dialog.Body>…</Dialog.Body>
    <Dialog.Footer>…</Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>`,
  examples: [
    {
      title: 'Compound',
      description: 'Root가 열림을 쥐고, Trigger는 render로 Button을 받습니다.',
      code: `<Dialog.Root>
  <Dialog.Trigger render={<Button variant="secondary">공유</Button>} />
  <Dialog.Content>
    <Dialog.Title>공유</Dialog.Title>
    <Dialog.Description>링크가 있는 사람은 볼 수 있습니다.</Dialog.Description>
    <Dialog.Footer>
      <Dialog.Close render={<Button variant="secondary" />}>닫기</Dialog.Close>
      <Dialog.Close render={<Button icon={<Copy />} />}>링크 복사</Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>`,
    },
    {
      title: 'Controlled Without Trigger',
      description: 'Trigger 없이 open만으로 엽니다. 길게 누르기, 상태 변화, 다른 컴포넌트에서 열 때 씁니다.',
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>밖에서 열기</Button>
      <Dialog open={open} onOpenChange={setOpen} title="연결이 끊겼습니다" size="sm"
        footer={<Button onClick={() => setOpen(false)}>다시 연결</Button>} />
    </>
  );
}`,
    },
    {
      title: 'Sizes',
      code: `function Demo() {
  const [size, setSize] = useState(null);
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      {['sm', 'md', 'lg'].map((s) => (
        <Button key={s} variant="secondary" onClick={() => setSize(s)}>{s}</Button>
      ))}
      <Dialog open={size !== null} onOpenChange={(o) => !o && setSize(null)} size={size ?? 'md'} title={'크기 ' + size}
        footer={<Dialog.Close render={<Button variant="secondary" />}>닫기</Dialog.Close>}>
        <Text color="secondary">sm 360px, md 440px, lg 640px</Text>
      </Dialog>
    </div>
  );
}`,
    },
    {
      title: 'Open With Selected Item',
      description: '목록에서 선택한 항목으로 엽니다. 닫을 때 선택을 null로 지워도 Content는 닫힘 애니메이션이 끝날 때까지 마지막 내용을 렌더링합니다.',
      code: `function Demo() {
  const files = [
    { id: 'a', name: '주간 정리', size: '12KB' },
    { id: 'b', name: '여행 계획', size: '48KB' },
    { id: 'c', name: '식단', size: '3KB' },
  ];
  const [selected, setSelected] = useState(null);
  return (
    <div style={{ width: 280 }}>
      {files.map((f) => (
        <ListRow key={f.id} density="compact" leading={<File />} title={f.name} onClick={() => setSelected(f)} />
      ))}
      <Dialog
        open={selected !== null}
        onOpenChange={(o) => !o && setSelected(null)}
        size="sm"
        title={selected?.name}
        description={selected?.size}
        footer={<Dialog.Close render={<Button variant="secondary" />}>닫기</Dialog.Close>}
      />
    </div>
  );
}`,
    },
    {
      title: 'Trigger Payload',
      description: 'Trigger가 여러 개면 Dialog.createHandle로 한 Dialog를 함께 쓰고, Trigger마다 payload를 넘깁니다. Root의 children 함수가 payload를 받습니다.',
      code: `function Demo() {
  const [handle] = useState(() => Dialog.createHandle());
  return (
    <div style={{ display: 'flex', gap: 8 }}>
      {['주간 정리', '여행 계획'].map((name) => (
        <Dialog.Trigger key={name} handle={handle} payload={name} render={<Button variant="secondary">{name}</Button>} />
      ))}
      <Dialog.Root handle={handle}>
        {({ payload }) => (
          <Dialog.Content size="sm">
            <Dialog.Title>{payload}</Dialog.Title>
            <Dialog.Description>공유 링크를 만듭니다.</Dialog.Description>
            <Dialog.Footer>
              <Dialog.Close render={<Button variant="secondary" />}>취소</Dialog.Close>
              <Dialog.Close render={<Button />}>만들기</Dialog.Close>
            </Dialog.Footer>
          </Dialog.Content>
        )}
      </Dialog.Root>
    </div>
  );
}`,
    },
    {
      title: 'Scrolling Body',
      description: '본문이 길면 Body만 스크롤되고 제목과 버튼 행은 남습니다.',
      code: `<Dialog trigger={<Button variant="secondary">변경 기록</Button>} title="변경 기록" size="lg"
  footer={<Dialog.Close render={<Button />}>닫기</Dialog.Close>}>
  {Array.from({ length: 30 }, (_, i) => (
    <ListRow key={i} title={'버전 0.' + (30 - i)} trailing={<Text color="tertiary">12월 {12 - (i % 12)}일</Text>} />
  ))}
</Dialog>`,
    },
    {
      title: 'Form Submit',
      description: 'Content를 render로 form으로 바꾸면 Enter와 submit 버튼이 그대로 동작합니다.',
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('하나');
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>{name}</Button>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Content
          render={<form onSubmit={(e) => { e.preventDefault(); setName(new FormData(e.currentTarget).get('name')); setOpen(false); }} />}
        >
          <Dialog.Title>이름</Dialog.Title>
          <Dialog.Body>
            <TextField name="name" label="이름" defaultValue={name} />
          </Dialog.Body>
          <Dialog.Footer>
            <Dialog.Close render={<Button type="button" variant="secondary" />}>취소</Dialog.Close>
            <Button type="submit">저장</Button>
          </Dialog.Footer>
        </Dialog.Content>
      </Dialog.Root>
    </>
  );
}`,
    },
    {
      title: 'Without Close Button',
      code: `<Dialog trigger={<Button variant="ghost">약관</Button>} title="약관 변경" closeButton={false}
  description="12월 20일부터 새 약관이 적용됩니다."
  footer={<Dialog.Close render={<Button />}>확인</Dialog.Close>} />`,
    },
    {
      title: 'ConfirmDialog',
      description: 'onConfirm이 Promise면 끝날 때까지 버튼에 스피너가 나오고 닫기가 막힙니다. 실패하면 열린 채 오류 한 줄을 보입니다. 이 예시는 첫 시도가 실패합니다.',
      code: `function Demo() {
  const tries = useRef(0);
  return (
    <ConfirmDialog
      trigger={<Button variant="danger" icon={<Trash />}>계정 삭제</Button>}
      title="계정을 삭제할까요?"
      description="대화와 KB가 모두 지워집니다."
      confirmLabel="삭제"
      tone="danger"
      onConfirm={() =>
        new Promise((resolve, reject) =>
          setTimeout(() => (tries.current++ === 0 ? reject(new Error('연결이 끊겼습니다')) : resolve()), 1200),
        )
      }
    />
  );
}`,
    },
    {
      title: 'ConfirmDialog Controlled',
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>나가기</Button>
      <ConfirmDialog open={open} onOpenChange={setOpen} title="저장하지 않고 나갈까요?" confirmLabel="나가기" cancelLabel="계속 쓰기" />
    </>
  );
}`,
    },
  ],
  anatomy: [
    ['Dialog.Root', '열림 상태. open, defaultOpen, onOpenChange, modal, disablePointerDismissal'],
    ['Dialog.Trigger', '선택 사항. render로 Button을 넘깁니다.'],
    ['Dialog.Content', '백드롭 + 패널. size, closeButton, container, render'],
    ['Dialog.Title', 'aria-labelledby로 연결'],
    ['Dialog.Description', 'aria-describedby로 연결'],
    ['Dialog.Body', '자유 본문. 넘치면 이 영역만 스크롤'],
    ['Dialog.Footer', '버튼 행. 보조 동작 먼저, 주 동작 나중'],
    ['Dialog.Close', '누르면 닫습니다. render로 Button을 넘깁니다.'],
  ],
  props: [
    ['Dialog.Root open', 'boolean', '', '제어형 열림'],
    ['Dialog.Root defaultOpen', 'boolean', 'false', ''],
    ['Dialog.Root onOpenChange', '(open, details) => void', '', 'details.reason, details.cancel()'],
    ['Dialog.Root onOpenChangeComplete', '(open) => void', '', '열림·닫힘 애니메이션이 끝난 뒤. 닫힌 뒤 지울 상태를 여기서 지웁니다.'],
    ['Dialog.Root handle', 'DialogHandle', '', 'Dialog.createHandle()로 만듭니다. 떨어진 Trigger와 연결합니다.'],
    ['Dialog.Root children', 'ReactNode | ({ payload }) => ReactNode', '', '함수면 연 Trigger의 payload를 받습니다.'],
    ['Dialog.Trigger handle / payload', 'DialogHandle / unknown', '', '여러 Trigger가 한 Dialog를 열며 값을 넘깁니다.'],
    ['Dialog.Root modal', "boolean | 'trap-focus'", 'true', ''],
    ['Dialog.Root disablePointerDismissal', 'boolean', 'false', '밖을 눌러도 닫히지 않음'],
    ['Dialog.Content size', "'sm' | 'md' | 'lg'", "'md'", '360 / 440 / 640px'],
    ['Dialog.Content closeButton', 'boolean', 'true', '오른쪽 위 X'],
    ['Dialog.Content container', 'HTMLElement | Ref', '', '포털 위치(전체 화면 요소 안)'],
    ['Dialog.Content render', 'ReactElement', '', '패널 요소 바꾸기(form 등)'],
    ['Dialog (preset) trigger', 'ReactElement', '', ''],
    ['Dialog (preset) title', 'ReactNode', '', ''],
    ['Dialog (preset) description', 'ReactNode', '', ''],
    ['Dialog (preset) footer', 'ReactNode', '', ''],
    ['Dialog (preset) children', 'ReactNode', '', 'Body에 들어갑니다.'],
    ['ConfirmDialog title', 'ReactNode', '', ''],
    ['ConfirmDialog description', 'ReactNode', '', ''],
    ['ConfirmDialog confirmLabel', 'ReactNode', "'Confirm'", ''],
    ['ConfirmDialog cancelLabel', 'ReactNode', "'Cancel'", ''],
    ['ConfirmDialog tone', "'neutral' | 'danger'", "'neutral'", ''],
    ['ConfirmDialog onConfirm', '() => void | Promise', '', 'Promise면 busy, 실패하면 오류 한 줄'],
    ['ConfirmDialog onCancel', '() => void', '', ''],
    ['ConfirmDialog onOpenChangeComplete', '(open) => void', '', '애니메이션이 끝난 뒤'],
    ['ConfirmDialog open / defaultOpen / onOpenChange / trigger', '', '', '제어형·비제어형'],
  ],
  keyboard: [
    ['Escape', '닫습니다(ConfirmDialog가 busy면 막힘).'],
    ['Tab', '포커스가 Dialog 안에서만 돕니다.'],
    ['Enter', 'Content가 form이면 제출합니다.'],
  ],
  accessibility: [
    'role="dialog", aria-modal, aria-labelledby(Title), aria-describedby(Description)를 씁니다. ConfirmDialog는 role="alertdialog"입니다.',
    '닫히면 포커스가 Trigger(또는 열기 전 요소)로 돌아갑니다.',
    'busy 동안 확인 버튼은 aria-busy, 오류 줄은 role="alert"입니다.',
  ],
  guidelines: [
    { kind: 'do', text: '되돌릴 수 없는 동작(계정 삭제, 결제)에만 ConfirmDialog를 씁니다.' },
    { kind: 'dont', text: '되돌릴 수 있는 동작을 확인하지 않습니다. 바로 실행하고 Toast의 되돌리기를 붙입니다.' },
    { kind: 'do', text: '버튼 레이블은 동사로 짧게: 삭제, 저장, 나가기.' },
    { kind: 'dont', text: '본문에 사용법 안내 문장을 넣지 않습니다.' },
    { kind: 'do', text: '선택 항목으로 열 때는 open={selected !== null}로 쥐고 닫을 때 null로 지웁니다. 닫히는 동안 Content가 마지막 내용을 렌더링하므로 빈 제목이 비치지 않습니다.' },
    { kind: 'do', text: '제목·설명·본문 텍스트는 패널 안쪽 20px 한 선에서 시작합니다. 본문의 ListRow는 누를 때 배경만 바깥으로 넓고 텍스트는 제목 선에 맞춥니다. 앞 아이콘이 있는 행은 아이콘이 제목 선에 서고 텍스트는 아이콘 뒤에 섭니다.' },
  ],
  tokens: ['--color-scrim', '--color-surface-overlay', '--color-border-overlay', '--radius-2xl', '--shadow-lg', '--z-index-modal', '--color-danger-text'],
};

export default doc;
