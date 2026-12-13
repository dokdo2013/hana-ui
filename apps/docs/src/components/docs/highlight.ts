import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 215,
  slug: 'highlight',
  name: 'Highlight',
  category: 'Data Display',
  description: '텍스트 안에서 검색어를 <mark>로 칠합니다.',
  preview: `<Text variant="body">
  <Highlight query="배포 러너">포털 배포 순서를 바꾸고 옛 러너를 정리했습니다.</Highlight>
</Text>`,
  usage: `import { Highlight } from '@dokdo2013/hana-ui-react';

<Highlight query={search}>{row.title}</Highlight>`,
  examples: [
    {
      title: 'Search',
      description: '띄어쓰기로 나눈 단어마다 칠하고, 대소문자를 무시합니다.',
      code: `function Example() {
  const [q, setQ] = useState('hana ui');
  const rows = ['Hana UI 0.3 만들기', 'API 서버 배포', '웹 앱 UI 감사'];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 300 }}>
      <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="찾기" style={{ font: 'inherit', padding: 6 }} />
      {rows.map((r) => <Text key={r} variant="callout"><Highlight query={q}>{r}</Highlight></Text>)}
    </div>
  );
}`,
    },
    {
      title: 'Bold',
      description: 'variant="bold"는 배경 없이 굵게만 합니다. 검색 결과 요약 줄처럼 칠한 곳이 많을 때 씁니다.',
      code: `<Text variant="callout" color="secondary">
  <Highlight query="러너" variant="bold">pve1 러너 7대, pve2 러너 2대, 집 WSL 러너 정리</Highlight>
</Text>`,
    },
    {
      title: 'Case Sensitive',
      code: `<Text variant="callout">
  <Highlight query="UI" ignoreCase={false}>Hana UI와 ui-react</Highlight>
</Text>`,
    },
  ],
  props: [
    ['children', 'string', '', '칠할 텍스트'],
    ['query', 'string | string[]', '', '검색어. 문자열은 띄어쓰기로 나눕니다.'],
    ['ignoreCase', 'boolean', 'true', '대소문자 무시'],
    ['variant', "'fill' | 'bold'", "'fill'", ''],
    ['ref', 'Ref<HTMLSpanElement>', '', ''],
  ],
  accessibility: ['<mark>를 씁니다.', '색 말고도 fill은 배경, bold는 굵기로 구분됩니다.'],
  guidelines: [
    { kind: 'do', text: '검색 결과·명령 팔레트에서 사용자가 친 말에만 씁니다.' },
    { kind: 'dont', text: '강조하고 싶은 문장에 쓰지 않습니다. 강조는 Text weight입니다.' },
  ],
  tokens: ['--color-accent-subtle', '--font-weight-semibold'],
};

export default doc;
