import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 430,
  slug: 'attachment',
  name: 'Attachment',
  category: 'Chat',
  description: '파일·이미지 칩입니다. 이름과 크기, 업로드 진행, 실패, 제거 버튼을 보여 줍니다.',
  preview: `<AttachmentList>
  <Attachment name="분기 보고서.pdf" size={26800} type="application/pdf" onRemove={() => {}} />
  <Attachment name="사진.png" src="./hana-mark-color-transparent.svg" onRemove={() => {}} />
</AttachmentList>`,
  usage: `import { Attachment, AttachmentList } from '@dokdo2013/hana-ui-react';

<AttachmentList>
  <Attachment name={f.name} size={f.size} type={f.type} onRemove={remove} />
</AttachmentList>`,
  examples: [
    {
      title: '파일과 이미지',
      description: 'src가 있으면 이미지 칩(정사각 썸네일), 없으면 파일 칩입니다. 아이콘은 type과 확장자에 따라 선택합니다.',
      code: `<AttachmentList layout="wrap">
  <Attachment name="분기 보고서.pdf" size={26800} type="application/pdf" />
  <Attachment name="로그.txt" size={1830} type="text/plain" />
  <Attachment name="사진 모음.zip" size={48200000} />
  <Attachment name="로고.svg" src="./hana-mark-color-transparent.svg" />
</AttachmentList>`,
    },
    {
      title: '올리는 중과 실패',
      description: 'progress(0~1)를 주면 진행 링이, 없으면 스피너가 나옵니다. 실패하면 onRetry로 다시 올리기 버튼이 생깁니다. 다시 올리기와 제거 버튼은 한 그룹으로 오른쪽 끝(파일은 세로 가운데, 이미지는 위 모서리)에 같은 크기로 놓입니다.',
      code: `<AttachmentList layout="wrap">
  <Attachment name="회의록.pdf" size={482000} type="application/pdf" status="uploading" progress={0.42} onRemove={() => {}} />
  <Attachment name="사진.png" src="./hana-mark-color-transparent.svg" status="uploading" onRemove={() => {}} />
  <Attachment name="큰 영상.mov" status="failed" description="30MB 넘음" onRemove={() => {}} />
  <Attachment name="견적서.xlsx" size={52000} status="failed" description="올리지 못함" onRetry={() => {}} onRemove={() => {}} />
  <Attachment name="표지.png" src="./hana-mark-color-transparent.svg" status="failed" onRetry={() => {}} onRemove={() => {}} />
  <Attachment name="도면.png" src="./hana-mark-color-transparent.svg" status="failed" onRetry={() => {}} />
</AttachmentList>`,
    },
    {
      title: '링크로 열기',
      description: 'href나 render를 주면 칩 전체가 링크가 됩니다. 라우터 링크는 render로 넘깁니다.',
      code: `<AttachmentList>
  <Attachment name="분기 보고서.pdf" size={26800} type="application/pdf" href="#" />
  <Attachment name="로고.svg" src="./hana-mark-color-transparent.svg" render={<a href="#" />} />
</AttachmentList>`,
    },
  ],
  anatomy: [
    ['Icon / Thumbnail', '파일 아이콘(36px) 또는 이미지 썸네일(64px).'],
    ['Name', '말줄임 한 줄.'],
    ['Description', '크기 또는 description(실패 이유).'],
    ['Progress', 'uploading일 때 아이콘 위치에 나오는 진행 링.'],
    ['Actions', '다시 올리기(실패이고 onRetry가 있을 때)와 제거(onRemove가 있을 때) 버튼 그룹. 파일 칩은 오른쪽 세로 가운데 24px, 이미지 칩은 오른쪽 위 20px. 두 버튼은 같은 크기·같은 아이콘 크기입니다.'],
  ],
  props: [
    ['name', 'string', '', ''],
    ['size', 'number | string', '', '숫자면 26.8KB 형식'],
    ['type', 'string', '', 'MIME. 아이콘 선택에 씁니다.'],
    ['src', 'string', '', '이미지 미리보기'],
    ['variant', "'file' | 'image'", 'src가 있으면 image', ''],
    ['status', "'ready' | 'uploading' | 'failed'", "'ready'", ''],
    ['progress', 'number', '', '0~1'],
    ['description', 'ReactNode', '', '크기 대신 보여 줄 텍스트'],
    ['leading', 'ReactNode', '', '아이콘 바꾸기'],
    ['onRemove', '() => void', '', ''],
    ['onRetry', '() => void', '', '실패일 때'],
    ['removeLabel', 'string', "'Remove'", '접근성 이름은 "파일 이름 + removeLabel"'],
    ['retryLabel', 'string', "'Retry upload'", '접근성 이름은 "파일 이름 + retryLabel"'],
    ['href / render', 'string / ReactElement', '', '링크로 렌더링'],
    ['AttachmentList layout', "'scroll' | 'wrap'", "'scroll'", '입력창은 scroll, 메시지는 wrap'],
  ],
  accessibility: ['제거·다시 올리기 버튼의 접근성 이름은 "파일 이름 + removeLabel", "파일 이름 + retryLabel"입니다.', '올리는 중이면 aria-busy와 진행률 status를 둡니다.'],
  guidelines: [
    { kind: 'do', text: '실패 이유는 description에 짧은 명사구로 씁니다. 예시: 30MB 넘음.' },
    { kind: 'dont', text: '칩 아래에 업로드 방법 안내 텍스트를 붙이지 않습니다.' },
  ],
  tokens: ['--color-surface', '--color-border', '--radius-md', '--color-danger-subtle', '--color-scrim'],
};

export default doc;
