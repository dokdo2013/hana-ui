import type { ComponentDoc } from '../types';

/* Markdown text is written with String.raw (TeX backslashes stay as they are). § stands for a backtick and ¤ for a dollar sign before {. */
const m = (s: string) => s.replace(/^\n/, '').replace(/\n\s*$/, '').replace(/§/g, '`').replace(/¤/g, '$');
const q = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
/** `const md = ['line', …].join('\n');` */
const lines = (src: string, name = 'md') => `const ${name} = [\n${src
  .split('\n')
  .map((l) => `    ${q(l)},`)
  .join('\n')}\n  ].join('\\n');`;
/** One example body. `props` go on <Markdown>. */
const example = (src: string, props = '', width = 680) => `function Example() {
  ${lines(src)}
  return (
    <div style={{ width: '100%', maxWidth: ${width} }}>
      <Markdown${props ? ` ${props}` : ''}>{md}</Markdown>
    </div>
  );
}`;
const both = (en: string, ko: string, props = '', width?: number) => ({ en: example(en, props, width), ko: example(ko, props, width) });
const same = (src: string, props = '', width?: number) => example(src, props, width);

const PREVIEW_EN = m(String.raw`
## Weekly summary

**Boiler** auto mode is on and ~~manual mode~~ is off. Details are in the [KB](https://example.com).[^1]

- [x] Log meals
- [ ] File receipts

> [!TIP]
> Press <kbd>⌘</kbd> <kbd>K</kbd> to search.

| Item | Status | Amount |
| :-- | :-: | --: |
| Power | Paid | 42,300 |
| Gas | Pending | 18,900 |

Euler's identity is $e^{i\pi} + 1 = 0$ :tada:

~~~ts title="hello.ts" {2}
export function hello(name: string) {
  return §Hello ¤{name}§;
}
~~~

[^1]: Updated every Sunday.
`);
const PREVIEW_KO = m(String.raw`
## 이번 주 정리

**보일러**는 자동 조정이 켜져 있고, ~~수동 모드~~는 껐습니다. 자세한 건 [KB](https://example.com)에 있습니다.[^1]

- [x] 식단 기록
- [ ] 영수증 정리

> [!TIP]
> <kbd>⌘</kbd> <kbd>K</kbd>로 찾습니다.

| 항목 | 상태 | 금액 |
| :-- | :-: | --: |
| 전기 | 납부 | 42,300 |
| 가스 | 대기 | 18,900 |

오일러 등식은 $e^{i\pi} + 1 = 0$ 입니다 :tada:

~~~ts title="hello.ts" {2}
export function hello(name: string) {
  return §안녕 ¤{name}§;
}
~~~

[^1]: 매주 일요일에 갱신합니다.
`);

const GFM_EN = m(String.raw`
| Left | Center | Right |
| :--- | :----: | ----: |
| apple | **bold** | 1,200 |
| banana | §code§ | 30 |

- [x] Spec tests
- [ ] Ship it
  - [ ] Nested task

~~Strikethrough~~, autolinks like www.example.com, https://example.com and hana@example.com.

Footnotes get numbers and links back.[^note] Use them more than once.[^note][^2]

[^note]: The first footnote.
[^2]: The second one, with **formatting**.
`);
const GFM_KO = m(String.raw`
| 왼쪽 | 가운데 | 오른쪽 |
| :--- | :----: | ----: |
| 사과 | **굵게** | 1,200 |
| 바나나 | §code§ | 30 |

- [x] spec 시험
- [ ] 배포
  - [ ] 안쪽 할 일

~~취소선~~, www.example.com, https://example.com, hana@example.com 같은 자동 링크.

각주는 번호와 되돌아가기 링크가 붙습니다.[^note] 여러 번 써도 됩니다.[^note][^2]

[^note]: 첫 각주.
[^2]: **꾸밈**이 있는 두 번째 각주.
`);

const ALERTS_EN = m(String.raw`
> [!NOTE]
> Useful information to know while skimming.

> [!TIP]
> A better or easier way to do it.

> [!IMPORTANT]
> Something needed to succeed.

> [!WARNING]
> Needs attention right away.

> [!CAUTION]
> A risky or negative outcome.
`);
const ALERTS_KO = m(String.raw`
> [!NOTE]
> 훑어볼 때도 알아 두면 좋은 정보.

> [!TIP]
> 더 낫거나 쉬운 방법.

> [!IMPORTANT]
> 해내려면 꼭 필요한 것.

> [!WARNING]
> 바로 살펴야 하는 것.

> [!CAUTION]
> 위험하거나 나쁜 결과.
`);

const MATH_EN = m(String.raw`
Inline math: $\sqrt{a^2 + b^2}$ and $\sum_{k=1}^{n} k = \frac{n(n+1)}{2}$. Prices like $5 and $10 stay text.

$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$

~~~math
\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}
~~~

A broken formula shows its source quietly: $\frac{1}{$
`);
const MATH_KO = m(String.raw`
문장 속 수식: $\sqrt{a^2 + b^2}$, $\sum_{k=1}^{n} k = \frac{n(n+1)}{2}$. $5 and $10 같은 금액은 텍스트 그대로입니다.

$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$

~~~math
\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}
~~~

잘못된 수식은 원문을 조용히 보여 줍니다: $\frac{1}{$
`);

const fence = (lang: string, body: string, meta = '') => `~~~${lang}${meta ? ` ${meta}` : ''}\n${body}\n~~~`;
const MERMAID: [string, string][] = [
  ['Flowchart', 'flowchart LR\n  A[Message] --> B{Has code?}\n  B -- yes --> C[CodeBlock]\n  B -- no --> D[Paragraph]'],
  ['Sequence', 'sequenceDiagram\n  participant U as User\n  participant H as Hana\n  U->>H: Turn on the boiler\n  H-->>U: Done'],
  ['Class', 'classDiagram\n  class Markdown {\n    +string children\n    +boolean streaming\n    +render()\n  }\n  Markdown --> CodeBlock'],
  ['State', 'stateDiagram-v2\n  [*] --> Idle\n  Idle --> Streaming: send\n  Streaming --> Done: end\n  Done --> [*]'],
  ['Entity Relationship', 'erDiagram\n  USER ||--o{ THREAD : starts\n  THREAD ||--|{ MESSAGE : contains'],
  ['Gantt', 'gantt\n  dateFormat YYYY-MM-DD\n  section Build\n  Pipeline :done, a1, 2026-12-01, 3d\n  Renderers :active, a2, after a1, 4d\n  section Ship\n  Docs :a3, after a2, 2d'],
  ['Pie', 'pie title Spend\n  "Food" : 42\n  "Home" : 30\n  "Travel" : 18'],
  ['User Journey', 'journey\n  title Morning\n  section Wake up\n    Alarm: 3: Me\n    Coffee: 5: Me\n  section Commute\n    Bus: 2: Me'],
  ['Git Graph', 'gitGraph\n  commit\n  branch polish\n  commit\n  checkout main\n  commit\n  merge polish'],
  ['Mindmap', 'mindmap\n  root((Markdown))\n    Spec\n      CommonMark\n      GFM\n    Extensions\n      Math\n      Mermaid'],
  ['Timeline', 'timeline\n  title Hana UI\n  2026-11 : Tokens\n  2026-12 : Components : Markdown'],
  ['Quadrant', 'quadrantChart\n  title Effort and impact\n  x-axis Low effort --> High effort\n  y-axis Low impact --> High impact\n  quadrant-1 Plan\n  quadrant-2 Do now\n  quadrant-3 Skip\n  quadrant-4 Delegate\n  Shiki: [0.3, 0.8]\n  STL: [0.7, 0.3]'],
  ['Sankey', 'sankey\nSalary,Rent,40\nSalary,Food,25\nSalary,Savings,35'],
  ['XY Chart', 'xychart\n  title "Steps"\n  x-axis [Mon, Tue, Wed, Thu, Fri]\n  y-axis "Steps" 0 --> 12000\n  bar [8200, 9100, 7600, 10400, 11800]\n  line [8200, 9100, 7600, 10400, 11800]'],
  ['Block', 'block\n  columns 3\n  a["Parse"] b["Sanitize"] c["Render"]'],
  ['Architecture', 'architecture-beta\n  group home(cloud)[Home]\n  service mac(server)[Mac mini] in home\n  service kb(database)[KB] in home\n  service web(internet)[Portal]\n  mac:R --> L:kb\n  web:B --> T:mac'],
  ['Packet', 'packet\n  0-15: "Source port"\n  16-31: "Destination port"\n  32-63: "Sequence number"'],
  ['Kanban', 'kanban\n  todo[Todo]\n    a[Write docs]\n  doing[Doing]\n    b[Mermaid themes]\n  done[Done]\n    c[Spec tests]'],
  ['Radar', 'radar-beta\n  title Coverage\n  axis s["Spec"], m["Math"], d["Diagrams"], c["Code"], h["HTML"]\n  curve hana["Hana"]{5, 4, 5, 4, 5}\n  max 5'],
  ['Treemap', 'treemap-beta\n"Spend"\n    "Food": 42\n    "Home": 30\n    "Travel": 18'],
  ['Requirement', 'requirementDiagram\n  requirement safe_html {\n    id: 1\n    text: Raw HTML is sanitized\n    risk: high\n    verifymethod: test\n  }\n  element markdown {\n    type: component\n  }\n  markdown - satisfies -> safe_html'],
  ['C4', 'C4Context\n  title Hana\n  Person(user, "Hyeonwoo")\n  System(hana, "Hana harness")\n  Rel(user, hana, "Talks to")'],
];
const MERMAID_ALL = MERMAID.map(([t, c]) => `#### ${t}\n\n${fence('mermaid', c)}`).join('\n\n');

const GRAPHVIZ = fence(
  'dot',
  'digraph G {\n  rankdir=LR;\n  node [shape=box, style=rounded];\n  Markdown -> remark -> rehype -> React;\n  rehype -> sanitize [label="raw HTML"];\n  sanitize -> React;\n}',
);

const GEOJSON = JSON.stringify(
  {
    type: 'FeatureCollection',
    features: [
      { type: 'Feature', properties: { name: 'Seoul (rough outline)' }, geometry: { type: 'Polygon', coordinates: [[[126.76, 37.43], [127.18, 37.43], [127.18, 37.70], [126.76, 37.70], [126.76, 37.43]]] } },
      { type: 'Feature', properties: { name: 'Han River (rough)', stroke: '#3b82f6' }, geometry: { type: 'LineString', coordinates: [[126.80, 37.58], [126.90, 37.55], [126.98, 37.52], [127.06, 37.52], [127.12, 37.55]] } },
      { type: 'Feature', properties: { name: 'Seoul Station' }, geometry: { type: 'Point', coordinates: [126.9707, 37.5547] } },
      { type: 'Feature', properties: { name: 'Gangnam' }, geometry: { type: 'Point', coordinates: [127.0276, 37.4979] } },
    ],
  },
  null,
  2,
);
const TOPOJSON = JSON.stringify({
  type: 'Topology',
  objects: { blocks: { type: 'GeometryCollection', geometries: [{ type: 'Polygon', arcs: [[0, 1]], properties: { name: 'A' } }, { type: 'Polygon', arcs: [[-1, 2]], properties: { name: 'B' } }] } },
  arcs: [
    [[127.0, 37.5], [127.0, 37.6]],
    [[127.0, 37.6], [126.9, 37.6], [126.9, 37.5], [127.0, 37.5]],
    [[127.0, 37.5], [127.1, 37.5], [127.1, 37.6], [127.0, 37.6]],
  ],
});

const STL = (() => {
  const top = [0, 0, 1.3];
  const bottom = [0, 0, -1.3];
  const ring = [[1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, -1, 0]];
  const facet = (a: number[], b: number[], c: number[]) => `  facet normal 0 0 0\n    outer loop\n      vertex ${a.join(' ')}\n      vertex ${b.join(' ')}\n      vertex ${c.join(' ')}\n    endloop\n  endfacet`;
  const f: string[] = [];
  ring.forEach((p, i) => {
    const n = ring[(i + 1) % 4];
    f.push(facet(top, p, n), facet(bottom, n, p));
  });
  return `solid gem\n${f.join('\n')}\nendsolid gem`;
})();

const DIFF = m(String.raw`
~~~diff
@@ -1,3 +1,3 @@
 import { Markdown } from '@dokdo2013/hana-ui-react';
-<Markdown>{text}</Markdown>
+<Markdown breaks>{text}</Markdown>
~~~
`);

const CODE = m(String.raw`
~~~tsx title="Save.tsx" {3-4} showLineNumbers
import { Button } from '@dokdo2013/hana-ui-react';

export function Save({ onSave }: { onSave: () => void }) {
  return <Button onClick={onSave}>Save</Button>;
}
~~~

~~~python
def total(items):
    # sum of paid items
    return sum(i.price for i in items if i.qty > 0)
~~~

~~~rust
fn main() {
    let names = vec!["hana", "ui"];
    println!("{}", names.join("-"));
}
~~~

~~~go
func Hello(name string) string {
	return fmt.Sprintf("Hello %s", name)
}
~~~

~~~sql
SELECT day, SUM(kcal) AS kcal FROM meals WHERE day >= '2026-12-01' GROUP BY day;
~~~

¤DIFF

~~~bash
pnpm add @dokdo2013/hana-ui @dokdo2013/hana-ui-react && pnpm build
~~~
`);

const CODE_FULL = CODE.replace('$DIFF', DIFF);

const HTML_EN = m(String.raw`
<details>
<summary>Build log</summary>

Everything passed in **42s**.

</details>

Press <kbd>⌘</kbd> + <kbd>K</kbd>. H<sub>2</sub>O and E = mc<sup>2</sup>.<br>
A line after a break. <mark>Marked</mark> and <ins>inserted</ins> text.

<img src="./hana-mark-color-transparent.svg" width="40" height="40" alt="Hana"> <img src="./hana-mark-mono.svg" width="40" height="40" alt="" onerror="alert('removed')">

<!-- comments are hidden -->

<script>alert('never runs')</script>
<a href="javascript:alert(1)">This link loses its address</a>
`);
const HTML_KO = m(String.raw`
<details>
<summary>빌드 기록</summary>

모두 **42초** 만에 통과했습니다.

</details>

<kbd>⌘</kbd> + <kbd>K</kbd>를 누릅니다. H<sub>2</sub>O, E = mc<sup>2</sup>.<br>
줄바꿈 뒤의 줄. <mark>표시한</mark> 텍스트와 <ins>추가한</ins> 텍스트.

<img src="./hana-mark-color-transparent.svg" width="40" height="40" alt="Hana"> <img src="./hana-mark-mono.svg" width="40" height="40" alt="" onerror="alert('removed')">

<!-- 주석은 보이지 않습니다 -->

<script>alert('never runs')</script>
<a href="javascript:alert(1)">이 링크는 주소가 빠집니다</a>
`);

const MORE_EN = m(String.raw`
:tada: :rocket: :+1: Emoji shortcodes work outside code (§:tada:§).

A ==highlighted== phrase, a [reference link][ref] and an HTML entity: &copy; &rarr;

Term
: A definition list item.

Another term
: Its definition.

Setext heading
--------------

    indented code block

***

##### Heading 5
###### Heading 6

> Quotes
> > can nest.

[ref]: https://commonmark.org "CommonMark"
`);
const MORE_KO = m(String.raw`
:tada: :rocket: :+1: 이모지 단축어는 코드 밖에서만 바뀝니다(§:tada:§).

==표시한== 말, [참조 링크][ref], HTML 엔터티: &copy; &rarr;

용어
: 정의 목록 항목.

다른 용어
: 그 정의.

Setext 제목
--------------

    들여쓴 코드 블록

***

##### 제목 5
###### 제목 6

> 인용은
> > 겹칠 수 있습니다.

[ref]: https://commonmark.org "CommonMark"
`);

const FRONT = m(String.raw`
---
title: Diet log
tags: [health, weekly]
updated: 2026-12-12
owner:
  name: Hana
  role: agent
---
# Diet log

The front matter above shows as a table.
`);

const STREAM_EN = m(String.raw`
## Streaming

Text arrives **piece by piece**, and unfinished links like [the KB](https://example.com) close themselves.

$$
\frac{a}{b} + \frac{c}{d}
$$

~~~mermaid
flowchart LR
  A[Chunk] --> B[completeMarkdown] --> C[Render]
~~~

A diagram stays code until its fence closes.
`);
const STREAM_KO = m(String.raw`
## 스트리밍

텍스트가 **조금씩** 오고, [KB](https://example.com) 같은 끝나지 않은 링크는 스스로 닫힙니다.

$$
\frac{a}{b} + \frac{c}{d}
$$

~~~mermaid
flowchart LR
  A[청크] --> B[completeMarkdown] --> C[렌더링]
~~~

다이어그램은 펜스가 닫힐 때까지 코드로 둡니다.
`);

const SINK_EN = [
  FRONT.replace('# Diet log\n\nThe front matter above shows as a table.', '# Kitchen sink'),
  GFM_EN,
  ALERTS_EN.split('\n\n').slice(0, 2).join('\n\n'),
  MATH_EN.split('\n\n').slice(0, 2).join('\n\n'),
  fence('mermaid', MERMAID[0][1]),
  GRAPHVIZ,
  fence('geojson', GEOJSON),
  fence('stl', STL),
  DIFF,
  HTML_EN.split('\n\n').slice(3, 5).join('\n\n'),
  MORE_EN,
  'See [[Diet log]] and [[wiki/home|Home]].',
].join('\n\n');
const SINK_KO = [
  FRONT.replace('# Diet log\n\nThe front matter above shows as a table.', '# 모두 한 번에'),
  GFM_KO,
  ALERTS_KO.split('\n\n').slice(0, 2).join('\n\n'),
  MATH_KO.split('\n\n').slice(0, 2).join('\n\n'),
  fence('mermaid', MERMAID[0][1]),
  GRAPHVIZ,
  fence('geojson', GEOJSON),
  fence('stl', STL),
  DIFF,
  HTML_KO.split('\n\n').slice(3, 5).join('\n\n'),
  MORE_KO,
  '[[Diet log|식단 기록]]과 [[wiki/home|홈]]을 보세요.',
].join('\n\n');

const doc: ComponentDoc = {
  order: 450,
  slug: 'markdown',
  name: 'Markdown',
  category: 'Chat',
  description: {
    en: 'Renders an answer body: all of CommonMark and GFM, safe raw HTML, alerts, math, diagrams, highlighted code and common extensions.',
    ko: '답 본문을 렌더링합니다. CommonMark·GFM 전체, 정화한 raw HTML, 알림, 수식, 다이어그램, 강조한 코드와 흔한 확장까지 받습니다.',
  },
  preview: {
    en: `function Preview() {
  ${lines(PREVIEW_EN)}
  return <div style={{ width: '100%', maxWidth: 640 }}><Markdown>{md}</Markdown></div>;
}`,
    ko: `function Preview() {
  ${lines(PREVIEW_KO)}
  return <div style={{ width: '100%', maxWidth: 640 }}><Markdown>{md}</Markdown></div>;
}`,
  },
  previewAlign: 'stretch',
  usage: `import { Markdown } from '@dokdo2013/hana-ui-react';

<Markdown streaming={isStreaming}>{text}</Markdown>`,
  examples: [
    {
      title: 'GitHub Flavored Markdown',
      description: { en: 'Tables with alignment, task lists, strikethrough, extended autolinks and footnotes with links back.', ko: '정렬한 표, 작업 목록, 취소선, 확장 자동 링크, 되돌아가기 링크가 있는 각주.' },
      align: 'stretch',
      code: both(GFM_EN, GFM_KO),
    },
    {
      title: 'Alerts',
      description: { en: 'GitHub alerts become quiet callouts: a colored rule and title, no background.', ko: 'GitHub 알림은 색 줄과 제목만 있는 조용한 callout이 됩니다. 배경은 없습니다.' },
      align: 'stretch',
      code: both(ALERTS_EN, ALERTS_KO),
    },
    {
      title: 'Math',
      description: {
        en: 'Inline $…$, block $$…$$ and math fences render with KaTeX. KaTeX, its CSS and fonts load only when a page has math. A formula that fails shows its source, not an error.',
        ko: '$…$, $$…$$, math 펜스를 KaTeX로 렌더링합니다. KaTeX와 CSS·글꼴은 수식이 있을 때만 로딩합니다. 틀린 수식은 오류 대신 원문을 보여 줍니다.',
      },
      align: 'stretch',
      code: both(MATH_EN, MATH_KO),
    },
    {
      title: 'Mermaid',
      description: {
        en: 'Every Mermaid diagram type, themed with Hana tokens. Mermaid loads on first use and redraws when the theme changes. A syntax error falls back to the code with a one-line error.',
        ko: 'Mermaid의 모든 다이어그램을 Hana 토큰 색으로 렌더링합니다. 처음 쓸 때 로딩하고 테마가 바뀌면 다시 렌더링합니다. 문법이 틀리면 코드와 짧은 오류 한 줄로 돌아갑니다.',
      },
      align: 'stretch',
      code: same(`${MERMAID_ALL}\n\n#### Syntax error\n\n${fence('mermaid', 'flowchart LR\n  A --> ')}`),
    },
    {
      title: 'Graphviz',
      description: { en: 'dot and graphviz fences render with Graphviz compiled to WebAssembly, loaded on first use. Add engine=neato (or circo, fdp …) to the fence to change the layout.', ko: 'dot·graphviz 펜스는 WebAssembly Graphviz로 렌더링하고, 처음 쓸 때 로딩합니다. 펜스에 engine=neato(circo, fdp …)를 붙이면 배치가 바뀝니다.' },
      align: 'stretch',
      code: same(GRAPHVIZ),
    },
    {
      title: 'Maps',
      description: {
        en: 'geojson and topojson fences draw an SVG map without a tile server. simplestyle properties (fill, stroke, marker-color) apply, and name shows on hover.',
        ko: 'geojson·topojson 펜스는 타일 서버 없이 SVG 지도로 렌더링합니다. simplestyle 속성(fill, stroke, marker-color)을 따르고 name은 호버하면 보입니다.',
      },
      align: 'stretch',
      code: same(`${fence('geojson', GEOJSON)}\n\n${fence('topojson', TOPOJSON)}`),
    },
    {
      title: '3D Models',
      description: { en: 'An ASCII stl fence renders a shaded 3D model. Drag or use the arrow keys to turn it, double-click to reset.', ko: 'ASCII stl 펜스는 음영 있는 3D 모델로 렌더링합니다. 끌거나 방향 키로 돌리고, 두 번 누르면 처음 각도로 돌아갑니다.' },
      align: 'stretch',
      code: same(fence('stl', STL)),
    },
    {
      title: 'Code Highlighting',
      description: {
        en: 'Code fences go to CodeBlock, highlighted by Shiki. Each language loads on first use. The fence meta sets the title, highlighted lines and line numbers. diff colors added and removed lines.',
        ko: '코드 펜스는 CodeBlock으로 렌더링하고 Shiki로 칠합니다. 언어마다 처음 쓸 때 로딩합니다. 펜스 meta로 제목·강조 줄·줄번호를 정하고, diff는 더한 줄과 뺀 줄을 칠합니다.',
      },
      align: 'stretch',
      code: same(CODE_FULL),
    },
    {
      title: 'Raw HTML',
      description: {
        en: 'HTML is parsed and sanitized with a GitHub-like allowlist: details, kbd, sub, sup, br, img with size, picture and more stay. Scripts, event handlers, javascript: links, iframes, styles and comments are removed.',
        ko: 'HTML은 GitHub와 같은 허용 목록으로 정화한 뒤 렌더링합니다. details, kbd, sub, sup, br, 크기 있는 img, picture 등은 남고, 스크립트·이벤트 속성·javascript: 링크·iframe·style·주석은 빠집니다.',
      },
      align: 'stretch',
      code: both(HTML_EN, HTML_KO),
    },
    {
      title: 'More Syntax',
      description: { en: 'Emoji shortcodes, ==highlight==, definition lists, reference links, entities, setext headings, indented code and nested quotes. Headings h1 to h6 get ids and a hover anchor.', ko: '이모지 단축어, ==표시==, 정의 목록, 참조 링크, 엔터티, setext 제목, 들여쓴 코드, 겹친 인용. h1부터 h6까지 제목에 id와 호버하면 보이는 앵커가 붙습니다.' },
      align: 'stretch',
      code: both(MORE_EN, MORE_KO),
    },
    {
      title: 'Wiki Links',
      description: { en: '[[Page]] and [[Page|Label]] become links only when you pass onWikiLink or wikiLinkHref. Without them the label shows as text.', ko: '[[문서]]와 [[문서|레이블]]은 onWikiLink나 wikiLinkHref가 있을 때만 링크가 됩니다. 없으면 레이블만 텍스트로 보입니다.' },
      align: 'stretch',
      code: {
        en: `function WikiLinks() {
  const [last, setLast] = useState('');
  const md = 'Read [[Diet log]] first, then [[wiki/home|Home]].';
  return (
    <div style={{ width: '100%', maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Markdown onWikiLink={(page, e) => { e.preventDefault(); setLast(page); }}>{md}</Markdown>
      <Markdown>{md}</Markdown>
      {last && <Text variant="caption" color="secondary">{last}</Text>}
    </div>
  );
}`,
        ko: `function WikiLinks() {
  const [last, setLast] = useState('');
  const md = '[[Diet log|식단 기록]]을 먼저 보고 [[wiki/home|홈]]으로 갑니다.';
  return (
    <div style={{ width: '100%', maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Markdown onWikiLink={(page, e) => { e.preventDefault(); setLast(page); }}>{md}</Markdown>
      <Markdown>{md}</Markdown>
      {last && <Text variant="caption" color="secondary">{last}</Text>}
    </div>
  );
}`,
      },
    },
    {
      title: 'Front Matter',
      description: { en: 'YAML (---) and TOML (+++) front matter is hidden by default. frontmatter="table" shows it as a table, like GitHub.', ko: 'YAML(---)·TOML(+++) 프런트매터는 기본으로 숨깁니다. frontmatter="table"이면 GitHub처럼 표로 보입니다.' },
      align: 'stretch',
      code: same(FRONT, 'frontmatter="table"'),
    },
    {
      title: 'Line Breaks',
      description: { en: 'breaks turns every newline into a line break, for chat text. Off by default, as in CommonMark.', ko: 'breaks는 줄바꿈 하나도 줄을 바꿉니다(채팅 텍스트). CommonMark처럼 기본은 꺼져 있습니다.' },
      align: 'stretch',
      code: {
        en: `<div style={{ width: '100%', maxWidth: 480, display: 'flex', flexDirection: 'column', gap: 12 }}>
  <Markdown breaks>{'First line\\nSecond line'}</Markdown>
  <Markdown>{'First line\\nSecond line'}</Markdown>
</div>`,
        ko: `<div style={{ width: '100%', maxWidth: 480, display: 'flex', flexDirection: 'column', gap: 12 }}>
  <Markdown breaks>{'첫 줄\\n둘째 줄'}</Markdown>
  <Markdown>{'첫 줄\\n둘째 줄'}</Markdown>
</div>`,
      },
    },
    {
      title: 'Custom Renderers',
      description: {
        en: 'renderers maps a fence language to a component that gets code, language and meta. Use it for renderers that need a server, such as PlantUML, or to replace a built-in one. null turns a language back into code.',
        ko: 'renderers는 펜스 언어를 code·language·meta를 받는 컴포넌트에 연결합니다. PlantUML처럼 서버가 필요한 렌더러를 끼우거나 기본 렌더러를 바꿀 때 씁니다. null이면 그 언어는 다시 코드로 렌더링합니다.',
      },
      align: 'stretch',
      code: `function Renderers() {
  const md = [
    '~~~plantuml',
    '@startuml',
    'Alice -> Bob: Hello',
    '@enduml',
    '~~~',
    '',
    '~~~mermaid',
    'flowchart LR',
    '  A --> B',
    '~~~',
  ].join('\\n');
  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      <Markdown renderers={RENDERERS}>{md}</Markdown>
    </div>
  );
}

function PlantUml({ code }) {
  return (
    <div style={{ border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 16 }}>
      <Text variant="callout" color="secondary">PlantUML: {code.split('\\n').length} lines</Text>
    </div>
  );
}

const RENDERERS = { plantuml: PlantUml, mermaid: null };`,
    },
    {
      title: 'Streaming',
      description: {
        en: 'With streaming, unfinished fences, $$ blocks, emphasis and links are closed before rendering, and a caret dot shows at the end. Diagrams and block math stay as code until they close. completeMarkdown(text) does the same on its own.',
        ko: 'streaming이면 끝나지 않은 펜스·$$ 블록·강조·링크를 닫아서 렌더링하고 끝에 커서 점을 둡니다. 다이어그램과 블록 수식은 닫힐 때까지 코드로 둡니다. completeMarkdown(text)로 같은 처리를 따로 쓸 수 있습니다.',
      },
      align: 'stretch',
      code: {
        en: `function Streaming() {
  ${lines(STREAM_EN)}
  const [n, setN] = useState(md.length);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setN((x) => Math.min(md.length, x + 3)), 30);
    return () => clearInterval(t);
  }, [on]);
  useEffect(() => { if (on && n >= md.length) setOn(false); }, [n, on]);
  return (
    <div style={{ width: '100%', maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div><Button size="sm" variant="secondary" onClick={() => { setN(0); setOn(true); }}>Replay</Button></div>
      <Markdown streaming={on}>{md.slice(0, n)}</Markdown>
    </div>
  );
}`,
        ko: `function Streaming() {
  ${lines(STREAM_KO)}
  const [n, setN] = useState(md.length);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => setN((x) => Math.min(md.length, x + 3)), 30);
    return () => clearInterval(t);
  }, [on]);
  useEffect(() => { if (on && n >= md.length) setOn(false); }, [n, on]);
  return (
    <div style={{ width: '100%', maxWidth: 640, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div><Button size="sm" variant="secondary" onClick={() => { setN(0); setOn(true); }}>다시 흘리기</Button></div>
      <Markdown streaming={on}>{md.slice(0, n)}</Markdown>
    </div>
  );
}`,
      },
    },
    {
      title: 'Links',
      description: {
        en: 'External links open in a new tab. Call e.preventDefault() in onLinkClick to handle a link in the app. #fragment links scroll inside the text without touching a hash router. urlTransform changes which addresses are allowed.',
        ko: '바깥 주소는 새 탭으로 엽니다. onLinkClick에서 e.preventDefault()하면 앱 안에서 엽니다. #프래그먼트 링크는 해시 라우터를 건드리지 않고 문서 안에서 스크롤합니다. urlTransform으로 허용 주소를 바꿉니다.',
      },
      align: 'stretch',
      code: {
        en: `function Links() {
  const [last, setLast] = useState('');
  return (
    <div style={{ width: '100%', maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Markdown
        onLinkClick={(href, e) => { if (href.startsWith('#/')) { e.preventDefault(); setLast(href); } }}
      >{'[External link](https://example.com) and [in-app link](#/kb/diet)'}</Markdown>
      {last && <Text variant="caption" color="secondary">{last}</Text>}
    </div>
  );
}`,
        ko: `function Links() {
  const [last, setLast] = useState('');
  return (
    <div style={{ width: '100%', maxWidth: 560, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <Markdown
        onLinkClick={(href, e) => { if (href.startsWith('#/')) { e.preventDefault(); setLast(href); } }}
      >{'[바깥 링크](https://example.com)와 [앱 안 링크](#/kb/diet)'}</Markdown>
      {last && <Text variant="caption" color="secondary">{last}</Text>}
    </div>
  );
}`,
      },
    },
    {
      title: 'Small Text',
      align: 'stretch',
      code: {
        en: `<div style={{ width: '100%', maxWidth: 480 }}>
  <Markdown size="sm">{'Progress: **2 of 3** done. Left: check \`deploy\`.'}</Markdown>
</div>`,
        ko: `<div style={{ width: '100%', maxWidth: 480 }}>
  <Markdown size="sm">{'중간 보고: **3개 중 2개** 끝남. 남은 것은 \`deploy\` 확인.'}</Markdown>
</div>`,
      },
    },
    {
      title: 'Kitchen Sink',
      description: { en: 'Everything at once.', ko: '모든 것을 한 번에.' },
      align: 'stretch',
      code: both(SINK_EN, SINK_KO, 'frontmatter="table" wikiLinkHref={(page) => "#/kb/" + encodeURIComponent(page)} onLinkClick={(href, e) => { if (href.startsWith("#/")) e.preventDefault(); }}', 720),
    },
  ],
  anatomy: [
    ['Block text', { en: 'Paragraphs, headings h1 to h6 with ids and anchors, lists, task lists, quotes, rules, definition lists, details.', ko: '문단, id와 앵커가 붙는 h1–h6 제목, 목록, 작업 목록, 인용, 가로줄, 정의 목록, details.' }],
    ['Table', { en: 'Bordered box that scrolls sideways and keeps column alignment.', ko: '테두리 박스 안에서 가로 스크롤, 열 정렬 유지.' }],
    ['Alert', { en: 'Colored rule with an icon and title.', ko: '아이콘과 제목이 있는 색 줄.' }],
    ['Code', { en: 'Fences go to CodeBlock (Shiki), inline code to InlineCode.', ko: '펜스는 CodeBlock(Shiki), 인라인 코드는 InlineCode.' }],
    ['Math', { en: 'KaTeX inline and block.', ko: 'KaTeX 문장 속·블록 수식.' }],
    ['Diagram', { en: 'Mermaid, Graphviz, map and 3D fences in a bordered frame. Custom ones through renderers.', ko: 'Mermaid·Graphviz·지도·3D 펜스를 테두리 박스에. renderers로 추가합니다.' }],
    ['Footnotes', { en: 'Numbered references and a list with links back.', ko: '번호 참조와 되돌아가기 링크가 있는 목록.' }],
  ],
  props: [
    ['children', 'string', '', { en: 'Markdown text', ko: '마크다운 텍스트' }],
    ['streaming', 'boolean', 'false', { en: 'Close unfinished Markdown, show a caret dot, keep open diagrams and math as code', ko: '끝나지 않은 마크다운 닫기, 커서 점, 열린 다이어그램·수식은 코드로' }],
    ['renderers', 'Record<string, ComponentType<{ code, language, meta }> | null>', '', { en: 'Fence language → component. Merged over the built-ins (mermaid, dot, graphviz, geojson, topojson, stl). null renders that language as code.', ko: '펜스 언어 → 컴포넌트. 기본(mermaid, dot, graphviz, geojson, topojson, stl) 위에 더하고 덮습니다. null이면 코드로.' }],
    ['breaks', 'boolean', 'false', { en: 'Every newline is a line break (chat text)', ko: '줄바꿈 하나도 줄을 바꿈(채팅 텍스트)' }],
    ['frontmatter', "'hidden' | 'table'", "'hidden'", { en: 'YAML or TOML front matter: hide it or show it as a table', ko: 'YAML·TOML 프런트매터를 숨기거나 표로' }],
    ['onWikiLink', '(target, e) => void', '', { en: 'Press on [[Page]]. With it or wikiLinkHref, wiki links become links.', ko: '[[문서]]를 누를 때. 이것이나 wikiLinkHref가 있으면 위키링크가 링크가 됩니다.' }],
    ['wikiLinkHref', '(target) => string', '', { en: 'Address of [[Page]]', ko: '[[문서]]의 주소' }],
    ['alertLabels', 'Partial<Record<AlertType, ReactNode>>', '', { en: 'Alert titles (default Note, Tip, Important, Warning, Caution)', ko: '알림 제목(기본 Note, Tip, Important, Warning, Caution)' }],
    ['components', 'Components', '', { en: 'Replace elements (react-markdown components). Pass an object made outside render.', ko: 'react-markdown 요소 바꾸기. 렌더 밖에서 만든 객체를 넘깁니다.' }],
    ['onLinkClick', '(href, e) => void', '', { en: 'Link press. Call e.preventDefault() to handle it in the app.', ko: '링크를 누를 때. 앱 안 이동은 e.preventDefault().' }],
    ['linkTarget', "'auto' | '_blank' | '_self'", "'auto'", { en: 'auto opens only external addresses in a new tab', ko: 'auto는 바깥 주소만 새 탭' }],
    ['urlTransform', '(url) => string', 'defaultUrlTransform', { en: 'Allows only safe addresses (http, https, mailto, relative)', ko: '안전한 주소만 통과(http, https, mailto, 상대 주소)' }],
    ['size', "'md' | 'sm'", "'md'", ''],
    ['completeMarkdown(text)', '(text: string) => string', '', { en: 'The streaming cleanup on its own', ko: '스트리밍 정리 함수' }],
    ['markdownFenceRenderers', 'Record<string, ComponentType>', '', { en: 'The built-in fence renderers', ko: '기본 펜스 렌더러' }],
  ],
  accessibility: [
    { en: 'Raw HTML is sanitized with a GitHub-style allowlist: no scripts, event handlers, javascript: links, iframes or styles. ids and names get a user-content- prefix.', ko: 'raw HTML은 GitHub식 허용 목록으로 정화합니다. 스크립트·이벤트 속성·javascript: 링크·iframe·style은 빠지고, id·name에는 user-content- 가 붙습니다.' },
    { en: 'Tables and code scroll sideways with the keyboard (tabIndex).', ko: '표와 코드는 키보드로 가로 스크롤됩니다(tabIndex).' },
    { en: 'Task list checkboxes are named by their item text.', ko: '작업 목록 체크박스는 항목 텍스트를 이름으로 가집니다.' },
    { en: 'KaTeX writes MathML for screen readers. Maps and 3D models have a role="img" label, and the 3D model turns with the arrow keys.', ko: 'KaTeX는 화면 낭독기용 MathML을 함께 씁니다. 지도와 3D 모델은 role="img" 이름이 있고 3D 모델은 방향 키로 돌립니다.' },
    { en: 'Footnote and #fragment links move focus to their target.', ko: '각주와 #프래그먼트 링크는 대상으로 포커스를 옮깁니다.' },
    { en: 'New-tab links get rel="noreferrer noopener".', ko: '새 탭 링크에는 rel="noreferrer noopener"를 붙입니다.' },
  ],
  guidelines: [
    { kind: 'do', text: { en: 'Create components and renderers outside render (at module level). Re-renders keep the text selection.', ko: 'components와 renderers는 렌더 밖(모듈 위쪽)에서 만들어 넘깁니다. 다시 렌더링할 때 텍스트 선택이 풀리지 않습니다.' } },
    { kind: 'do', text: { en: 'Turn on breaks for chat replies written with single newlines.', ko: '줄바꿈 하나로 쓴 채팅 답에는 breaks를 켭니다.' } },
    { kind: 'dont', text: { en: "Don't render what the user typed with Markdown. A user bubble is plain text that keeps line breaks.", ko: '사용자가 보낸 텍스트를 Markdown으로 렌더링하지 않습니다. 사용자 말풍선은 줄바꿈만 지킨 평문입니다.' } },
    { kind: 'dont', text: { en: "Don't send diagrams to a third-party server by default. Plug in a renderer when the app owns one.", ko: '다이어그램을 기본으로 외부 서버에 보내지 않습니다. 앱이 가진 서버가 있을 때 renderers로 끼웁니다.' } },
  ],
  tokens: ['--text-body-lg-size', '--color-border', '--color-surface-secondary', '--font-mono', '--color-info-text', '--color-success-text', '--color-violet-text', '--color-warning-text', '--color-danger-text', '--color-accent-subtle'],
};

export default doc;
