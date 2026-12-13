import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 230,
  slug: 'description-list',
  name: 'Description List',
  category: 'Data Display',
  description: '레이블과 값을 짝지어 보여 줍니다. 레이블 왼쪽 한 줄(inline)과 레이블 위(stacked) 두 형식이 있고, 값은 고정폭과 색을 가질 수 있습니다.',
  preview: `<div style={{ width: '100%', maxWidth: 360 }}>
  <DescriptionList items={[
    { label: '상태', value: '연결됨', tone: 'success' },
    { label: '커밋', value: 'ee2ffad', mono: true },
    { label: '마지막 확인', value: '3분 전' },
  ]} />
</div>`,
  usage: `import { DescriptionList } from '@dokdo2013/hana-ui-react';

<DescriptionList items={[{ label: '상태', value: '연결됨', tone: 'success' }]} />
<DescriptionList.Item label="커밋" value="ee2ffad" mono />`,
  examples: [
    {
      title: 'Label Width',
      description: 'labelWidth를 주면 값이 레이블 바로 옆에서 시작합니다.',
      code: `<div style={{ width: '100%', maxWidth: 420 }}>
  <DescriptionList labelWidth={96} divided items={[
    { label: '저장소', value: 'dokdo2013/hana-ui', mono: true },
    { label: '배포', value: '대기', tone: 'warning' },
    { label: '설명', value: '여러 줄로 길어지는 값은 레이블 옆에서 줄을 바꿉니다. 영역이 좁아도 레이블은 그대로 둡니다.' },
  ]} />
</div>`,
    },
    {
      title: 'Stacked and Columns',
      code: `<div style={{ width: '100%', maxWidth: 480 }}>
  <DescriptionList layout="stacked" columns={3} items={[
    { label: '체중', value: '72.4kg' },
    { label: '목표', value: '70kg' },
    { label: '변화', value: '-0.6kg', tone: 'success' },
  ]} />
</div>`,
    },
    {
      title: 'ReactNode Values',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <DescriptionList size="sm" items={[
    { label: '상태', value: <Tag tone="success">완료</Tag> },
    { label: '문서', value: <Link href="#">KB 열기</Link> },
  ]} />
</div>`,
    },
    {
      title: 'Single Row',
      description: 'DescriptionList.Item은 목록 밖에서 혼자 한 줄로 쓸 수 있습니다.',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <DescriptionList.Item label="남은 한도" value="38%" tone="danger" />
</div>`,
    },
  ],
  anatomy: [
    ['dl', '목록'],
    ['Item', '한 줄(dt + dd)'],
    ['Label', 'dt'],
    ['Value', 'dd. mono, tone'],
  ],
  guidelines: [
    { kind: 'do', text: '상세 화면 위쪽 요약, 설정 확인 줄에 씁니다.' },
    { kind: 'do', text: '값이 길면 labelWidth를 주고 inline 형식을 씁니다.' },
    { kind: 'dont', text: '비교하거나 정렬할 여러 행은 Table을 씁니다.' },
    { kind: 'dont', text: '행마다 아이콘 박스를 붙이지 않습니다.' },
  ],
  props: [
    ['items', '{ label; value: ReactNode; mono?; tone?: Tone; key? }[]', '', 'children으로 DescriptionList.Item을 넣어도 됩니다.'],
    ['layout', "'inline' | 'stacked'", "'inline'", ''],
    ['labelWidth', 'number | string', '', 'inline 레이블 열 너비'],
    ['align', "'start' | 'end'", 'labelWidth 있으면 start', '값 정렬'],
    ['columns', 'number', '1', '열 수'],
    ['size', "'sm' | 'md'", "'md'", ''],
    ['divided', 'boolean', 'false', '줄 사이 선'],
    ['DescriptionList.Item', '{ label; value?; mono?; tone?; children? }', '', '한 줄'],
  ],
  accessibility: ['dl·dt·dd로 렌더링해 스크린 리더가 짝을 읽습니다.'],
  tokens: ['--color-text-secondary', '--font-mono', '--color-success-text', '--color-danger-text', '--color-border'],
};

export default doc;
