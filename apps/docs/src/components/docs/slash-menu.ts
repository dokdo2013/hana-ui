import type { ComponentDoc } from '../types';

const doc: ComponentDoc = {
  order: 435,
  slug: 'slash-menu',
  name: 'Slash Menu',
  category: 'Chat',
  description: "입력 필드에 '/'를 치면 입력창 위에 뜨는 명령 목록입니다. 치는 대로 필터링되고 ↑↓ Enter Esc로 선택합니다.",
  preview: `function Preview() {
  const [value, setValue] = useState('/');
  const commands = [
    { name: 'model', hint: '<모델>', description: '모델 바꾸기' },
    { name: 'effort', hint: '<강도>', description: '생각 강도' },
    { name: 'goal', description: '자율 주행 시작' },
    { name: 'clear', description: '새 대화' },
  ];
  const slash = useSlashMenu({ commands, value, onSelect: (c) => setValue('/' + c.name + ' ') });
  return (
    <div style={{ width: '100%', maxWidth: 560, paddingTop: 200 }}>
      <PromptInput.Root value={value} onValueChange={setValue}>
        <SlashMenu state={slash} />
        <PromptInput.Textarea {...slash.inputProps} />
        <PromptInput.Submit />
      </PromptInput.Root>
    </div>
  );
}`,
  previewAlign: 'stretch',
  usage: `import { PromptInput, SlashMenu, useSlashMenu } from '@dokdo2013/hana-ui-react';

const slash = useSlashMenu({ commands, value, onSelect });

<PromptInput.Root value={value} onValueChange={setValue}>
  <SlashMenu state={slash} />
  <PromptInput.Textarea {...slash.inputProps} />
</PromptInput.Root>`,
  examples: [
    {
      title: 'PromptInput과 붙이기',
      description: '선택한 명령을 입력 필드에 채우고, 인자까지 쓴 뒤 Enter로 보냅니다. 목록이 열려 있는 동안 Enter는 보내지 않고 선택만 합니다.',
      align: 'stretch',
      code: `function WithPrompt() {
  const [value, setValue] = useState('');
  const [log, setLog] = useState([]);
  const commands = [
    { name: 'model', hint: '<모델>', description: '모델 바꾸기', leading: <Sparkle /> },
    { name: 'effort', hint: '<강도>', description: '생각 강도', leading: <Brain /> },
    { name: 'goal', description: '자율 주행 시작', leading: <Robot /> },
    { name: 'shell', hint: '<명령>', description: '맥미니에서 실행', leading: <Terminal /> },
    { name: 'clear', description: '새 대화', leading: <Plus /> },
  ];
  const slash = useSlashMenu({ commands, value, onSelect: (c) => setValue('/' + c.name + (c.hint ? ' ' : '')) });
  return (
    <div style={{ width: '100%', maxWidth: 560, paddingTop: 260, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <PromptInput.Root value={value} onValueChange={setValue} onSubmit={(v) => setLog([v, ...log].slice(0, 3))}>
        <SlashMenu state={slash} />
        <PromptInput.Textarea placeholder="/ 를 쳐 보세요" {...slash.inputProps} />
        <PromptInput.Toolbar>
          <PromptInput.ToolbarStart>
            <PromptInput.Button label="명령" onClick={() => setValue('/')}>/</PromptInput.Button>
          </PromptInput.ToolbarStart>
          <PromptInput.ToolbarEnd><PromptInput.Submit /></PromptInput.ToolbarEnd>
        </PromptInput.Toolbar>
      </PromptInput.Root>
      {log.map((l, i) => <code key={i} style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{l}</code>)}
    </div>
  );
}`,
    },
    {
      title: '흐름 안에 두기',
      description: "placement=\"inline\"이면 떠 있지 않고 놓인 위치에 렌더링합니다. pattern으로 여는 조건을 바꿀 수 있습니다(기본은 텍스트 전체가 '/단어').",
      align: 'stretch',
      code: `function Inline() {
  const [value, setValue] = useState('/m');
  const slash = useSlashMenu({
    commands: [{ name: 'model', description: '모델 바꾸기' }, { name: 'mcp', description: '도구 서버' }, { name: 'memo', description: '메모 남기기' }],
    value,
    onSelect: (c) => setValue('/' + c.name + ' '),
  });
  return (
    <div style={{ width: '100%', maxWidth: 420, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <input aria-label="명령" value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={slash.inputProps.onKeyDown} style={{ height: 40, padding: '0 12px', borderRadius: 10, border: '1px solid var(--color-border)', background: 'var(--color-surface)', color: 'var(--color-text-primary)', font: 'inherit' }} />
      <SlashMenu state={slash} placement="inline" />
    </div>
  );
}`,
    },
  ],
  anatomy: [
    ['SlashMenu', '떠 있는 목록(최대 264px, 넘치면 스크롤).'],
    ['Item', '앞 아이콘, /이름(고정폭), 인자 힌트, 오른쪽 설명.'],
    ['useSlashMenu', '입력 텍스트를 보고 열기·필터링·키보드를 처리하는 훅.'],
  ],
  props: [
    ['useSlashMenu commands', 'SlashCommand[]', '', '{ name, hint?, description?, leading?, keywords?, disabled? }'],
    ['useSlashMenu value', 'string', '', '입력 필드 텍스트'],
    ['useSlashMenu onSelect', '(command) => void', '', ''],
    ['useSlashMenu pattern', 'RegExp', '/^\\/(\\S*)$/', '여는 조건. 첫 캡처 그룹이 검색어'],
    ['반환 inputProps', 'object', '', '입력 필드에 펼쳐 넣습니다(onKeyDown, aria-*).'],
    ['반환 open / items / active / close()', '', '', ''],
    ['SlashMenu state', 'useSlashMenu 반환값', '', ''],
    ['SlashMenu placement', "'top' | 'inline'", "'top'", 'top은 PromptInput.Root 위로 뜹니다.'],
  ],
  keyboard: [
    ['↑ / ↓', '선택한 줄을 옮깁니다(끝에서 돌아갑니다).'],
    ['Enter / Tab', '선택한 명령을 실행합니다.'],
    ['Esc', '목록을 닫습니다. 텍스트를 바꾸면 다시 열립니다.'],
  ],
  accessibility: ['입력 필드는 role="combobox", 목록은 role="listbox"이고 aria-activedescendant로 선택한 줄을 알립니다.', '한글 조합 중 키는 무시합니다.'],
  guidelines: [
    { kind: 'do', text: '설명은 동사·명사로 짧게 씁니다. 예: 모델 바꾸기.' },
    { kind: 'dont', text: '명령 목록 위에 "명령을 선택하세요" 같은 안내 줄을 두지 않습니다.' },
  ],
  tokens: ['--color-surface-overlay', '--shadow-lg', '--radius-lg', '--font-mono', '--color-state-hover'],
};

export default doc;
