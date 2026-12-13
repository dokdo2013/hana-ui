import * as React from 'react';
import { CodeBlock, DataTable, DocPage, H2, H3, InlineCode, P } from '../kit';
import { S, useLang, useT, type Localized } from '../i18n';

// 가이드 원본은 packages/ui/guidelines/*.md(한국어)다. 영어 번역은 apps/docs/content/en/guidelines/*.md에 둔다(I18N.md).
// 문서 사이트는 고른 언어로 그리고(영어 번역이 없으면 원본), 빌드 때 llms.txt(영어)와 llms.ko.txt로도 합친다.
const SOURCES = import.meta.glob('../../../../packages/ui/guidelines/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const SOURCES_EN = import.meta.glob('../../content/en/guidelines/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const REPO = 'https://github.com/dokdo2013/hana-ui/blob/main/packages/ui/guidelines/';
const REPO_EN = 'https://github.com/dokdo2013/hana-ui/blob/main/apps/docs/content/en/guidelines/';

/** 가이드 묶음 순서. 목록에 없는 md(다른 작업자가 더한 tag.md, tabs.md 등)는 뒤에 이름순으로 붙는다. */
const ORDER = ['adoption', 'lint-rules', 'multi-platform', 'AGENTS'];

type Parsed = { title: string; description: string; body: string };
export type Guide = { file: string; slug: string; ko: Parsed; en?: Parsed };

const fileOf = (path: string) => path.split('/').pop()!.replace(/\.md$/, '');
export const guideSlug = (file: string) => file.toLowerCase();

function parse(file: string, raw: string): Parsed {
  const lines = raw.replace(/\r\n/g, '\n').replace(/<!--[\s\S]*?-->\n?/g, '').split('\n');
  let i = 0;
  while (i < lines.length && !lines[i].trim()) i++;
  const title = /^#\s+/.test(lines[i] ?? '') ? lines[i++].replace(/^#\s+/, '').trim() : file;
  while (i < lines.length && !lines[i].trim()) i++;
  const desc: string[] = [];
  while (i < lines.length && lines[i].trim() && !/^(#|```|\||- |\d+\. )/.test(lines[i])) desc.push(lines[i++].trim());
  return { title, description: desc.join(' '), body: lines.slice(i).join('\n') };
}

const EN = new Map(Object.entries(SOURCES_EN).map(([path, raw]) => [fileOf(path), raw]));

export const GUIDES: Guide[] = Object.entries(SOURCES)
  .map(([path, raw]) => {
    const file = fileOf(path);
    const enRaw = EN.get(file);
    return { file, slug: guideSlug(file), ko: parse(file, raw), en: enRaw ? parse(file, enRaw) : undefined };
  })
  .sort((a, b) => {
    const ia = ORDER.indexOf(a.file);
    const ib = ORDER.indexOf(b.file);
    if (ia >= 0 || ib >= 0) return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    return a.file.localeCompare(b.file);
  });

export const guideTitle = (g: Guide): Localized => ({ en: g.en?.title ?? g.ko.title, ko: g.ko.title });

const known = new Set(GUIDES.map((g) => g.file));

/** md 안의 링크를 문서 사이트 경로로 바꾼다. 아직 없는 가이드와 저장소 파일은 GitHub로 간다. */
function resolveHref(href: string, page: string) {
  if (/^(https?:|mailto:)/.test(href)) return href;
  if (href.startsWith('#')) return `#/guides/${page}#${href.slice(1)}`;
  const [path, anchor] = href.split('#');
  const m = path.match(/^(?:\.\/)?([\w-]+)\.md$/);
  if (m && known.has(m[1])) return `#/guides/${guideSlug(m[1])}${anchor ? `#${anchor}` : ''}`;
  const url = new URL(path, REPO).href;
  return anchor ? `${url}#${anchor}` : url;
}

/** 줄 안의 `code`, **굵게**, [링크](href) */
function inline(text: string, page: string, key = 'i'): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let n = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${key}-${n++}`;
    if (m[1] !== undefined) out.push(<InlineCode key={k}>{m[1]}</InlineCode>);
    else if (m[2] !== undefined) out.push(<b key={k}>{inline(m[2], page, k)}</b>);
    else {
      const href = resolveHref(m[4], page);
      const external = /^https?:/.test(href);
      out.push(
        <a key={k} href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
          {inline(m[3], page, k)}
        </a>,
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const plain = (s: string) => s.replace(/`([^`]+)`/g, '$1').replace(/\*\*([^*]+)\*\*/g, '$1');
const cells = (row: string) =>
  row
    .trim()
    .replace(/^\||\|$/g, '')
    .split('|')
    .map((c) => c.trim());

/** 가이드에 쓰는 만큼만 그리는 작은 마크다운 렌더러(제목, 문단, 목록, 코드, 표) */
export function Markdown({ source, page }: { source: string; page: string }) {
  const lines = source.split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let k = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    const fence = line.match(/^```(\w*)/);
    if (fence) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) code.push(lines[i++]);
      i++;
      blocks.push(<CodeBlock key={k++} language={fence[1] || 'text'} code={code.join('\n')} />);
      continue;
    }
    const h = line.match(/^(#{2,4})\s+(.*)$/);
    if (h) {
      const text = plain(h[2]);
      blocks.push(h[1].length === 2 ? <H2 key={k++}>{text}</H2> : <H3 key={k++}>{text}</H3>);
      i++;
      continue;
    }
    if (line.startsWith('|')) {
      const rows: string[] = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
      const head = cells(rows[0]).map(plain);
      const body = rows.slice(2).map((r, ri) => cells(r).map((c, ci) => <React.Fragment key={`${ri}-${ci}`}>{inline(c, page, `t${ri}-${ci}`)}</React.Fragment>));
      blocks.push(<DataTable key={k++} head={head} rows={body} mono={[]} />);
      continue;
    }
    const list = line.match(/^(\s*)(- |\d+\. )/);
    if (list) {
      const ordered = /\d/.test(list[2]);
      const items: string[] = [];
      while (i < lines.length && /^(- |\d+\. )/.test(lines[i])) {
        let item = lines[i++].replace(/^(- |\d+\. )/, '');
        while (i < lines.length && /^ {2,}\S/.test(lines[i])) item += ' ' + lines[i++].trim();
        items.push(item);
      }
      const children = items.map((it, ii) => <li key={ii}>{inline(it, page, `l${k}-${ii}`)}</li>);
      blocks.push(ordered ? <ol key={k++} className="docs-list">{children}</ol> : <ul key={k++} className="docs-list">{children}</ul>);
      continue;
    }
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#|```|\||- |\d+\. )/.test(lines[i])) para.push(lines[i++].trim());
    blocks.push(<P key={k++}>{inline(para.join(' '), page, `p${k}`)}</P>);
  }
  return <>{blocks}</>;
}

export function GuidePage({ guide }: { guide: Guide }) {
  const lang = useLang();
  const t = useT();
  const doc = (lang === 'en' && guide.en) || guide.ko;
  const translated = lang === 'en' && !!guide.en;
  return (
    <DocPage eyebrow={t(S.guides)} title={doc.title} description={doc.description ? <>{inline(doc.description, guide.slug, 'd')}</> : undefined}>
      <div lang={lang === 'en' && !guide.en ? 'ko' : undefined}>
        <Markdown source={doc.body} page={guide.slug} />
      </div>
      {lang === 'ko' ? (
        <P>
          원본: <a href={`${REPO}${guide.file}.md`} target="_blank" rel="noreferrer">packages/ui/guidelines/{guide.file}.md</a>. 모든 가이드를 합친 문서는{' '}
          <a href="./llms.ko.txt" target="_blank" rel="noreferrer">llms.ko.txt</a>(영어는 <a href="./llms.txt" target="_blank" rel="noreferrer">llms.txt</a>)에 있습니다.
        </P>
      ) : (
        <P>
          {translated ? (
            <>
              Source: <a href={`${REPO_EN}${guide.file}.md`} target="_blank" rel="noreferrer">apps/docs/content/en/guidelines/{guide.file}.md</a>, translated from{' '}
              <a href={`${REPO}${guide.file}.md`} target="_blank" rel="noreferrer">packages/ui/guidelines/{guide.file}.md</a>.
            </>
          ) : (
            <>
              Source: <a href={`${REPO}${guide.file}.md`} target="_blank" rel="noreferrer">packages/ui/guidelines/{guide.file}.md</a> (Korean, not yet translated).
            </>
          )}{' '}
          All guides in one file: <a href="./llms.txt" target="_blank" rel="noreferrer">llms.txt</a>.
        </P>
      )}
    </DocPage>
  );
}
