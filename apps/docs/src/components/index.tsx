import * as React from 'react';
import { CATEGORIES, type ComponentDoc, type NativeModule } from './types';
import { NATIVE_COMPONENT_DOCS } from './native';
import { NATIVE_ONLY_COMPONENTS } from './native/mobile-macos';
import { Anatomy, Callout, ComponentPreview, DocPage, Guidelines, H2, H3, InlineCode, KeyboardTable, P, PlatformCode, PropsTable, slugify } from '../kit';
import { Live } from '../live';
import { CATEGORY_LABEL, en, S, useL, useT, type Localized } from '../i18n';
import { formatToken, usePlatform, type Platform } from '../platform';
import platformMatrix from '../../../../packages/ui/specs/platform-matrix.json';
import nativeComponentsSpec from '../../../../packages/ui/specs/native-components.json';

type TierId = 'core' | 'mobile' | 'web-desktop' | 'macos';
type SupportLevel = 'native' | 'adapted' | 'not-applicable';
type MatrixEntry = {
  tier: TierId;
  platforms: Record<'web' | 'compose' | 'ios' | 'macos', SupportLevel>;
  equivalents?: string[];
  notes?: string;
};

const TIER_LABEL: Record<TierId, Localized> = {
  core: S.tierCore,
  mobile: S.tierMobile,
  'web-desktop': S.tierWebDesktop,
  macos: S.tierMacos,
};

const SUPPORT_LABEL: Record<SupportLevel, Localized> = {
  native: S.supportNative,
  adapted: S.supportAdapted,
  'not-applicable': S.supportNA,
};

const MATRIX_PLATFORM_LABELS: { key: 'web' | 'compose' | 'ios' | 'macos'; label: string }[] = [
  { key: 'web', label: 'Web' },
  { key: 'compose', label: 'Compose' },
  { key: 'ios', label: 'iOS' },
  { key: 'macos', label: 'macOS' },
];

/* Component docs: components/docs/<slug>.ts (one file per component) + Wave 3 native-only components. */
const modules = import.meta.glob<{ default: ComponentDoc }>('./docs/*.ts', { eager: true });
export const COMPONENTS: ComponentDoc[] = [
  ...Object.values(modules).map((m) => m.default),
  ...NATIVE_ONLY_COMPONENTS,
].sort(
  (a, b) =>
    CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category) ||
    (a.order ?? 1e9) - (b.order ?? 1e9) ||
    a.name.localeCompare(b.name),
);
export { CATEGORIES };

const importName = (d: ComponentDoc) => (d.usage ?? '').match(/import \{ ([^}]+) \} from '@dokdo2013\/hana-ui-react'/)?.[1] ?? d.name.replace(/\s/g, '');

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
  const codes = [doc.preview ?? '', ...doc.examples.map((e) => e.code ?? ''), ...(doc.guidelines ?? []).map((g) => g.code ?? '')].map((c) => (typeof c === 'string' ? c : `${c.en}\n${c.ko ?? ''}`));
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

  const mod: NativeModule = composeDoc?.module ?? swiftDoc?.module ?? 'core';
  const androidInfo = ANDROID_ARTIFACT[mod];
  const appleProduct = APPLE_PRODUCT[mod];

  const matrixEntry = (platformMatrix.components as Record<string, MatrixEntry>)[doc.slug];
  const nativeSpecEntry = nativeComponentsSpec.components.find((c) => c.slug === doc.slug);
  const tier: TierId =
    matrixEntry?.tier ??
    (doc.category === 'macOS Native' ? 'macos' : doc.category === 'Mobile Native' ? 'mobile' : 'core');
  const platformSupport: Record<'web' | 'compose' | 'ios' | 'macos', SupportLevel> = matrixEntry
    ? matrixEntry.platforms
    : {
        web: doc.nativeOnly ? 'not-applicable' : 'native',
        compose: (nativeSpecEntry?.platforms as Record<string, SupportLevel> | undefined)?.compose ?? (composeDoc ? 'native' : 'not-applicable'),
        ios: (nativeSpecEntry?.platforms as Record<string, SupportLevel> | undefined)?.ios ?? (swiftDoc ? 'native' : 'not-applicable'),
        macos: (nativeSpecEntry?.platforms as Record<string, SupportLevel> | undefined)?.macos ?? (swiftDoc ? 'native' : 'not-applicable'),
      };
  const equivalents = matrixEntry?.equivalents ?? [];
  const matrixNote = matrixEntry?.notes ?? nativeSpecEntry?.notes;

  const availablePlatforms: Platform[] = [
    ...(!doc.nativeOnly ? (['web'] as const) : []),
    ...(composeDoc ? (['compose'] as const) : []),
    ...(swiftDoc ? (['swiftui'] as const) : []),
  ];
  const effectivePlatform: Platform = availablePlatforms.includes(platform) ? platform : (availablePlatforms[0] ?? 'web');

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
    effectivePlatform === 'compose' && composeDoc
      ? composeDoc.props
      : effectivePlatform === 'swiftui' && swiftDoc
        ? swiftDoc.props
        : (doc.props ?? []);

  const activeSymbol =
    effectivePlatform === 'compose' && composeDoc
      ? `${composeDoc.symbol} (${androidInfo.pkg})`
      : effectivePlatform === 'swiftui' && swiftDoc
        ? `${swiftDoc.symbol} (${appleProduct})`
        : importName(doc);

  const activeNotes =
    effectivePlatform === 'compose'
      ? composeDoc?.notes
      : effectivePlatform === 'swiftui'
        ? swiftDoc?.notes
        : undefined;

  return (
    <DocPage eyebrow={`${t(S.components)} / ${t(CATEGORY_LABEL[doc.category] ?? doc.category)}`} title={doc.name} description={t(doc.description)}>
      <div className="docs-meta">
        <span className="docs-tier-badge" data-tier={tier}>
          {t(TIER_LABEL[tier])}
        </span>
        {MATRIX_PLATFORM_LABELS.map(({ key, label }) => {
          const level = platformSupport[key];
          return (
            <span key={key} className="docs-support-pill" data-support={level}>
              <span>{label}</span>
              <b>{t(SUPPORT_LABEL[level])}</b>
            </span>
          );
        })}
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

      {equivalents.length > 0 && (
        <Callout tone="info">
          <div className="docs-equivalents">
            <div className="docs-equivalents-title">{t(S.platformEquivalents)}</div>
            <div className="docs-equivalents-links">
              {equivalents.map((slug) => {
                const target = COMPONENTS.find((c) => c.slug === slug);
                return (
                  <a key={slug} href={`#/components/${slug}`} className="docs-equivalent-link">
                    {target?.name ?? slug}
                  </a>
                );
              })}
            </div>
            {matrixNote && <p className="docs-equivalents-note">{matrixNote}</p>}
          </div>
        </Callout>
      )}

      <H2>{S.installation}</H2>
      <PlatformCode
        webLang="bash"
        composeLang="kotlin"
        swiftuiLang="swift"
        web={doc.nativeOnly ? undefined : 'pnpm add @dokdo2013/hana-ui @dokdo2013/hana-ui-react'}
        compose={composeDoc ? installCompose : undefined}
        swiftui={swiftDoc ? installSwift : undefined}
      />

      <H2>{S.usage}</H2>
      <PlatformCode
        web={doc.nativeOnly ? undefined : doc.usage}
        compose={composeDoc?.usage}
        swiftui={swiftDoc?.usage}
      />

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
      <PropsTable rows={activeProps} headLabel={effectivePlatform === 'web' ? S.prop : S.parameter} />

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
                {formatToken(tk, effectivePlatform)}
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
  const nativeCount = NATIVE_ONLY_COMPONENTS.length;
  const sharedCount = COMPONENTS.length - nativeCount;
  return (
    <DocPage
      title={t(S.components)}
      description={L(
        `${COMPONENTS.length} components in total (${sharedCount} shared or adapted across Web (React), Android (Jetpack Compose), and Apple (iOS & macOS SwiftUI), plus ${nativeCount} native-only Mobile & macOS components). Every component uses semantic tokens only, so Light/Dark themes and custom accents apply uniformly.`,
        `총 ${COMPONENTS.length}개 컴포넌트(Web(React)·Android(Jetpack Compose)·Apple(iOS·macOS SwiftUI) 공통·적응형 ${sharedCount}개 + Mobile·macOS 네이티브 전용 ${nativeCount}개)입니다. 모든 컴포넌트는 시맨틱 토큰만 쓰므로 라이트·다크 테마와 커스텀 액센트가 동일하게 적용됩니다.`,
      )}
    >
      {CATEGORIES.map((cat) => (
        <section key={cat}>
          <H2 id={slugify(cat)}>{CATEGORY_LABEL[cat] ?? cat}</H2>
          <div className="docs-card-grid">
            {COMPONENTS.filter((c) => c.category === cat).map((c) => {
              const nativeEntry = NATIVE_COMPONENT_DOCS[c.slug];
              return (
                <a key={c.slug} href={`#/components/${c.slug}`} className="docs-component-card">
                  <div className="docs-component-card-stage" onClickCapture={(e) => e.preventDefault()} inert>
                    {c.preview ? (
                      <Live code={t(c.preview)} quiet />
                    ) : (
                      <div className="docs-native-card-preview">
                        <div className="docs-native-card-pills">
                          {nativeEntry?.compose && <span className="docs-platform-badge">Compose</span>}
                          {nativeEntry?.swiftui && <span className="docs-platform-badge">SwiftUI</span>}
                        </div>
                        <div className="docs-native-card-symbol">
                          {nativeEntry?.compose?.symbol ?? nativeEntry?.swiftui?.symbol ?? c.name}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="docs-component-card-name">{c.name}</div>
                </a>
              );
            })}
          </div>
        </section>
      ))}
    </DocPage>
  );
}
