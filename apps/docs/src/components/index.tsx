import * as React from 'react';
import { CATEGORIES, type ComponentDoc, type NativeModule } from './types';
import { NATIVE_COMPONENT_DOCS } from './native';
import { Anatomy, CodeBlock, ComponentPreview, DocPage, Guidelines, H2, H3, InlineCode, KeyboardTable, P, PlatformCode, PropsTable, slugify } from '../kit';
import { Live } from '../live';
import { CATEGORY_LABEL, en, S, useL, useT } from '../i18n';
import { formatToken, usePlatform } from '../platform';

/* Component docs: components/docs/<slug>.ts (one file per component). */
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

const importName = (d: ComponentDoc) => d.usage.match(/import \{ ([^}]+) \} from '@dokdo2013\/hana-ui-react'/)?.[1] ?? d.name.replace(/\s/g, '');

const ANDROID_ARTIFACT: Record<NativeModule, { artifact: string; pkg: string }> = {
  core: { artifact: 'hana-ui-core', pkg: 'com.dokdo2013.hana.ui.core' },
  chat: { artifact: 'hana-ui-chat', pkg: 'com.dokdo2013.hana.ui.chat' },
  media: { artifact: 'hana-ui-media', pkg: 'com.dokdo2013.hana.ui.media' },
  charts: { artifact: 'hana-ui-charts', pkg: 'com.dokdo2013.hana.ui.charts' },
  icons: { artifact: 'hana-ui-icons', pkg: 'com.dokdo2013.hana.ui.icons' },
  'brand-icons': { artifact: 'hana-ui-brand-icons', pkg: 'com.dokdo2013.hana.ui.icons.brand' },
};

const APPLE_PRODUCT: Record<NativeModule, string> = {
  core: 'HanaUICore',
  chat: 'HanaUIChat',
  media: 'HanaUIMedia',
  charts: 'HanaUICharts',
  icons: 'HanaUIIcons',
  'brand-icons': 'HanaUIBrandIcons',
};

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

const SECTION_IDS = new Set(['installation', 'usage', 'examples', 'anatomy', 'guidelines', 'api-reference', 'accessibility', 'platform-notes', 'keyboard-interactions', 'design-tokens']);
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
  const [platform] = usePlatform();
  const ids = exampleIds(doc);
  const native = NATIVE_COMPONENT_DOCS[doc.slug];
  const composeDoc = native?.compose;
  const swiftDoc = native?.swiftui;

  const mod: NativeModule = composeDoc?.module ?? 'core';
  const androidInfo = ANDROID_ARTIFACT[mod];
  const appleProduct = APPLE_PRODUCT[mod];

  const installCompose = `// build.gradle.kts
dependencies {
    implementation("com.dokdo2013.hana:${androidInfo.artifact}:0.4.0")
}

// Kotlin
import ${androidInfo.pkg}.*`;

  const installSwift = `// Package.swift
.product(name: "${appleProduct}", package: "hana-ui") // or umbrella "HanaUI"

// Swift (iOS 17+ · iPadOS 17+ · macOS 14+)
import ${appleProduct}`;

  const activeProps =
    platform === 'compose' && composeDoc
      ? composeDoc.props
      : platform === 'swiftui' && swiftDoc
        ? swiftDoc.props
        : doc.props;

  const activeSymbol =
    platform === 'compose' && composeDoc
      ? `${composeDoc.symbol} (${androidInfo.pkg})`
      : platform === 'swiftui' && swiftDoc
        ? `${swiftDoc.symbol} (${appleProduct})`
        : importName(doc);

  const activeNotes =
    platform === 'compose'
      ? composeDoc?.notes
      : platform === 'swiftui'
        ? swiftDoc?.notes
        : undefined;

  return (
    <DocPage eyebrow={`${t(S.components)} / ${t(CATEGORY_LABEL[doc.category] ?? doc.category)}`} title={doc.name} description={t(doc.description)}>
      <div className="docs-meta">
        {doc.primitive && (
          <a href={`https://base-ui.com/react/components/${doc.primitive.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()}`} target="_blank" rel="noreferrer">
            Base UI {doc.primitive}
          </a>
        )}
        {composeDoc && <span className="docs-platform-badge">Compose: {composeDoc.symbol}</span>}
        {swiftDoc && <span className="docs-platform-badge">SwiftUI: {swiftDoc.symbol}</span>}
      </div>

      <ComponentPreview
        code={doc.preview}
        compose={composeDoc?.preview}
        swiftui={swiftDoc?.preview}
        align={doc.previewAlign}
      />

      <H2>{S.installation}</H2>
      <PlatformCode
        webLang="bash"
        composeLang="kotlin"
        swiftuiLang="swift"
        web="pnpm add @dokdo2013/hana-ui @dokdo2013/hana-ui-react"
        compose={installCompose}
        swiftui={installSwift}
      />

      <H2>{S.usage}</H2>
      {composeDoc && swiftDoc ? (
        <PlatformCode web={doc.usage} compose={composeDoc.usage} swiftui={swiftDoc.usage} />
      ) : (
        <CodeBlock code={doc.usage} />
      )}

      {doc.examples.length > 0 && (
        <>
          <H2>{S.examples}</H2>
          {doc.examples.map((ex, i) => {
            const titleKey = en(ex.title);
            const cEx = composeDoc?.examples?.[titleKey] ?? composeDoc?.examples?.[String(i)];
            const sEx = swiftDoc?.examples?.[titleKey] ?? swiftDoc?.examples?.[String(i)];
            return (
              <section key={ids[i]} className="docs-example">
                <H3 id={ids[i]}>{ex.title}</H3>
                {ex.description && <P>{t(ex.description)}</P>}
                <ComponentPreview code={ex.code} compose={cEx} swiftui={sEx} align={ex.align} />
              </section>
            );
          })}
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
        <InlineCode>{activeSymbol}</InlineCode>
      </P>
      <PropsTable rows={activeProps} headLabel={platform === 'web' ? S.prop : S.parameter} />

      {activeNotes && activeNotes.length > 0 && (
        <>
          <H2>{S.platformNotes}</H2>
          <ul className="docs-list">
            {activeNotes.map((n, i) => (
              <li key={i}>{t(n)}</li>
            ))}
          </ul>
        </>
      )}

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
                {formatToken(tk, platform)}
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
        `${COMPONENTS.length} components available across Web (React), Android (Jetpack Compose), and Apple (iOS & macOS SwiftUI). Every component uses semantic tokens only, so Light/Dark themes and custom accents apply uniformly.`,
        `Web(React), Android(Jetpack Compose), Apple(iOS·macOS SwiftUI) 세 플랫폼을 모두 지원하는 컴포넌트 ${COMPONENTS.length}개입니다. 모든 컴포넌트는 시맨틱 토큰만 쓰므로 라이트·다크 테마와 커스텀 액센트가 동일하게 적용됩니다.`,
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
