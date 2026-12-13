import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 20,
  slug: 'link',
  name: 'Link',
  category: 'Actions',
  description: '다른 페이지나 위치로 이동하는 텍스트입니다. 동작을 실행할 때는 Button을 씁니다.',
  preview: `<Text>자세한 내용은 <Link href="#/components/link">변경 기록</Link>에서 볼 수 있습니다.</Text>`,
  usage: `import { Link } from '@dokdo2013/hana-ui-react';

<Link href="/changelog">변경 기록</Link>`,
  examples: [
    {
      title: 'Variants',
      description: 'underline은 문장 안에서, quiet는 목록 끝의 "전체 보기"처럼 단독으로 쓸 때 씁니다.',
      code: `<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
  <Text>자세한 내용은 <Link href="#/components/link">변경 기록</Link>에 있습니다.</Text>
  <Link variant="quiet" href="#/components/link">전체 보기</Link>
</div>`,
    },
  ],
  props: [
    ['variant', "'underline' | 'quiet'", "'underline'", ''],
    ['href', 'string', '', ''],
  ],
  keyboard: [['Enter', '링크로 이동합니다.']],
  accessibility: ['네이티브 <a>를 씁니다.', '밑줄 색만으로 링크임을 나타내지 않도록 underline variant는 항상 밑줄을 유지합니다.'],
  tokens: ['--color-accent', '--color-accent-text', '--color-text-primary', '--color-focus-ring'],
};

export default doc;
