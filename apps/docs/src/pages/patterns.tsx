import * as React from 'react';
import { Icon } from '@dokdo2013/hana-ui-react';
import { Anatomy, ComponentPreview, DataTable, DocPage, Guidelines, H2, H3, InlineCode, P } from '../kit';
import { Live } from '../live';
import { COMPONENTS } from '../components';
import { S, useT, type Localized } from '../i18n';
import { DENSITY, PATTERNS, type PatternDoc } from '../patterns';
import { PATTERN_NATIVE } from '../patterns/_native';
import { SHOWCASE } from '../patterns/_showcase';
import '../patterns/patterns.css';

export { PATTERNS };

/** `code` spans in spec text become inline code. */
function rich(text: string): React.ReactNode {
  return text.split(/(`[^`]+`)/).map((part, i) => (part.startsWith('`') && part.endsWith('`') ? <InlineCode key={i}>{part.slice(1, -1)}</InlineCode> : part));
}

export function PatternPage({ doc }: { doc: PatternDoc }) {
  const t = useT();
  const used = doc.components.map((slug) => COMPONENTS.find((c) => c.slug === slug)).filter((c) => !!c);
  return (
    <DocPage eyebrow={t(S.patterns)} title={t(doc.title)} description={t(doc.description)}>
      <H2>{{ en: 'Example', ko: '예시' }}</H2>
      {doc.examples.map((ex, i) => {
        const native = i === 0 ? PATTERN_NATIVE[doc.slug] : undefined;
        return (
          <React.Fragment key={i}>
            {doc.examples.length > 1 && <H3>{ex.title}</H3>}
            {ex.description && <P>{t(ex.description)}</P>}
            <ComponentPreview code={ex.code} compose={native?.compose} swiftui={native?.swiftui} align={ex.align ?? 'stretch'} />
          </React.Fragment>
        );
      })}

      <H2>{{ en: 'Structure', ko: '구조' }}</H2>
      <Anatomy parts={doc.structure} />

      <H2>{{ en: 'Specs', ko: '스펙' }}</H2>
      <DataTable head={[{ en: 'Item', ko: '항목' }, { en: 'Value', ko: '값' }]} mono={[]} rows={doc.specs.map(([k, v]) => [t(k), rich(t(v))])} />

      {doc.density && (
        <>
          <H2>{{ en: 'Control Size', ko: '컨트롤 크기' }}</H2>
          <P>{t(DENSITY)}</P>
        </>
      )}

      <H2>{S.guidelines}</H2>
      <Guidelines items={doc.guidelines} />

      {used.length > 0 && (
        <>
          <H2>{{ en: 'Components', ko: '컴포넌트' }}</H2>
          <ul className="pt-components">
            {used.map((c) => (
              <li key={c.slug}>
                <a href={`#/components/${c.slug}`}>{c.name}</a>
              </li>
            ))}
          </ul>
        </>
      )}
    </DocPage>
  );
}

/** Three finished screens for the top of the Introduction. Side by side when there is room, stacked when narrow. */
export function PatternShowcase() {
  const t = useT();
  return (
    <div className="pt-showcase-wrap">
      <div className="pt-showcase">
        {SHOWCASE.map((s) => (
          <figure key={s.slug} className="pt-showcase-item">
            <div className="pt-screen" data-pattern={s.slug}>
              <Live code={t(s.code)} />
            </div>
            <figcaption>
              <a href={`#/patterns/${s.slug}`}>
                {t(s.title as Localized)}
                <Icon name="arrow-right" />
              </a>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
