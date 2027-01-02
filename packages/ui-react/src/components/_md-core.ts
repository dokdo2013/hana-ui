/* Hana UI React: Markdown 파이프라인(React 없음). markdown.tsx와 node 시험(test/*.test.mjs)이 같이 쓴다.
 * 이 파일은 node가 타입만 지우고 바로 돌리므로 지울 수 있는 TS 문법만 쓰고, 로컬 파일을 import하지 않는다. */
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkFrontmatter from 'remark-frontmatter';
import { remarkDefinitionList, defListHastHandlers } from 'remark-definition-list';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import GithubSlugger from 'github-slugger';
import type { Pluggable, PluggableList } from 'unified';

/* ── 작은 트리 도우미(unist-util-visit 없이) ── */
type Node = { type: string; value?: string; children?: Node[]; position?: { start: { offset?: number }; end: { offset?: number } }; [k: string]: unknown };
type El = Node & { type: 'element'; tagName: string; properties: Record<string, unknown>; children: Node[] };

function walk(node: Node, fn: (n: Node, i: number, parent: Node) => void | 'skip') {
  const kids = node.children;
  if (!kids) return;
  for (let i = 0; i < kids.length; i++) {
    if (fn(kids[i], i, node) === 'skip') continue;
    walk(kids[i], fn);
  }
}
const isEl = (n: Node | undefined, tag?: string): n is El => !!n && n.type === 'element' && (!tag || (n as El).tagName === tag);
export const textOf = (n?: Node): string => (!n ? '' : n.type === 'text' ? n.value ?? '' : (n.children ?? []).map(textOf).join(''));
const classes = (el: El): string[] => {
  const c = el.properties?.className;
  return Array.isArray(c) ? c.map(String) : typeof c === 'string' ? c.split(/\s+/) : [];
};

/* ── 스트리밍: 끝나지 않은 마크다운 닫기 ── */
export type StreamState = { text: string; open: 'fence' | 'math' | null };

/** 열린 코드 펜스·$$ 블록을 찾아 닫고, 무엇이 열려 있었는지 함께 돌려준다 */
export function completeMarkdownState(src: string): StreamState {
  const text = src;
  const lines = text.split('\n');
  let fence: string | null = null;
  let math = false;
  for (const ln of lines) {
    if (!math) {
      const m = /^\s{0,3}(`{3,}|~{3,})/.exec(ln);
      if (m) {
        if (!fence) fence = m[1];
        else if (m[1][0] === fence[0] && m[1].length >= fence.length && ln.trim() === m[1]) fence = null;
        continue;
      }
    }
    if (!fence && /^\s{0,3}\${2,}[^$]*$/.test(ln)) math = !math;
  }
  const nl = text.endsWith('\n') ? '' : '\n';
  if (fence) return { text: `${text}${nl}${fence}`, open: 'fence' };
  if (math) return { text: `${text}${nl}$$`, open: 'math' };

  // 마지막 단락만 고친다(앞쪽은 이미 끝난 글)
  const cut = text.lastIndexOf('\n\n');
  const head = cut < 0 ? '' : text.slice(0, cut + 2);
  let tail = cut < 0 ? text : text.slice(cut + 2);

  // 끝나지 않은 그림·링크·위키링크
  tail = tail.replace(/!\[[^\]]*\](\([^)]*)?$/, '').replace(/!\[[^\]]*$/, '');
  tail = tail.replace(/\[([^\]]*)\]\([^)\s]*$/, '$1');
  tail = tail.replace(/\[\[([^\]|]*)(?:\|([^\]]*))?\]?$/, (_a, t: string, l?: string) => l ?? t);
  tail = tail.replace(/(^|[^!\\])\[([^\]]*)$/, (all, pre: string, inner: string) => (/^[ xX]?$/.test(inner) || /^!/.test(inner) ? all : `${pre}${inner}`));

  // 인라인 코드 밖에서만 강조 기호를 센다
  const ticks = (tail.match(/`/g) ?? []).length;
  if (ticks % 2 === 1) tail += '`';
  const noCode = tail.replace(/`[^`]*`/g, '');
  const closers: string[] = [];
  if ((noCode.match(/\*\*/g) ?? []).length % 2 === 1) closers.push('**');
  if ((noCode.match(/~~/g) ?? []).length % 2 === 1) closers.push('~~');
  if ((noCode.match(/==/g) ?? []).length % 2 === 1) closers.push('==');
  const singles = noCode
    .replace(/\*\*/g, '')
    .replace(/^\s*[*-]\s/gm, '')
    .match(/\*/g);
  if ((singles ?? []).length % 2 === 1) closers.unshift('*');
  if (closers.length) {
    // 끝 공백 뒤에 닫으면 강조가 풀리므로 공백 앞에 붙인다
    const m = /\s*$/.exec(tail)!;
    tail = tail.slice(0, m.index) + closers.reverse().join('') + m[0];
  }
  // 기호만 덩그러니 있는 끝줄(목록 표시·제목 표시·알림 표시)은 잠깐 감춘다
  tail = tail.replace(/\n\s*([-*+>]|#{1,6}|\d+[.)])\s*$/, '\n');
  return { text: head + tail, open: null };
}

/* ── 프론트매터 ── */
export type Frontmatter = { kind: 'yaml' | 'toml'; body: string };
/** 글 맨 앞의 YAML(---)·TOML(+++) 머리글을 찾는다 */
export function readFrontmatter(src: string): Frontmatter | null {
  const m = /^(---|\+\+\+)[ \t]*\r?\n([\s\S]*?)\r?\n\1[ \t]*(?:\r?\n|$)/.exec(src);
  if (!m) return null;
  return { kind: m[1] === '---' ? 'yaml' : 'toml', body: m[2] };
}

/* ── 펜스 meta: {1,3-5} title="a.ts" showLineNumbers ── */
export type FenceMeta = { title?: string; highlight: number[]; lineNumbers: boolean };
export function parseFenceMeta(meta?: string | null): FenceMeta {
  const out: FenceMeta = { highlight: [], lineNumbers: false };
  if (!meta) return out;
  const t = /\btitle=(?:"([^"]*)"|'([^']*)'|(\S+))/.exec(meta);
  if (t) out.title = t[1] ?? t[2] ?? t[3];
  const r = /\{([\d\s,-]+)\}/.exec(meta.replace(/\btitle=(?:"[^"]*"|'[^']*'|\S+)/, ''));
  if (r) out.highlight = parseLineRanges(r[1]);
  out.lineNumbers = /\b(showLineNumbers|lineNumbers|linenos)\b/.test(meta);
  return out;
}
export function parseLineRanges(spec: string): number[] {
  const set = new Set<number>();
  for (const part of spec.split(',')) {
    const m = /^\s*(\d+)\s*(?:-\s*(\d+))?\s*$/.exec(part);
    if (!m) continue;
    const a = Number(m[1]);
    const b = m[2] ? Number(m[2]) : a;
    for (let i = Math.min(a, b); i <= Math.max(a, b) && i - a < 10000; i++) set.add(i);
  }
  return [...set].sort((x, y) => x - y);
}

/* ── remark 플러그인 ── */

/** GFM tagfilter: 날 HTML 안의 title·textarea·style·xmp·iframe·noembed·noframes·script·plaintext 여는 꺾쇠를 글자로 */
const TAGFILTER = /<(?=\/?(?:title|textarea|style|xmp|iframe|noembed|noframes|script|plaintext)(?:[\t\n\f\r />]|$))/gi;
export function remarkTagfilter() {
  return (tree: Node) => {
    walk(tree, (n) => {
      if (n.type === 'html' && typeof n.value === 'string') n.value = n.value.replace(TAGFILTER, '&lt;');
    });
  };
}

/** GitHub처럼 $..$ 안쪽 앞뒤가 공백이거나 닫는 $ 뒤가 숫자면 수식이 아니다($5 and $10) */
export function remarkMathGuard() {
  return (tree: Node, file: { value?: unknown }) => {
    const src = String(file?.value ?? '');
    walk(tree, (n, i, parent) => {
      if (n.type !== 'inlineMath') return;
      const s = n.position?.start.offset;
      const e = n.position?.end.offset;
      if (s == null || e == null || src[s] !== '$' || src[s + 1] === '$') return;
      const inner = n.value ?? '';
      if (/^\s|\s$/.test(inner) || /\d/.test(src[e] ?? '')) parent.children![i] = { type: 'text', value: src.slice(s, e), position: n.position };
    });
  };
}

/** 펜스 info 뒤쪽(meta)을 hast까지 가져간다(rehype-raw가 data를 버려서 속성으로 둔다) */
export function remarkCodeMeta() {
  return (tree: Node) => {
    walk(tree, (n) => {
      if (n.type !== 'code' || !n.meta) return;
      const data = ((n as { data?: Record<string, unknown> }).data ??= {});
      data.hProperties = { ...(data.hProperties as object | undefined), dataMeta: String(n.meta) };
    });
  };
}

/** 채팅처럼 줄바꿈 하나도 줄을 바꾼다 */
export function remarkBreaks() {
  return (tree: Node) => {
    walk(tree, (n, i, parent) => {
      if (n.type !== 'text' || !n.value?.includes('\n')) return;
      const parts = n.value.split(/\r?\n/);
      const out: Node[] = [];
      parts.forEach((p, k) => {
        if (k > 0) out.push({ type: 'break' });
        if (p) out.push({ type: 'text', value: p });
      });
      parent.children!.splice(i, 1, ...out);
      return 'skip';
    });
  };
}

/* ── rehype: 정화 뒤 Hana 처리 ── */

/** GitHub 허용 목록 + 수식 class·펜스 meta·mark */
export const sanitizeSchema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames ?? []), 'mark'],
  strip: ['script', 'style'],
  attributes: {
    ...defaultSchema.attributes,
    code: [['className', /^language-./, 'math-inline', 'math-display'], 'dataMeta'],
  },
} as typeof defaultSchema;

/**
 * source[srcSet] 은 rehype-sanitize 프로토콜 검증 대상이 아니다(srcSet 키가 protocols 에 없다).
 * 그래서 `javascript:`·`data:`·`//evil.example` 같은 값이 DOM 에 남는다(레드팀 finding #48).
 * 후보마다 http(s) 또는 상대 경로만 남기고, 남는 후보가 없으면 속성을 지운다.
 */
function safeSrcSet(value: unknown): string | null {
  const out = String(value)
    .split(',')
    .map((s) => s.trim())
    .filter((candidate) => {
      if (!candidate) return false;
      const url = candidate.split(/\s+/)[0] ?? '';
      // 스킴이 있으면 http/https 만. 스킴이 없으면 상대 경로(// 프로토콜 상대는 막는다).
      if (/^[a-z][a-z0-9+.-]*:/i.test(url)) return /^https?:/i.test(url);
      return !url.startsWith('//');
    });
  return out.length > 0 ? out.join(', ') : null;
}

export function rehypeSrcSet() {
  return (tree: Node) => {
    walk(tree, (n) => {
      if (n.type !== 'element' || (n as El).tagName !== 'source') return;
      const props = (n as El).properties ?? {};
      if (!('srcSet' in props)) return;
      const clean = safeSrcSet(props.srcSet);
      if (clean == null) delete props.srcSet;
      else props.srcSet = clean;
    });
  };
}

export const ALERTS = ['note', 'tip', 'important', 'warning', 'caution'] as const;
export type AlertType = (typeof ALERTS)[number];

export type HanaRehypeOptions = {
  /** :name: → 이모지(지연 로드한 gemoji 표) */
  emoji?: Map<string, string> | null;
  /** [[문서]]를 링크(data-wiki)로. 거짓이면 글자만 */
  wiki?: boolean;
  /** 스트리밍 중 아직 열린 마지막 블록 */
  open?: 'fence' | 'math' | null;
};

const SKIP_TEXT = new Set(['code', 'pre', 'kbd', 'samp', 'script', 'style', 'svg', 'math']);
const WIKI = /\[\[([^[\]|\n]+?)(?:\|([^[\]\n]+?))?\]\]/g;
const MARK = /(^|[^=])==(?=[^\s=])([^=\n]*?[^\s=])==(?!=)/g;
const EMOJI = /:([a-z0-9_+-]+):/gi;

function splitText(value: string, re: RegExp, make: (m: RegExpExecArray) => { before?: string; node: Node | null }): Node[] | null {
  re.lastIndex = 0;
  let m: RegExpExecArray | null;
  let last = 0;
  const out: Node[] = [];
  let hit = false;
  while ((m = re.exec(value))) {
    const r = make(m);
    if (!r.node) continue;
    hit = true;
    const start = m.index + (r.before?.length ?? 0);
    if (start > last) out.push({ type: 'text', value: value.slice(last, start) });
    out.push(r.node);
    last = m.index + m[0].length;
  }
  if (!hit) return null;
  if (last < value.length) out.push({ type: 'text', value: value.slice(last) });
  return out;
}

export function rehypeHana(options: HanaRehypeOptions = {}) {
  return (tree: Node) => {
    const slugger = new GithubSlugger();
    // 레드팀 finding #62·#63: 정화가 각주 id 에 user-content- 접두사를 붙이는 바람에 각주 참조
    // href="#fn-1" 의 실제 대상이 되는 id 가 각주가 아니라 같은 이름의 제목 id 로 해석됐다.
    // 제목 id 가 각주 앵커 이름공간을 쓰지 않게 한다. 각주 id 는 `<user-content->(fn-*|fnref-*)`
    // 와 `<user-content->footnote-label` 이므로, 접두사가 이미 붙은 이름(제목 텍스트가
    // "user-content-fn-1" 인 경우 등)도 충돌로 본다(finding #63 우회 경로).
    const isFootnoteAnchor = (id: string) => /^(?:user-content-)?(?:fn|fnref)-/.test(id) || /^(?:user-content-)?footnote-label$/.test(id);
    // 제목 id(h1–h6)
    walk(tree, (n) => {
      if (isEl(n) && /^h[1-6]$/.test(n.tagName)) {
        // 각주 머리(h2.sr-only)는 각주 링크가 가리키는 id를 그대로 둔다
        if (classes(n).includes('sr-only')) return 'skip';
        const text = textOf(n).trim();
        const id = slugger.slug(text);
        if (id) n.properties.id = id;
        return 'skip';
      }
    });
    // finding #63·#64: 제목만 막으면 raw HTML `<div id="fn-1">` 이 살균을 거쳐 user-content-fn-1 이
    // 되어 각주 li id 와 겹친다. 또 각주 섹션 전체를 건너뛰면 raw HTML
    // `<section data-footnotes="true"><p id="fn-1">` 안의 p 가 그대로 user-content-fn-1 이 되어
    // 겹친다. 그래서 구조로 실제 각주 노드만 면제한다: 각주 참조(a[dataFootnoteRef]),
    // 되돌아가기(a[dataFootnoteBackref]), 각주 머리(h2.sr-only #footnote-label), 되돌아가기 링크를
    // 가진 각주 li. 그 밖의 요소 id 가 각주 이름공간과 겹치면 heading- 로 이름을 바꾼다.
    const hasBackref = (el: El): boolean => {
      for (const c of el.children ?? []) {
        if (c.type !== 'element') continue;
        const ce = c as El;
        if (ce.properties.dataFootnoteBackref !== undefined) return true;
        if (hasBackref(ce)) return true;
      }
      return false;
    };
    // finding #67: h2.sr-only 만으로 각주 머리를 면제하니 raw HTML
    // `<h2 class="sr-only" id="fn-1">` 이 면제를 받아 id user-content-fn-1 이 그대로 남고
    // 각주 li id 와 겹쳤다. raw 의 data-footnotes 속성은 0.7.8 에서 정화 전에 inert 이름으로
    // 바뀌므로, 각주 머리(h2.sr-only)는 실제 각주 섹션(section[dataFootnotes]) 안일 때만
    // 면제한다. 각주 참조 a 는 dataFootnoteRef 속성(같은 정리로 raw 위장 불가)으로 판단한다.
    // finding #68: 각주 섹션 안이면 다 면제하니 각주 정의 내용에 넣은 raw HTML
    // `<h2 class="sr-only" id="fn-2">` 도 면제를 받아 각주 li id 와 겹쳤다. 생성되는 구조는
    // section[dataFootnotes] > h2.sr-only#footnote-label, section > ol > li  뿐이므로
    // 각주 머리는 각주 섹션의 직계 자식일 때, 각주 항목은 각주 섹션 > ol 의 직계 자식일 때만
    // 면제한다. 각주 본문 안쪽의 어떤 요소도 면제하지 않는다.
    type FootnoteCtx = 'none' | 'section' | 'ol';
    const isRealFootnoteNode = (el: El, ctx: FootnoteCtx): boolean => {
      if (el.properties.dataFootnoteRef !== undefined || el.properties.dataFootnoteBackref !== undefined) {
        return el.tagName === 'a';
      }
      if (el.tagName === 'h2' && classes(el).includes('sr-only')) return ctx === 'section'; // 각주 머리(직계)
      if (el.tagName === 'li' && hasBackref(el)) return ctx === 'ol'; // 각주 항목(ol 직계)
      return false;
    };
    const fixIds = (node: Node, ctx: FootnoteCtx) => {
      for (const child of node.children ?? []) {
        if (child.type !== 'element') {
          fixIds(child, ctx);
          continue;
        }
        const el = child as El;
        const exempt = isRealFootnoteNode(el, ctx);
        const id = el.properties.id;
        if (!exempt && typeof id === 'string' && id && isFootnoteAnchor(id)) {
          el.properties.id = slugger.slug(`heading ${id}`);
        }
        // scrollToFragment 는 `[name="user-content-<n>"]` 도 찾는다. 살균이 name 에도
        // user-content- 를 붙이므로 raw HTML `<a name="fn-1">` 이 각주 앵커로 잡힌다.
        const name = el.properties.name;
        if (!exempt && typeof name === 'string' && name && isFootnoteAnchor(name)) {
          el.properties.name = `heading-${name}`;
        }
        const childCtx: FootnoteCtx =
          el.properties.dataFootnotes !== undefined ? 'section' : ctx === 'section' && el.tagName === 'ol' ? 'ol' : 'none';
        fixIds(el, childCtx);
      }
    };
    fixIds(tree as Node, 'none');
    // GitHub 알림 > [!NOTE]
    for (const n of tree.children ?? []) {
      if (!isEl(n, 'blockquote')) continue;
      const p = n.children.find((c) => isEl(c)) as El | undefined;
      const first = p && isEl(p, 'p') ? p.children[0] : undefined;
      if (!p || !first || first.type !== 'text') continue;
      const m = /^\[!(note|tip|important|warning|caution)\][ \t]*(?:\r?\n|$)/i.exec(first.value ?? '');
      if (!m) continue;
      first.value = (first.value ?? '').slice(m[0].length);
      if (!first.value) p.children.shift();
      if (p.children[0] && isEl(p.children[0], 'br')) p.children.shift();
      if (!p.children.length || (p.children.length === 1 && p.children[0].type === 'text' && !p.children[0].value?.trim())) n.children.splice(n.children.indexOf(p), 1);
      n.properties.dataAlert = m[1].toLowerCase();
    }
    // 글자 안 확장: [[위키링크]], ==표시==, :이모지:
    const visit = (node: Node, inLink: boolean) => {
      const kids = node.children;
      if (!kids) return;
      for (let i = 0; i < kids.length; i++) {
        const c = kids[i];
        if (isEl(c)) {
          if (SKIP_TEXT.has(c.tagName)) continue;
          visit(c, inLink || c.tagName === 'a');
          continue;
        }
        if (c.type !== 'text' || !c.value) continue;
        let parts: Node[] = [c];
        if (!inLink && c.value.includes('[[')) {
          parts = splitText(c.value, WIKI, (m) => {
            const target = m[1].trim();
            const label = (m[2] ?? m[1]).trim();
            return { node: options.wiki ? { type: 'element', tagName: 'a', properties: { dataWiki: target }, children: [{ type: 'text', value: label }] } : { type: 'text', value: label } };
          }) ?? parts;
        }
        const expand = (list: Node[], re: RegExp, make: (m: RegExpExecArray) => { before?: string; node: Node | null }) =>
          list.flatMap((p) => (p.type === 'text' && p.value ? splitText(p.value, re, make) ?? [p] : [p]));
        if (c.value.includes('==')) {
          parts = expand(parts, MARK, (m) => ({ before: m[1], node: { type: 'element', tagName: 'mark', properties: {}, children: [{ type: 'text', value: m[2] }] } }));
        }
        const emoji = options.emoji;
        if (emoji && c.value.includes(':')) {
          parts = expand(parts, EMOJI, (m) => {
            const e = emoji.get(m[1].toLowerCase());
            return { node: e ? { type: 'text', value: e } : null };
          });
        }
        if (parts.length !== 1 || parts[0] !== c) {
          kids.splice(i, 1, ...parts);
          i += parts.length - 1;
        }
      }
    };
    visit(tree, false);
    // 스트리밍 중 열린 마지막 블록 표시(다이어그램·수식을 아직 그리지 않게)
    if (options.open) {
      let last: El | undefined;
      walk(tree, (n) => {
        if (!isEl(n, 'pre')) return;
        const code = n.children.find((c) => isEl(c, 'code')) as El | undefined;
        const isMath = !!code && classes(code).includes('math-display');
        if ((options.open === 'math') === isMath) last = n;
        return 'skip';
      });
      if (last) last.properties.dataStreamOpen = true;
    }
  };
}

export type PipelineOptions = HanaRehypeOptions & {
  breaks?: boolean;
  /** rehype-raw(날 HTML이 있을 때 지연 로드) */
  raw?: Pluggable | null;
};

export function remarkPlugins(o: PipelineOptions = {}): PluggableList {
  return [remarkGfm, remarkMath, remarkMathGuard, [remarkFrontmatter, ['yaml', 'toml']], remarkDefinitionList, remarkTagfilter, remarkCodeMeta, ...(o.breaks ? [remarkBreaks] : [])];
}

/** 각주 id는 정화가 user-content- 를 붙인다(링크는 부품이 이어 준다) */
export const remarkRehypeOptions: Record<string, unknown> = { handlers: defListHastHandlers, clobberPrefix: '' };

/**
 * 레드팀 finding #65: 각주 노드 면제는 `dataFootnoteRef`·`dataFootnoteBackref`·`dataFootnotes`
 * 속성으로 판단하는데, 사용자가 raw HTML 로 `<a id="fn-1" data-footnote-ref>` 를 넣으면
 * 그 속성이 살균을 통과해 실제 각주 노드로 오인된다. 그래서 rehype-raw 보다 먼저 raw 문자열
 * 안의 각주 속성 이름을 inert 한 이름으로 바꿔, 그 속성은 remark-rehype 가 만든 각주에만
 * 남게 한다(바뀐 이름은 살균 허용 목록에 없어 정화 단계에서 사라진다).
 */
function rehypeStripRawFootnoteAttrs() {
  return (tree: Node) => {
    const fix = (node: Node) => {
      if (node.type === 'raw' && typeof node.value === 'string') {
        node.value = node.value.replace(/\bdata-footnote-(?:ref|backref)\b|\bdata-footnotes\b/gi, 'data-x-footnote');
        return;
      }
      for (const c of node.children ?? []) fix(c);
    };
    fix(tree);
  };
}

export function rehypePlugins(o: PipelineOptions = {}): PluggableList {
  return [
    rehypeStripRawFootnoteAttrs,
    ...(o.raw ? [o.raw] : []),
    [rehypeSanitize, sanitizeSchema],
    rehypeSrcSet,
    [rehypeHana, { emoji: o.emoji, wiki: o.wiki, open: o.open }],
  ];
}

/** 글에 날 HTML이 있는지(있으면 rehype-raw를 불러온다) */
export const hasHtml = (s: string) => /<(?:[a-zA-Z][\w-]*[\s/>]|\/[a-zA-Z]|!--)/.test(s);
/** 이모지 단축어가 있을 수 있는지 */
export const hasEmoji = (s: string) => /:[a-z0-9_+-]+:/i.test(s);
