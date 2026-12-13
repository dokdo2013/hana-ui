import * as React from 'react';
import { Icon, IconButton, copyText } from '@dokdo2013/hana-ui-react';
import { Live } from './live';
import { en, S, useT, type Localized } from './i18n';
import type { PropRow } from './components/types';

export type { PropRow };

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9가-힣\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');

/** Current hash route without the in-page anchor: '/components/button'. */
export const currentPath = () => location.hash.replace(/^#/, '').split('#')[0] || '/docs/introduction';

/**
 * Scroll to an in-page section and keep the anchor in the URL.
 * The site uses a hash router (#/path), so section links look like #/path#id and the browser cannot scroll to them by itself.
 */
export function scrollToAnchor(id: string, smooth = true) {
  const el = document.getElementById(id);
  if (!el) return false;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: smooth && !reduce ? 'smooth' : 'auto', block: 'start' });
  const url = `#${currentPath()}#${id}`;
  if (location.hash !== url) history.replaceState(history.state, '', url + '');
  return true;
}

/* ── Page shell ── */
export function DocPage({ eyebrow, title, description, children }: { eyebrow?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; children: React.ReactNode }) {
  return (
    <article className="docs-article">
      {eyebrow && <div className="docs-eyebrow">{eyebrow}</div>}
      <h1 className="docs-h1">{title}</h1>
      {description && <p className="docs-description">{description}</p>}
      <div className="docs-body">{children}</div>
    </article>
  );
}

/** Section heading. The id comes from the English text so links work in every language. */
export function H2({ children, id }: { children: Localized; id?: string }) {
  const t = useT();
  const anchor = id ?? slugify(en(children));
  const text = t(children);
  return (
    <h2 className="docs-h2" id={anchor} data-toc={text}>
      <a
        href={`#${currentPath()}#${anchor}`}
        onClick={(e) => {
          e.preventDefault();
          scrollToAnchor(anchor);
        }}
      >
        {text}
      </a>
    </h2>
  );
}
export function H3({ children, id }: { children: Localized; id?: string }) {
  const t = useT();
  const anchor = id ?? slugify(en(children));
  const text = t(children);
  return (
    <h3 className="docs-h3" id={anchor} data-toc={text} data-toc-level="3">
      {text}
    </h3>
  );
}
export function P({ children }: { children: React.ReactNode }) {
  return <p className="docs-p">{children}</p>;
}
export function InlineCode({ children }: { children: React.ReactNode }) {
  return <code className="docs-inline-code">{children}</code>;
}
export function Callout({ children, tone = 'info' }: { children: React.ReactNode; tone?: 'info' | 'warning' }) {
  return (
    <div className="docs-callout" data-tone={tone}>
      {children}
    </div>
  );
}

/* ── Code ── */
const KW = /\b(import|from|export|default|function|return|const|let|var|if|else|for|of|in|new|typeof|true|false|null|undefined|await|async|type|interface)\b/;
function highlight(code: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`)|(<\/?[A-Za-z][\w.]*)|(\b[a-zA-Z_][\w-]*(?==))|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)|(--[a-z0-9-]+)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const [t] = m;
    const cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 't' : m[4] ? 'a' : m[5] ? 'n' : m[7] ? 'v' : KW.test(t) && m[6] ? 'k' : /^[A-Z]/.test(t) ? 'cmp' : '';
    out.push(cls ? (
      <span key={i++} className={`tok-${cls}`}>
        {t}
      </span>
    ) : (
      t
    ));
    last = m.index + t.length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export function CodeBlock({ code, language = 'tsx', title }: { code: Localized; language?: string; title?: string }) {
  const t = useT();
  const [ok, setOk] = React.useState(false);
  const text = t(code).trim();
  return (
    <div className="docs-code">
      {title && (
        <div className="docs-code-title">
          <span>{title}</span>
          <span className="docs-code-lang">{language}</span>
        </div>
      )}
      <pre tabIndex={0}>
        <code>{language === 'bash' || language === 'css' || language === 'text' ? text : highlight(text)}</code>
      </pre>
      <IconButton
        className="docs-code-copy"
        label={t(ok ? S.copied : S.copyCode)}
        size="sm"
        onClick={async () => {
          if (!(await copyText(text))) return;
          setOk(true);
          setTimeout(() => setOk(false), 1200);
        }}
      >
        <Icon name={ok ? 'check' : 'copy'} />
      </IconButton>
    </div>
  );
}

/* ── Preview / Code tabs ── */
export function ComponentPreview({ code, align = 'center', minHeight }: { code: Localized; align?: 'center' | 'start' | 'stretch'; minHeight?: number }) {
  const t = useT();
  const [tab, setTab] = React.useState<'preview' | 'code'>('preview');
  return (
    <div className="docs-preview">
      <div className="docs-preview-tabs" role="tablist">
        {(['preview', 'code'] as const).map((k) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
            {t(k === 'preview' ? S.preview : S.code)}
          </button>
        ))}
      </div>
      {tab === 'preview' ? (
        <div className="docs-preview-stage" data-align={align} style={{ minHeight }}>
          <Live code={t(code)} />
        </div>
      ) : (
        <CodeBlock code={code} />
      )}
    </div>
  );
}

/* ── Tables ── */
export function DataTable({ head, rows, mono = [0] }: { head: Localized[]; rows: React.ReactNode[][]; mono?: number[] }) {
  const t = useT();
  return (
    <div className="docs-table-wrap">
      <table className="docs-table">
        <thead>
          <tr>
            {head.map((h, i) => (
              <th key={i}>{t(h)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} data-mono={mono.includes(j) || undefined}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PropsTable({ rows }: { rows: PropRow[] }) {
  const t = useT();
  return (
    <DataTable
      head={[S.prop, S.type, S.default, S.description]}
      mono={[0, 1, 2]}
      rows={rows.map(([n, ty, d, desc]) => [<span className="docs-prop-name">{n}</span>, <span className="docs-prop-type">{ty}</span>, d || '-', t(desc)])}
    />
  );
}

export function KeyboardTable({ rows }: { rows: [string, Localized][] }) {
  const t = useT();
  return (
    <DataTable
      head={[S.key, S.description]}
      mono={[]}
      rows={rows.map(([k, d]) => [
        <span className="docs-keys">
          {k.split(' + ').map((x, i) => (
            <React.Fragment key={i}>
              {i > 0 && ' + '}
              <kbd className="docs-kbd">{x}</kbd>
            </React.Fragment>
          ))}
        </span>,
        t(d),
      ])}
    />
  );
}

export function Anatomy({ parts }: { parts: [string, Localized][] }) {
  const t = useT();
  return (
    <ol className="docs-anatomy">
      {parts.map(([n, d], i) => (
        <li key={n}>
          <span className="docs-anatomy-num">{i + 1}</span>
          <div>
            <div className="docs-anatomy-name">{n}</div>
            <div className="docs-anatomy-desc">{t(d)}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Guidelines({ items }: { items: { kind: 'do' | 'dont'; text: Localized; code?: Localized }[] }) {
  const t = useT();
  const cols = (['do', 'dont'] as const).map((kind) => ({ kind, list: items.filter((it) => it.kind === kind) })).filter((c) => c.list.length);
  return (
    <div className="docs-guidelines" data-cols={cols.length}>
      {cols.map(({ kind, list }) => (
        <section key={kind} className="docs-guideline-col" data-kind={kind}>
          <h3 className="docs-guideline-label">
            <Icon name={kind === 'do' ? 'check-circle' : 'x-circle'} weight="fill" />
            {t(kind === 'do' ? S.do : S.dont)}
          </h3>
          <ul className="docs-guideline-list">
            {list.map((it, i) => (
              <li key={i} className="docs-guideline">
                {it.code && (
                  <div className="docs-guideline-stage">
                    <Live code={t(it.code)} />
                  </div>
                )}
                <p className="docs-guideline-text">{t(it.text)}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
