import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 320,
  slug: 'toast',
  name: 'Toast',
  category: 'Feedback',
  description: '동작의 결과를 짧은 한 줄로 잠깐 알립니다. 화면 아래 토스트는 결과와 되돌리기, 화면 위 토스트는 답 도착 같은 알림입니다.',
  primitive: 'Toast',
  preview: `<div style={{ display: 'flex', gap: 8 }}>
  <Button variant="secondary" onClick={() => toast('보관함', { action: { label: '되돌리기', onClick: () => toast('되돌림') } })}>보관</Button>
  <Button variant="secondary" onClick={() => toast.success('저장함')}>저장</Button>
</div>`,
  usage: `import { ToastProvider, toast } from '@dokdo2013/hana-ui-react';

// 앱 최상위에 한 번
<ToastProvider><App /></ToastProvider>

// 어디서든(컴포넌트 밖 함수·이벤트도)
toast('보관함', { action: { label: '되돌리기', onClick: undo } });
toast.success('저장함');
toast.danger('보내지 못함', { description: '연결이 끊겼습니다' });`,
  examples: [
    {
      title: 'Tones',
      code: `<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
  <Button variant="secondary" onClick={() => toast('복사함')}>neutral</Button>
  <Button variant="secondary" onClick={() => toast.success('저장함')}>success</Button>
  <Button variant="secondary" onClick={() => toast.warning('용량 90%')}>warning</Button>
  <Button variant="secondary" onClick={() => toast.danger('보내지 못함', { description: '연결이 끊겼습니다' })}>danger</Button>
  <Button variant="secondary" onClick={() => toast.info('새 버전 있음')}>info</Button>
</div>`,
    },
    {
      title: 'Action',
      description: '되돌릴 수 있는 동작은 확인하지 않고 바로 실행한 뒤 되돌리기를 붙입니다. 동작을 누르면 토스트가 닫힙니다.',
      code: `function Demo() {
  const [items, setItems] = useState(['주간 정리', '여행 계획', '식단']);
  const archive = (name) => {
    setItems((xs) => xs.filter((x) => x !== name));
    toast('보관함', {
      id: 'archive',
      action: { label: '되돌리기', onClick: () => setItems((xs) => [...xs, name]) },
    });
  };
  return (
    <div style={{ width: 320 }}>
      {items.map((name) => (
        <ListRow key={name} title={name} trailing={<Button size="sm" variant="ghost" onClick={() => archive(name)}>보관</Button>} />
      ))}
    </div>
  );
}`,
      align: 'stretch',
    },
    {
      title: 'Top Placement',
      description: "placement: 'top'은 위에서 내려오고, 전체를 누르면 onClick을 부릅니다. 답 도착 알림에 씁니다.",
      code: `<Button
  variant="secondary"
  onClick={() =>
    toast({
      placement: 'top',
      title: '주간 정리',
      description: '이번 주 대화 12개를 정리했습니다.',
      leading: <Avatar name="하나" size="sm" />,
      onClick: () => toast.success('열림'),
    })
  }
>
  답 도착
</Button>`,
    },
    {
      title: 'Deduplicate By Id',
      description: '같은 id로 부르면 새로 쌓지 않고 기존 토스트가 바뀝니다.',
      code: `function Demo() {
  const n = useRef(0);
  return (
    <Button variant="secondary" onClick={() => toast('복사함 ' + ++n.current + '개', { id: 'copy' })}>
      여러 번 복사
    </Button>
  );
}`,
    },
    {
      title: 'Duration And Close',
      code: `<div style={{ display: 'flex', gap: 8 }}>
  <Button variant="secondary" onClick={() => toast('1초', { duration: 1000 })}>1초</Button>
  <Button variant="secondary" onClick={() => toast('업로드 중', { id: 'up', duration: 0, closeButton: true })}>닫을 때까지</Button>
  <Button variant="ghost" onClick={() => toast.close()}>모두 닫기</Button>
</div>`,
    },
    {
      title: 'Promise',
      description: '진행 중에는 loading, 끝나면 success나 danger로 바뀝니다.',
      code: `<Button
  variant="secondary"
  onClick={() =>
    toast.promise(new Promise((r) => setTimeout(r, 1500)), { loading: '보내는 중', success: '보냄', error: '보내지 못함' })
  }
>
  보내기
</Button>`,
    },
    {
      title: 'Outside React',
      description: 'toast는 모듈 함수라 이벤트 처리기·fetch 래퍼·스토어에서도 부릅니다. useToast()도 같은 것을 돌려줍니다.',
      code: `function Demo() {
  useEffect(() => {
    const onOffline = () => toast.warning('오프라인', { id: 'net' });
    window.addEventListener('offline', onOffline);
    return () => window.removeEventListener('offline', onOffline);
  }, []);
  const t = useToast();
  return <Button variant="secondary" onClick={() => t.info('연결됨', { id: 'net' })}>연결 상태</Button>;
}`,
    },
  ],
  anatomy: [
    ['Viewport', '아래·위 두 위치. 위치마다 3개까지 쌓인다'],
    ['Icon', 'tone 아이콘 또는 leading'],
    ['Title', '결과 한 줄'],
    ['Description', '선택 사항. 두 줄까지'],
    ['Action', '선택 사항. 동작 하나'],
    ['Close', '선택 사항. top은 기본으로 보임'],
  ],
  props: [
    ['title', 'ReactNode', '', 'toast(title, options) 첫 인자'],
    ['description', 'ReactNode', '', ''],
    ['tone', "'neutral' | 'success' | 'warning' | 'danger' | 'info'", "'neutral'", 'toast.success() 등으로도'],
    ['action', '{ label, onClick }', '', '누르면 닫힘'],
    ['duration', 'number', '5000', 'ms. 0이면 자동으로 닫지 않음'],
    ['id', 'string', '', '같은 id면 기존 토스트가 바뀜'],
    ['placement', "'bottom' | 'top'", "'bottom'", ''],
    ['onClick', '() => void', '', '전체 누르기(부른 뒤 닫힘)'],
    ['leading', 'ReactNode', '', 'tone 아이콘 대신'],
    ['closeButton', 'boolean', 'top: true, bottom: false', ''],
    ['priority', "'low' | 'high'", "danger면 'high'", '스크린 리더가 바로 읽음'],
    ['toast.close(id?)', '', '', 'id가 없으면 모두'],
    ['toast.update(id, options)', '', '', ''],
    ['toast.promise(promise, { loading, success, error })', '', '', ''],
    ['ToastProvider limit / duration / container', '', '3 / 5000', ''],
  ],
  keyboard: [['F6', '토스트 영역으로 포커스를 옮깁니다.'], ['Escape', '포커스한 토스트를 닫습니다.']],
  accessibility: ['live region으로 스크린 리더에 알립니다. danger는 바로 읽습니다.', '옆으로 밀거나(아래 토스트는 아래로, 위 토스트는 위로) 닫을 수 있습니다.', '호버하거나 포커스하면 자동 닫힘이 멈춥니다.'],
  guidelines: [
    { kind: 'do', text: '결과를 짧은 명사·동사로: 보관함, 저장함, 복사함.' },
    { kind: 'dont', text: "'Z 키로 되돌릴 수 있습니다' 같은 사용법 안내 문장을 쓰지 않습니다. 동작 버튼 하나로 충분합니다." },
    { kind: 'dont', text: '사용자가 꼭 읽어야 하는 오류를 토스트로만 알리지 않습니다. Banner나 필드 오류를 씁니다.' },
  ],
  tokens: ['--color-surface-inverse', '--color-text-inverse', '--color-surface-overlay', '--color-success', '--color-warning', '--color-danger', '--color-info', '--radius-lg', '--z-index-toast'],
};

export default doc;
