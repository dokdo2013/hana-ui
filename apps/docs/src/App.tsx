import * as React from 'react';
import { Dialog as BDialog } from '@base-ui/react/dialog';
import { BrandIcon, Icon, IconButton, SegmentedControl, ToastProvider, TooltipProvider, Tooltip } from '@dokdo2013/hana-ui-react';
import { COMPONENTS, CATEGORIES, ComponentPage, ComponentsIndex, reservedShortcuts } from './components';
import { Introduction, Installation, Theming, DarkMode, DesignTokens, Changelog } from './pages/getting-started';
import { ColorPage, TypographyPage, SpacingPage, RadiusPage, ElevationPage, IconographyPage, MotionPage, LayoutPage } from './pages/foundations';
import { ThemesPage } from './pages/themes';
import { ShowcasePage } from './pages/showcase';
import { GUIDES, GuidePage, guideTitle } from './pages/guides';
import { PATTERNS, PatternPage } from './pages/patterns';
import { useOverrides } from './theme';
import { CATEGORY_LABEL, LANGS, S, setLang, useLang, useT, type Lang, type Localized } from './i18n';
import { PLATFORMS, usePlatform, type Platform } from './platform';
import { scrollToAnchor } from './kit';

type NavItem = { path: string; title: Localized; render: () => React.ReactNode };
type NavGroup = { id: string; title: Localized; items: NavItem[]; components?: boolean };

const IS_MAC = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/* ── Routing (hash) ── */
function parseHash() {
  const [path, anchor] = location.hash.replace(/^#/, '').split('#');
  return { path: path || '/docs/introduction', anchor: anchor ? decodeURIComponent(anchor) : undefined };
}
function useRoute() {
  const [r, setR] = React.useState(parseHash);
  React.useEffect(() => {
    const f = () => setR(parseHash());
    window.addEventListener('hashchange', f);
    return () => window.removeEventListener('hashchange', f);
  }, []);
  return r;
}

/* ── Appearance ── */
type Appearance = 'system' | 'light' | 'dark';
function resolve(a: Appearance) {
  return a === 'system' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : a;
}
function useAppearance(): [Appearance, (a: Appearance) => void] {
  const [a, setA] = React.useState<Appearance>(() => (localStorage.getItem('hana-theme') as Appearance) || 'system');
  React.useEffect(() => {
    const apply = () => (document.documentElement.dataset.theme = resolve(a));
    apply();
    if (a === 'system') localStorage.removeItem('hana-theme');
    else localStorage.setItem('hana-theme', a);
    const mq = matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [a]);
  return [a, setA];
}

/** Mod+K: ⌘K on Mac, Ctrl+K elsewhere. */
const isModK = (e: KeyboardEvent) => (e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && !e.isComposing && e.key.toLowerCase() === 'k';

export function App() {
  const route = useRoute();
  const lang = useLang();
  const t = useT();
  const [platform, setPlatform] = usePlatform();
  const [appearance, setAppearance] = useAppearance();
  const [navOpen, setNavOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const overrides = useOverrides();

  const groups: NavGroup[] = React.useMemo(
    () => [
      {
        id: 'getting-started',
        title: { en: 'Getting Started', ko: '시작하기' },
        items: [
          { path: '/docs/introduction', title: { en: 'Introduction', ko: '소개' }, render: () => <Introduction /> },
          { path: '/docs/installation', title: { en: 'Installation', ko: '설치' }, render: () => <Installation /> },
          { path: '/docs/theming', title: { en: 'Theming', ko: '테마 설정' }, render: () => <Theming /> },
          { path: '/docs/dark-mode', title: { en: 'Dark Mode', ko: '다크 모드' }, render: () => <DarkMode /> },
          { path: '/docs/design-tokens', title: { en: 'Design Tokens', ko: '디자인 토큰' }, render: () => <DesignTokens /> },
          { path: '/docs/changelog', title: { en: 'Changelog', ko: '변경 기록' }, render: () => <Changelog /> },
        ],
      },
      {
        id: 'foundations',
        title: { en: 'Foundations', ko: '파운데이션' },
        items: [
          { path: '/foundations/color', title: { en: 'Color', ko: '색상' }, render: () => <ColorPage /> },
          { path: '/foundations/typography', title: { en: 'Typography', ko: '타이포그래피' }, render: () => <TypographyPage /> },
          { path: '/foundations/spacing', title: { en: 'Spacing', ko: '간격' }, render: () => <SpacingPage /> },
          { path: '/foundations/radius', title: { en: 'Radius', ko: '곡률' }, render: () => <RadiusPage /> },
          { path: '/foundations/elevation', title: { en: 'Elevation', ko: '엘리베이션' }, render: () => <ElevationPage /> },
          { path: '/foundations/iconography', title: { en: 'Iconography', ko: '아이콘' }, render: () => <IconographyPage /> },
          { path: '/foundations/motion', title: { en: 'Motion', ko: '모션' }, render: () => <MotionPage /> },
          { path: '/foundations/layout', title: { en: 'Layout', ko: '레이아웃' }, render: () => <LayoutPage /> },
        ],
      },
      {
        id: 'guides',
        title: S.guides,
        items: GUIDES.map((g) => ({ path: `/guides/${g.slug}`, title: guideTitle(g), render: () => <GuidePage guide={g} /> })),
      },
      {
        id: 'patterns',
        title: S.patterns,
        items: PATTERNS.map((p) => ({ path: `/patterns/${p.slug}`, title: p.title, render: () => <PatternPage doc={p} /> })),
      },
      ...CATEGORIES.map((cat) => ({
        id: cat,
        components: true,
        title: CATEGORY_LABEL[cat] ?? cat,
        items: COMPONENTS.filter((c) => c.category === cat).map((c) => ({ path: `/components/${c.slug}`, title: c.name, render: () => <ComponentPage doc={c} /> })),
      })),
    ],
    [],
  );
  const flat = groups.flatMap((g) => g.items);
  const firstComponentGroup = groups.findIndex((g) => g.components);
  const currentDoc = route.path.startsWith('/components/') ? COMPONENTS.find((c) => `/components/${c.slug}` === route.path) : undefined;
  const siteKYielded = reservedShortcuts(currentDoc).includes('Mod+K');

  let page: React.ReactNode;
  let section: 'docs' | 'components' | 'themes' = 'docs';
  if (route.path === '/themes') {
    section = 'themes';
    page = <ThemesPage appearance={appearance} setAppearance={(v) => setAppearance(v as Appearance)} />;
  } else if (route.path === '/components') {
    section = 'components';
    page = <ComponentsIndex />;
  } else {
    const it = flat.find((x) => x.path === route.path);
    if (route.path.startsWith('/components/')) section = 'components';
    page = it ? it.render() : <NotFound />;
  }
  const idx = flat.findIndex((x) => x.path === route.path);
  const prev = idx > 0 ? flat[idx - 1] : undefined;
  const next = idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : undefined;

  /* New page: close the mobile menu and go to the top (or to the #section in the link). */
  const lastPath = React.useRef<string | null>(null);
  React.useEffect(() => {
    const pathChanged = lastPath.current !== route.path;
    lastPath.current = route.path;
    if (pathChanged) setNavOpen(false);
    if (route.anchor) {
      // Wait a frame so the new page and its live examples have laid out.
      const id = route.anchor;
      const raf = requestAnimationFrame(() => scrollToAnchor(id, !pathChanged));
      return () => cancelAnimationFrame(raf);
    }
    if (pathChanged) window.scrollTo(0, 0);
  }, [route.path, route.anchor]);

  React.useEffect(() => {
    if (route.path === '/showcase' || route.path === '/showcase-og') {
      document.title = 'Hana UI | Multi-Platform Design System';
      return;
    }
    document.title = route.path === '/docs/introduction' ? 'Hana UI | Multi-Platform Design System' : `${t(flat.find((x) => x.path === route.path)?.title ?? (route.path === '/themes' ? S.themes : S.components))} | Hana UI`;
  });

  /* ⌘K opens the site search, except where the page's own example owns the shortcut or focus is inside an example. */
  const yieldRef = React.useRef(siteKYielded);
  yieldRef.current = siteKYielded;
  React.useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if (!isModK(e)) return;
      if (yieldRef.current) return;
      const el = e.target instanceof Element ? e.target : null;
      if (el?.closest('.docs-preview-stage, .docs-guideline-stage, .themes-preview')) return;
      e.preventDefault();
      setSearchOpen((v) => !v);
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, []);

  /* Links to a section of the page already open (#/same/path#id) do not fire hashchange in every case; scroll them here. */
  React.useEffect(() => {
    const f = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#/"]');
      if (!a) return;
      const [path, id] = (a.getAttribute('href') ?? '').slice(1).split('#');
      if (!id || path !== parseHash().path) return;
      if (scrollToAnchor(decodeURIComponent(id))) e.preventDefault();
    };
    document.addEventListener('click', f);
    return () => document.removeEventListener('click', f);
  }, []);

  /* Escape closes the mobile menu. */
  React.useEffect(() => {
    if (!navOpen) return;
    const f = (e: KeyboardEvent) => e.key === 'Escape' && setNavOpen(false);
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, [navOpen]);

  const themed = Object.keys(overrides).length > 0;
  const appearanceLabel = t(appearance === 'system' ? S.system : appearance === 'light' ? S.light : S.dark);

  if (route.path === '/showcase' || route.path === '/showcase-og') {
    return (
      <TooltipProvider delay={400}>
        <ToastProvider>
          <ShowcasePage mode={route.path === '/showcase-og' ? 'og' : 'hero'} />
        </ToastProvider>
      </TooltipProvider>
    );
  }

  return (
    <TooltipProvider delay={400}>
      <ToastProvider>
        <header className="site-header">
          <div className="site-header-inner">
            <IconButton className="site-menu-btn" label={t(S.menu)} aria-expanded={navOpen} onClick={() => setNavOpen(!navOpen)}>
              <Icon name={navOpen ? 'close' : 'menu'} />
            </IconButton>
            <a className="site-brand" href="#/docs/introduction">
              <img src="./hana-mark-color-transparent.svg" alt="" />
              <b>Hana UI</b>
            </a>
            <nav className="site-nav">
              <a href="#/docs/introduction" data-active={(section === 'docs' && !route.path.startsWith('/guides/') && !route.path.startsWith('/patterns/')) || undefined}>
                {t(S.docs)}
              </a>
              <a href={`#/guides/${GUIDES[0]?.slug ?? 'adoption'}`} data-active={route.path.startsWith('/guides/') || undefined}>
                {t(S.guides)}
              </a>
              <a href={`#/patterns/${PATTERNS[0]?.slug ?? 'settings'}`} data-active={route.path.startsWith('/patterns/') || undefined}>
                {t(S.patterns)}
              </a>
              <a href="#/components" data-active={section === 'components' || undefined}>
                {t(S.components)}
              </a>
              <a href="#/themes" data-active={section === 'themes' || undefined}>
                {t(S.themes)}
              </a>
            </nav>
            <div className="site-header-right">
              <button className="site-search" onClick={() => setSearchOpen(true)} aria-label={t(S.searchDocs)}>
                <Icon name="search" />
                <span>{t(S.search)}</span>
                {!siteKYielded && <kbd>{IS_MAC ? '⌘K' : 'Ctrl K'}</kbd>}
              </button>
              {themed && (
                <a className="site-custom-badge" href="#/themes" title={t(S.customThemeTitle)}>
                  {t(S.customTheme)}
                </a>
              )}
              <SegmentedControl
                className="site-platform"
                size="sm"
                aria-label={t(S.platform)}
                value={platform}
                onValueChange={(v) => setPlatform(v as Platform)}
                items={PLATFORMS.map((p) => ({ value: p.value, label: p.label }))}
              />
              <SegmentedControl
                className="site-lang"
                size="sm"
                aria-label={t(S.language)}
                value={lang}
                onValueChange={(v) => setLang(v as Lang)}
                items={LANGS.map((l) => ({ value: l.value, label: <span lang={l.value}>{l.label}</span> }))}
              />
              <Tooltip content={appearanceLabel}>
                <IconButton
                  className="site-appearance"
                  label={`${t(S.appearance)}: ${appearanceLabel}`}
                  onClick={() => setAppearance(appearance === 'system' ? 'light' : appearance === 'light' ? 'dark' : 'system')}
                >
                  <Icon name={appearance === 'system' ? 'desktop' : appearance === 'light' ? 'sun' : 'moon'} />
                </IconButton>
              </Tooltip>
              <Tooltip content="GitHub">
                <IconButton className="site-github" label="GitHub" href="https://github.com/dokdo2013/hana-ui" target="_blank" rel="noreferrer">
                  <BrandIcon name="github" />
                </IconButton>
              </Tooltip>
            </div>
          </div>
        </header>

        <div className="site-shell" data-wide={section === 'themes' || route.path === '/components' || undefined} data-nav-open={navOpen || undefined}>
          {section !== 'themes' && (
            <>
              <aside className="site-sidebar" aria-label={t(S.menu)}>
                <div className="site-sidebar-platform">
                  <SegmentedControl
                    size="sm"
                    aria-label={t(S.platform)}
                    value={platform}
                    onValueChange={(v) => setPlatform(v as Platform)}
                    items={PLATFORMS.map((p) => ({ value: p.value, label: p.label }))}
                  />
                </div>
                {groups.map((g, gi) => (
                  <div key={g.id} className="site-sidebar-group">
                    {gi === firstComponentGroup && (
                      <>
                        <div className="site-sidebar-section">{t(S.components)}</div>
                        <a className="site-sidebar-all" href="#/components" aria-current={route.path === '/components' ? 'page' : undefined}>
                          {t(S.allComponents)}
                        </a>
                      </>
                    )}
                    <div className="site-sidebar-title" data-sub={(firstComponentGroup >= 0 && gi >= firstComponentGroup) || undefined}>
                      {t(g.title)}
                    </div>
                    {g.items.map((it) => (
                      <a key={it.path} href={`#${it.path}`} aria-current={route.path === it.path ? 'page' : undefined}>
                        {t(it.title)}
                      </a>
                    ))}
                  </div>
                ))}
                <div className="site-sidebar-group site-sidebar-mobile-only">
                  <a href="#/themes">{t(S.themes)}</a>
                  <a href="https://github.com/dokdo2013/hana-ui" target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </div>
              </aside>
              {navOpen && <div className="site-scrim" onClick={() => setNavOpen(false)} />}
            </>
          )}
          <main className="site-main" key={route.path} lang={lang}>
            {page}
            {(prev || next) && section !== 'themes' && route.path !== '/components' && (
              <nav className="docs-pager">
                {prev ? (
                  <a href={`#${prev.path}`}>
                    <span>
                      <Icon name="arrow-left" /> {t(S.previous)}
                    </span>
                    <b>{t(prev.title)}</b>
                  </a>
                ) : (
                  <span />
                )}
                {next && (
                  <a href={`#${next.path}`} data-next>
                    <span>
                      {t(S.next)} <Icon name="arrow-right" />
                    </span>
                    <b>{t(next.title)}</b>
                  </a>
                )}
              </nav>
            )}
          </main>
          {section !== 'themes' && route.path !== '/components' && <Toc path={route.path} lang={lang} />}
        </div>
        <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} items={groups.flatMap((g) => g.items.map((i) => ({ ...i, group: g.title })))} />
      </ToastProvider>
    </TooltipProvider>
  );
}

function NotFound() {
  const t = useT();
  const lang = useLang();
  return (
    <article className="docs-article">
      <h1 className="docs-h1">{t(S.notFound)}</h1>
      <p className="docs-description">
        {lang === 'ko' ? (
          <>
            <a href="#/docs/introduction">소개</a>로 이동하세요.
          </>
        ) : (
          <>
            Go to the <a href="#/docs/introduction">Introduction</a>.
          </>
        )}
      </p>
    </article>
  );
}

/* ── On This Page ── */
function Toc({ path, lang }: { path: string; lang: Lang }) {
  const t = useT();
  const [items, setItems] = React.useState<{ id: string; text: string; level: number }[]>([]);
  const [active, setActive] = React.useState('');
  React.useEffect(() => {
    let cleanup = () => {};
    const t = setTimeout(() => {
      const hs = Array.from(document.querySelectorAll<HTMLElement>('.site-main [data-toc]'));
      setItems(hs.map((h) => ({ id: h.id, text: h.dataset.toc || '', level: h.dataset.tocLevel === '3' ? 3 : 2 })));
      const io = new IntersectionObserver(
        (es) => {
          const vis = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (vis[0]) setActive((vis[0].target as HTMLElement).id);
        },
        { rootMargin: '-64px 0px -70% 0px' },
      );
      hs.forEach((h) => io.observe(h));
      cleanup = () => io.disconnect();
    }, 50);
    return () => {
      clearTimeout(t);
      cleanup();
    };
  }, [path, lang]);
  if (!items.length) return <aside className="site-toc" />;
  return (
    <aside className="site-toc">
      <div className="site-toc-title">{t(S.onThisPage)}</div>
      {items.map((it) => (
        <a
          key={it.id}
          href={`#${path}#${it.id}`}
          data-level={it.level}
          data-active={active === it.id || undefined}
          onClick={(e) => {
            e.preventDefault();
            setActive(it.id);
            scrollToAnchor(it.id);
          }}
        >
          {it.text}
        </a>
      ))}
    </aside>
  );
}

/* ── Search (⌘K) ── */
function SearchDialog({ open, onOpenChange, items }: { open: boolean; onOpenChange: (v: boolean) => void; items: (NavItem & { group: Localized })[] }) {
  const t = useT();
  const [q, setQ] = React.useState('');
  const [sel, setSel] = React.useState(0);
  const all = [...items, { path: '/components', title: S.allComponents, group: S.components, render: () => null }, { path: '/themes', title: S.themes, group: S.themes, render: () => null }];
  // Match both languages so "dialog" and "대화" find the same pages.
  const text = (v: Localized) => (typeof v === 'string' ? v : `${v.en} ${v.ko ?? ''}`);
  const needle = q.trim().toLowerCase();
  const res = all.filter((i) => `${text(i.title)} ${text(i.group)}`.toLowerCase().includes(needle)).slice(0, 12);
  React.useEffect(() => {
    if (open) {
      setQ('');
      setSel(0);
    }
  }, [open]);
  const go = (p: string) => {
    location.hash = p;
    onOpenChange(false);
  };
  return (
    <BDialog.Root open={open} onOpenChange={onOpenChange}>
      <BDialog.Portal>
        <BDialog.Backdrop className="h-backdrop" />
        <BDialog.Popup className="site-search-dialog">
          <BDialog.Title className="sr-only">{t(S.searchDocs)}</BDialog.Title>
          <div className="site-search-input">
            <Icon name="search" />
            <input
              autoFocus
              value={q}
              placeholder={t(S.searchDocs)}
              aria-label={t(S.searchDocs)}
              onChange={(e) => {
                setQ(e.target.value);
                setSel(0);
              }}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
                if (e.key === 'ArrowDown') (e.preventDefault(), setSel((s) => Math.min(s + 1, res.length - 1)));
                if (e.key === 'ArrowUp') (e.preventDefault(), setSel((s) => Math.max(s - 1, 0)));
                if (e.key === 'Enter' && res[sel]) go(res[sel].path);
              }}
            />
          </div>
          <div className="site-search-results" role="listbox">
            {res.length === 0 && <div className="site-search-empty">{t(S.noResults)}</div>}
            {res.map((r, i) => (
              <button key={r.path} role="option" aria-selected={i === sel} onMouseEnter={() => setSel(i)} onClick={() => go(r.path)}>
                <span>{t(r.title)}</span>
                <small>{t(r.group)}</small>
              </button>
            ))}
          </div>
        </BDialog.Popup>
      </BDialog.Portal>
    </BDialog.Root>
  );
}
