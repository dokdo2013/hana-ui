import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 168,
  slug: 'split-view',
  name: 'Split View',
  category: 'Layout',
  description: '목록과 상세를 나눕니다. 넓으면 두 열, 좁으면 한 열이고 선택하면 상세로 넘어갑니다.',
  preview: `function Demo() {
  const [sel, setSel] = useState(null);
  const calls = [
    { id: 'a', who: '김지훈', meta: '통화, 3분 전', sum: '다음 주 일정 다시 잡기로 함' },
    { id: 'b', who: '이서연', meta: '통화, 어제', sum: '견적서 보내 주기로 함' },
    { id: 'c', who: '박민수', meta: '통화, 12월 9일', sum: '계약 날짜 확인' },
  ];
  const cur = calls.find((c) => c.id === sel);
  return (
    <div style={{ width: '100%', height: 320, borderRadius: 16, overflow: 'hidden', background: 'var(--color-surface)' }}>
      <SplitView
        breakpoint="compact"
        list={
          <List>
            {calls.map((c) => <ListRow key={c.id} meta={c.meta} title={c.who} subtitle={c.sum} selected={sel === c.id} onClick={() => setSel(c.id)} />)}
          </List>
        }
        detail={
          cur && (
            <div style={{ padding: 16 }}>
              <PageHeader variant="small" title={cur.who} leading={<IconButton label="목록" onClick={() => setSel(null)}><CaretLeft weight="bold" /></IconButton>} />
              <Text color="secondary" as="p">{cur.sum}</Text>
            </div>
          )
        }
      />
    </div>
  );
}`,
  previewAlign: 'stretch',
  usage: `import { SplitView } from '@dokdo2013/hana-ui-react';

<SplitView list={<CallList />} detail={selected && <CallDetail />} listWidth={340} />`,
  examples: [
    {
      title: 'Side Panel',
      description: '오른쪽 패널은 넓으면 옆 열, 좁으면 상세 위를 덮습니다. 좁은 화면에서는 Escape로 닫습니다.',
      align: 'stretch',
      code: `function Demo() {
  const [panel, setPanel] = useState(true);
  return (
    <div style={{ width: '100%', height: 260, borderRadius: 16, overflow: 'hidden', background: 'var(--color-surface)' }}>
      <SplitView
        breakpoint="compact"
        listWidth={200}
        panelWidth={200}
        panelOpen={panel}
        onPanelOpenChange={setPanel}
        list={<List><ListRow title="녹화" selected onClick={() => {}} /><ListRow title="클립" onClick={() => {}} /></List>}
        detail={<div style={{ padding: 16, display: 'grid', gap: 8, justifyItems: 'start' }}><Text variant="headline">녹화</Text><Button variant="secondary" size="sm" onClick={() => setPanel(!panel)}>정보</Button></div>}
        panel={<div style={{ padding: 16, display: 'grid', gap: 8, justifyItems: 'start' }}><Text variant="headline">정보</Text><Button variant="ghost" size="sm" onClick={() => setPanel(false)}>닫기</Button></div>}
      />
    </div>
  );
}`,
    },
  ],
  anatomy: [
    ['List', '왼쪽 열(listWidth). 좁으면 상세가 없을 때만 보입니다.'],
    ['Detail', '오른쪽 열. 좁으면 상세가 있을 때 목록 대신 보입니다.'],
    ['Panel', '선택 사항. 넓으면 셋째 열, 좁으면 오버레이'],
  ],
  guidelines: [
    { kind: 'do', text: '좁은 화면의 상세에는 목록으로 돌아가는 뒤로 버튼을 둡니다.' },
    { kind: 'do', text: '두 열이 되는 폭은 SplitView 자신의 폭으로 잽니다. 사이드바 옆에 놓여도 맞게 바뀝니다.' },
    { kind: 'dont', text: '목록 없이 상세만 있는 화면에는 쓰지 않습니다.' },
  ],
  props: [
    ['list', 'ReactNode', '', ''],
    ['detail', 'ReactNode', '', '없으면 좁은 화면에서 목록을 보입니다.'],
    ['showDetail', 'boolean', 'detail이 있으면 true', '좁은 화면에서 상세를 보일지'],
    ['listWidth', 'number | string', '320', ''],
    ['panel', 'ReactNode', '', '오른쪽 패널'],
    ['panelOpen', 'boolean', 'false', ''],
    ['onPanelOpenChange', '(open: boolean) => void', '', 'Escape로 닫을 때'],
    ['panelWidth', 'number | string', '360', ''],
    ['breakpoint', "'compact' | 'medium' | 'expanded'", "'medium'", '자기 폭 600, 840, 1200 이상에서 두 열'],
    ['className / style / ref', '', '', ''],
  ],
  accessibility: ['열마다 따로 스크롤합니다. 좁은 화면에서 상세로 넘어가면 포커스를 상세 제목으로 옮기는 것을 권합니다.'],
  tokens: ['--color-border', '--color-surface'],
};

export default doc;
