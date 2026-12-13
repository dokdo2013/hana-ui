import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 220,
  slug: 'table',
  name: 'Table',
  category: 'Data Display',
  description: '행과 열로 비교하는 데이터를 보여 줍니다. columns·rows 간단 형식과 Table.Root·Row·Cell 조합 형식이 있고, 셀에는 아무 내용이나 넣습니다.',
  preview: `<div style={{ width: '100%', maxWidth: 520 }}>
  <Table aria-label="결정" columns={[
    { key: 'title', label: '결정' },
    { key: 'state', label: '상태', align: 'end' },
  ]} rowKey="id" rowDim={(r) => r.state === '닫힘'} rows={[
    { id: 'a', title: '포털 배포 순서 바꾸기', state: '대기' },
    { id: 'b', title: '옛 러너 정리', state: '닫힘' },
  ]} />
</div>`,
  usage: `import { Table } from '@dokdo2013/hana-ui-react';

<Table aria-label="사용량" columns={columns} rows={rows} rowKey="id" />

<Table.Root aria-label="결정">
  <Table.Header><tr><Table.Head>결정</Table.Head></tr></Table.Header>
  <Table.Body><Table.Row><Table.Cell>…</Table.Cell></Table.Row></Table.Body>
</Table.Root>`,
  examples: [
    {
      title: 'Rich Cells',
      description: 'render로 링크, 아래 줄, 표시를 셀에 넣습니다.',
      code: `<div style={{ width: '100%', maxWidth: 560 }}>
  <Table aria-label="결정" rowKey="id" columns={[
    { key: 'title', label: '결정', render: (r) => (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Link href="#">{r.title}</Link>
        <Text variant="caption" color="tertiary" mono>{r.id}</Text>
      </div>
    ) },
    { key: 'when', label: '시각', wrap: false },
    { key: 'state', label: '상태', align: 'end', render: (r) => <Tag tone={r.tone}>{r.state}</Tag> },
  ]} rows={[
    { id: 'ai_8f21', title: '포털 배포 순서 바꾸기', when: '어제', state: '대기', tone: 'warning' },
    { id: 'ai_7c02', title: '옛 러너 정리', when: '3일 전', state: '닫힘', tone: 'neutral' },
  ]} rowDim={(r) => r.state === '닫힘'} />
</div>`,
    },
    {
      title: 'Numbers and Tone',
      code: `<div style={{ width: '100%', maxWidth: 480 }}>
  <Table aria-label="사용량" rowKey="model" rowTone={(r) => (r.fail > 0 ? 'danger' : undefined)} columns={[
    { key: 'model', label: '모델', mono: true },
    { key: 'calls', label: '호출', num: true },
    { key: 'fail', label: '실패', num: true },
  ]} rows={[
    { model: 'opus-5-5', calls: '1,204', fail: 0 },
    { model: 'gemini-4', calls: '312', fail: 3 },
  ]} />
</div>`,
    },
    {
      title: 'Empty',
      code: `<div style={{ width: '100%', maxWidth: 480 }}>
  <Table aria-label="예약" columns={[{ key: 'name', label: '이름' }, { key: 'at', label: '시각' }]} rows={[]} empty="예약 없음" />
</div>`,
    },
    {
      title: 'Scroll and No Header',
      description: '좁은 화면에서는 가로로 밉니다. hideHeader는 헤더를 읽기 프로그램에만 남깁니다.',
      code: `<div style={{ width: '100%', maxWidth: 320 }}>
  <Table aria-label="기기" hideHeader minWidth={480} density="sm" rowKey="id" columns={[
    { key: 'name', label: '기기' },
    { key: 'room', label: '방' },
    { key: 'note', label: '메모', maxWidth: 160, wrap: false },
    { key: 'temp', label: '온도', num: true },
  ]} rows={[
    { id: 1, name: '보일러', room: '거실', note: '난방 자동 조정 그림자 모드', temp: '22.5°C' },
    { id: 2, name: '전기장판', room: '방', note: '취침 창에만', temp: '-' },
  ]} />
</div>`,
    },
    {
      title: 'Compound',
      code: `<div style={{ width: '100%', maxWidth: 480 }}>
  <Table.Root aria-label="배포">
    <Table.Header>
      <tr><Table.Head>배포</Table.Head><Table.Head align="end">소요 시간</Table.Head></tr>
    </Table.Header>
    <Table.Body>
      <Table.Row selected><Table.Cell mono>091e7e9</Table.Cell><Table.Cell num>2분 10초</Table.Cell></Table.Row>
      <Table.Row tone="danger"><Table.Cell mono>2446bda</Table.Cell><Table.Cell num>실패</Table.Cell></Table.Row>
      <Table.Row><Table.Cell colSpan={2} align="center"><Button size="sm" variant="ghost">더 보기</Button></Table.Cell></Table.Row>
    </Table.Body>
  </Table.Root>
</div>`,
    },
  ],
  anatomy: [
    ['Table.Root', '가로 스크롤 래퍼 + table'],
    ['Table.Header / Head', '헤더 행, 열 이름'],
    ['Table.Body / Row', '행. tone, dim, selected'],
    ['Table.Cell', '셀. align, num, mono, wrap, maxWidth'],
    ['Table.Empty', '빈 표 한 행'],
  ],
  guidelines: [
    { kind: 'do', text: '숫자 열은 num으로 오른쪽 정렬합니다.' },
    { kind: 'do', text: '행 tone은 실패처럼 눈에 띄어야 하는 행에만 씁니다. 지난 것은 dim으로 흐리게 둡니다.' },
    { kind: 'dont', text: '레이블과 값 두 열뿐이면 DescriptionList를 씁니다.' },
    { kind: 'dont', text: '정렬, 필터, 페이지 넘기기가 필요하면 DataTable을 씁니다.' },
  ],
  props: [
    ['columns', 'TableColumn<T>[]', '', '{ key; label?; render?(row, i); align?; num?; mono?; wrap?; maxWidth?; width? }'],
    ['rows', 'T[]', '', ''],
    ['rowKey', 'keyof T | (row, i) => Key', 'index', ''],
    ['rowTone', '(row, i) => Tone | undefined', '', '행 색'],
    ['rowDim', '(row, i) => boolean', '', '흐린 행'],
    ['onRowClick', '(row, i) => void', '', ''],
    ['empty', 'ReactNode', "'No data'", '행이 없을 때'],
    ['hideHeader', 'boolean', 'false', ''],
    ['density', "'sm' | 'md'", "'md'", ''],
    ['minWidth', 'number | string', '', '이보다 좁으면 가로 스크롤'],
    ['aria-label', 'string', '', '표 이름'],
    ['Table.Root', '{ aria-label; density; scroll; minWidth }', '', ''],
    ['Table.Row', '{ tone; dim; selected; onClick }', '', ''],
    ['Table.Head / Cell', '{ align; num; mono; wrap; maxWidth; width; colSpan }', '', ''],
    ['Table.Empty', '{ colSpan; children }', '', ''],
  ],
  keyboard: [['Tab', '가로 스크롤이 있는 표는 래퍼에 포커스가 가고 화살표로 밉니다.']],
  accessibility: ['래퍼는 role="region"과 aria-label을 받아 스크롤 영역 이름이 됩니다. 헤더 셀은 scope="col"입니다.'],
  tokens: ['--color-border', '--color-text-tertiary', '--color-state-hover', '--color-*-subtle', '--font-mono'],
};

export default doc;
