import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 420,
  slug: 'prompt-input',
  name: 'Prompt Input',
  category: 'Chat',
  description: '대화 입력창입니다. 헤더 슬롯, 입력 필드, 툴바 왼쪽·오른쪽, 보내기 버튼을 조합해 어떤 배치든 만듭니다.',
  preview: `function Preview() {
  return (
    <div style={{ width: '100%', maxWidth: 600 }}>
      <PromptInput.Root>
        <PromptInput.Textarea placeholder="무엇이든 물어보세요" />
        <PromptInput.Toolbar>
          <PromptInput.ToolbarStart>
            <PromptInput.AttachButton />
            <PromptInput.Button leading={<Globe />}>검색</PromptInput.Button>
          </PromptInput.ToolbarStart>
          <PromptInput.ToolbarEnd>
            <PromptInput.Button label="음성 입력" leading={<Microphone />} />
            <PromptInput.Submit />
          </PromptInput.ToolbarEnd>
        </PromptInput.Toolbar>
      </PromptInput.Root>
    </div>
  );
}`,
  previewAlign: 'stretch',
  usage: `import { PromptInput, usePromptAttachments } from '@dokdo2013/hana-ui-react';

<PromptInput.Root onSubmit={send} status={status} onStop={stop}>
  <PromptInput.Header>{/* 첨부 미리보기 */}</PromptInput.Header>
  <PromptInput.Textarea />
  <PromptInput.Toolbar>
    <PromptInput.ToolbarStart>{/* 아무 버튼·선택기 */}</PromptInput.ToolbarStart>
    <PromptInput.ToolbarEnd>
      <PromptInput.Submit />
    </PromptInput.ToolbarEnd>
  </PromptInput.Toolbar>
</PromptInput.Root>`,
  examples: [
    {
      title: '입력과 보내기만',
      description: 'Toolbar 없이 Submit을 Root 바로 아래에 두면 입력 필드 옆 한 줄에 놓입니다.',
      align: 'stretch',
      code: `function Minimal() {
  const [sent, setSent] = useState('');
  return (
    <div style={{ width: '100%', maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <PromptInput.Root onSubmit={setSent}>
        <PromptInput.Textarea />
        <PromptInput.Submit />
      </PromptInput.Root>
      {sent && <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>{sent}</div>}
    </div>
  );
}`,
    },
    {
      title: '도구줄: 왼쪽 모델 선택기, 오른쪽 보내기',
      description: 'ToolbarStart와 ToolbarEnd에는 무엇이든 놓습니다. 모델 선택기, 토글, 메뉴, 텍스트 버튼 모두 같은 슬롯에 들어갑니다.',
      align: 'stretch',
      code: `function WithModel() {
  const [search, setSearch] = useState(false);
  const models = [
    { value: 'opus', label: 'Claude Opus 5.5', group: 'Anthropic' },
    { value: 'sonnet', label: 'Claude Sonnet 5.5', group: 'Anthropic' },
    { value: 'flash', label: 'DeepSeek V4.1 Flash', group: 'DeepSeek' },
  ];
  return (
    <div style={{ width: '100%', maxWidth: 600 }}>
      <PromptInput.Root>
        <PromptInput.Textarea placeholder="메시지" />
        <PromptInput.Toolbar>
          <PromptInput.ToolbarStart>
            <ModelSelector models={models} defaultValue="opus" side="top" />
          </PromptInput.ToolbarStart>
          <PromptInput.ToolbarEnd>
            <PromptInput.Button label="웹 검색" leading={<Globe />} pressed={search} onClick={() => setSearch(!search)} />
            <PromptInput.Submit />
          </PromptInput.ToolbarEnd>
        </PromptInput.Toolbar>
      </PromptInput.Root>
    </div>
  );
}`,
    },
    {
      title: '헤더에 첨부 미리보기',
      description: 'usePromptAttachments가 파일 선택·붙여넣기·끌어 놓기로 들어온 파일을 쥡니다. add를 Root onFiles에 넘기면 세 경로가 모두 연결됩니다. 올리는 중이면 canSubmit으로 보내기를 막습니다.',
      align: 'stretch',
      code: `function WithAttachments() {
  const att = usePromptAttachments({
    maxSize: 30 * 1024 * 1024,
    upload: (file, { onProgress, signal }) =>
      new Promise((resolve) => {
        let p = 0;
        const t = setInterval(() => {
          p += 0.2;
          onProgress(p);
          if (p >= 1) { clearInterval(t); resolve(file.name); }
        }, 300);
        signal.addEventListener('abort', () => clearInterval(t));
      }),
  });
  const [text, setText] = useState('');
  const sample = () => att.add([new File(['x'.repeat(26800)], '분기 보고서.pdf', { type: 'application/pdf' })]);
  return (
    <div style={{ width: '100%', maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <PromptInput.Root
        value={text}
        onValueChange={setText}
        onFiles={att.add}
        canSubmit={(text.trim().length > 0 || att.items.length > 0) && !att.uploading && !att.failed}
        onSubmit={() => att.clear()}
      >
        <PromptInput.Header>
          {att.items.length > 0 && (
            <AttachmentList>
              {att.items.map((f) => (
                <Attachment key={f.id} name={f.name} size={f.size} type={f.type} src={f.previewUrl} status={f.status} progress={f.progress} onRemove={() => att.remove(f.id)} onRetry={() => att.retry(f.id)} />
              ))}
            </AttachmentList>
          )}
        </PromptInput.Header>
        <PromptInput.Textarea placeholder="파일을 끌어 놓거나 붙여 넣으세요" />
        <PromptInput.Toolbar>
          <PromptInput.ToolbarStart>
            <PromptInput.AttachButton />
          </PromptInput.ToolbarStart>
          <PromptInput.ToolbarEnd>
            <PromptInput.Submit />
          </PromptInput.ToolbarEnd>
        </PromptInput.Toolbar>
      </PromptInput.Root>
      <div><Button size="sm" variant="secondary" onClick={sample}>예시 파일 넣기</Button></div>
    </div>
  );
}`,
    },
    {
      title: '한 줄: 왼쪽 버튼, 입력 필드, 보내기',
      description: 'Root 바로 아래 순서대로 한 줄에 놓입니다. 메신저형 입력창에 씁니다.',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 560 }}>
  <PromptInput.Root>
    <PromptInput.AttachButton />
    <PromptInput.Textarea placeholder="메시지" />
    <PromptInput.Button label="음성 입력" leading={<Microphone />} />
    <PromptInput.Submit />
  </PromptInput.Root>
</div>`,
    },
    {
      title: '보내는 중과 답이 오는 중',
      description: 'status가 submitting이면 보내기가 막히고, streaming이면 중지 버튼이 되어 onStop을 부릅니다.',
      align: 'stretch',
      code: `function Streaming() {
  const [status, setStatus] = useState('idle');
  const timer = useRef(0);
  const send = () => {
    setStatus('submitting');
    timer.current = setTimeout(() => {
      setStatus('streaming');
      timer.current = setTimeout(() => setStatus('idle'), 4000);
    }, 800);
  };
  const stop = () => { clearTimeout(timer.current); setStatus('idle'); };
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <PromptInput.Root status={status} onSubmit={send} onStop={stop}>
        <PromptInput.Textarea placeholder="보내 보세요" />
        <PromptInput.Toolbar>
          <PromptInput.ToolbarEnd>
            <PromptInput.Submit />
          </PromptInput.ToolbarEnd>
        </PromptInput.Toolbar>
      </PromptInput.Root>
    </div>
  );
}`,
    },
    {
      title: '⌘ Enter로 보내기',
      description: 'submitOnEnter={false}면 Enter는 줄바꿈이고 ⌘/Ctrl+Enter로 보냅니다. 긴 텍스트를 쓰는 화면에 씁니다.',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 560 }}>
  <PromptInput.Root submitOnEnter={false}>
    <PromptInput.Textarea minRows={3} placeholder="긴 지시" />
    <PromptInput.Toolbar>
      <PromptInput.ToolbarEnd>
        <PromptInput.Submit />
      </PromptInput.ToolbarEnd>
    </PromptInput.Toolbar>
  </PromptInput.Root>
</div>`,
    },
    {
      title: 'Disabled',
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 560 }}>
  <PromptInput.Root disabled>
    <PromptInput.Textarea placeholder="연결 중" />
    <PromptInput.Submit />
  </PromptInput.Root>
</div>`,
    },
  ],
  anatomy: [
    ['PromptInput.Root', 'form. 값·상태·보내기·붙여넣기·끌어 놓기를 쥡니다. 바로 아래 자식은 한 줄로 흐르고, Header와 Toolbar는 한 줄을 다 씁니다.'],
    ['PromptInput.Header', '입력 필드 위 슬롯. 첨부 미리보기, 인용 칩. 비어 있으면 공간을 차지하지 않습니다.'],
    ['PromptInput.Textarea', '내용에 따라 maxRows까지 늘어나는 입력 필드.'],
    ['PromptInput.Toolbar', '입력 필드 아래 줄. ToolbarStart(왼쪽, 넘치면 가로 스크롤)와 ToolbarEnd(오른쪽).'],
    ['PromptInput.Button', '툴바 버튼. 아이콘만이면 둥근 버튼, 텍스트가 있으면 pill 모양. pressed로 켜짐 표시.'],
    ['PromptInput.AttachButton', '파일 선택. 선택한 파일은 Root onFiles로 갑니다.'],
    ['PromptInput.Submit', '보내기. 상태에 따라 보내기·대기·중지로 바뀝니다.'],
  ],
  props: [
    ['Root value', 'string', '', '제어형 값'],
    ['Root defaultValue', 'string', "''", ''],
    ['Root onValueChange', '(value: string) => void', '', ''],
    ['Root onSubmit', '(value: string) => void', '', 'Enter나 Submit으로 보낼 때'],
    ['Root onStop', '() => void', '', 'streaming일 때 Submit이 부릅니다.'],
    ['Root status', "'idle' | 'submitting' | 'streaming'", "'idle'", ''],
    ['Root disabled', 'boolean', 'false', ''],
    ['Root canSubmit', 'boolean', '텍스트가 있을 때', '첨부만 보낼 때나 올리는 중 막을 때'],
    ['Root submitOnEnter', 'boolean', 'true', 'false면 ⌘/Ctrl+Enter로 보냅니다.'],
    ['Root clearOnSubmit', 'boolean', 'true', '보낸 뒤 비웁니다(제어형이면 onValueChange("")).'],
    ['Root onFiles', '(files: File[]) => void', '', '붙여 넣은 파일, 끌어 놓은 파일, AttachButton'],
    ['Textarea maxRows', 'number', '8', ''],
    ['Textarea minRows', 'number', '1', ''],
    ['Textarea placeholder', 'string', "'Message'", ''],
    ['Button label', 'string', '', '아이콘만일 때 접근성 이름'],
    ['Button leading / trailing', 'ReactNode', '', ''],
    ['Button pressed', 'boolean', '', '켜고 끄는 버튼'],
    ['AttachButton accept', 'string', '', "예: 'image/*,.pdf'"],
    ['AttachButton multiple', 'boolean', 'true', ''],
    ['AttachButton onFiles', '(files: File[]) => void', 'Root onFiles', ''],
    ['Submit children', 'ReactNode | (status) => ReactNode', '', '상태별 아이콘 바꾸기'],
    ['Submit label / stopLabel', 'string', "'Send' / 'Stop'", ''],
    ['usePromptInput()', '{ value, setValue, submit, status, canSubmit, … }', '', 'Root 안에서 직접 만든 컴포넌트가 씁니다.'],
    ['usePromptAttachments(options)', '{ items, add, remove, retry, update, clear, uploading, failed }', '', 'options: accept, maxSize, maxFiles, onReject, upload(file, { onProgress, signal })'],
  ],
  keyboard: [
    ['Enter', '보냅니다. 한글 조합 중 Enter는 문자 확정에만 쓰고 보내지 않습니다.'],
    ['Shift + Enter', '줄을 바꿉니다.'],
    ['⌘/Ctrl + Enter', 'submitOnEnter가 false일 때 보냅니다.'],
  ],
  accessibility: [
    'Root는 form이고 Submit은 type="submit"입니다. 아이콘 버튼은 label이 접근성 이름이 됩니다.',
    'Submit은 상태에 따라 접근성 이름이 보내기·중지로 바뀝니다.',
    'Textarea의 onKeyDown에서 preventDefault하면 Enter 보내기를 막습니다(SlashMenu가 씁니다).',
  ],
  guidelines: [
    { kind: 'do', text: '툴바에는 자주 쓰는 것만 두고 나머지는 + 메뉴로 모읍니다.' },
    { kind: 'dont', text: '입력 필드 아래에 사용법 안내 텍스트(예: "Enter로 보내기")를 붙이지 않습니다.' },
    { kind: 'do', text: '보낼 수 없는 이유가 첨부 업로드라면 canSubmit으로 막고, 칩 자체에 진행과 실패를 보입니다.' },
  ],
  tokens: ['--color-surface', '--color-border', '--color-border-strong', '--radius-2xl', '--shadow-sm', '--color-accent', '--color-surface-inverse'],
};

export default doc;
