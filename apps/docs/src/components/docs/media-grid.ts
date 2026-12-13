import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 30,
  slug: 'media-grid',
  name: 'MediaGrid',
  category: 'Media',
  description: '카드를 폭에 맞춰 여러 열로 늘어놓는 격자입니다. 로딩하는 동안 같은 격자에 스켈레톤을 둡니다.',
  previewAlign: 'stretch',
  preview: `<MediaGrid minItemWidth={200}>
  {['저녁 방송 다시 보기', '하이라이트 모음', '주간 정리', '첫 경기 시작', '마지막 경기'].map((t, i) => (
    <MediaCard
      key={t}
      onClick={() => {}}
      media={<MediaThumbnail src={\`https://picsum.photos/seed/hana-grid-\${i}/640/360\`} duration={\`\${i + 1}:2\${i}\`} />}
      title={t}
      description="하나 채널"
      meta={['SOOP', \`\${i + 1}일 전\`]}
    />
  ))}
</MediaGrid>`,
  usage: `import { MediaGrid, MediaCard } from '@dokdo2013/hana-ui-react';

<MediaGrid minItemWidth={240} loading={isFetching} skeletonCount={8}>
  {videos.map((v) => <MediaCard key={v.id} … />)}
</MediaGrid>`,
  examples: [
    {
      title: 'Loading',
      description: 'loading이면 내용 뒤에 skeletonCount개의 MediaCardSkeleton이 붙습니다. 첫 쪽에는 내용 없이, 다음 쪽에는 내용 뒤에 붙습니다.',
      align: 'stretch',
      code: `function Example() {
  const [loading, setLoading] = useState(true);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div><Button variant="secondary" size="sm" onClick={() => setLoading((v) => !v)}>{loading ? '로딩 완료' : '로딩 중'}</Button></div>
      <MediaGrid minItemWidth={180} loading={loading} skeletonCount={4}>
        {!loading && [0, 1, 2, 3].map((i) => (
          <MediaCard
            key={i}
            media={<MediaThumbnail src={\`https://picsum.photos/seed/hana-gl-\${i}/640/360\`} duration="9:41" />}
            title={\`클립 \${i + 1}\`}
            meta={['치지직', '오늘']}
          />
        ))}
      </MediaGrid>
    </div>
  );
}`,
    },
    {
      title: 'Columns',
      description: 'minItemWidth보다 좁아지지 않는 만큼 열이 생깁니다. maxColumns로 넓은 화면의 열 수를 막습니다.',
      align: 'stretch',
      code: `<MediaGrid minItemWidth={120} maxColumns={3} gap="sm">
  {[0, 1, 2, 3, 4, 5].map((i) => (
    <MediaThumbnail key={i} aspectRatio="1/1" src={\`https://picsum.photos/seed/hana-sq-\${i}/400/400\`} />
  ))}
</MediaGrid>`,
    },
    {
      title: 'Custom skeleton',
      description: 'renderSkeleton으로 스켈레톤 모양을 바꿉니다. 세로 클립 격자에는 같은 비율의 스켈레톤을 둡니다.',
      align: 'stretch',
      code: `<MediaGrid minItemWidth={120} loading skeletonCount={5} renderSkeleton={() => <MediaCardSkeleton aspectRatio="9/16" lines={0} />} />`,
    },
  ],
  anatomy: [['h-mgrid', 'CSS grid. repeat(auto-fill, minmax(minItemWidth, 1fr)). aria-busy, data-loading']],
  props: [
    ['minItemWidth', 'number | string', '240', '항목의 가장 작은 폭'],
    ['maxColumns', 'number', '', '열 수 상한'],
    ['gap', "'sm' | 'md' | 'lg' | number | string", "'md'", '열 간격(sm 8, md 16, lg 24px)'],
    ['rowGap', "'sm' | 'md' | 'lg' | number | string", 'gap에 맞춤', '행 간격(sm 16, md 24, lg 32px)'],
    ['loading', 'boolean', 'false', '스켈레톤을 붙인다'],
    ['skeletonCount', 'number', '8', ''],
    ['renderSkeleton', '(index) => ReactNode', 'MediaCardSkeleton', ''],
    ['className · style · ref', '', '', '바깥 요소'],
  ],
  accessibility: ['로딩하는 동안 aria-busy="true"가 붙습니다. 스켈레톤은 aria-hidden입니다.'],
  guidelines: [
    { kind: 'do', text: '열 수를 화면 크기마다 정하지 말고 minItemWidth로 항목 폭을 정합니다. 사이드바가 열리고 닫혀도 맞습니다.' },
    { kind: 'do', text: '끝없이 이어지는 목록은 InfiniteScroll 안에 둡니다.' },
    { kind: 'dont', text: '한 격자에 가로·세로 썸네일을 섞지 않습니다. 비율이 다르면 격자를 나눕니다.' },
  ],
  tokens: ['--space-4', '--space-6', '--space-8', '--space-9'],
};

export default doc;
