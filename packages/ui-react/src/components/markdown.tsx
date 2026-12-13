/* Hana UI React: Markdown (답 본문), completeMarkdown
 * CommonMark 0.31 + GFM(표·작업 목록·취소선·자동 링크·각주·tagfilter) + 정화한 raw HTML + GitHub 알림 + 수식 + 다이어그램 펜스
 * + Shiki 강조 + 이모지 단축어 + 제목 앵커 + 프론트매터 + [[위키링크]] + 정의 목록 + ==표시==.
 * 무거운 것(rehype-raw·gemoji·KaTeX·mermaid·Graphviz·지도·STL·Shiki·YAML)은 글에 그것이 있을 때만 import()로 불러온다. */
import * as React from 'react';
import ReactMarkdown, { defaultUrlTransform, type Components, type UrlTransform } from 'react-markdown';
import type { Pluggable } from 'unified';
import { cx, mergeRefs } from '../internal';
import { CodeBlock, InlineCode } from './code-block';
import { Icon, type IconName } from './icon';
import { completeMarkdownState, hasEmoji, hasHtml, parseFenceMeta, readFrontmatter, rehypePlugins, remarkPlugins, remarkRehypeOptions, type AlertType } from './_md-core';
import { DiagramFallback, FenceBoundary, MathSource, type MarkdownFenceProps, type MarkdownFenceRenderer } from './_md-diagram';

export type { MarkdownFenceProps, MarkdownFenceRenderer, AlertType as MarkdownAlertType };

type HastNode = { type: string; value?: string; tagName?: string; properties?: Record<string, unknown>; children?: HastNode[] };
const textOf = (n?: HastNode): string => (!n ? '' : n.type === 'text' ? n.value ?? '' : (n.children ?? []).map(textOf).join(''));
const classList = (n?: HastNode): string[] => {
  const c = n?.properties?.className;
  return Array.isArray(c) ? c.map(String) : typeof c === 'string' ? c.split(' ') : [];
};

/**
 * 스트리밍 중 끝나지 않은 마크다운을 닫는다.
 * 열린 코드 펜스·$$ 블록, 짝이 안 맞는 **·~~·==·`·*, 끝나지 않은 링크·그림·위키링크를 정리해 깜빡임과 깨짐을 막는다.
 */
export function completeMarkdown(src: string): string {
  return completeMarkdownState(src).text;
}

/* ── 지연 로드 ── */
type Slot<T> = { value?: T; promise?: Promise<T> };
const rawSlot: Slot<Pluggable> = {};
const emojiSlot: Slot<Map<string, string>> = {};
const loadRaw = () => import('rehype-raw').then((m) => m.default as Pluggable);
const loadEmoji = () => import('gemoji').then((m) => new Map(m.gemoji.flatMap((g) => g.names.map((n) => [n, g.emoji] as const))));

function useLazy<T>(slot: Slot<T>, need: boolean, load: () => Promise<T>): T | null {
  const [, bump] = React.useReducer((x: number) => x + 1, 0);
  React.useEffect(() => {
    if (!need || slot.value !== undefined) return;
    let live = true;
    (slot.promise ??= load()).then(
      (v) => {
        slot.value = v;
        if (live) bump();
      },
      () => {
        slot.promise = undefined;
      },
    );
    return () => {
      live = false;
    };
  }, [need, slot, load]);
  return need ? slot.value ?? null : null;
}

const MathView = React.lazy(() => import('./_md-math').then(async (m) => (await m.ready, m)));
const FrontmatterTable = React.lazy(() => import('./_md-frontmatter'));
const Mermaid = React.lazy(() => import('./_md-mermaid'));
const Graphviz = React.lazy(() => import('./_md-graphviz'));
const GeoMap = React.lazy(() => import('./_md-geo'));
const Stl = React.lazy(() => import('./_md-stl'));

/** 기본으로 그리는 펜스 언어. renderers prop으로 더하거나(plantuml …) null로 끈다 */
export const markdownFenceRenderers: Readonly<Record<string, MarkdownFenceRenderer>> = {
  mermaid: Mermaid,
  dot: Graphviz,
  graphviz: Graphviz,
  gv: Graphviz,
  geojson: GeoMap,
  topojson: GeoMap,
  stl: Stl,
};

/* ── 문맥 ── */
type Ctx = {
  onLinkClick?: (href: string, e: React.MouseEvent<HTMLAnchorElement>) => void;
  linkTarget: 'auto' | '_blank' | '_self';
  onWikiLink?: (target: string, e: React.MouseEvent<HTMLAnchorElement>) => void;
  wikiLinkHref?: (target: string) => string;
  renderers: Record<string, MarkdownFenceRenderer>;
  alertLabels: Record<AlertType, React.ReactNode>;
  root: React.RefObject<HTMLDivElement | null>;
};
const MdContext = React.createContext<Ctx>({ linkTarget: 'auto', renderers: markdownFenceRenderers, alertLabels: {} as Ctx['alertLabels'], root: { current: null } });

/** 문서 안 #id 링크: 해시 라우터를 건드리지 않고 그 자리로 스크롤(각주의 user-content- id도 찾는다) */
function scrollToFragment(root: HTMLElement | null, href: string): boolean {
  if (!root || !href.startsWith('#') || href.startsWith('#/') || href.length < 2) return false;
  let id = href.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    /* 그대로 */
  }
  const esc = (s: string) => (typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(s) : s.replace(/["\\]/g, '\\$&'));
  const el = root.querySelector(`[id="${esc(id)}"], [id="user-content-${esc(id)}"], [name="user-content-${esc(id)}"]`);
  if (!el) return false;
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
  if (el instanceof HTMLElement) {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
  return true;
}

function heading(level: 1 | 2 | 3 | 4 | 5 | 6) {
  const Tag = `h${level}` as 'h1';
  return function MarkdownHeading({ node: _node, children, ref: _ref, id, ...rest }: React.ComponentProps<'h1'> & { node?: unknown }) {
    const { root, onLinkClick } = React.useContext(MdContext);
    return (
      <Tag id={id} {...rest}>
        {children}
        {id ? (
          <a
            className="h-md-anchor"
            href={`#${id}`}
            aria-hidden
            tabIndex={-1}
            onClick={(e) => {
              onLinkClick?.(`#${id}`, e);
              if (!e.defaultPrevented && scrollToFragment(root.current, `#${id}`)) e.preventDefault();
            }}
          >
            #
          </a>
        ) : null}
      </Tag>
    );
  };
}

function Anchor({ href = '', children, node: _node, ...rest }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { node?: unknown; 'data-wiki'?: string }) {
  const { onLinkClick, linkTarget, onWikiLink, wikiLinkHref, root } = React.useContext(MdContext);
  const wiki = rest['data-wiki'];
  if (wiki != null) {
    const to = wikiLinkHref?.(wiki);
    return (
      <a
        className="h-md-wiki"
        href={to ?? '#'}
        data-wiki={wiki}
        onClick={(e) => {
          onWikiLink?.(wiki, e);
          if (to == null) e.preventDefault();
        }}
      >
        {children}
      </a>
    );
  }
  const external = /^(https?:)?\/\//i.test(href) || /^mailto:/i.test(href);
  const target = linkTarget === 'auto' ? (external ? '_blank' : undefined) : linkTarget === '_blank' ? '_blank' : undefined;
  return (
    <a
      href={href}
      target={target}
      rel={target === '_blank' ? 'noreferrer noopener' : undefined}
      onClick={(e) => {
        onLinkClick?.(href, e);
        if (!e.defaultPrevented && scrollToFragment(root.current, href)) e.preventDefault();
      }}
      {...rest}
    >
      {children}
    </a>
  );
}

/** Task list item (- [ ] / - [x]): the checkbox takes the item's own text as its name. */
function TaskItem({ node, children, ...rest }: React.LiHTMLAttributes<HTMLLIElement> & { node?: unknown }) {
  const n = node as HastNode | undefined;
  const own = (n?.children ?? []).filter((c) => c.tagName !== 'ul' && c.tagName !== 'ol');
  const hasBox = (c: HastNode): boolean => (c.tagName === 'input' && c.properties?.type === 'checkbox') || (c.tagName === 'p' && (c.children ?? []).some(hasBox));
  if (!own.some(hasBox)) return <li {...rest}>{children}</li>;
  const label = own.map(textOf).join('').trim();
  const name = (el: React.ReactNode): React.ReactNode =>
    React.isValidElement<{ type?: string; children?: React.ReactNode }>(el)
      ? el.props.type === 'checkbox'
        ? React.cloneElement(el as React.ReactElement<Record<string, unknown>>, { 'aria-label': label })
        : el.type === 'p'
          ? React.cloneElement(el, undefined, React.Children.map(el.props.children, name))
          : el
      : el;
  return <li {...rest}>{React.Children.map(children, name)}</li>;
}

const ALERT_ICON: Record<AlertType, IconName> = { note: 'info', tip: 'lightbulb', important: 'chat-text', warning: 'warning', caution: 'warning-octagon' };
const ALERT_LABEL: Record<AlertType, string> = { note: 'Note', tip: 'Tip', important: 'Important', warning: 'Warning', caution: 'Caution' };

function Blockquote({ node: _node, children, ...rest }: React.BlockquoteHTMLAttributes<HTMLQuoteElement> & { node?: unknown; 'data-alert'?: AlertType }) {
  const { alertLabels } = React.useContext(MdContext);
  const type = rest['data-alert'];
  if (!type || !(type in ALERT_ICON)) return <blockquote {...rest}>{children}</blockquote>;
  return (
    <div className="h-md-alert" data-alert={type}>
      <p className="h-md-alert-title">
        <Icon name={ALERT_ICON[type]} weight="bold" />
        {alertLabels[type] ?? ALERT_LABEL[type]}
      </p>
      {children}
    </div>
  );
}

function Pre({ node }: { node?: unknown }) {
  const { renderers } = React.useContext(MdContext);
  const pre = node as HastNode | undefined;
  const codeEl = pre?.children?.find((c) => c.tagName === 'code');
  const cls = classList(codeEl);
  const lang = (cls.find((c) => c.startsWith('language-'))?.slice(9) ?? '').toLowerCase();
  const code = textOf(codeEl).replace(/\n$/, '');
  const meta = String(codeEl?.properties?.dataMeta ?? '');
  const open = !!pre?.properties?.dataStreamOpen;
  if (lang === 'math' || cls.includes('math-display')) {
    if (open) return <MathSource tex={code} display />;
    return (
      <React.Suspense fallback={<MathSource tex={code} display />}>
        <MathView tex={code} display />
      </React.Suspense>
    );
  }
  const R = open ? undefined : renderers[lang];
  if (R) {
    return (
      <div className="h-md-block" data-language={lang}>
        <FenceBoundary code={code} language={lang}>
          <React.Suspense fallback={<DiagramFallback code={code} language={lang} />}>
            <R code={code} language={lang} meta={meta} />
          </React.Suspense>
        </FenceBoundary>
      </div>
    );
  }
  const m = parseFenceMeta(meta);
  return <CodeBlock className="h-md-code" language={lang} code={code} title={m.title} highlightLines={m.highlight.length ? m.highlight : undefined} lineNumbers={m.lineNumbers} />;
}

function Code({ node: _node, className, children, ...rest }: React.HTMLAttributes<HTMLElement> & { node?: unknown }) {
  if (className?.split(' ').includes('math-inline')) {
    const tex = String(React.Children.toArray(children).join(''));
    return (
      <React.Suspense fallback={<MathSource tex={tex} />}>
        <MathView tex={tex} />
      </React.Suspense>
    );
  }
  return (
    <InlineCode className={className} {...rest}>
      {children}
    </InlineCode>
  );
}

const BASE: Components = {
  pre: Pre,
  code: Code,
  a: Anchor,
  blockquote: Blockquote,
  table({ node: _node, ...rest }) {
    return (
      <div className="h-md-table" tabIndex={0}>
        <table {...rest} />
      </div>
    );
  },
  img({ node: _node, alt, ...rest }) {
    return <img alt={alt ?? ''} loading="lazy" decoding="async" {...rest} />;
  },
  li: TaskItem,
  h1: heading(1),
  h2: heading(2),
  h3: heading(3),
  h4: heading(4),
  h5: heading(5),
  h6: heading(6),
};

export type MarkdownProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> & {
  ref?: React.Ref<HTMLDivElement>;
  /** 마크다운 글 */
  children: string;
  /** 답이 오는 중. 끝나지 않은 마크다운을 닫고 끝에 커서 점을 둔다. 닫히지 않은 다이어그램·수식은 코드로 둔다 */
  streaming?: boolean;
  /** 요소별 바꾸기(react-markdown components). 렌더 밖에서 만든 객체를 넘긴다 */
  components?: Components;
  /** 펜스 언어 → 렌더러. 기본(mermaid, dot, geojson, topojson, stl)에 더하고 덮는다. null이면 그 언어는 코드로 */
  renderers?: Record<string, MarkdownFenceRenderer | null>;
  /** 줄바꿈 하나도 줄을 바꾼다(채팅 글) */
  breaks?: boolean;
  /** 글 맨 앞 YAML·TOML 머리글: 숨기기(기본) 또는 GitHub처럼 표 */
  frontmatter?: 'hidden' | 'table';
  /** [[문서]]를 누를 때. 이것이나 wikiLinkHref가 있어야 링크가 되고, 없으면 글자만 */
  onWikiLink?: (target: string, e: React.MouseEvent<HTMLAnchorElement>) => void;
  /** [[문서]]의 주소 */
  wikiLinkHref?: (target: string) => string;
  /** GitHub 알림 제목(기본 Note·Tip·Important·Warning·Caution) */
  alertLabels?: Partial<Record<AlertType, React.ReactNode>>;
  /** 링크를 누를 때(앱 안 이동은 e.preventDefault()) */
  onLinkClick?: (href: string, e: React.MouseEvent<HTMLAnchorElement>) => void;
  /** auto는 바깥 주소만 새 탭 */
  linkTarget?: 'auto' | '_blank' | '_self';
  /** 주소 거르기. 기본은 안전한 주소만(http·https·mailto·상대 주소) */
  urlTransform?: UrlTransform;
  /** 본문 글 크기 */
  size?: 'md' | 'sm';
};

export function Markdown({
  ref,
  children,
  streaming = false,
  components,
  renderers,
  breaks = false,
  frontmatter = 'hidden',
  onWikiLink,
  wikiLinkHref,
  alertLabels,
  onLinkClick,
  linkTarget = 'auto',
  urlTransform = defaultUrlTransform,
  size = 'md',
  className,
  ...rest
}: MarkdownProps) {
  const src = children ?? '';
  const state = React.useMemo(() => (streaming ? completeMarkdownState(src) : { text: src, open: null }), [src, streaming]);
  const text = state.text;
  const raw = useLazy(rawSlot, hasHtml(text), loadRaw);
  const emoji = useLazy(emojiSlot, hasEmoji(text), loadEmoji);
  const wiki = !!(onWikiLink || wikiLinkHref);
  const remark = React.useMemo(() => remarkPlugins({ breaks }), [breaks]);
  const rehype = React.useMemo(() => rehypePlugins({ raw, emoji, wiki, open: state.open }), [raw, emoji, wiki, state.open]);
  const merged = React.useMemo(() => (components ? { ...BASE, ...components } : BASE), [components]);
  const fm = frontmatter === 'table' ? readFrontmatter(text) : null;
  const root = React.useRef<HTMLDivElement>(null);
  const refs = React.useMemo(() => mergeRefs(ref, root), [ref]);
  const fence = React.useMemo(() => {
    if (!renderers) return markdownFenceRenderers;
    const out: Record<string, MarkdownFenceRenderer> = { ...markdownFenceRenderers };
    for (const [k, v] of Object.entries(renderers)) {
      if (v) out[k.toLowerCase()] = v;
      else delete out[k.toLowerCase()];
    }
    return out;
  }, [renderers]);
  const ctx = React.useMemo<Ctx>(
    () => ({ onLinkClick, linkTarget, onWikiLink, wikiLinkHref, renderers: fence, alertLabels: (alertLabels ?? {}) as Ctx['alertLabels'], root }),
    [onLinkClick, linkTarget, onWikiLink, wikiLinkHref, fence, alertLabels],
  );
  return (
    <MdContext.Provider value={ctx}>
      <div ref={refs} className={cx('h-md', className)} data-size={size} data-streaming={streaming || undefined} {...rest}>
        {fm ? (
          <React.Suspense fallback={null}>
            <FrontmatterTable fm={fm} />
          </React.Suspense>
        ) : null}
        <ReactMarkdown remarkPlugins={remark} rehypePlugins={rehype} remarkRehypeOptions={remarkRehypeOptions} components={merged} urlTransform={urlTransform}>
          {text}
        </ReactMarkdown>
      </div>
    </MdContext.Provider>
  );
}
