// 시안 앱: 레포의 sian/ 폴더가 이 컴포넌트 하나를 띄운다. 화면은 그 레포의 실제 의존성(Hana UI·앱 부품·앱 CSS)으로 그려진다.
import { useEffect, useLayoutEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { EmptyState, Heading, Link, ListRow, SegmentedControl, Text } from '@dokdo2013/hana-ui-react';
import { collectSians, screenThemes, screenViewports, toManifest, type Sian, type SianModule, type SianTheme, type SianViewport } from './define';
import { boardHash, parseSianHash, screenHash, type SianRoute } from './route';

export type SianAppProps = {
  /** `import.meta.glob<SianModule>('./*\/*.sian.tsx', { eager: true })` 결과 또는 시안 배열 */
  modules: Record<string, SianModule> | readonly Sian[];
  /** 실제 앱 진입점과 같은 Provider(Tooltip·Toast·테마 등)로 화면을 감싼다 */
  wrap?: (node: ReactNode) => ReactNode;
};

declare global {
  interface Window {
    __HANA_SIAN__?: ReturnType<typeof toManifest>;
  }
}

function useHashRoute(): SianRoute {
  const [route, setRoute] = useState(() => parseSianHash(window.location.hash));
  useEffect(() => {
    const on = () => setRoute(parseSianHash(window.location.hash));
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

function systemTheme(): SianTheme {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function SianApp({ modules, wrap }: SianAppProps) {
  const sians = useMemo(() => collectSians(modules), [modules]);
  const manifest = useMemo(() => toManifest(sians), [sians]);
  window.__HANA_SIAN__ = manifest;
  const route = useHashRoute();
  const theme = route.theme ?? systemTheme();
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  if (route.kind === 'screen') {
    const sian = sians.find((s) => s.slug === route.slug);
    const screen = sian?.screens.find((s) => s.id === route.screen);
    if (!sian || !screen) return <Missing what={`${route.slug}/${route.screen}`} />;
    const viewport = pickViewport(screenViewports(sian, screen));
    return <Ready key={`${route.slug}/${route.screen}/${theme}`}>{(wrap ?? identity)(screen.render({ theme, viewport }))}</Ready>;
  }
  if (route.kind === 'board') {
    const sian = sians.find((s) => s.slug === route.slug);
    if (!sian) return <Missing what={route.slug} />;
    return <Board sian={sian} theme={theme} />;
  }
  return <Index sians={sians} theme={theme} />;
}

const identity = (n: ReactNode) => n;

/** 지금 창 너비에 가장 가까운 뷰포트(찍을 때는 뷰포트 크기 그대로라 정확히 맞는다). */
function pickViewport(list: SianViewport[]): SianViewport {
  const w = window.innerWidth;
  return [...list].sort((a, b) => Math.abs(a.width - w) - Math.abs(b.width - w))[0]!;
}

/** 글꼴·이미지가 다 그려지면 html[data-sian-ready]를 단다. 찍는 도구가 이것을 기다린다. */
function Ready({ children }: { children: ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    delete root.dataset.sianReady;
    let alive = true;
    void (async () => {
      await document.fonts.ready;
      await Promise.all(
        Array.from(document.images)
          .filter((img) => !img.complete)
          .map((img) => new Promise((r) => {
            img.addEventListener('load', r, { once: true });
            img.addEventListener('error', r, { once: true });
          })),
      );
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      if (alive) root.dataset.sianReady = '1';
    })();
    return () => {
      alive = false;
    };
  }, []);
  return <>{children}</>;
}

function Missing({ what }: { what: string }) {
  useEffect(() => {
    document.documentElement.dataset.sianError = what;
    return () => {
      delete document.documentElement.dataset.sianError;
    };
  }, [what]);
  return <EmptyState tone="error" title="없는 시안" description={what} />;
}

const page: CSSProperties = {
  minHeight: '100vh',
  background: 'var(--color-background)',
  padding: 'var(--space-10)',
  boxSizing: 'border-box',
};

function Index({ sians, theme }: { sians: Sian[]; theme: SianTheme }) {
  const setTheme = (t: string) => {
    const r = parseSianHash(window.location.hash);
    if (r.kind === 'index') window.location.hash = `#/?theme=${t}`;
  };
  return (
    <Ready>
      <div style={page}>
        <div style={{ maxWidth: 'var(--container-narrow)', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 'var(--space-4)' }}>
            <Heading level={1}>시안</Heading>
            <SegmentedControl
              size="sm"
              value={theme}
              onValueChange={setTheme}
              items={[
                { value: 'light', label: '라이트' },
                { value: 'dark', label: '다크' },
              ]}
            />
          </div>
          {sians.length === 0 ? (
            <EmptyState title="시안이 없다" description="sian/<slug>/<slug>.sian.tsx" />
          ) : (
            sians.map((s) => (
              <div key={s.slug} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <ListRow title={s.title} subtitle={s.slug} chevron href={boardHash(s.slug, theme)} />
                {s.screens.map((sc) => (
                  <ListRow key={sc.id} density="compact" title={sc.title} subtitle={sc.id} href={screenHash(s.slug, sc.id, theme)} />
                ))}
              </div>
            ))
          )}
        </div>
      </div>
    </Ready>
  );
}

const FRAME_GAP = 'var(--space-10)';

/** 보드: 화면마다 번호·이름 한 줄과, 뷰포트 크기 그대로의 iframe(미디어 쿼리가 실제 폭으로 동작). */
function Board({ sian, theme }: { sian: Sian; theme: SianTheme }) {
  const base = `${window.location.pathname}${window.location.search}`;
  return (
    <Ready>
      <div style={{ ...page, width: 'max-content', display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }} data-sian-board={sian.slug}>
        <Heading level={1}>{sian.title}</Heading>
        {sian.screens.map((sc, i) => (
          <section key={sc.id} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-3)' }}>
              <Text variant="title-3" tabular color="tertiary">
                {i + 1}
              </Text>
              <Text variant="title-3">{sc.title}</Text>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: FRAME_GAP }}>
              {screenViewports(sian, sc).map((vp) =>
                screenThemes(sian, sc).includes(theme) ? (
                  <div key={vp.name} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                    <div
                      style={{
                        width: vp.width,
                        height: vp.height,
                        overflow: 'hidden',
                        borderRadius: vp.width < 600 ? 'var(--radius-2xl)' : 'var(--radius-lg)',
                        border: '1px solid var(--color-border)',
                        boxShadow: 'var(--shadow-md)',
                        background: 'var(--color-surface)',
                      }}
                    >
                      <iframe
                        title={`${sc.title} ${vp.name}`}
                        src={`${base}${screenHash(sian.slug, sc.id, theme)}`}
                        width={vp.width}
                        height={vp.height}
                        style={{ border: 0, display: 'block' }}
                      />
                    </div>
                    <Text variant="caption" color="tertiary" tabular>
                      {vp.width} × {vp.height}
                    </Text>
                  </div>
                ) : null,
              )}
            </div>
          </section>
        ))}
        <Link variant="quiet" href={`#/?theme=${theme}`}>
          시안 목록
        </Link>
      </div>
    </Ready>
  );
}
