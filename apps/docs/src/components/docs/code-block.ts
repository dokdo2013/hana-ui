import type { ComponentDoc } from '../types';
import { tr } from '../l10n';

const LONG = `const long = Array.from({ length: 30 }, (_, i) => 'console.log("line ' + (i + 1) + '"); // ' + 'x'.repeat(i * 3)).join('\\n');`;

const doc: ComponentDoc = {
  order: 455,
  slug: 'code-block',
  name: 'Code Block',
  category: 'Chat',
  description: {
    en: 'A box for code and commands: language label, copy, line numbers, highlighted lines, folding long code, sideways scroll and Shiki highlighting.',
    ko: '코드와 명령어 박스입니다. 언어 레이블, 복사, 줄번호, 강조 줄, 긴 코드 접기, 가로 스크롤, Shiki 강조를 줍니다.',
  },
  preview: tr(`<div style={{ width: '100%', maxWidth: 560 }}>
  <CodeBlock language="tsx" code={'import { Button } from "@dokdo2013/hana-ui-react";\\n\\n// «Save button|저장 버튼»\\nexport function Save() {\\n  return <Button onClick={() => save(42)}>«Save|저장»</Button>;\\n}'} />
</div>`),
  previewAlign: 'stretch',
  usage: `import { CodeBlock, InlineCode } from '@dokdo2013/hana-ui-react';

<CodeBlock language="bash" code="pnpm add @dokdo2013/hana-ui" />`,
  examples: [
    {
      title: 'Languages',
      description: {
        en: 'Shiki highlights every common language with Hana colors that follow the light and dark theme. Shiki and each grammar load on first use; until then the code shows as plain text in the same layout, so nothing jumps. text and log stay plain.',
        ko: 'Shiki가 흔한 언어를 모두 Hana 색(라이트·다크 테마를 따름)으로 칠합니다. Shiki와 언어 문법은 처음 쓸 때 불러오고, 그 전에는 같은 위치에 평문으로 보여 줘 화면이 흔들리지 않습니다. text·log는 칠하지 않습니다.',
      },
      align: 'stretch',
      code: tr(`<div style={{ width: '100%', maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 12 }}>
  <CodeBlock language="py" code={'def total(items):\\n    # «sum|합계»\\n    return sum(i.price for i in items if i.qty > 0)'} />
  <CodeBlock language="rust" code={'fn main() {\\n    let v: Vec<u32> = (1..=3).collect();\\n    println!("{:?}", v);\\n}'} />
  <CodeBlock language="bash" code={'ssh deploy@203.0.113.10 "cd ~/app && node scripts/deploy.mjs --detach"'} />
  <CodeBlock language="log" code={'12:01:03 deploy started\\n12:01:40 health ok'} />
</div>`),
    },
    {
      title: 'Diff',
      description: { en: 'diff colors added and removed lines across the full width.', ko: 'diff는 추가한 줄과 삭제한 줄을 줄 끝까지 칠합니다.' },
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 560 }}>
  <CodeBlock language="diff" code={'@@ -1,3 +1,3 @@\\n import { Markdown } from "@dokdo2013/hana-ui-react";\\n-<Markdown>{text}</Markdown>\\n+<Markdown breaks>{text}</Markdown>'} />
</div>`,
    },
    {
      title: 'Highlighted Lines',
      description: { en: 'highlightLines marks lines (from 1). In Markdown, write them in the fence meta: ```ts {2,4-5} title="a.ts" showLineNumbers.', ko: 'highlightLines로 줄을 표시합니다(1부터). Markdown에서는 펜스 meta에 씁니다: ```ts {2,4-5} title="a.ts" showLineNumbers.' },
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 560 }}>
  <CodeBlock title="theme.ts" language="ts" lineNumbers highlightLines={[2, 3]} code={'export const theme = {\\n  accent: "var(--color-accent)",\\n  radius: "var(--radius-md)",\\n};'} />
</div>`,
    },
    {
      title: 'Line Numbers and Folding',
      description: { en: 'Past foldAfter lines (12 by default) the code folds with a "show more" button. 0 never folds.', ko: 'foldAfter(기본 12)를 넘으면 접고 "Show N more lines" 버튼을 둡니다. 0이면 접지 않습니다.' },
      align: 'stretch',
      code: `function Fold() {
  ${LONG}
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <CodeBlock language="js" lineNumbers code={long} />
    </div>
  );
}`,
    },
    {
      title: 'Bare',
      description: {
        en: 'bare drops the header; the copy button appears on hover. maxHeight scrolls inside and wrap wraps lines.',
        ko: 'bare는 헤더 없이 박스만 렌더링하고, 복사 버튼은 커서를 올렸을 때 나타납니다. maxHeight로 안에서 스크롤하고, wrap으로 줄바꿈합니다.',
      },
      align: 'stretch',
      code: `<div style={{ width: '100%', maxWidth: 480 }}>
  <CodeBlock bare wrap maxHeight={120} foldAfter={0} code={'rm -rf ~/work/old && git clone https://github.com/dokdo2013/hana-ui.git ~/work/hana-ui && cd ~/work/hana-ui && pnpm install --frozen-lockfile && pnpm build'} />
</div>`,
    },
    {
      title: 'Title and Actions',
      align: 'stretch',
      code: tr(`<div style={{ width: '100%', maxWidth: 560 }}>
  <CodeBlock
    title="tokens.css"
    language="css"
    actions={<IconButton label="«Download|내려받기»" size="sm"><DownloadSimple /></IconButton>}
    code={'.h-btn {\\n  background: var(--color-accent);\\n  border-radius: 10px;\\n}'}
  />
</div>`),
    },
    {
      title: 'InlineCode',
      code: tr(`<p style={{ margin: 0 }}>«Settings live in|설정은» <InlineCode>tokens.css</InlineCode>«.|에 있습니다.»</p>`),
    },
  ],
  anatomy: [
    ['Header', { en: 'Language label (or title), actions, copy.', ko: '언어 레이블(또는 title), actions, 복사.' }],
    ['Code', { en: 'Monospace text, sideways scroll, optional line numbers and highlighted lines.', ko: '고정폭 글꼴, 가로 스크롤, 선택적 줄번호와 강조 줄.' }],
    ['Fold', { en: '"Show N more lines" / "Fold" under long code.', ko: '긴 코드 아래 "Show N more lines" / "Show less".' }],
  ],
  props: [
    ['code / children', 'string', '', ''],
    ['language', 'string', "''", { en: 'ts, py, bash, diff … (any Shiki language or alias)', ko: 'ts, py, bash, diff …(Shiki 언어·별칭 모두)' }],
    ['title', 'ReactNode', '', { en: 'Shown instead of the language', ko: '언어 대신 보일 텍스트' }],
    ['lineNumbers', 'boolean', 'false', ''],
    ['highlightLines', 'number[]', '', { en: 'Lines to mark, from 1', ko: '표시할 줄(1부터)' }],
    ['foldAfter', 'number', '12', { en: '0 never folds', ko: '0이면 접지 않음' }],
    ['open / defaultOpen / onOpenChange', '', '', { en: 'Fold state', ko: '접기 펼침' }],
    ['maxHeight', 'number', '', { en: 'Scrolls inside (px)', ko: '안에서 세로 스크롤(px)' }],
    ['wrap', 'boolean', 'false', { en: 'Wrap long lines', ko: '줄바꿈' }],
    ['bare', 'boolean', 'false', { en: 'No header', ko: '헤더 없이' }],
    ['highlight', 'boolean', 'true', { en: 'Shiki highlighting. false keeps plain text.', ko: 'Shiki 강조. false면 평문' }],
    ['copyable', 'boolean', 'true', ''],
    ['actions', 'ReactNode', '', { en: 'Right side of the header', ko: '헤더 오른쪽' }],
  ],
  accessibility: [
    { en: 'The code area scrolls sideways with the keyboard (tabIndex).', ko: '코드 영역은 tabIndex로 키보드 가로 스크롤이 됩니다.' },
    { en: 'After copying, the button name changes to "복사됨" for 1.2 seconds.', ko: '복사 버튼은 누른 뒤 이름이 "Copied"로 바뀝니다(1.2초).' },
  ],
  guidelines: [
    { kind: 'do', text: { en: 'Use bare for a one-line command, and a language or title for file contents.', ko: '명령 한 줄은 bare로, 파일 내용은 language나 title을 붙여 씁니다.' } },
    { kind: 'dont', text: { en: "Don't show a separate \"Copied\" toast. The icon change is enough.", ko: '복사 뒤 "복사되었습니다" 토스트를 따로 띄우지 않습니다. 아이콘이 바뀌는 것으로 충분합니다.' } },
  ],
  tokens: ['--font-mono', '--color-surface-secondary', '--radius-md', '--color-violet-text', '--color-success-text', '--color-info-text', '--color-warning-text', '--color-danger-subtle', '--color-success-subtle', '--color-accent-subtle'],
};

export default doc;
