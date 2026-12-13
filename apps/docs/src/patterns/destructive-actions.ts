import { tr } from '../components/l10n';
import { PHONE } from './_shared';
import type { PatternDoc } from './types';

const undo = tr(`function Inbox() {
  const start = [
    { id: 1, title: '«Card payment|카드 승인»', meta: '«Bank|은행»' },
    { id: 2, title: '«Package delivered|배송 완료»', meta: '«Courier|택배»' },
    { id: 3, title: '«Boiler turned on|보일러 켬»', meta: '«Home|집»' },
  ];
  const [items, setItems] = useState(start);
  const archive = (item) => {
    setItems((xs) => xs.filter((x) => x.id !== item.id));
    toast('«Archived|보관함»', { id: 'archive', action: { label: '«Undo|되돌리기»', onClick: () => setItems((xs) => [...xs, item].sort((a, b) => a.id - b.id)) } });
  };
  return (
    <Card padding="none" style={{ width: '100%', maxWidth: 420 }}>
      {items.length === 0 ? (
        <EmptyState title="«All caught up|모두 봄»" action={<Button size="sm" variant="secondary" onClick={() => setItems(start)}>«Reset demo|예시 되돌리기»</Button>} />
      ) : (
        items.map((it, i) => (
          <React.Fragment key={it.id}>
            {i > 0 && <Divider inset />}
            <ListRow title={it.title} subtitle={it.meta} trailing={<IconButton size="sm" label={'«Archive|보관» ' + it.title} onClick={() => archive(it)}><Archive /></IconButton>} />
          </React.Fragment>
        ))
      )}
    </Card>
  );
}`);

const confirm = tr(`<ConfirmDialog
  trigger={<Button variant="outline" tone="danger" icon={<Trash />}>«Delete recordings|녹화 삭제»</Button>}
  tone="danger"
  title="«Delete 3 recordings?|녹화 3개를 삭제할까요?»"
  description="«They are removed from every device and cannot be recovered.|모든 기기에서 지워지고 되살릴 수 없습니다.»"
  confirmLabel="«Delete|삭제»"
  cancelLabel="«Cancel|취소»"
  onConfirm={() => new Promise((r) => setTimeout(r, 800)).then(() => toast('«Deleted|삭제함»'))}
/>`);

const sheet = tr(`function ThreadActions() {
  const [open, setOpen] = useState(false);
  const [confirming, setConfirming] = useState(false);
  return (
    <div style={${PHONE}}>
      <ListRow title="«Heating rules|난방 규칙»" subtitle="«Yesterday|어제»" trailing={<IconButton label="«More|더 보기»" onClick={() => setOpen(true)}><DotsThree weight="bold" /></IconButton>} />
      <ActionSheet
        open={open}
        onOpenChange={setOpen}
        title="«Heating rules|난방 규칙»"
        cancelLabel="«Cancel|취소»"
        items={[
          { label: '«Rename|이름 바꾸기»', icon: <PencilSimple /> },
          { label: '«Archive|보관»', icon: <Archive />, onSelect: () => toast('«Archived|보관함»', { action: { label: '«Undo|되돌리기»', onClick: () => {} } }) },
          { label: '«Delete|삭제»', icon: <Trash />, tone: 'danger', onSelect: () => setConfirming(true) },
        ]}
      />
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        tone="danger"
        title="«Delete this conversation?|이 대화를 삭제할까요?»"
        confirmLabel="«Delete|삭제»"
        cancelLabel="«Cancel|취소»"
        onConfirm={() => toast('«Deleted|삭제함»')}
      />
    </div>
  );
}`);

const slide = tr(`<div style={${PHONE.replace(/\}$/, ", padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }")}}>
  <Card>
    <DescriptionList items={[
      { label: '«Door|문»', value: '«Front door|현관문»' },
      { label: '«State|상태»', value: '«Locked|잠김»', tone: 'success' },
    ]} />
  </Card>
  <SlideToConfirm label="«Slide to unlock|밀어서 열기»" doneLabel="«Unlocked|열림»" onConfirm={() => toast.success('«Door unlocked|현관문 열림»')} />
</div>`);

const doc: PatternDoc = {
  order: 60,
  slug: 'destructive-actions',
  title: { en: 'Destructive Actions', ko: '위험한(되돌리기 어려운) 동작' },
  description: {
    en: 'Deleting, removing and other actions that lose something. The friction matches what is lost: none when it can be undone, a confirmation when it cannot.',
    ko: '삭제, 제거처럼 무언가를 잃는 동작입니다. 잃는 만큼만 막습니다: 되돌릴 수 있으면 막지 않고, 되돌릴 수 없으면 확인을 받습니다.',
  },
  examples: [
    {
      title: { en: 'Undo Toast', ko: '되돌리기 Toast' },
      description: { en: 'Archiving can be undone, so it happens at once and the Toast offers Undo.', ko: '보관은 되돌릴 수 있어서 즉시 실행하고 Toast에 되돌리기를 둡니다.' },
      code: undo,
    },
    {
      title: { en: 'Confirm Dialog', ko: '확인 Dialog' },
      description: { en: 'Permanent deletion asks first. The confirm button names the action.', ko: '영구 삭제는 먼저 묻습니다. 확인 버튼은 동작 이름입니다.' },
      code: confirm,
    },
    {
      title: { en: 'Action Sheet', ko: 'Action Sheet' },
      description: { en: 'On a phone, the row menu opens an ActionSheet. Delete is last and red, and still asks before deleting.', ko: '휴대폰에서 행 메뉴는 ActionSheet를 엽니다. 삭제는 맨 아래 빨간색이고, 지우기 전에 한 번 더 묻습니다.' },
      code: sheet,
    },
    {
      title: { en: 'Slide to Confirm', ko: '밀어서 확인' },
      description: { en: 'For a physical or money action on a phone that cannot be taken back.', ko: '휴대폰에서 되돌릴 수 없는 물리적 동작이나 돈이 드는 동작.' },
      code: slide,
    },
  ],
  structure: [
    ['toast + action', { en: 'Reversible: archive, move to Trash, remove from a list, turn off.', ko: '되돌릴 수 있음: 보관, 휴지통으로 이동, 목록에서 제거, 끄기.' }],
    ['ConfirmDialog tone="danger"', { en: 'Irreversible on any screen: delete forever, revoke access, cancel a subscription.', ko: '되돌릴 수 없음, 모든 화면: 영구 삭제, 접근 권한 회수, 구독 해지.' }],
    ['ActionSheet', { en: 'Phone menu of several actions on one item. Destructive item last, tone="danger".', ko: '휴대폰에서 항목 하나의 여러 동작 메뉴. 위험한 항목은 맨 아래, tone="danger".' }],
    ['Menu', { en: 'The same menu on wide screens. Destructive item last, after a separator.', ko: '넓은 화면의 같은 메뉴. 위험한 항목은 구분선 뒤 맨 아래.' }],
    ['SlideToConfirm', { en: 'Irreversible physical or money action on a phone: open a door, send money.', ko: '휴대폰에서 되돌릴 수 없는 물리적 동작이나 돈이 드는 동작: 문 열기, 송금.' }],
  ],
  specs: [
    [{ en: 'Choosing', ko: '선택' }, { en: 'Can it be undone? Act at once with an Undo Toast. Cannot be undone? ConfirmDialog. Phone and physical or money? SlideToConfirm.', ko: '되돌릴 수 있나? 바로 하고 되돌리기 Toast. 되돌릴 수 없나? ConfirmDialog. 휴대폰이고 물리적이거나 돈이 드나? SlideToConfirm.' }],
    [{ en: 'Undo window', ko: '되돌리기 시간' }, { en: 'Toast default 5000ms. Delete on the server only after the Toast closes, or keep a Trash for 30 days.', ko: 'Toast 기본 5000ms. 서버 삭제는 Toast가 닫힌 뒤에, 아니면 30일 휴지통을 둡니다.' }],
    [{ en: 'Dialog text', ko: 'Dialog 텍스트' }, { en: 'Title: a question with the object and count ("Delete 3 recordings?"). Description: one sentence on what is lost. Confirm label: the verb ("Delete"), never "OK" or "Yes".', ko: '제목: 대상과 개수를 넣은 질문("녹화 3개를 삭제할까요?"). 설명: 무엇을 잃는지 한 문장. 확인 버튼: 동사("삭제"), "확인"이나 "예"가 아님.' }],
    [{ en: 'Dialog buttons', ko: 'Dialog 버튼' }, { en: 'Cancel then the danger confirm button at the end. While onConfirm runs, the button spins and the dialog cannot close.', ko: '취소, 그다음 끝에 위험 확인 버튼. onConfirm이 실행되는 동안 버튼에 스피너가 표시되고 Dialog를 닫을 수 없습니다.' }],
    [{ en: 'Danger color', ko: '위험 색' }, { en: 'Only on the control that destroys: the confirm button, the last menu item, an outline tone="danger" trigger. Not on titles or whole rows.', ko: '위험한 동작을 실행하는 컨트롤에만: 확인 버튼, 메뉴 맨 아래 항목, outline tone="danger" 트리거. 제목이나 행 전체에는 쓰지 않습니다.' }],
  ],
  guidelines: [
    { kind: 'do', text: { en: 'Make the action undoable when you can. It is better than any confirmation.', ko: '할 수 있으면 되돌릴 수 있게 만듭니다. 어떤 확인보다 낫습니다.' } },
    { kind: 'do', text: { en: 'Say what will be lost and how much ("3 recordings", "all messages in this thread").', ko: '무엇을 얼마나 잃는지 말합니다("녹화 3개", "이 대화의 모든 메시지").' } },
    { kind: 'dont', text: { en: 'Confirm reversible actions. A dialog on every archive teaches people to press Delete without reading.', ko: '되돌릴 수 있는 동작을 확인하지 않습니다. 보관할 때마다 묻는 Dialog는 읽지 않고 누르게 만듭니다.' } },
    { kind: 'dont', text: { en: 'Put the destructive item first in a menu, or make the confirm button say "OK".', ko: '메뉴 맨 위에 위험한 항목을 두거나 확인 버튼에 "확인"이라고 쓰지 않습니다.' } },
  ],
  components: ['toast', 'dialog', 'bottom-sheet', 'menu', 'slide-to-confirm', 'button'],
};

export default doc;
