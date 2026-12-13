import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 20,
  slug: 'media-card',
  name: 'MediaCard',
  category: 'Media',
  description: '썸네일과 제목 두 줄, 설명 한 줄, 메타 줄로 이뤄진 영상·클립 카드입니다. 세로형과 목록형이 있습니다.',
  preview: `<div style={{ width: '100%', maxWidth: 300 }}>
  <MediaCard
    href="#/components/media-card"
    media={<MediaThumbnail src="https://picsum.photos/seed/hana-card-1/640/360" duration="1:02:11" topStart={<Tag variant="overlay" tone="danger" size="sm" dot>LIVE</Tag>} />}
    title="저녁 방송 다시 보기, 신규 시즌 첫 경기"
    description="하나 채널"
    meta={['SOOP', '어제']}
    action={<IconButton label="더 보기" size="sm"><DotsThree size={20} weight="bold" /></IconButton>}
  />
</div>`,
  usage: `import { MediaCard, MediaThumbnail } from '@dokdo2013/hana-ui-react';

<MediaCard
  href={\`/watch/\${v.id}\`}
  media={<MediaThumbnail src={v.poster} duration={v.length} />}
  title={v.title}
  description={v.channel}
  meta={[v.platform, v.when]}
/>`,
  examples: [
    {
      title: 'Layout',
      description: 'horizontal은 옆 목록·검색 결과처럼 좁은 줄에 씁니다. mediaWidth로 썸네일 폭을 정합니다.',
      code: `<div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 220px) minmax(0, 1fr)', gap: 24, width: '100%', alignItems: 'start' }}>
  <MediaCard
    onClick={() => {}}
    media={<MediaThumbnail src="https://picsum.photos/seed/hana-l1/640/360" duration="12:34" />}
    title="하이라이트 모음"
    description="하나 채널"
    meta={['치지직', '3일 전']}
  />
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
    {['장면 1: 첫 경기 시작', '장면 2: 역전, 그리고 마지막 경기까지 이어진 긴 제목은 두 줄에서 잘립니다', '장면 3: 마무리'].map((t, i) => (
      <MediaCard
        key={t}
        layout="horizontal"
        mediaWidth={140}
        onClick={() => {}}
        media={<MediaThumbnail src={\`https://picsum.photos/seed/hana-h\${i}/640/360\`} duration={\`\${i + 3}:0\${i}\`} />}
        title={t}
        meta={['SOOP', \`\${i + 1}시간 전\`]}
        action={<IconButton label="더 보기" size="sm"><DotsThree size={20} weight="bold" /></IconButton>}
      />
    ))}
  </div>
</div>`,
    },
    {
      title: 'Link',
      description: 'href는 <a>로, 라우터 링크는 render로 렌더링합니다. 제목 링크가 카드 전체를 덮어 어디를 눌러도 이동하고, 동작 슬롯은 따로 눌립니다.',
      code: `<div style={{ width: '100%', maxWidth: 280 }}>
  <MediaCard
    render={<a href="#/components/media-grid" />}
    media={<MediaThumbnail src="https://picsum.photos/seed/hana-link/640/360" duration="4:20" />}
    title="MediaGrid 문서로"
    meta={['링크']}
    action={<IconButton label="더 보기" size="sm" onClick={() => alert('메뉴')}><DotsThree size={20} weight="bold" /></IconButton>}
  />
</div>`,
    },
    {
      title: 'Meta slots',
      description: 'meta에 배열을 주면 항목 사이를 띄워 늘어놓습니다. 가운뎃점으로 잇지 않습니다.',
      code: `<div style={{ width: '100%', maxWidth: 280 }}>
  <MediaCard
    media={<MediaThumbnail src="https://picsum.photos/seed/hana-meta/640/360" duration="58:02" />}
    title="주간 정리"
    description="하나 채널"
    meta={[<Tag key="p" tone="accent">SOOP</Tag>, <span key="d">어제 21:04</span>, <span key="v">1.2만</span>]}
  />
</div>`,
    },
    {
      title: 'Selected and dimmed',
      description: '여러 개를 선택하는 화면에서 selected는 썸네일 테두리로, 처리된 항목은 dimmed로 흐리게 보입니다.',
      code: `function Example() {
  const [picked, setPicked] = useState(['b']);
  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 16, width: '100%' }}>
      {['a', 'b', 'c'].map((id, i) => (
        <MediaCard
          key={id}
          onClick={() => toggle(id)}
          selected={picked.includes(id)}
          dimmed={id === 'c'}
          media={<MediaThumbnail src={\`https://picsum.photos/seed/hana-sel-\${id}/640/360\`} duration={\`\${i + 1}:30\`} />}
          title={id === 'c' ? '휴지통으로 옮김' : \`클립 \${i + 1}\`}
          meta={[picked.includes(id) ? '선택됨' : '선택 안 됨']}
        />
      ))}
    </div>
  );
}`,
    },
    {
      title: 'Long press',
      description: 'onLongPress는 길게 누르기와 우클릭에서 불립니다.',
      code: `function Example() {
  const [n, setN] = useState(0);
  return (
    <div style={{ width: '100%', maxWidth: 260 }}>
      <MediaCard
        onClick={() => {}}
        onLongPress={() => setN((v) => v + 1)}
        media={<MediaThumbnail src="https://picsum.photos/seed/hana-lp/640/360" />}
        title="오늘의 클립"
        meta={['길게 누르기', \`\${n}\`]}
      />
    </div>
  );
}`,
    },
    {
      title: 'Skeleton',
      description: 'MediaCardSkeleton은 같은 모양의 스켈레톤입니다.',
      code: `<div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 220px) minmax(0, 1fr)', gap: 24, width: '100%' }}>
  <MediaCardSkeleton />
  <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
    <MediaCardSkeleton layout="horizontal" mediaWidth={140} />
    <MediaCardSkeleton layout="horizontal" mediaWidth={140} />
  </div>
</div>`,
    },
  ],
  anatomy: [
    ['h-mcard', '바깥. data-layout(vertical·horizontal), data-interactive, data-selected, data-dimmed'],
    ['h-mcard-media', '썸네일 슬롯(media)'],
    ['h-mcard-title', '제목 요소(titleAs)'],
    ['h-mcard-hit', '누르는 요소. <a>·<button>·render. 카드 전체를 덮는다'],
    ['h-mcard-description', '설명 한 줄'],
    ['h-mcard-meta', '메타 줄. 항목마다 h-mcard-meta-item'],
    ['h-mcard-action', '오른쪽 동작 슬롯. 링크 밖'],
  ],
  props: [
    ['layout', "'vertical' | 'horizontal'", "'vertical'", ''],
    ['media', 'ReactNode', '', '보통 <MediaThumbnail />'],
    ['title', 'ReactNode', '', '필수. titleLines 줄에서 자른다'],
    ['description', 'ReactNode', '', '한 줄'],
    ['meta', 'ReactNode | ReactNode[]', '', '배열이면 항목 사이를 띄운다'],
    ['action', 'ReactNode', '', '⋯ 메뉴 등'],
    ['href', 'string', '', '<a>로 렌더링한다'],
    ['render', 'ReactElement | (props) => ReactElement', '', '라우터 링크: render={<Link href="…" />}'],
    ['onClick', '(event) => void', '', 'href·render 없이 <button>으로'],
    ['onLongPress', '(event) => void', '', '길게 누르기·우클릭'],
    ['selected', 'boolean', 'false', ''],
    ['dimmed', 'boolean', 'false', ''],
    ['titleLines', 'number', '2', ''],
    ['titleAs', "'h2' | 'h3' | 'h4' | 'div'", "'h3'", ''],
    ['mediaWidth', 'number | string', '168', 'horizontal 썸네일 폭'],
    ['className · style · ref', '', '', '바깥 요소'],
    ['MediaCardSkeleton', '{ layout, aspectRatio, mediaWidth, lines }', '', '같은 모양의 스켈레톤'],
  ],
  keyboard: [
    ['Tab', '카드(제목 링크)로, 이어서 동작 슬롯으로 갑니다.'],
    ['Enter', '링크면 이동, 버튼이면 누릅니다.'],
    ['Space', '버튼일 때 누릅니다.'],
  ],
  accessibility: [
    '누르는 요소는 제목 하나라서 화면 읽기 도구는 제목만 링크 이름으로 읽습니다. 썸네일 alt는 비웁니다.',
    '동작 슬롯은 링크 밖에 있어 <a> 안에 <button>을 넣지 않습니다.',
    '포커스 테두리는 카드 전체에 렌더링합니다.',
  ],
  guidelines: [
    { kind: 'do', text: '격자(홈·채널·검색)에는 vertical, 시청 화면 옆 목록과 검수 줄에는 horizontal을 씁니다.' },
    { kind: 'do', text: '메타 줄은 두세 항목으로 짧게 둡니다. 플랫폼은 Tag, 시각은 텍스트로 둡니다.' },
    { kind: 'dont', text: '메타를 "SOOP · 어제 · 1.2만"처럼 가운뎃점으로 이어 한 텍스트로 넣지 않습니다. 배열로 넘깁니다.' },
    { kind: 'dont', text: '제목 아래에 설명 문단을 붙이지 않습니다. 길면 상세 화면으로 보냅니다.' },
  ],
  tokens: ['--color-text-primary', '--color-text-secondary', '--color-text-tertiary', '--color-focus-ring', '--text-label-size', '--text-callout-size', '--text-caption-size', '--space-2/3/4/5'],
};

export default doc;
