/* Hana UI React: CodeBlock, InlineCode */
import * as React from 'react';
import { cx, useControllableState } from '../internal';
import { ChatIconButton, useCopy, ChatIcon } from './_chat';

/* ── 강조: Shiki(지연 로드, 언어도 하나씩 지연 로드). 불러오기 전에는 같은 줄 구조의 평문이라 높이가 바뀌지 않는다 ── */
type Tok = { v: string; c?: string; s?: number };

const NO_HL = new Set(['text', 'txt', 'plain', 'plaintext', 'log', 'output', '']);
/** 이보다 긴 코드는 칠하지 않는다(메인 스레드 보호) */
const MAX_HIGHLIGHT = 100_000;

function useHighlightedLines(code: string, lang: string, enabled: boolean) {
  const [result, setResult] = React.useState<{ code: string; lines: Tok[][] } | null>(null);
  React.useEffect(() => {
    if (!enabled || NO_HL.has(lang) || code.length > MAX_HIGHLIGHT) return;
    let live = true;
    import('./_md-shiki')
      .then((m) => m.tokenize(code, lang))
      .then((lines) => {
        if (live && lines) setResult({ code, lines });
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [code, lang, enabled]);
  return enabled ? result : null;
}

const tokStyle = (t: Tok): React.CSSProperties | undefined => {
  if (!t.c && !t.s) return undefined;
  const st: React.CSSProperties = {};
  if (t.c) st.color = t.c;
  if (t.s) {
    if (t.s & 1) st.fontStyle = 'italic';
    if (t.s & 2) st.fontWeight = 'var(--font-weight-semibold)' as React.CSSProperties['fontWeight'];
    const deco = [t.s & 4 ? 'underline' : '', t.s & 8 ? 'line-through' : ''].filter(Boolean).join(' ');
    if (deco) st.textDecoration = deco;
  }
  return st;
};

const LANG_LABEL: Record<string, string> = {
  js: 'JavaScript', javascript: 'JavaScript', jsx: 'JSX', ts: 'TypeScript', typescript: 'TypeScript', tsx: 'TSX', py: 'Python', python: 'Python', sh: 'Shell', shell: 'Shell', bash: 'Bash', zsh: 'Zsh',
  md: 'Markdown', markdown: 'Markdown', yml: 'YAML', yaml: 'YAML', json: 'JSON', kt: 'Kotlin', kotlin: 'Kotlin', rs: 'Rust', rust: 'Rust', rb: 'Ruby', go: 'Go', swift: 'Swift', java: 'Java', sql: 'SQL', css: 'CSS', html: 'HTML', diff: 'Diff', toml: 'TOML', dockerfile: 'Dockerfile',
};

export type CodeBlockProps = Omit<React.HTMLAttributes<HTMLDivElement>, 'children' | 'title'> & {
  ref?: React.Ref<HTMLDivElement>;
  /** 코드. children 문자열도 받는다 */
  code?: string;
  children?: string;
  /** 언어(ts, py, bash, diff …). 머리줄 라벨과 강조 문법 */
  language?: string;
  /** 언어 대신 보일 머리줄 글(파일 이름 등) */
  title?: React.ReactNode;
  /** 줄번호 */
  lineNumbers?: boolean;
  /** 강조할 줄(1부터) */
  highlightLines?: number[];
  /** 이 줄 수를 넘으면 접는다. 0이면 접지 않음(기본 12) */
  foldAfter?: number;
  /** 접기 열림(제어형) */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 넘치면 안에서 세로 스크롤(px) */
  maxHeight?: number;
  /** 가로 스크롤 대신 줄바꿈 */
  wrap?: boolean;
  /** 머리줄 없이 상자만(미리보기 pre) */
  bare?: boolean;
  /** 문법 강조(Shiki). false면 평문 */
  highlight?: boolean;
  /** 복사 버튼(기본 true) */
  copyable?: boolean;
  /** 머리줄 오른쪽 복사 앞에 둘 동작 */
  actions?: React.ReactNode;
};

export function CodeBlock({
  ref,
  code,
  children,
  language = '',
  title,
  lineNumbers = false,
  highlightLines,
  foldAfter = 12,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  maxHeight,
  wrap = false,
  bare = false,
  highlight = true,
  copyable = true,
  actions,
  className,
  style,
  ...rest
}: CodeBlockProps) {
  const raw = (code ?? children ?? '').replace(/\n$/, '');
  const lang = language.toLowerCase();
  const plainLines = React.useMemo(() => raw.split('\n'), [raw]);
  const hl = useHighlightedLines(raw, lang, highlight);
  // 강조 결과가 지금 코드보다 늦어도(스트리밍) 글이 같은 줄은 칠한 채로 둔다
  const lines = React.useMemo<Tok[][]>(() => {
    const hlLines = hl?.code === raw ? hl.lines : hl ? hl.code.split('\n').map((t, i) => (t === plainLines[i] ? hl.lines[i] : null)) : null;
    return plainLines.map((text, i) => {
      const toks = hlLines?.[i];
      return toks && toks.map((t) => t.v).join('') === text ? toks : [{ v: text }];
    });
  }, [plainLines, hl, raw]);
  const marked = React.useMemo(() => new Set(highlightLines ?? []), [highlightLines]);
  const diff = lang === 'diff' || lang === 'patch';
  const [open, setOpen] = useControllableState({ value: openProp, defaultValue: defaultOpen, onChange: onOpenChange });
  const { copied, copy } = useCopy();
  const foldable = foldAfter > 0 && lines.length > foldAfter + 2;
  const folded = foldable && !open;
  const shown = folded ? lines.slice(0, foldAfter) : lines;
  const showHeader = !bare && (title != null || lang !== '' || copyable || actions != null);
  const label = title ?? (lang ? LANG_LABEL[lang] ?? lang : null);

  const copyBtn = copyable && (
    <ChatIconButton size="xs" className="h-code-copy" label={copied ? 'Copied' : 'Copy'} onClick={() => copy(raw)}>
      {copied ? <ChatIcon name="check" weight="bold" /> : <ChatIcon name="copy" />}
    </ChatIconButton>
  );

  return (
    <div
      ref={ref}
      className={cx('h-code', className)}
      data-bare={bare || undefined}
      data-wrap={wrap || undefined}
      data-folded={folded || undefined}
      data-line-numbers={lineNumbers || undefined}
      data-highlighted={hl ? true : undefined}
      style={style}
      {...rest}
    >
      {showHeader && (
        <div className="h-code-header">
          <span className="h-code-lang">{label}</span>
          <span className="h-code-actions">
            {actions}
            {copyBtn}
          </span>
        </div>
      )}
      {bare && copyable && <span className="h-code-floating">{copyBtn}</span>}
      <pre className="h-code-pre" style={maxHeight ? { maxHeight, overflowY: 'auto' } : undefined} tabIndex={0}>
        <code data-language={lang || undefined}>
          {shown.map((ln, li) => {
            const first = plainLines[li]?.[0];
            const d = !diff ? undefined : first === '+' && !plainLines[li].startsWith('+++') ? 'add' : first === '-' && !plainLines[li].startsWith('---') ? 'del' : plainLines[li].startsWith('@@') ? 'hunk' : undefined;
            return (
              <span className="h-code-line" key={li} data-mark={marked.has(li + 1) || undefined} data-diff={d}>
                {ln.map((tk, ti) =>
                  tk.c || tk.s ? (
                    <span key={ti} style={tokStyle(tk)}>
                      {tk.v}
                    </span>
                  ) : (
                    <React.Fragment key={ti}>{tk.v}</React.Fragment>
                  ),
                )}
                {'\n'}
              </span>
            );
          })}
        </code>
      </pre>
      {foldable && (
        <button type="button" className="h-code-fold" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Show less' : `Show ${lines.length - foldAfter} more lines`}
        </button>
      )}
    </div>
  );
}

/** 문장 속 코드 */
export function InlineCode({ className, ...rest }: React.HTMLAttributes<HTMLElement> & { ref?: React.Ref<HTMLElement> }) {
  return <code className={cx('h-code-inline', className)} {...rest} />;
}
