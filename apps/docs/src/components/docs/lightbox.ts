import type { ComponentDoc } from '../types';

const IMAGES = `const images = [
  { src: 'https://picsum.photos/id/1015/1600/1067', alt: '강' },
  { src: 'https://picsum.photos/id/1039/1600/1067', alt: '폭포' },
  { src: 'https://picsum.photos/id/1043/1067/1600', alt: '숲' },
];`;

const doc: ComponentDoc = {
  order: 420,
  slug: 'lightbox',
  name: 'Lightbox',
  category: 'Overlays',
  description: '이미지를 어두운 전체 화면에서 크게 봅니다. 여러 장은 ←→나 옆으로 밀어 넘기고, 눌러 확대하거나 두 손가락으로 키웁니다.',
  preview: `function Demo() {
  ${IMAGES}
  return (
    <Lightbox images={images}>
      <div style={{ display: 'flex', gap: 8 }}>
        {images.map((im, i) => (
          <Lightbox.Trigger key={i} index={i}>
            <img src={im.src.replace('1600/1067', '240/160').replace('1067/1600', '160/240')} alt={im.alt} width={96} height={96} style={{ objectFit: 'cover', borderRadius: 12 }} />
          </Lightbox.Trigger>
        ))}
      </div>
    </Lightbox>
  );
}`,
  usage: `import { Lightbox } from '@dokdo2013/hana-ui-react';

<Lightbox images={[{ src, alt, href }]}>
  <Lightbox.Trigger index={0}><img src={thumb} alt="" /></Lightbox.Trigger>
</Lightbox>`,
  examples: [
    {
      title: 'Controlled',
      description: 'Trigger 없이 open과 index를 밖에서 쥡니다. 대화 첨부, 마크다운 이미지에서 씁니다.',
      code: `function Demo() {
  ${IMAGES}
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Button variant="secondary" onClick={() => { setIndex(1); setOpen(true); }}>두 번째 열기</Button>
      <Text color="tertiary">{index + 1} / {images.length}</Text>
      <Lightbox images={images} open={open} onOpenChange={setOpen} index={index} onIndexChange={setIndex} />
    </div>
  );
}`,
    },
    {
      title: 'Loading And Error',
      description: '로딩 중에는 Spinner, 실패하면 원본 열기 링크를 보입니다.',
      code: `<Lightbox images={[{ src: 'https://picsum.photos/id/1025/2400/1600', alt: '개' }, { src: 'https://example.invalid/missing.png', alt: '없는 이미지' }]}>
  <div style={{ display: 'flex', gap: 16 }}>
    <Lightbox.Trigger index={0}>큰 이미지</Lightbox.Trigger>
    <Lightbox.Trigger index={1}>깨진 이미지</Lightbox.Trigger>
  </div>
</Lightbox>`,
    },
    {
      title: 'Original Link',
      description: 'href가 원본 주소입니다. Trigger는 진짜 링크라 ⌘·Ctrl 클릭이나 가운데 버튼은 새 탭으로 엽니다.',
      code: `<Lightbox images={[{ src: 'https://picsum.photos/id/1011/1200/800', href: 'https://picsum.photos/id/1011/4000/2667', alt: '호수' }]}>
  <Lightbox.Trigger>
    <img src="https://picsum.photos/id/1011/240/160" alt="호수" width={180} height={120} style={{ objectFit: 'cover', borderRadius: 12 }} />
  </Lightbox.Trigger>
</Lightbox>`,
    },
  ],
  anatomy: [
    ['Lightbox', 'images, open, index를 쥐고 전체 화면 패널을 렌더링합니다.'],
    ['Lightbox.Trigger', '<a href=원본>. 그냥 누르면 열고, 수정키 클릭은 브라우저에 맡깁니다.'],
    ['Bar', "'i / n', 원본 새 탭, 닫기"],
    ['Stage', '이미지. 눌러 확대, 핀치, 끌기, 옆으로 밀기'],
    ['Nav', '이전·다음(마우스 화면)'],
  ],
  props: [
    ['images', '{ src, alt?, href? }[]', '', 'href는 원본(없으면 src)'],
    ['open / defaultOpen / onOpenChange', '', '', ''],
    ['index / defaultIndex / onIndexChange', 'number', '0', ''],
    ['closeOnBack', 'boolean', 'true', '열 때 기록을 쌓고 뒤로 가기로 닫습니다.'],
    ['container', 'HTMLElement | Ref', '', ''],
    ['Lightbox.Trigger index', 'number', '0', ''],
  ],
  keyboard: [
    ['ArrowLeft / ArrowRight', '이전·다음 이미지'],
    ['Escape', '닫습니다. 브라우저 뒤로 가기도 닫습니다.'],
    ['Tab', '원본·닫기·이전·다음 버튼 사이를 옮깁니다.'],
  ],
  accessibility: ["role=\"dialog\"이고 이름은 이미지의 alt입니다. 'i / n'은 aria-live로 읽습니다.", '이미지에는 alt를 줍니다.', '패널·버튼·텍스트는 미디어 위 토큰(--color-media-scrim-strong, --color-text-on-media)으로 렌더링해 라이트·다크 테마 모두 대비가 같습니다.'],
  guidelines: [
    { kind: 'do', text: 'Trigger 안에는 작은 이미지(썸네일)를 두고, images에는 큰 이미지를 둡니다.' },
    { kind: 'dont', text: '이미지 위에 설명 텍스트나 사용법 안내를 겹쳐 두지 않습니다.' },
  ],
  tokens: ['--color-media-scrim-strong', '--color-surface-on-media', '--color-surface-on-media-hover', '--color-text-on-media', '--color-text-on-media-secondary', '--color-border-on-media', '--z-index-modal'],
};

export default doc;
