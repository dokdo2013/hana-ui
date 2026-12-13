import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 40,
  slug: 'infinite-scroll',
  name: 'InfiniteScroll',
  category: 'Media',
  description: '목록 끝이 가까워지면 다음 페이지를 불러오고, 목록 끝에 로딩·실패·끝 상태를 보입니다.',
  previewAlign: 'stretch',
  preview: `function Example() {
  const [items, setItems] = useState(() => Array.from({ length: 8 }, (_, i) => i));
  const [loading, setLoading] = useState(false);
  const more = () => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setItems((p) => [...p, ...Array.from({ length: 4 }, (_, i) => p.length + i)]);
      setLoading(false);
    }, 900);
  };
  return (
    <div style={{ height: 360, overflow: 'auto', paddingRight: 4 }}>
      <InfiniteScroll hasMore={items.length < 24} loading={loading} onLoadMore={more} rootMargin="120px 0px">
        <MediaGrid minItemWidth={160}>
          {items.map((i) => (
            <MediaCard
              key={i}
              onClick={() => {}}
              media={<MediaThumbnail src={\`https://picsum.photos/seed/hana-inf-\${i}/480/270\`} duration={\`\${(i % 9) + 1}:0\${i % 6}\`} />}
              title={\`클립 \${i + 1}\`}
              meta={['SOOP', \`\${i + 1}시간 전\`]}
            />
          ))}
        </MediaGrid>
      </InfiniteScroll>
    </div>
  );
}`,
  usage: `import { InfiniteScroll } from '@dokdo2013/hana-ui-react';

<InfiniteScroll
  hasMore={q.hasNextPage}
  loading={q.isFetchingNextPage}
  error={q.isError}
  onLoadMore={() => q.fetchNextPage()}
>
  <MediaGrid>{…}</MediaGrid>
</InfiniteScroll>`,
  examples: [
    {
      title: 'Error and retry',
      description: '다음 페이지를 불러오지 못하면 목록 끝에 짧은 오류 한 줄과 다시 시도 버튼이 나옵니다. 그동안 자동으로 다시 호출하지 않습니다.',
      align: 'stretch',
      code: `function Example() {
  const [state, setState] = useState('error');
  return (
    <InfiniteScroll
      hasMore
      loading={state === 'loading'}
      error={state === 'error'}
      onLoadMore={() => {
        setState('loading');
        setTimeout(() => setState('error'), 900);
      }}
    >
      <MediaCard layout="horizontal" mediaWidth={120} media={<MediaThumbnail src="https://picsum.photos/seed/hana-err/480/270" />} title="마지막으로 불러온 클립" meta={['어제']} />
    </InfiniteScroll>
  );
}`,
    },
    {
      title: 'States',
      description: '목록 끝부분만 보면 로딩, 실패, 끝 상태입니다. 끝 상태는 end를 줄 때만 보입니다.',
      align: 'stretch',
      code: `<div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
  <InfiniteScroll hasMore loading onLoadMore={() => {}} />
  <InfiniteScroll hasMore error="네트워크가 끊겼습니다" onLoadMore={() => {}} />
  <InfiniteScroll hasMore={false} end={<Text variant="caption" color="secondary">끝</Text>} onLoadMore={() => {}} />
</div>`,
    },
    {
      title: 'Scroll container',
      description: '스크롤 컨테이너 안이면 그 컨테이너를 root로 넘기거나, 위 Preview처럼 rootMargin을 줄입니다.',
      align: 'stretch',
      code: `function Example() {
  const [box, setBox] = useState(null);
  const [n, setN] = useState(6);
  return (
    <div ref={setBox} style={{ height: 220, overflow: 'auto' }}>
      <InfiniteScroll root={box} rootMargin="80px 0px" hasMore={n < 30} onLoadMore={() => setN((v) => v + 6)}>
        {Array.from({ length: n }, (_, i) => (
          <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid var(--color-border)' }}>
            <Text variant="callout">알림 {i + 1}</Text>
          </div>
        ))}
      </InfiniteScroll>
    </div>
  );
}`,
    },
  ],
  anatomy: [
    ['h-infinite', '바깥. 로딩 중 aria-busy'],
    ['h-loadfoot', '끝부분. data-state(idle·loading·error·end)'],
    ['h-loadfoot-sentinel', '관찰하는 1px 줄'],
    ['h-loadfoot-loading', 'Spinner + 로딩 텍스트'],
    ['h-loadfoot-error', '실패 텍스트 + 다시 시도'],
    ['h-loadmore-btn', '키보드용 Load more 버튼. 포커스를 받을 때만 보임'],
  ],
  props: [
    ['hasMore', 'boolean', '', '필수. false면 호출하지 않습니다.'],
    ['loading', 'boolean', 'false', '로딩 중에는 다시 호출하지 않습니다.'],
    ['error', 'boolean | ReactNode', '', 'ReactNode면 그 텍스트를 보여 줍니다.'],
    ['onLoadMore', '() => void', '', '필수'],
    ['onRetry', '() => void', 'onLoadMore', ''],
    ['end', 'ReactNode', '', '끝까지 불러온 뒤 끝부분에 보일 내용'],
    ['labels', '{ loading, error, retry, more }', "'Loading', \"Couldn't load\", 'Retry', 'Load more'", ''],
    ['root', 'Element | null', '화면', '스크롤 컨테이너'],
    ['rootMargin', 'string', "'600px 0px'", '끝에서 얼마나 앞에서 호출할지'],
    ['children', 'ReactNode', '', '목록. 없으면 끝부분만'],
    ['className · style · ref', '', '', '바깥 요소'],
  ],
  keyboard: [['Tab', '끝부분의 "Load more" 버튼이 포커스를 받으면 보이고, Enter·Space로 다음 페이지를 불러옵니다.']],
  accessibility: [
    '로딩 줄은 role="status", 실패 줄은 role="alert"입니다.',
    'IntersectionObserver가 없는 브라우저에서는 "Load more" 버튼이 늘 보입니다.',
  ],
  guidelines: [
    { kind: 'do', text: '피드처럼 끝까지 내려 보는 목록(홈·채널·클립)에 씁니다.' },
    { kind: 'do', text: '실패하면 자동으로 다시 호출하지 말고 다시 시도를 누르게 합니다.' },
    { kind: 'dont', text: '아래에 꼭 닿아야 하는 내용(푸터·설정)이 있는 화면에는 쓰지 않습니다. LoadMore를 씁니다.' },
    { kind: 'dont', text: '실패를 EmptyState나 Banner로 목록 전체를 덮지 않습니다. 이미 불러온 목록은 그대로 둡니다.' },
  ],
  tokens: ['--color-text-tertiary', '--color-text-secondary', '--size-control-md', '--space-3', '--space-5'],
};

export default doc;
