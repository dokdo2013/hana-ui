import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 185,
  slug: 'section-title',
  name: 'Section Title',
  category: 'Layout',
  description: '목록이나 카드 그룹 위 작은 제목입니다. 옆에 note, 오른쪽 끝에 동작을 둘 수 있습니다.',
  preview: `<div style={{ width: '100%', maxWidth: 400 }}>
  <SectionTitle note="3" trailing={<Button variant="ghost" size="sm">모두 보기</Button>}>대화 우선 예약</SectionTitle>
  <List variant="inset">
    <ListRow title="아침 7시 알림" />
    <ListRow title="저녁 9시 정리" />
  </List>
</div>`,
  previewAlign: 'start',
  usage: `import { SectionTitle } from '@dokdo2013/hana-ui-react';

<SectionTitle note="3" trailing={<Button size="sm" variant="ghost">모두 보기</Button>}>최근 녹화</SectionTitle>`,
  examples: [
    {
      title: 'Heading Level',
      description: '문서 구조에 맞춰 as로 h2·h3를 선택합니다. 겉모습은 같습니다.',
      align: 'start',
      code: `<div style={{ width: '100%', maxWidth: 400 }}>
  <SectionTitle as="h2" note="지난 7일">통화</SectionTitle>
  <SectionTitle as="h3">설정</SectionTitle>
</div>`,
    },
  ],
  guidelines: [
    { kind: 'do', text: 'note에는 개수나 기간처럼 짧은 텍스트만.' },
    { kind: 'dont', text: '제목 아래 설명 문장을 붙이지 않습니다.' },
    { kind: 'dont', text: '화면 제목에는 쓰지 않습니다. PageHeader를 씁니다.' },
  ],
  props: [
    ['children', 'ReactNode', '', '제목'],
    ['note', 'ReactNode', '', '제목 옆 작은 텍스트'],
    ['trailing', 'ReactNode', '', '오른쪽 끝 동작'],
    ['as', "'div' | 'h2' | 'h3' | 'h4'", "'div'", '제목 요소'],
    ['className / style / ref', '', '', ''],
  ],
  tokens: ['--text-callout-size', '--color-text-secondary', '--color-text-tertiary', '--space-6'],
};

export default doc;
