import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 410,
  slug: 'bottom-sheet',
  name: 'Bottom Sheet',
  category: 'Overlays',
  description: '화면 아래에서 올라오는 패널입니다. 끌어내려 닫고, 화면 키보드가 올라오면 키보드 위로 올라갑니다. 동작 목록은 ActionSheet 프리셋을 씁니다.',
  primitive: 'Drawer',
  preview: `<BottomSheet trigger={<Button variant="secondary">필터</Button>} title="필터">
  <ListRow title="안 읽은 것만" trailing={<Switch defaultChecked />} />
  <ListRow title="첨부 있는 것" trailing={<Switch />} />
</BottomSheet>`,
  usage: `import { BottomSheet, ActionSheet } from '@dokdo2013/hana-ui-react';

<BottomSheet.Root open={open} onOpenChange={setOpen}>
  <BottomSheet.Content>
    <BottomSheet.Title>제목</BottomSheet.Title>
    <BottomSheet.Body>…</BottomSheet.Body>
  </BottomSheet.Content>
</BottomSheet.Root>`,
  examples: [
    {
      title: 'Controlled Without Trigger',
      description: 'Trigger 없이 open만으로 엽니다.',
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>밖에서 열기</Button>
      <BottomSheet open={open} onOpenChange={setOpen} title="정렬">
        <ListRow title="최근 순" onClick={() => setOpen(false)} />
        <ListRow title="이름 순" onClick={() => setOpen(false)} />
      </BottomSheet>
    </>
  );
}`,
    },
    {
      title: 'Open With Selected Item',
      description: '선택한 항목으로 엽니다. 닫으면서 null로 지워도 시트가 내려가는 동안 마지막 내용을 렌더링합니다.',
      code: `function Demo() {
  const [place, setPlace] = useState(null);
  return (
    <div style={{ width: 280 }}>
      {['집', '회사', '헬스장'].map((p) => (
        <ListRow key={p} density="compact" leading={<MapPin />} title={p} onClick={() => setPlace(p)} />
      ))}
      <BottomSheet open={place !== null} onOpenChange={(o) => !o && setPlace(null)} title={place}
        footer={<BottomSheet.Close render={<Button />}>확인</BottomSheet.Close>}>
        <Text color="secondary">{place}까지 12분</Text>
      </BottomSheet>
    </div>
  );
}`,
    },
    {
      title: 'Without Title',
      code: `<BottomSheet trigger={<Button variant="secondary">미리보기</Button>}>
  <div style={{ display: 'grid', placeItems: 'center', height: 160 }}>
    <Image size={48} />
  </div>
</BottomSheet>`,
    },
    {
      title: 'Scrolling Body',
      description: '최대 높이에 닿으면 Body만 스크롤됩니다.',
      code: `<BottomSheet trigger={<Button variant="secondary">모델</Button>} title="모델"
  footer={<BottomSheet.Close render={<Button />}>완료</BottomSheet.Close>}>
  {Array.from({ length: 24 }, (_, i) => (
    <ListRow key={i} title={'모델 ' + (i + 1)} />
  ))}
</BottomSheet>`,
    },
    {
      title: 'Not Dismissible While Sending',
      description: 'dismissible={false}면 밖을 누르거나 끌어내려도 닫히지 않습니다. 보내는 동안 막을 때 씁니다.',
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const send = () => {
    setSending(true);
    setTimeout(() => { setSending(false); setOpen(false); }, 1500);
  };
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>의견 보내기</Button>
      <BottomSheet.Root open={open} onOpenChange={setOpen} dismissible={!sending}>
        <BottomSheet.Content>
          <BottomSheet.Title>의견</BottomSheet.Title>
          <BottomSheet.Body>
            <Textarea placeholder="내용" rows={4} disabled={sending} />
          </BottomSheet.Body>
          <BottomSheet.Footer>
            <BottomSheet.Close disabled={sending} render={<Button variant="secondary" />}>취소</BottomSheet.Close>
            <Button loading={sending} disabled={sending} onClick={send}>보내기</Button>
          </BottomSheet.Footer>
        </BottomSheet.Content>
      </BottomSheet.Root>
    </>
  );
}`,
    },
    {
      title: 'Keyboard Aware',
      description: '입력 필드에 포커스가 가서 화면 키보드가 올라오면 visualViewport를 따라 시트가 키보드 위로 올라갑니다.',
      code: `<BottomSheet trigger={<Button variant="secondary">메모</Button>} title="메모"
  footer={<BottomSheet.Close render={<Button />}>저장</BottomSheet.Close>}>
  <TextField label="제목" />
</BottomSheet>`,
    },
    {
      title: 'Non-modal Snap Sheet',
      description: 'modal={false}와 snapPoints를 주면 백드롭 없이 뒤 화면(지도 등)을 조작하면서 높이를 단계별로 조절할 수 있습니다.',
      code: `function Demo() {
  const [open, setOpen] = useState(false);
  const [snap, setSnap] = useState('180px');
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Button variant="secondary" onClick={() => setOpen((v) => !v)}>{open ? '닫기' : '탐색 시트'}</Button>
      <BottomSheet.Root
        open={open}
        onOpenChange={setOpen}
        modal={false}
        dismissible={false}
        snapPoints={['180px', 0.5, 1]}
        snapPoint={snap}
        onSnapPointChange={(next) => next !== null && setSnap(next)}
      >
        <BottomSheet.Content aria-label="주변 결과">
          <BottomSheet.Title>주변 결과</BottomSheet.Title>
          <BottomSheet.Body>
            {Array.from({ length: 12 }, (_, i) => (
              <ListRow key={i} title={'장소 ' + (i + 1)} subtitle="도보 3분" />
            ))}
          </BottomSheet.Body>
        </BottomSheet.Content>
      </BottomSheet.Root>
    </div>
  );
}`,
    },
    {
      title: 'ActionSheet',
      description: '아이콘과 텍스트 한 줄로 된 동작 목록입니다. 선택하면 onSelect를 호출하고 닫힙니다.',
      code: `function Demo() {
  const [last, setLast] = useState('');
  return (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <ActionSheet
        trigger={<Button variant="secondary">대화</Button>}
        items={[
          { icon: <PencilSimple />, label: '이름 바꾸기', onSelect: () => setLast('이름 바꾸기') },
          { icon: <ShareNetwork />, label: '공유', onSelect: () => setLast('공유') },
          { icon: <Archive />, label: '보관', onSelect: () => setLast('보관') },
          { icon: <DownloadSimple />, label: '내보내기', disabled: true },
          { icon: <Trash />, label: '삭제', tone: 'danger', onSelect: () => setLast('삭제') },
        ]}
      />
      <Text color="tertiary">{last}</Text>
    </div>
  );
}`,
    },
    {
      title: 'ActionSheet With Title And Cancel',
      code: `<ActionSheet
  trigger={<Button variant="secondary">사진</Button>}
  title="사진 1장"
  cancelLabel="취소"
  items={[
    { icon: <DownloadSimple />, label: '저장' },
    { icon: <Copy />, label: '복사' },
    { icon: <Trash />, label: '삭제', tone: 'danger' },
  ]}
/>`,
    },
  ],
  anatomy: [
    ['BottomSheet.Root', '열림 상태. open, defaultOpen, onOpenChange, dismissible'],
    ['BottomSheet.Trigger', '선택 사항'],
    ['BottomSheet.Content', '백드롭 + 시트 + 핸들. 키보드 위로 올라감'],
    ['BottomSheet.Title', '선택 사항'],
    ['BottomSheet.Description', '선택 사항'],
    ['BottomSheet.Body', '넘치면 이 영역만 스크롤'],
    ['BottomSheet.Footer', '아래쪽 버튼 행'],
    ['BottomSheet.Close', ''],
  ],
  props: [
    ['BottomSheet.Root open', 'boolean', '', ''],
    ['BottomSheet.Root defaultOpen', 'boolean', 'false', ''],
    ['BottomSheet.Root onOpenChange', '(open, details) => void', '', ''],
    ['BottomSheet.Root dismissible', 'boolean', 'true', 'false면 밖 누르기·Esc·끌어내리기로 닫히지 않음'],
    ['BottomSheet.Root modal', "boolean | 'trap-focus'", 'true', 'false면 백드롭 없이 뒤 화면 조작 허용'],
    ['BottomSheet.Root snapPoints', 'BottomSheetSnapPoint[]', '', '높이 단계(0~1 비율 또는 px/rem 문자열)'],
    ['BottomSheet.Root snapPoint / defaultSnapPoint / onSnapPointChange', 'BottomSheetSnapPoint | null', '', '현재 스냅 높이 제어·비제어'],
    ['BottomSheet.Content handle', 'boolean', 'true', '위쪽 핸들'],
    ['BottomSheet.Content backdrop', 'boolean', 'modal !== false', '백드롭 표시 여부'],
    ['BottomSheet.Content container', 'HTMLElement | Ref', '', ''],
    ['BottomSheet (preset) trigger / title / description / footer / children', '', '', ''],
    ['ActionSheet items', 'ActionSheetItem[]', '', '{ icon, label, tone, disabled, onSelect }'],
    ['ActionSheet title', 'ReactNode', '', ''],
    ['ActionSheet description', 'ReactNode', '', ''],
    ['ActionSheet cancelLabel', 'ReactNode', '', '주면 아래에 따로 떨어진 취소 행'],
    ['ActionSheet open / defaultOpen / onOpenChange / trigger', '', '', ''],
  ],
  keyboard: [
    ['Escape', '닫습니다(dismissible=false면 막힘).'],
    ['Tab', '포커스가 시트 안에서만 돕니다.'],
  ],
  accessibility: [
    'role="dialog"와 aria-modal을 씁니다. 제목이 없으면 Content에 aria-label을 줍니다.',
    '끌어내리기와 같은 일을 닫기 버튼이나 Esc로도 할 수 있습니다.',
  ],
  guidelines: [
    { kind: 'do', text: '좁은 화면의 선택·필터·짧은 입력에 씁니다. 넓은 화면에서는 Dialog나 Popover를 씁니다.' },
    { kind: 'do', text: 'ActionSheet 아이콘은 행마다 아이콘만 둡니다. 아이콘 박스를 씌우지 않습니다.' },
    { kind: 'do', text: '제목과 본문 텍스트는 같은 선에서 시작합니다. 본문의 ListRow는 배경만 바깥으로 넓고, ActionSheet는 제목과 항목 아이콘이 한 선입니다.' },
    { kind: 'dont', text: '위험한 동작을 목록 맨 위에 두지 않습니다. 맨 아래에 danger로 둡니다.' },
  ],
  tokens: ['--color-surface-overlay', '--color-scrim', '--radius-2xl', '--easing-sheet', '--z-index-modal', '--size-touch-target'],
};

export default doc;
