import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 210,
  slug: 'text',
  name: 'Text',
  category: 'Data Display',
  description: '타입 스케일을 적용하는 타이포그래피 컴포넌트입니다. 제목은 Heading을 씁니다.',
  preview: `<div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
  <Heading level={2}>이번 주 요약</Heading>
  <Text color="secondary">작업 12개를 끝냈습니다. Sync complete.</Text>
</div>`,
  usage: `import { Text, Heading } from '@dokdo2013/hana-ui-react';

<Heading level={2}>이번 주 요약</Heading>
<Text variant="callout" color="secondary">어제 22:10</Text>`,
  examples: [
    {
      title: 'Variants',
      align: 'start',
      code: `<div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
  <Text variant="display" as="div">Display 34</Text>
  <Text variant="title-1" as="div">Title 1 28</Text>
  <Text variant="title-2" as="div">Title 2 24</Text>
  <Text variant="title-3" as="div">Title 3 20</Text>
  <Text variant="headline" as="div">Headline 17</Text>
  <Text variant="body-lg" as="div">Body Large 15</Text>
  <Text variant="body" as="div">Body 14</Text>
  <Text variant="label" as="div">Label 14</Text>
  <Text variant="callout" as="div">Callout 13</Text>
  <Text variant="caption" as="div">Caption 12</Text>
  <Text variant="caption-2" as="div">Caption 2 11</Text>
</div>`,
    },
    {
      title: 'Colors',
      align: 'start',
      code: `<div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
  <Text color="primary">Primary</Text>
  <Text color="secondary">Secondary</Text>
  <Text color="tertiary">Tertiary</Text>
  <Text color="accent">Accent</Text>
  <Text color="success">Success</Text>
  <Text color="warning">Warning</Text>
  <Text color="danger">Danger</Text>
  <Text color="info">Info</Text>
</div>`,
    },
    {
      title: 'Numbers & Code',
      align: 'start',
      code: `<div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
  <Text tabular variant="title-3">1,234,567.89</Text>
  <Text mono variant="callout">a1b2c3d 2026-12-12</Text>
</div>`,
    },
  ],
  props: [
    ['variant', "'display' | 'title-1' | 'title-2' | 'title-3' | 'headline' | 'body-lg' | 'body' | 'label' | 'callout' | 'caption' | 'caption-2'", "'body'", ''],
    ['color', "'primary' | 'secondary' | 'tertiary' | 'accent' | 'success' | 'warning' | 'danger' | 'info'", 'inherit', ''],
    ['as', 'ElementType', "'span'", ''],
    ['weight', "'regular' | 'medium' | 'semibold'", '', 'variant 기본 weight 대신'],
    ['tabular', 'boolean', 'false', 'tabular-nums'],
    ['mono', 'boolean', 'false', 'Geist Mono'],
    ['truncate', 'boolean', 'false', '한 줄 말줄임'],
  ],
  tokens: ['--text-*-size', '--text-*-lh', '--text-*-ls', '--text-*-weight', '--color-text-*'],
};

export default doc;
