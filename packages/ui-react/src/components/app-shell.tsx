/* Hana UI React: AppShell (화면 틀: 위 바, 왼쪽 사이드바, 본문 폭, 건너뛰기 링크, safe-area) */
import * as React from 'react';
import { cx } from '../internal';

export type AppShellApi = {
  /** 넓은 화면의 고정 사이드바가 열려 있나 */
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  /** 좁은 화면의 서랍이 열려 있나 */
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  /** 지금 폭에 맞는 쪽(넓으면 사이드바, 좁으면 서랍)을 연다·닫는다 */
  toggleSidebar: () => void;
  /** 위 바 아래로 본문이 밀려 올라갔나(스크롤) */
  scrolled: boolean;
};

const AppShellContext = React.createContext<AppShellApi | null>(null);
/** AppShell 안에서 사이드바·서랍 열림을 읽고 바꾼다 */
export const useAppShell = () => React.useContext(AppShellContext);

const BREAKPOINTS = { compact: 600, medium: 840, expanded: 1200 } as const;
const WIDTHS = { narrow: 'var(--container-narrow)', wide: 'var(--container-wide)', full: 'none' } as const;

export type AppShellSurfaceTone = 'canvas' | 'subtle' | 'surface';
export type AppShellSurfacePreset = 'canvas' | 'workspace' | 'editorial' | 'clean';

const SURFACE_PRESETS: Record<AppShellSurfacePreset, { chrome: AppShellSurfaceTone; main: AppShellSurfaceTone }> = {
  canvas: { chrome: 'canvas', main: 'canvas' },
  workspace: { chrome: 'canvas', main: 'surface' },
  editorial: { chrome: 'subtle', main: 'canvas' },
  clean: { chrome: 'subtle', main: 'surface' },
};

function useFlag(value: boolean | undefined, initial: boolean, onChange?: (v: boolean) => void): [boolean, (v: boolean) => void] {
  const [inner, setInner] = React.useState(initial);
  const cur = value ?? inner;
  return [
    cur,
    (v) => {
      if (value === undefined) setInner(v);
      onChange?.(v);
    },
  ];
}

export type AppShellProps = {
  /** 위 바(AppShell.Bar) */
  bar?: React.ReactNode;
  /** 넓은 화면 왼쪽에 고정되는 사이드바 */
  sidebar?: React.ReactNode;
  sidebarOpen?: boolean;
  defaultSidebarOpen?: boolean;
  onSidebarOpenChange?: (open: boolean) => void;
  /** 사이드바가 고정되는 폭(이보다 좁으면 숨고 서랍을 쓴다) */
  sidebarBreakpoint?: 'compact' | 'medium' | 'expanded';
  /** 좁은 화면 서랍(Drawer). 함수면 열림 상태를 받는다 */
  drawer?: React.ReactNode | ((api: AppShellApi) => React.ReactNode);
  drawerOpen?: boolean;
  onDrawerOpenChange?: (open: boolean) => void;
  /** 아래에 붙는 바(휴대폰 TabBar) */
  bottomBar?: React.ReactNode;
  /** 본문 최대 폭: narrow 720, wide 1120, full, 또는 px */
  maxWidth?: 'narrow' | 'wide' | 'full' | number;
  /** 표면 위계 프리셋: canvas(카드 대시보드), workspace(크롬 바탕+본문 화이트), editorial(연한 크롬+따뜻한 본문), clean(연한 크롬+화이트 본문) */
  surface?: AppShellSurfacePreset;
  /** 위 바·사이드바 표면 톤 직접 지정 */
  chromeSurface?: AppShellSurfaceTone;
  /** 본문 영역 표면 톤 직접 지정 */
  mainSurface?: AppShellSurfaceTone;
  /** 본문 바깥 여백과 최대 폭을 비워 SplitView·워크스페이스를 가장자리까지 채운다 */
  flush?: boolean;
  /** 건너뛰기 링크 글 */
  skipLabel?: string;
  /** 창 대신 틀 안에서 스크롤한다(부모가 높이를 정할 때) */
  contained?: boolean;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLDivElement>;
  children?: React.ReactNode;
};

function AppShellRoot({
  bar,
  sidebar,
  sidebarOpen,
  defaultSidebarOpen = true,
  onSidebarOpenChange,
  sidebarBreakpoint = 'medium',
  drawer,
  drawerOpen,
  onDrawerOpenChange,
  bottomBar,
  maxWidth = 'wide',
  surface = 'canvas',
  chromeSurface,
  mainSurface,
  flush,
  skipLabel = 'Skip to content',
  contained,
  className,
  style,
  ref,
  children,
}: AppShellProps) {
  const mainId = React.useId().replace(/:/g, '') + '-main';
  const mainRef = React.useRef<HTMLElement>(null);
  const [sOpen, setSOpen] = useFlag(sidebarOpen, defaultSidebarOpen, onSidebarOpenChange);
  const [dOpen, setDOpen] = useFlag(drawerOpen, false, onDrawerOpenChange);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const target: HTMLElement | Window | null = contained ? mainRef.current : window;
    if (!target) return;
    const read = () => setScrolled((contained ? (mainRef.current?.scrollTop ?? 0) : window.scrollY) > 4);
    read();
    target.addEventListener('scroll', read, { passive: true });
    return () => target.removeEventListener('scroll', read);
  }, [contained]);

  const api: AppShellApi = {
    sidebarOpen: sOpen,
    setSidebarOpen: setSOpen,
    drawerOpen: dOpen,
    setDrawerOpen: setDOpen,
    toggleSidebar: () => {
      const wide = typeof window !== 'undefined' && window.matchMedia(`(min-width: ${BREAKPOINTS[sidebarBreakpoint]}px)`).matches;
      if (wide) setSOpen(!sOpen);
      else setDOpen(!dOpen);
    },
    scrolled,
  };

  const width = typeof maxWidth === 'number' ? `${maxWidth}px` : WIDTHS[maxWidth];
  const preset = SURFACE_PRESETS[surface] ?? SURFACE_PRESETS.canvas;
  const resolvedChrome = chromeSurface ?? preset.chrome;
  const resolvedMain = mainSurface ?? preset.main;
  return (
    <AppShellContext.Provider value={api}>
      <div
        ref={ref}
        className={cx('h-shell', className)}
        style={{ ...({ '--shell-max-width': width } as React.CSSProperties), ...style }}
        data-contained={contained || undefined}
        data-sidebar-open={sidebar && sOpen ? '' : undefined}
        data-breakpoint={sidebarBreakpoint}
        data-chrome-surface={resolvedChrome}
        data-main-surface={resolvedMain}
        data-surface-split={resolvedChrome !== resolvedMain ? '' : undefined}
        data-flush={flush ? '' : undefined}
      >
        <a className="h-shell-skip" href={`#${mainId}`}>
          {skipLabel}
        </a>
        {bar}
        <div className="h-shell-body">
          {sidebar && (
            <aside className="h-shell-sidebar" hidden={!sOpen || undefined}>
              {sidebar}
            </aside>
          )}
          <main ref={mainRef} id={mainId} tabIndex={-1} className="h-shell-main">
            <div className="h-shell-content">{children}</div>
          </main>
        </div>
        {bottomBar && <div className="h-shell-bottom">{bottomBar}</div>}
        {typeof drawer === 'function' ? drawer(api) : drawer}
      </div>
    </AppShellContext.Provider>
  );
}

export type AppShellBarProps = {
  /** 왼쪽: 메뉴 버튼·로고 */
  start?: React.ReactNode;
  /** 가운데: 검색 */
  center?: React.ReactNode;
  /** 오른쪽: 알림·프로필 */
  end?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLElement>;
  children?: React.ReactNode;
};

/** 위에 붙는 바. 본문이 밀려 올라가면 그림자와 흐림이 생긴다 */
function AppShellBar({ start, center, end, className, style, ref, children }: AppShellBarProps) {
  const shell = useAppShell();
  const [own, setOwn] = React.useState(false);
  React.useEffect(() => {
    if (shell) return;
    const read = () => setOwn(window.scrollY > 4);
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => window.removeEventListener('scroll', read);
  }, [shell]);
  const scrolled = shell ? shell.scrolled : own;
  return (
    <header ref={ref} className={cx('h-shell-bar', className)} style={style} data-scrolled={scrolled || undefined}>
      {start !== undefined && <div className="h-shell-bar-start">{start}</div>}
      {center !== undefined && <div className="h-shell-bar-center">{center}</div>}
      {children}
      {end !== undefined && <div className="h-shell-bar-end">{end}</div>}
    </header>
  );
}

export const AppShell = Object.assign(AppShellRoot, { Root: AppShellRoot, Bar: AppShellBar });
