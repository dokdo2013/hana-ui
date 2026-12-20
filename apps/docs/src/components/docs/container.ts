import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 187,
  slug: 'container',
  name: 'Container',
  category: 'Layout',
  description: {
    en: 'The page content frame. Picks one of three width steps and applies the shared page gutter, so every screen starts its content on the same line.',
    ko: '화면 본문 틀입니다. 폭 세 단계 중 하나를 고르고 공용 좌우 여백을 붙여, 모든 화면의 본문 시작선을 맞춥니다.',
  },
  previewAlign: 'stretch',
  preview: `<div style={{ width: '100%', background: 'var(--color-surface-secondary)', borderRadius: 12 }}>
  <Container size="narrow" inset="inline">
    <Card>
      <Text as="div" variant="label">narrow 720</Text>
    </Card>
  </Container>
</div>`,
  usage: `import { Container } from '@dokdo2013/hana-ui-react';

<Container size="narrow">{/* 목록·문서·대화·설정 */}</Container>
<Container size="wide">{/* 대시보드·카드 격자 */}</Container>
<Container size="full">{/* 지도·표·작업 화면 */}</Container>`,
  examples: [
    {
      title: { en: 'Width steps', ko: '폭 단계' },
      description: {
        en: 'narrow 720 for reading and lists, wide 1120 for dashboards, full for maps, tables and workspaces. Widths include the gutters.',
        ko: '읽기·목록은 narrow 720, 대시보드는 wide 1120, 지도·표·작업 화면은 full입니다. 폭은 좌우 여백을 포함합니다.',
      },
      align: 'stretch',
      code: `<div style={{ width: '100%', display: 'grid', gap: 8, background: 'var(--color-surface-secondary)', borderRadius: 12, padding: '8px 0' }}>
  <Container size="narrow" inset="inline"><Card><Text as="div" variant="label">narrow</Text></Card></Container>
  <Container size="wide" inset="inline"><Card><Text as="div" variant="label">wide</Text></Card></Container>
  <Container size="full" inset="inline"><Card><Text as="div" variant="label">full</Text></Card></Container>
</div>`,
    },
    {
      title: { en: 'Inset', ko: '여백' },
      description: {
        en: 'page adds the gutter and top 16 / bottom 32. inline adds only the gutter, for a band inside a page. none keeps only the width.',
        ko: 'page는 좌우 여백과 위 16·아래 32를 붙입니다. inline은 좌우 여백만 붙여 페이지 안의 띠에 씁니다. none은 폭만 잡습니다.',
      },
      align: 'stretch',
      code: `<div style={{ width: '100%', background: 'var(--color-surface-secondary)', borderRadius: 12 }}>
  <Container size="narrow" inset="page">
    <Card><Text as="div" variant="label">inset="page"</Text></Card>
  </Container>
</div>`,
    },
  ],
  guidelines: [
    { kind: 'do', text: { en: 'Pick the step by screen type: lists, documents, chat and settings are narrow, dashboards are wide, maps and tables are full.', ko: '화면 종류로 단계를 고릅니다. 목록·문서·대화·설정은 narrow, 대시보드는 wide, 지도·표는 full입니다.' } },
    { kind: 'do', text: { en: 'Inside AppShell use its maxWidth with the same steps. Use Container in your own shell or for a band inside a page.', ko: 'AppShell 안에서는 같은 단계의 maxWidth를 씁니다. 자체 틀이나 페이지 안의 띠에는 Container를 씁니다.' } },
    { kind: 'dont', text: { en: 'Do not write a page max-width in px. Between steps, take the nearer one (packages/ui/guidelines/layout.md).', ko: '페이지 max-width를 px로 쓰지 않습니다. 단계 사이 값이 필요하면 가까운 단계를 고릅니다(packages/ui/guidelines/layout.md).' } },
  ],
  props: [
    ['size', "'narrow' | 'wide' | 'full'", "'wide'", { en: 'Width step: 720, 1120 or none.', ko: '폭 단계: 720, 1120, 제한 없음.' }],
    ['inset', "'page' | 'inline' | 'none'", "'page'", { en: 'page: gutter + top 16 / bottom 32. inline: gutter only. none: no padding.', ko: 'page: 좌우 여백 + 위 16·아래 32. inline: 좌우 여백만. none: 여백 없음.' }],
    ['as', "'div' | 'main' | 'section' | 'article'", "'div'", { en: 'Element to render.', ko: '그릴 요소.' }],
    ['id / className / style / ref', '', '', ''],
  ],
  accessibility: [{ en: 'Renders a plain element. Use as="main" when it is the main landmark of a custom shell.', ko: '일반 요소를 그립니다. 자체 틀의 주 영역이면 as="main"을 씁니다.' }],
  tokens: ['--container-narrow', '--container-wide', '--page-gutter', '--page-gutter-compact', '--breakpoint-medium'],
};

export default doc;
