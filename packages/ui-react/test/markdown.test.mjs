// Markdown 부품과 같은 파이프라인(remark → rehype-raw → 정화 → Hana 처리)을 HTML로 만들어 확인한다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import rehypeStringify from 'rehype-stringify';
import { gemoji } from 'gemoji';
import { completeMarkdownState, hasEmoji, hasHtml, parseFenceMeta, readFrontmatter, rehypePlugins, remarkPlugins, remarkRehypeOptions } from '../src/components/_md-core.ts';

const emoji = new Map(gemoji.flatMap((g) => g.names.map((n) => [n, g.emoji])));
const md = (src, o = {}) =>
  String(
    unified()
      .use(remarkParse)
      .use(remarkPlugins(o))
      .use(remarkRehype, { ...remarkRehypeOptions, allowDangerousHtml: true })
      .use(rehypePlugins({ raw: rehypeRaw, emoji, ...o }))
      .use(rehypeStringify)
      .processSync(src),
  );

test('GFM: 표 정렬·작업 목록·취소선·자동 링크', () => {
  const h = md('| a | b | c |\n| :-- | :-: | --: |\n| 1 | 2 | 3 |\n\n- [x] done\n- [ ] todo\n\n~~old~~ www.example.com');
  assert.match(h, /<th align="left">a<\/th>/);
  assert.match(h, /<td align="center">2<\/td>/);
  assert.match(h, /<td align="right">3<\/td>/);
  assert.match(h, /<ul class="contains-task-list">/);
  assert.match(h, /<li class="task-list-item"><input type="checkbox" checked disabled> done<\/li>/);
  assert.match(h, /<input type="checkbox" disabled> todo/);
  assert.match(h, /<del>old<\/del>/);
  assert.match(h, /<a href="http:\/\/www.example.com">www.example.com<\/a>/);
});

test('GFM 각주: 번호·되돌아가기 링크, 정화 뒤에도 id가 서로 맞는다', () => {
  const h = md('Text[^a] and[^b].\n\n[^a]: First.\n[^b]: Second.');
  assert.match(h, /<sup><a href="#fn-a" id="user-content-fnref-a" data-footnote-ref="" aria-describedby="user-content-footnote-label">1<\/a><\/sup>/);
  assert.match(h, /<section data-footnotes="" class="footnotes"><h2 class="sr-only" id="user-content-footnote-label">Footnotes<\/h2>/);
  assert.match(h, /<li id="user-content-fn-a">\s*<p>First. <a href="#fnref-a" data-footnote-backref="" aria-label="Back to reference 1" class="data-footnote-backref">↩<\/a><\/p>/);
});

test('제목 id 가 각주 앵커 이름공간(fn-*, fnref-*)을 가로채지 않는다 (레드팀 finding #62)', () => {
  const h = md('# fn-1\n\n본문[^1]\n\n[^1]: x');
  assert.doesNotMatch(h, /<h1 id="fn-1">/);
  assert.match(h, /<h1 id="heading-fn-1">/);
  assert.match(h, /<a href="#fn-1" id="user-content-fnref-1"/);
  assert.match(h, /<li id="user-content-fn-1">/);
  // 보통 제목은 그대로
  const h2 = md('# One\n\n## fnref-two\n\n## footnote-label');
  assert.match(h2, /<h1 id="one">/);
  assert.doesNotMatch(h2, /id="fnref-two"/);
  assert.doesNotMatch(h2, /id="footnote-label"/);
});

test('제목·raw HTML id 가 각주 앵커 이름공간을 가로채지 않는다 (레드팀 finding #63)', () => {
  // 제목 텍스트가 user-content-fn-1 인 경우 0.7.5 패치는 슬러그를 그대로 써 각주 li id 와 겹쳤다.
  const h = md('# user-content-fn-1\n\n인용[^1]\n\n[^1]: 각주');
  assert.doesNotMatch(h, /<h1 id="user-content-fn-1">/);
  assert.match(h, /<li id="user-content-fn-1">/);
  assert.match(h, /href="#fn-1"/);
  // raw HTML div id 도 살균 후 user-content-fn-1 이 된다.
  const h2 = md('## 제목\n\n<div id="fn-1">X</div>\n\n인용[^1]\n\n[^1]: 각주');
  assert.doesNotMatch(h2, /<div id="user-content-fn-1">/);
  assert.match(h2, /<li id="user-content-fn-1">/);
  // heading-1 이 각주가 아닌 일반 div 도 막고, 일반 id 는 그대로.
  const h3 = md('## normal\n\n<p id="footnote-label">x</p>');
  assert.match(h3, /<h2 id="normal">/);
  assert.doesNotMatch(h3, /<p id="user-content-footnote-label">/);
  // 실제 각주 머리(h2.sr-only)의 id 는 그대로 둔다.
  const h4 = md('인용[^1]\n\n[^1]: 각주');
  assert.match(h4, /<h2 class="sr-only" id="user-content-footnote-label">/);
});

test('raw HTML 각주 섹션 안·name 속성도 각주 앵커 이름공간을 가로채지 않는다 (레드팀 finding #64)', () => {
  // 0.7.6 패치는 dataFootnotes 섹션 전체를 건너뛰어, 그 안의 raw p id 가 각주 li id 와 겹쳤다.
  const h = md('인용[^1]\n\n[^1]: 각주\n\n<section data-footnotes="true"><p id="fn-1">fake</p></section>');
  assert.doesNotMatch(h, /<p id="user-content-fn-1">/);
  assert.match(h, /<li id="user-content-fn-1"/);
  // name 속성에도 살균이 user-content- 를 붙여 [name="user-content-fn-1"] 셀렉터에 잡힌다.
  const h2 = md('인용[^1]\n\n[^1]: 각주\n\n<a name="fn-1">anchor</a>');
  assert.doesNotMatch(h2, /name="user-content-fn-1"/);
  assert.match(h2, /<li id="user-content-fn-1"/);
  // 진짜 각주 노드(참조 a·되돌아가기 a·각주 li·footnote-label)의 id 는 그대로 둔다.
  const h3 = md('인용[^1]\n\n[^1]: 각주');
  assert.match(h3, /id="user-content-fnref-1"/);
  assert.match(h3, /<li id="user-content-fn-1"/);
  assert.match(h3, /href="#fnref-1"/);
  assert.match(h3, /id="user-content-footnote-label"/);
});

test('raw HTML 각주 속성 위장을 막는다 (레드팀 finding #65)', () => {
  const h = md('<a id="fn-1" data-footnote-ref>X</a>\n\n인용[^1]\n\n[^1]: 각주');
  // 위장한 raw a 는 각주 노드로 면제되지 않아 id 가 heading- 로 바뀌고 각주 속성도 사라진다.
  assert.doesNotMatch(h, /<a[^>]*id="user-content-fn-1"[^>]*data-footnote-ref/);
  // raw a 의 data-footnote-ref 는 사라진다(진짜 각주 참조 1개만 남는다).
  assert.equal((h.match(/data-footnote-ref/g) ?? []).length, 1);
  assert.match(h, /<a id="heading-user-content-fn-1">X<\/a>/);
  // 진짜 각주는 그대로.
  assert.match(h, /id="user-content-fnref-1"/);
  assert.match(h, /<li id="user-content-fn-1"/);
  // raw section data-footnotes 도 위장 불가.
  const h2 = md('인용[^1]\n\n[^1]: 각주\n\n<section data-footnotes="true"><p id="fn-1">fake</p></section>');
  assert.doesNotMatch(h2, /data-footnotes="true"/);
  assert.doesNotMatch(h2, /<p id="user-content-fn-1">/);
});

test('raw HTML h2.sr-only·li 가 각주 머리·항목 면제를 위장하지 못한다 (레드팀 finding #67)', () => {
  const h = md('<h2 class="sr-only" id="fn-1">fake</h2>\n\n인용[^1]\n\n[^1]: 각주');
  assert.doesNotMatch(h, /<h2 id="user-content-fn-1"/);
  assert.match(h, /<h2 class="sr-only" id="heading-user-content-fn-1"/);
  assert.match(h, /<li id="user-content-fn-1"/);
  // 진짜 각주 머리(h2.sr-only, 각주 섹션 안)는 id 그대로.
  const h2 = md('인용[^1]\n\n[^1]: 각주');
  assert.match(h2, /<h2 class="sr-only" id="user-content-footnote-label"/);
  assert.match(h2, /id="user-content-fnref-1"/);
  assert.match(h2, /<li id="user-content-fn-1"/);
});

test('각주 정의 본문 안의 raw h2.sr-only·li 는 면제되지 않는다 (레드팀 finding #68)', () => {
  const h = md('인용[^1]와[^2]\n\n[^1]: <h2 class="sr-only" id="fn-2">fake</h2>\n[^2]: 각주 둘');
  assert.doesNotMatch(h, /<h2[^>]*class="sr-only" id="user-content-fn-2"/);
  assert.match(h, /<li id="user-content-fn-2"/);
  const h2 = md('인용[^1]\n\n[^1]: 각주');
  assert.match(h2, /<h2 class="sr-only" id="user-content-footnote-label"/);
  assert.match(h2, /<li id="user-content-fn-1"/);
  assert.match(h2, /id="user-content-fnref-1"/);
});

test('raw HTML: GitHub 허용 목록은 남는다', () => {
  const h = md('<details open><summary>More</summary>\n\nHidden **text**\n\n</details>\n\nPress <kbd>⌘</kbd>, H<sub>2</sub>O, x<sup>2</sup><br>next\n\n<img src="https://example.com/a.png" width="120" height="40" alt="a">\n\n<picture><source srcset="https://example.com/d.png" media="(prefers-color-scheme: dark)"><img src="https://example.com/l.png" alt="logo"></picture>\n\n<!-- hidden comment -->\n\n<ins>new</ins> <mark>hi</mark>');
  assert.match(h, /<details open><summary>More<\/summary>/);
  assert.match(h, /<strong>text<\/strong>/);
  assert.match(h, /<kbd>⌘<\/kbd>/);
  assert.match(h, /H<sub>2<\/sub>O/);
  assert.match(h, /x<sup>2<\/sup><br>next/);
  assert.match(h, /<img src="https:\/\/example.com\/a.png" width="120" height="40" alt="a">/);
  assert.match(h, /<picture><source srcset="https:\/\/example.com\/d.png" media="\(prefers-color-scheme: dark\)"><img src="https:\/\/example.com\/l.png" alt="logo"><\/picture>/);
  assert.doesNotMatch(h, /hidden comment/);
  assert.match(h, /<ins>new<\/ins> <mark>hi<\/mark>/);
});

test('raw HTML: 스크립트·이벤트 속성·javascript: 주소·iframe·style은 막힌다', () => {
  const h = md(
    '<script>alert(1)</script>\n\n<img src="x" onerror="alert(1)">\n\n<a href="javascript:alert(1)">x</a> [y](javascript:alert(1)) <a href="https://ok.example" onclick="alert(1)" style="color:red">ok</a>\n\n<iframe src="https://evil.example"></iframe>\n\n<style>body{display:none}</style>\n\n<svg><script>alert(1)</script></svg>\n\n<form action="https://evil.example"><input type="text"></form>\n\n<img src="data:image/svg+xml,<svg onload=alert(1)>">',
  );
  assert.doesNotMatch(h, /<script/i);
  assert.doesNotMatch(h, /onerror|onclick|onload=/i);
  assert.doesNotMatch(h, /href="javascript/i);
  assert.doesNotMatch(h, /<iframe/i);
  assert.doesNotMatch(h, /<style/i);
  assert.doesNotMatch(h, /style="/);
  assert.doesNotMatch(h, /<svg|<form|type="text"/i);
  assert.doesNotMatch(h, /src="data:/);
  assert.match(h, /<a href="https:\/\/ok.example">ok<\/a>/);
});

test('raw HTML: source[srcSet] 은 http(s)·상대 경로만 남긴다(레드팀 finding #48)', () => {
  const h = md(
    '<picture><source srcset="//evil.example/a.png 1x"><img src="https://example.com/l.png" alt="logo"></picture>\n\n<source srcset="javascript:alert(1) 1x">\n\n<source srcset="https://evil.example/b.png 1x, //evil.example/c.png 2x">',
  );
  // 프로토콜 상대(//)·javascript: 후보는 지운다
  assert.doesNotMatch(h, /srcset="\/\/evil/);
  assert.doesNotMatch(h, /javascript:/i);
  assert.match(h, /<picture><source><img src="https:\/\/example.com\/l.png" alt="logo"><\/picture>/);
  // 정상 https srcset 은 남는다(기존 GitHub 허용 목록 유지)
  assert.match(md('<picture><source srcset="https://example.com/d.png 1x"><img src="https://example.com/l.png" alt="logo"></picture>'), /srcset="https:\/\/example\.com\/d\.png 1x"/);
});

test('raw HTML: id·name은 user-content- 로 가린다(DOM 덮어쓰기 방지)', () => {
  const h = md('<a name="top"></a><div id="cookie">x</div>');
  assert.match(h, /name="user-content-top"/);
  assert.match(h, /id="user-content-cookie"/);
});

test('GFM tagfilter: title·textarea·xmp는 글자로', () => {
  const h = md('<strong> <title> <style> <em>\n\n<blockquote>\n  <xmp> is disallowed.  <XMP> is also disallowed.\n</blockquote>');
  assert.match(h, /&#x3C;title>/);
  assert.match(h, /&#x3C;xmp> is disallowed/);
  assert.match(h, /&#x3C;XMP> is also disallowed/);
});

test('GitHub 알림 5종', () => {
  for (const t of ['NOTE', 'TIP', 'IMPORTANT', 'WARNING', 'CAUTION']) {
    const h = md(`> [!${t}]\n> Body *text*.`);
    assert.match(h, new RegExp(`<blockquote data-alert="${t.toLowerCase()}">\\s*<p>Body <em>text</em>.</p>`));
    assert.doesNotMatch(h, /\[!/);
  }
  // 표시가 첫 줄 혼자가 아니면 알림이 아니다
  assert.doesNotMatch(md('> [!NOTE] inline'), /data-alert/);
  assert.match(md('> [!note]\n>\n> Para one\n>\n> Para two'), /<blockquote data-alert="note">\s*<p>Para one<\/p>\s*<p>Para two<\/p>/);
});

test('수식: $..$·$$..$$·```math, 금액 $5 and $10은 수식이 아니다', () => {
  const h = md('Euler $e^{i\\pi}+1=0$.\n\n$$\n\\int_0^1 x\\,dx\n$$\n\n```math\na^2+b^2=c^2\n```\n\nIt costs $5 and $10.');
  assert.match(h, /<code class="language-math math-inline">e\^{i\\pi}\+1=0<\/code>/);
  assert.match(h, /<pre><code class="language-math math-display">\\int_0\^1 x\\,dx<\/code><\/pre>/);
  assert.match(h, /<pre><code class="language-math">a\^2\+b\^2=c\^2\n<\/code><\/pre>/);
  assert.match(h, /It costs \$5 and \$10./);
});

test('펜스: 언어·meta(title·강조 줄)가 남는다', () => {
  const h = md('```ts title="a.ts" {1,3-4} showLineNumbers\nx\n```\n\n```mermaid\ngraph TD; A-->B\n```');
  assert.match(h, /<code class="language-ts" data-meta="title=&#x22;a.ts&#x22; {1,3-4} showLineNumbers">/);
  assert.match(h, /<code class="language-mermaid">/);
  assert.deepEqual(parseFenceMeta('title="a.ts" {1,3-5} showLineNumbers'), { title: 'a.ts', highlight: [1, 3, 4, 5], lineNumbers: true });
  assert.deepEqual(parseFenceMeta("title='b c.py'"), { title: 'b c.py', highlight: [], lineNumbers: false });
  assert.deepEqual(parseFenceMeta(''), { highlight: [], lineNumbers: false });
});

test('제목 id: h1–h6, 같은 제목은 -1을 붙인다', () => {
  const h = md('# One\n## Two Words\n### 한글 제목\n#### Four\n##### Five\n###### Six\n\nSetext\n======\n\n## Two Words');
  for (const id of ['one', 'two-words', '한글-제목', 'four', 'five', 'six', 'setext', 'two-words-1']) assert.match(h, new RegExp(`id="${id}"`));
});

test('이모지 단축어·==표시==·정의 목록', () => {
  const h = md(':tada: done :+1: `:tada:` :not_an_emoji:\n\nA ==marked== word\n\nApple\n:   A fruit.\n\nOrange\n:   Another.');
  assert.match(h, /🎉 done 👍 <code>:tada:<\/code> :not_an_emoji:/);
  assert.match(h, /A <mark>marked<\/mark> word/);
  assert.match(h, /<dl>\s*<dt>Apple<\/dt>\s*<dd>A fruit.\s*<\/dd>\s*<dt>Orange<\/dt>\s*<dd>Another.\s*<\/dd>\s*<\/dl>/);
});

test('위키링크: 처리기가 있으면 data-wiki 링크, 없으면 글자', () => {
  assert.match(md('See [[Diet log]] and [[wiki/home|Home]].', { wiki: true }), /See <a data-wiki="Diet log">Diet log<\/a> and <a data-wiki="wiki\/home">Home<\/a>./);
  assert.match(md('See [[Diet log]] and [[wiki/home|Home]].'), /<p>See Diet log and Home.<\/p>/);
  assert.match(md('`[[code]]`', { wiki: true }), /<code>\[\[code\]\]<\/code>/);
});

test('프론트매터: 글에서 숨기고 따로 읽는다', () => {
  const y = '---\ntitle: Diet\ntags: [a, b]\n---\n# Body';
  assert.doesNotMatch(md(y), /title: Diet/);
  assert.match(md(y), /<h1 id="body">Body<\/h1>/);
  assert.deepEqual(readFrontmatter(y), { kind: 'yaml', body: 'title: Diet\ntags: [a, b]' });
  const t = '+++\ntitle = "x"\n+++\ntext';
  assert.doesNotMatch(md(t), /title =/);
  assert.deepEqual(readFrontmatter(t), { kind: 'toml', body: 'title = "x"' });
  assert.equal(readFrontmatter('# no'), null);
});

test('breaks: 줄바꿈 하나도 <br>', () => {
  assert.match(md('a\nb'), /<p>a\nb<\/p>/);
  assert.match(md('a\nb', { breaks: true }), /<p>a<br>\s*b<\/p>/);
});

test('스트리밍: 열린 펜스·$$·강조를 닫고 무엇이 열렸는지 알려 준다', () => {
  assert.deepEqual(completeMarkdownState('```mermaid\ngraph TD\nA-->'), { text: '```mermaid\ngraph TD\nA-->\n```', open: 'fence' });
  assert.deepEqual(completeMarkdownState('text\n\n$$\n\\frac{1'), { text: 'text\n\n$$\n\\frac{1\n$$', open: 'math' });
  assert.deepEqual(completeMarkdownState('```\n$$\n```\nok'), { text: '```\n$$\n```\nok', open: null });
  assert.equal(completeMarkdownState('a **bold').text, 'a **bold**');
  assert.equal(completeMarkdownState('a ==mark').text, 'a ==mark==');
  assert.equal(completeMarkdownState('see [[Diet').text, 'see Diet');
  assert.equal(completeMarkdownState('$$\nx\n$$\n\ndone').open, null);
  // 열린 다이어그램은 data-stream-open으로 표시돼 부품이 그리지 않는다
  const s = completeMarkdownState('```mermaid\ngraph TD\nA-->');
  assert.match(md(s.text, { open: s.open }), /<pre data-stream-open><code class="language-mermaid">/);
  const m = completeMarkdownState('$$\n\\frac{1');
  assert.match(md(m.text, { open: m.open }), /<pre data-stream-open><code class="language-math math-display">/);
  assert.doesNotMatch(md('```mermaid\nA\n```'), /data-stream-open/);
});

test('지연 로드 판단: HTML·이모지가 있을 때만', () => {
  assert.equal(hasHtml('a < b and 3 > 2'), false);
  assert.equal(hasHtml('x <kbd>K</kbd>'), true);
  assert.equal(hasHtml('<!-- c -->'), true);
  assert.equal(hasEmoji('12:30:45'), true);
  assert.equal(hasEmoji('plain'), false);
});
