import * as React from 'react';
import { CATEGORIES, type ComponentDoc } from './types';
import { Anatomy, CodeBlock, ComponentPreview, DocPage, Guidelines, H2, H3, InlineCode, KeyboardTable, P, PropsTable, slugify } from '../kit';
import { Live } from '../live';
import { CATEGORY_LABEL, en, S, useL, useT } from '../i18n';

/* 부품 문서는 components/docs/<slug>.ts 한 파일에 하나. 새 부품은 파일만 더하면 목록에 들어간다. */
const modules = import.meta.glob<{ default: ComponentDoc }>('./docs/*.ts', { eager: true });
export const COMPONENTS: ComponentDoc[] = Object.values(modules)
  .map((m) => m.default)
  .sort(
    (a, b) =>
      CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) ||
      (a.order ?? 1e9) - (b.order ?? 1e9) ||
      a.name.localeCompare(b.name),
  );
export { CATEGORIES };

const importName = (d: ComponentDoc) => d.usage.match(/import \{ ([^}]+) \} from '@hana\/ui-react'/)?.[1] ?? d.name.replace(/\s/g, '');

/**
 * Shortcuts a page's own examples use. The site's ⌘K search steps aside on these pages so only the example reacts.
 * doc.reservesShortcuts wins; otherwise pages whose examples call useCommandPalette() reserve Mod+K.
 */
export function reservedShortcuts(doc: ComponentDoc | undefined): string[] {
  if (!doc) return [];
  if (doc.reservesShortcuts) return doc.reservesShortcuts;
  const codes = [doc.preview, ...doc.examples.map((e) => e.code), ...(doc.guidelines ?? []).map((g) => g.code ?? '')].map((c) => (typeof c === 'string' ? c : `${c.en}\n${c.ko ?? ''}`));
  return codes.some((c) => /useCommandPalette\(\s*\)/.test(c)) ? ['Mod+K'] : [];
}

const SECTION_IDS = new Set(['installation', 'usage', 'examples', 'anatomy', 'guidelines', 'api-reference', 'accessibility', 'keyboard-interactions', 'design-tokens']);
function exampleIds(doc: ComponentDoc) {
  const seen = new Set<string>();
  return doc.examples.map((ex, i) => {
    let id = slugify(en(ex.title)) || `example-${i + 1}`;
    if (SECTION_IDS.has(id) || seen.has(id)) id = `example-${id}`;
    while (seen.has(id)) id = `${id}-${i + 1}`;
    seen.add(id);
    return id;
  });
}

export function ComponentPage({ doc }: { doc: ComponentDoc }) {
  const t = useT();
  const ids = exampleIds(doc);
  return (
    <DocPage eyebrow={`${t(S.components)} / ${t(CATEGORY_LABEL[doc.category] ?? doc.category)}`} title={doc.name} description={t(doc.description)}>
      {doc.primitive && (
        <div className="docs-meta">
          <a href={`https://base-ui.com/react/components/${doc.primitive.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()}`} target="_blank" rel="noreferrer">
            Base UI {doc.primitive}
          </a>
        </div>
      )}
      <ComponentPreview code={doc.preview} align={doc.previewAlign} />

      <H2>{S.installation}</H2>
      <CodeBlock language="bash" code={`pnpm add @dokdo2013/hana-ui @dokdo2013/hana-ui-react`} />

      <H2>{S.usage}</H2>
      <CodeBlock code={doc.usage} />

      {doc.examples.length > 0 && (
        <>
          <H2>{S.examples}</H2>
          {doc.examples.map((ex, i) => (
            <section key={ids[i]} className="docs-example">
              <H3 id={ids[i]}>{ex.title}</H3>
              {ex.description && <P>{t(ex.description)}</P>}
              <ComponentPreview code={ex.code} align={ex.align} />
            </section>
          ))}
        </>
      )}

      {doc.anatomy && (
        <>
          <H2>{S.anatomy}</H2>
          <Anatomy parts={doc.anatomy} />
        </>
      )}

      {doc.guidelines && (
        <>
          <H2>{S.guidelines}</H2>
          <Guidelines items={doc.guidelines} />
        </>
      )}

      <H2>{S.apiReference}</H2>
      <P>
        <InlineCode>{importName(doc)}</InlineCode>
      </P>
      <PropsTable rows={doc.props} />

      {(doc.keyboard || doc.accessibility) && (
        <>
          <H2>{S.accessibility}</H2>
          {doc.accessibility && (
            <ul className="docs-list">
              {doc.accessibility.map((a, i) => (
                <li key={i}>{t(a)}</li>
              ))}
            </ul>
          )}
          {doc.keyboard && (
            <>
              <H3>{S.keyboard}</H3>
              <KeyboardTable rows={doc.keyboard} />
            </>
          )}
        </>
      )}

      {doc.tokens && (
        <>
          <H2>{S.designTokens}</H2>
          <div className="docs-token-chips">
            {doc.tokens.map((tk) => (
              <code key={tk} className="docs-inline-code">
                {tk}
              </code>
            ))}
          </div>
        </>
      )}
    </DocPage>
  );
}

export function ComponentsIndex() {
  const t = useT();
  const L = useL();
  return (
    <DocPage
      title={t(S.components)}
      description={L(
        `${COMPONENTS.length} components built on Base UI. Every component uses semantic tokens only, so the Light and Dark themes and any values you change in Themes apply everywhere.`,
        `Base UI 위에 만든 컴포넌트 ${COMPONENTS.length}개입니다. 모든 컴포넌트는 시맨틱 토큰만 쓰므로 라이트·다크 테마와 Themes에서 바꾼 값이 그대로 적용됩니다.`,
      )}
    >
      {CATEGORIES.map((cat) => (
        <section key={cat}>
          <H2 id={slugify(cat)}>{CATEGORY_LABEL[cat] ?? cat}</H2>
          <div className="docs-card-grid">
            {COMPONENTS.filter((c) => c.category === cat).map((c) => (
              <a key={c.slug} href={`#/components/${c.slug}`} className="docs-component-card">
                <div className="docs-component-card-stage" onClickCapture={(e) => e.preventDefault()} inert>
                  <Live code={t(c.preview)} quiet />
                </div>
                <div className="docs-component-card-name">{c.name}</div>
              </a>
            ))}
          </div>
        </section>
      ))}
    </DocPage>
  );
}
