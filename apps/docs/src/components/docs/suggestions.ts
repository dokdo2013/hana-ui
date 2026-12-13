import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 445,
  slug: 'suggestions',
  name: 'Suggestions',
  category: 'Chat',
  description: '눌러서 바로 보내는 제안 칩 줄입니다. 넘치면 가로로 스크롤합니다.',
  preview: `<div style={{ width: '100%', maxWidth: 480 }}>
  <Suggestions>
    <Suggestion>오늘 일정</Suggestion>
    <Suggestion>보일러 켜 줘</Suggestion>
    <Suggestion>어제 통화 요약</Suggestion>
    <Suggestion>이번 주 식단</Suggestion>
    <Suggestion>배송 어디쯤이야</Suggestion>
  </Suggestions>
</div>`,
  previewAlign: 'stretch',
  usage: `import { Suggestions, Suggestion } from '@dokdo2013/hana-ui-react';

<Suggestions>
  <Suggestion onSelect={send}>오늘 일정</Suggestion>
</Suggestions>`,
  examples: [
    {
      title: '누르면 보내기',
      description: 'onSelect는 value를, 없으면 텍스트를 줍니다.',
      align: 'stretch',
      code: `function Send() {
  const [sent, setSent] = useState('');
  return (
    <div style={{ width: '100%', maxWidth: 480, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Suggestions>
        <Suggestion leading={<Calendar />} onSelect={setSent}>오늘 일정</Suggestion>
        <Suggestion leading={<Thermometer />} value="보일러 켜 줘" onSelect={setSent}>보일러</Suggestion>
        <Suggestion leading={<ChatCircle />} onSelect={setSent}>어제 통화 요약</Suggestion>
      </Suggestions>
      {sent && <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>{sent}</div>}
    </div>
  );
}`,
    },
    {
      title: '줄바꿈과 꺼짐',
      description: 'layout="wrap"이면 여러 줄로 놓입니다. 지난 답의 칩은 disabled로 둡니다.',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 360 }}>
  <Suggestions layout="wrap">
    <Suggestion>네</Suggestion>
    <Suggestion>아니요</Suggestion>
    <Suggestion disabled>나중에 다시</Suggestion>
  </Suggestions>
</div>`,
    },
  ],
  props: [
    ['Suggestions layout', "'scroll' | 'wrap'", "'scroll'", ''],
    ['Suggestion value', 'string', 'children 텍스트', '보낼 텍스트'],
    ['Suggestion onSelect', '(value: string) => void', '', ''],
    ['Suggestion leading', 'ReactNode', '', ''],
    ['Suggestion render', 'ReactElement', '', '링크로 렌더링'],
    ['Suggestion disabled', 'boolean', 'false', ''],
  ],
  accessibility: ['각 칩은 button입니다. 스크롤 줄은 키보드 Tab으로 따라 움직입니다.'],
  guidelines: [
    { kind: 'do', text: '칩 텍스트는 사용자가 보낼 말 그대로 짧게 씁니다.' },
    { kind: 'dont', text: '칩을 메뉴나 설정 화면으로 가는 버튼으로 쓰지 않습니다.' },
  ],
  tokens: ['--color-surface', '--color-border', '--radius-full', '--size-control-md'],
};

export default doc;
