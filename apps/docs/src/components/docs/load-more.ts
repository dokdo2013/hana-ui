import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 50,
  slug: 'load-more',
  name: 'LoadMore',
  category: 'Media',
  description: '누를 때만 다음 페이지를 불러오는 목록 끝 "Load more" 버튼입니다.',
  preview: `function Example() {
  const [n, setN] = useState(3);
  const [loading, setLoading] = useState(false);
  return (
    <div style={{ width: '100%', maxWidth: 360 }}>
      {Array.from({ length: n }, (_, i) => (
        <div key={i} style={{ padding: '12px 0', borderBottom: '1px solid var(--color-border)' }}>
          <Text variant="callout">통화 {i + 1}</Text>
        </div>
      ))}
      <LoadMore
        hasMore={n < 9}
        loading={loading}
        onLoadMore={() => {
          setLoading(true);
          setTimeout(() => { setN((v) => v + 3); setLoading(false); }, 800);
        }}
      />
    </div>
  );
}`,
  usage: `import { LoadMore } from '@dokdo2013/hana-ui-react';

<LoadMore hasMore={hasNext} loading={isFetching} onLoadMore={fetchNext} />`,
  examples: [
    {
      title: 'States',
      description: '로딩 중에는 버튼 안에 Spinner가 나오고, 실패하면 짧은 오류 한 줄과 다시 시도 버튼이 나옵니다. 더 없으면 사라집니다.',
      code: `<div style={{ display: 'flex', flexDirection: 'column', gap: 4, width: '100%', maxWidth: 360 }}>
  <LoadMore hasMore onLoadMore={() => {}} />
  <LoadMore hasMore loading onLoadMore={() => {}} />
  <LoadMore hasMore error onLoadMore={() => {}} />
  <LoadMore hasMore={false} end={<Text variant="caption" color="secondary">끝</Text>} onLoadMore={() => {}} />
</div>`,
    },
    {
      title: 'Labels',
      code: `<LoadMore hasMore labels={{ more: '이전 알림' }} onLoadMore={() => {}} />`,
    },
  ],
  anatomy: [
    ['h-loadfoot', '끝부분. data-state(idle·loading·error·end)'],
    ['h-loadmore-btn', 'pill 모양 secondary sm Button'],
    ['h-loadfoot-error', '실패 텍스트 + 다시 시도'],
  ],
  props: [
    ['hasMore', 'boolean', '', '필수. false면 end가 없을 때 아무것도 렌더링하지 않습니다.'],
    ['loading', 'boolean', 'false', ''],
    ['error', 'boolean | ReactNode', '', ''],
    ['onLoadMore', '() => void', '', '필수'],
    ['onRetry', '() => void', 'onLoadMore', ''],
    ['end', 'ReactNode', '', ''],
    ['labels', '{ loading, error, retry, more }', '', ''],
    ['className · style · ref', '', '', '바깥 요소'],
  ],
  keyboard: [['Enter / Space', '다음 페이지를 불러옵니다.']],
  accessibility: ['로딩 중에는 버튼이 aria-busy이고 이름이 "Loading"으로 바뀝니다. 실패 줄은 role="alert"입니다.'],
  guidelines: [
    { kind: 'do', text: '아래에 다른 내용이 이어지는 목록(통화·알림·리포트)이나 페이지 수가 적은 목록에 씁니다.' },
    { kind: 'dont', text: '"Load more" 버튼과 페이지 번호를 함께 두지 않습니다. 표의 페이지 넘기기는 DataTable이 맡습니다.' },
  ],
  tokens: ['--color-surface-secondary', '--radius-full', '--color-text-secondary'],
};

export default doc;
