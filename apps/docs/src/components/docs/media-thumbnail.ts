import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 10,
  slug: 'media-thumbnail',
  name: 'MediaThumbnail',
  category: 'Media',
  description: '비율이 고정된 미디어 이미지입니다. 로딩·실패·재생 시간·진행·오버레이 표시를 한곳에서 다룹니다.',
  preview: `<div style={{ width: '100%', maxWidth: 320 }}>
  <MediaThumbnail
    src="https://picsum.photos/seed/hana-media-1/640/360"
    duration="1:02:11"
    topStart={<Tag variant="overlay" tone="danger" size="sm" dot>LIVE</Tag>}
    progress={0.35}
  />
</div>`,
  usage: `import { MediaThumbnail } from '@dokdo2013/hana-ui-react';

<MediaThumbnail src={video.poster} duration="12:34" progress={0.4} />`,
  examples: [
    {
      title: 'Aspect ratio',
      description: '폭은 부모를 채우고 높이는 aspectRatio로 정해집니다.',
      code: `<div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.4fr', gap: 12, width: '100%', alignItems: 'start' }}>
  <MediaThumbnail aspectRatio="16/9" src="https://picsum.photos/seed/hana-r1/640/360" />
  <MediaThumbnail aspectRatio="1/1" src="https://picsum.photos/seed/hana-r2/400/400" />
  <MediaThumbnail aspectRatio="9/16" src="https://picsum.photos/seed/hana-r3/360/640" />
  <MediaThumbnail aspectRatio="4/3" src="https://picsum.photos/seed/hana-r4/480/360" />
</div>`,
    },
    {
      title: 'Fit',
      description: '세로 이미지를 가로 박스에 넣을 때 contain은 자르지 않고 여백을 둡니다.',
      code: `<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, width: '100%', maxWidth: 520 }}>
  <MediaThumbnail fit="cover" src="https://picsum.photos/seed/hana-fit/360/640" />
  <MediaThumbnail fit="contain" src="https://picsum.photos/seed/hana-fit/360/640" />
</div>`,
    },
    {
      title: 'Loading and fallback',
      description: '이미지를 받는 동안 Skeleton이 그 영역을 채웁니다. 주소가 없거나 실패하면 대체 아이콘이나 fallback을 보입니다.',
      code: `<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, width: '100%' }}>
  <MediaThumbnail loading />
  <MediaThumbnail src="https://example.invalid/missing.jpg" />
  <MediaThumbnail fallback={<span>하</span>} duration="8:02" />
</div>`,
    },
    {
      title: 'Overlays',
      description: '왼쪽 위·오른쪽 위 슬롯과 오른쪽 아래 재생 시간 표시, 아래 진행 바가 있습니다.',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <MediaThumbnail
    src="https://picsum.photos/seed/hana-ov/640/360"
    topStart={<Tag variant="overlay" tone="danger" size="sm" dot>LIVE</Tag>}
    topEnd={<Tag variant="overlay" size="sm">1080p</Tag>}
    duration="45:10"
    progress={0.72}
  />
</div>`,
    },
    {
      title: 'Hover preview',
      description: '마우스로 호버하면 previewSrc 영상이 소리 없이 재생됩니다. 움직임 줄이기에서는 재생하지 않습니다.',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <MediaThumbnail
    src="https://picsum.photos/seed/hana-pv/640/360"
    previewSrc="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    duration="0:05"
  />
</div>`,
    },
    {
      title: 'Corner tags',
      description: '모서리 슬롯에는 Tag variant="overlay"를 둡니다. 테마와 관계없이 어두운 반투명 배경이라 밝은 이미지 위에서도 읽힙니다.',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <MediaThumbnail
    src="https://picsum.photos/seed/hana-label/640/360"
    topStart={<Tag variant="overlay" tone="danger" size="sm" dot>LIVE</Tag>}
    topEnd={<><Tag variant="overlay" size="sm">1080p</Tag><Tag variant="overlay" tone="accent" size="sm">NEW</Tag></>}
    duration="2:41:07"
  />
</div>`,
    },
    {
      title: 'Selected and dimmed',
      code: `<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, width: '100%' }}>
  <MediaThumbnail src="https://picsum.photos/seed/hana-s1/640/360" />
  <MediaThumbnail selected src="https://picsum.photos/seed/hana-s2/640/360" />
  <MediaThumbnail dimmed src="https://picsum.photos/seed/hana-s3/640/360" duration="3:12" />
</div>`,
    },
    {
      title: 'Controlled preview',
      description: 'previewing으로 미리보기를 밖에서 켭니다. 하나만 재생하게 하거나 포커스와 연동할 때 씁니다.',
      code: `function Example() {
  const [on, setOn] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%', maxWidth: 360 }}>
      <MediaThumbnail
        previewing={on}
        src="https://picsum.photos/seed/hana-cp/640/360"
        previewSrc="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
      />
      <div><Button variant="secondary" size="sm" aria-pressed={on} onClick={() => setOn((v) => !v)}>{on ? '미리보기 끄기' : '미리보기 켜기'}</Button></div>
    </div>
  );
}`,
    },
  ],
  anatomy: [
    ['h-media', '비율 박스. data-status(loading·loaded·error), data-fit, data-selected, data-dimmed, data-previewing'],
    ['h-media-img', '이미지(lazy)'],
    ['h-media-skeleton', '로딩하는 동안의 스켈레톤'],
    ['h-media-fallback', '없거나 실패했을 때'],
    ['h-media-preview', '호버할 때 재생되는 영상'],
    ['h-media-slot', 'data-position=top-start·top-end·bottom-end'],
    ['h-media-duration', '재생 시간 표시. Tag overlay와 같은 모양(--color-surface-on-media)'],
    ['h-media-progress', '재생 진행 바'],
  ],
  props: [
    ['src', 'string', '', ''],
    ['alt', 'string', "''", '카드 제목이 따로 있으면 비워 둡니다'],
    ['aspectRatio', 'number | string', "'16/9'", "'9/16'·'1/1'·'4/3' 또는 숫자"],
    ['fit', "'cover' | 'contain'", "'cover'", ''],
    ['loading', 'boolean', 'false', '주소가 아직 없을 때 스켈레톤'],
    ['fallback', 'ReactNode', '깨진 이미지 아이콘', '없거나 실패했을 때'],
    ['duration', 'ReactNode', '', '오른쪽 아래'],
    ['topStart', 'ReactNode', '', '왼쪽 위'],
    ['topEnd', 'ReactNode', '', '오른쪽 위'],
    ['progress', 'number', '', '0~1 재생 진행'],
    ['previewSrc', 'string', '', '호버할 때 재생되는 영상'],
    ['previewing', 'boolean', '', '미리보기 제어형. 없으면 호버(MediaCard 안이면 카드 호버)'],
    ['selected', 'boolean', 'false', 'MediaCard의 selected를 따른다'],
    ['dimmed', 'boolean', 'false', ''],
    ['radius', 'string', 'var(--radius-md)', ''],
    ['onLoadingStatusChange', "(status: 'loading' | 'loaded' | 'error') => void", '', '서명 주소 다시 받기 같은 재시도는 여기서 src를 바꿔서'],
    ['imageProps', 'ImgHTMLAttributes', '', 'referrerPolicy·crossOrigin·sizes'],
    ['children', 'ReactNode', '', '이미지 위를 꽉 채우는 오버레이 계층'],
    ['className · style · ref', '', '', '바깥 박스'],
  ],
  accessibility: [
    '카드 안에서는 제목이 이름이 되므로 alt를 비웁니다. 이미지만 있을 때는 alt를 씁니다.',
    '진행 바는 aria-hidden입니다. 이어 보기 위치가 중요하면 메타 줄에 텍스트로 적습니다.',
    '미리보기 영상은 소리가 없고 prefers-reduced-motion: reduce에서는 재생하지 않습니다.',
  ],
  guidelines: [
    { kind: 'do', text: '한 격자 안에서는 같은 aspectRatio를 씁니다. 세로 클립은 fit="contain"으로 자르지 않습니다.' },
    { kind: 'do', text: '오버레이는 모서리마다 하나씩, 짧게 둡니다. 재생 시간은 duration 슬롯에, 나머지는 Tag variant="overlay"로 둡니다.' },
    { kind: 'dont', text: '이미지 위에 subtle·outline Tag를 얹지 않습니다. 밝은 이미지 위에서 읽히지 않습니다.' },
    { kind: 'dont', text: '이미지 위에 설명 텍스트를 얹지 않습니다. 제목과 메타는 MediaCard 아래 줄에 둡니다.' },
    { kind: 'dont', text: '프로필 사진처럼 사람·채널을 나타낼 때는 쓰지 않습니다. Avatar를 씁니다.' },
  ],
  tokens: ['--color-surface-tertiary', '--color-text-tertiary', '--color-accent', '--color-surface-on-media', '--color-text-on-media', '--color-border-on-media', '--color-media-scrim', '--radius-md', '--radius-xs', '--duration-slow'],
};

export default doc;
