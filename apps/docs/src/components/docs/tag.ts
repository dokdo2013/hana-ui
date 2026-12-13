import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 270,
  slug: 'tag',
  name: 'Tag',
  category: 'Data Display',
  description: '짧은 상태나 분류 이름을 보여 줍니다. 누를 수 없습니다.',
  preview: `<div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
  <Tag tone="success" dot>연결됨</Tag>
  <Tag tone="warning">대기</Tag>
  <Tag tone="danger">실패</Tag>
  <Tag variant="outline">오늘까지</Tag>
  <Tag tone="violet" size="sm">비공개</Tag>
</div>`,
  usage: `import { Tag } from '@dokdo2013/hana-ui-react';

<Tag tone="success">완료</Tag>`,
  examples: [
    {
      title: 'Tones',
      description: '색마다 뜻이 정해져 있습니다. violet만 상태가 아닌 분류입니다.',
      code: `<div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
  <Tag>꺼짐</Tag>
  <Tag tone="accent">추천</Tag>
  <Tag tone="success">완료</Tag>
  <Tag tone="warning">대기</Tag>
  <Tag tone="danger">실패</Tag>
  <Tag tone="info">진행 중</Tag>
  <Tag tone="violet">비공개</Tag>
</div>`,
    },
    {
      title: 'Outline',
      description: '배경 없이 테두리만. 기한·종류처럼 상태보다 약한 정보에 씁니다.',
      code: `<div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
  <Tag variant="outline">오늘까지</Tag>
  <Tag variant="outline" tone="info">KB</Tag>
  <Tag variant="outline" tone="danger">만료</Tag>
  <Tag variant="outline" tone="violet">기록</Tag>
</div>`,
    },
    {
      title: 'Dot And Icon',
      description: 'dot은 tone 색 점을, leading은 아이콘을 앞에 둡니다. 둘 중 하나만 씁니다.',
      code: `<div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
  <Tag tone="success" dot>연결됨</Tag>
  <Tag tone="danger" dot>끊김</Tag>
  <Tag tone="violet" leading={<Lock weight="bold" />}>비공개</Tag>
  <Tag leading={<Clock weight="bold" />}>3일 남음</Tag>
</div>`,
    },
    {
      title: 'Sizes',
      description: 'md 22px, sm 18px. 줄 제목 옆·표 셀처럼 좁은 곳은 sm.',
      code: `<div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
  <Tag tone="info">S2</Tag>
  <Tag tone="info" size="sm">S2</Tag>
  <Tag tone="success" size="sm" dot>연결됨</Tag>
</div>`,
    },
    {
      title: 'Overlay',
      description: '썸네일·영상 위에 얹습니다. 밝은·어두운 화면 모두 어두운 반투명입니다. 위치는 쓰는 쪽이 정합니다.',
      code: `<div style={{ position: 'relative', width: 240, height: 135, borderRadius: 10, overflow: 'hidden', background: 'linear-gradient(135deg, #8b7f6f, #4b443c)' }}>
  <Tag variant="overlay" tone="danger" size="sm" dot style={{ position: 'absolute', left: 6, top: 6 }}>REC</Tag>
  <Tag variant="overlay" size="sm" style={{ position: 'absolute', right: 6, bottom: 6 }}>12:34</Tag>
  <Tag variant="overlay" size="sm" style={{ position: 'absolute', left: 6, bottom: 6 }}>SOOP</Tag>
</div>`,
    },
    {
      title: 'In A Row',
      description: '한 줄에 Tag는 둘까지. 상태 하나 + 분류 하나가 기본입니다.',
      align: 'stretch',
      code: `<div style={{ maxWidth: 420, width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <Text variant="label" style={{ flex: 1 }}>포털 배포 순서 바꾸기</Text>
    <Tag tone="violet" size="sm">비공개</Tag>
    <Tag tone="warning" size="sm">대기</Tag>
  </div>
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <Text variant="label" style={{ flex: 1 }}>옛 러너 정리</Text>
    <Tag size="sm">닫힘</Tag>
  </div>
</div>`,
    },
  ],
  anatomy: [
    ['Container', '22px(sm 18px) 높이, 작은 곡률'],
    ['Leading', '선택 사항. tone 색 점(dot) 또는 아이콘(leading)'],
    ['Label', '한두 단어'],
  ],
  props: [
    ['tone', "'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'violet'", "'neutral'", '뜻 색. 아래 기준'],
    ['variant', "'subtle' | 'outline' | 'overlay'", "'subtle'", ''],
    ['size', "'sm' | 'md'", "'md'", '18 / 22px'],
    ['dot', 'boolean', 'false', '앞에 tone 색 점'],
    ['leading', 'ReactNode', '', '앞 아이콘 슬롯'],
    ['ref', 'Ref<HTMLSpanElement>', '', ''],
  ],
  accessibility: ['텍스트가 뜻을 전합니다. 색과 점은 보조입니다.', '누를 수 없는 <span>입니다. 누르는 칩은 Chip을 씁니다.'],
  guidelines: [
    { kind: 'do', text: 'Tag는 이름이 있는 상태·분류에 씁니다. 개수는 Badge, 살아 있는 진행 상태는 StatusDot + 텍스트, 누르는 필터는 Chip입니다.' },
    { kind: 'do', text: 'tone은 뜻으로 선택합니다. success: 끝남·연결됨, warning: 대기·주의, danger: 실패·끊김, info: 진행 중·정보, accent: 추천·새것, neutral: 꺼짐·닫힘·기본, violet: 비공개·등급·기록(상태 아님).' },
    { kind: 'do', text: '변형 선택 순서는 subtle → outline → overlay입니다. 상태는 subtle, 기한·종류처럼 약한 정보는 outline, 썸네일 위는 overlay.' },
    { kind: 'dont', text: '한 줄에 Tag를 셋 이상 두지 않습니다. 같은 줄에서 tone 셋 이상을 섞지 않습니다.', code: `<div style={{ display: 'flex', gap: 4 }}><Tag tone="success">완료</Tag><Tag tone="info">KB</Tag><Tag tone="violet">비공개</Tag><Tag tone="warning">주의</Tag></div>` },
    { kind: 'dont', text: 'violet을 상태(성공·실패)에 쓰지 않습니다. 장식으로 색을 선택하지 않습니다.' },
    { kind: 'dont', text: 'Tag를 버튼처럼 누르게 만들지 않습니다. Chip을 씁니다.' },
  ],
  tokens: ['--color-*-subtle', '--color-*-text', '--color-success/warning/danger/info/violet', '--color-border-strong', '--color-surface-on-media', '--color-text-on-media', '--color-text-on-danger', '--radius-xs'],
};

export default doc;
