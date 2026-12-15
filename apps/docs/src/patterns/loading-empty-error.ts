import { tr } from '../components/l10n';
import type { PatternDoc } from './types';

const states = tr(`function RecordingsCard() {
  const [state, setState] = useState('loading');
  const items = [
    { id: 1, title: '«Morning stream|아침 방송»', meta: '«2 h 14 min|2시간 14분»' },
    { id: 2, title: '«Q&A replay|Q&A 다시 보기»', meta: '«48 min|48분»' },
    { id: 3, title: '«Studio tour|작업실 소개»', meta: '«12 min|12분»' },
  ];
  const retry = () => { setState('loading'); setTimeout(() => setState('ready'), 900); };
  return (
    <div style={{ width: '100%', maxWidth: 440, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      <SegmentedControl block size="sm" aria-label="«State|상태»" value={state} onValueChange={setState} items={[
        { value: 'loading', label: '«Loading|로딩 중»' },
        { value: 'empty', label: '«Empty|비어 있음»' },
        { value: 'error', label: '«Error|오류»' },
        { value: 'ready', label: '«Loaded|로딩 완료»' },
      ]} />
      <Card padding="none" title="«Recordings|녹화»" style={{ minHeight: 248 }}>
        {state === 'loading' && (
          <div aria-busy="true" aria-label="«Loading recordings|녹화 로딩 중»">
            {items.map((r) => (
              <div key={r.id} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', padding: 'var(--space-4) var(--space-6)', minHeight: 56, boxSizing: 'border-box', justifyContent: 'center' }}>
                <Skeleton variant="text" width="60%" />
                <Skeleton variant="text" width="30%" />
              </div>
            ))}
          </div>
        )}
        {state === 'empty' && <EmptyState title="«No recordings yet|녹화 없음»" action={<Button size="sm" variant="secondary" icon={<Plus />}>«Record|녹화하기»</Button>} />}
        {state === 'error' && <EmptyState tone="error" title="«Could not load recordings|녹화를 불러오지 못함»" action={<Button size="sm" variant="secondary" icon={<ArrowClockwise />} onClick={retry}>«Retry|다시 시도»</Button>} />}
        {state === 'ready' && items.map((r, i) => (
          <React.Fragment key={r.id}>
            {i > 0 && <Divider inset />}
            <ListRow title={r.title} subtitle={r.meta} chevron onClick={() => {}} />
          </React.Fragment>
        ))}
      </Card>
    </div>
  );
}`);

const feedback = tr(`function Feedback() {
  const [offline, setOffline] = useState(true);
  const [saving, setSaving] = useState(false);
  const save = () => {
    setSaving(true);
    setTimeout(() => { setSaving(false); toast.success('«Saved|저장함»'); }, 800);
  };
  return (
    <div style={{ width: '100%', maxWidth: 440, display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {offline && (
        <Banner tone="warning" icon={<WifiSlash />} title="«Offline|오프라인»" action={<Button size="sm" variant="secondary" onClick={() => setOffline(false)}>«Reconnect|다시 연결»</Button>}>
          «Changes are kept on this device.|바뀐 내용은 이 기기에 둡니다.»
        </Banner>
      )}
      <Card title="«Memo|메모»">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <Textarea aria-label="«Memo|메모»" defaultValue="«Buy batteries for the door lock|도어락 건전지 사기»" />
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button loading={saving} onClick={save}>«Save|저장»</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}`);

const conversation = tr(`<div style={{ width: '100%', maxWidth: 560, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-9)', padding: 'var(--space-6)', boxSizing: 'border-box', border: 'var(--border-width-thin) solid var(--color-border)', borderRadius: 'var(--radius-xl)' }} aria-busy="true" aria-label="«Loading messages|메시지 불러오는 중»">
  <div style={{ display: 'flex', justifyContent: 'flex-end' }}><Skeleton width="42%" height={40} radius="var(--radius-xl)" /></div>
  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
    <Skeleton variant="text" lines={1} width="88%" />
    <Skeleton variant="text" lines={1} width="64%" />
  </div>
  <div style={{ display: 'flex', justifyContent: 'flex-end' }}><Skeleton width="30%" height={40} radius="var(--radius-xl)" /></div>
</div>`);

const doc: PatternDoc = {
  order: 50,
  slug: 'loading-empty-error',
  title: { en: 'Loading, Empty & Error', ko: '로딩, 빈 상태, 오류' },
  description: {
    en: 'Every region that loads data has four states: loading, empty, error and loaded. Each state stays in the same place and the same size, so the screen does not jump.',
    ko: '데이터를 불러오는 영역에는 네 상태가 있습니다: 로딩 중, 비어 있음, 오류, 로딩 완료. 각 상태는 같은 위치에 같은 크기로 있어서 화면이 흔들리지 않습니다.',
  },
  examples: [
    {
      title: { en: 'Region States', ko: '영역 상태' },
      description: { en: 'One Card, four states. Retry in the error state loads again.', ko: 'Card 하나, 네 상태. 오류 상태의 다시 시도는 다시 불러옵니다.' },
      code: states,
    },
    {
      title: { en: 'Screen and Action Feedback', ko: '화면과 동작 알림' },
      description: { en: 'A Banner for a condition that lasts, a loading Button and a Toast for the result of an action.', ko: '이어지는 상태는 Banner, 동작은 loading Button과 결과 Toast.' },
      code: feedback,
    },
    {
      title: { en: 'Conversation First Load', ko: '대화 첫 로딩' },
      description: { en: 'Three message-shaped Skeletons in the conversation column: a user bubble, two answer lines, a user bubble.', ko: '대화 열에 메시지 모양 Skeleton 셋: user 말풍선, 답 두 줄, user 말풍선.' },
      code: conversation,
      align: 'stretch',
    },
  ],
  structure: [
    ['Skeleton', { en: 'First load of a list, grid or card. Same shape and row count as the content.', ko: '목록, 그리드, 카드를 처음 불러올 때. 내용과 같은 모양, 같은 행 수.' }],
    ['Button loading / Spinner', { en: 'An action someone just started. Spinner only for a small region without a known shape.', ko: '방금 시작한 동작. 모양을 알 수 없는 작은 영역에만 Spinner.' }],
    ['Progress', { en: 'A task with a known amount (upload, sync).', ko: '양을 아는 작업(업로드, 동기화).' }],
    ['EmptyState', { en: 'Nothing to show. Title states the fact; action creates the first item when people can.', ko: '보일 것이 없음. 제목은 사실만, 만들 수 있으면 첫 항목 만들기 동작.' }],
    ['EmptyState tone="error"', { en: 'The region failed to load. Retry in that region.', ko: '그 영역을 불러오지 못함. 그 영역에 다시 시도.' }],
    ['Banner', { en: 'A condition of the whole screen or app that lasts (offline, sync paused, plan ending).', ko: '화면이나 앱 전체에 이어지는 상태(오프라인, 동기화 멈춤, 요금제 끝남).' }],
    ['Toast', { en: 'The result of an action people just took. One line, at most one action (Undo).', ko: '방금 한 동작의 결과. 한 줄, 동작은 하나까지(되돌리기).' }],
  ],
  specs: [
    [{ en: 'Delay', ko: '지연' }, { en: 'Show Skeleton or Spinner only after about 300ms. Once shown, keep it at least 500ms so it does not flash.', ko: 'Skeleton이나 Spinner는 약 300ms 뒤에만 보입니다. 한 번 보이면 최소 500ms 두어 깜빡이지 않게 합니다.' }],
    [{ en: 'Size', ko: '크기' }, { en: 'Loading, empty and error keep the region at the height of the loaded content (or a fixed minimum), so nothing below moves.', ko: '로딩 중, 비어 있음, 오류 상태에서도 영역 높이를 불러온 내용의 높이(또는 고정 최소 높이)로 유지해 아래가 움직이지 않습니다.' }],
    [{ en: 'Placement', ko: '위치' }, { en: 'Skeleton, EmptyState and error replace the content inside its Card. Banner goes at the top of the page content, under the PageHeader. Toast at the bottom (top only for arriving messages).', ko: 'Skeleton, EmptyState, 오류는 Card 안의 내용을 대신합니다. Banner는 PageHeader 아래 본문 맨 위. Toast는 맨 아래(도착 알림만 맨 위).' }],
    [{ en: 'Dense regions', ko: '좁은 영역' }, { en: 'EmptyState size="compact" in table cells, side panels and Cards shorter than 160px; Banner density="compact" inside a panel.', ko: '표 셀, 사이드 패널, 160px보다 낮은 Card는 EmptyState size="compact", 패널 안 Banner는 density="compact".' }],
    [{ en: 'Toast', ko: 'Toast' }, { en: 'Default 5000ms. Words: a past result ("Saved", "Archived"), not instructions.', ko: '기본 5000ms. 문구: 지난 결과("저장함", "보관함"), 안내 문장이 아님.' }],
  ],
  guidelines: [
    { kind: 'do', text: { en: 'Put the error where the content would be, with Retry, and keep the rest of the screen working.', ko: '오류는 내용이 있을 위치에 다시 시도와 함께 두고, 나머지 화면은 그대로 쓰게 합니다.' } },
    { kind: 'do', text: { en: 'Keep showing the old content while refreshing. Use Skeleton only when there is nothing yet.', ko: '새로 고치는 동안 예전 내용을 그대로 보입니다. Skeleton은 아직 아무것도 없을 때만.' } },
    { kind: 'dont', text: { en: 'Put a Banner inside a Card for a failed region. That is EmptyState tone="error".', ko: '영역을 불러오지 못했다고 Card 안에 Banner를 넣지 않습니다. EmptyState tone="error"입니다.' } },
    { kind: 'dont', text: { en: 'Use a Toast for an error people must act on, or a full-screen Spinner for one region.', ko: '사람이 해결해야 하는 오류를 Toast로, 영역 하나를 위해 전체 화면 Spinner를 쓰지 않습니다.' } },
  ],
  components: ['skeleton', 'spinner', 'progress', 'empty-state', 'banner', 'toast', 'button'],
};

export default doc;
