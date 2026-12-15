/* Hana UI React: AppShell (화면 틀: 위 바, 왼쪽 사이드바, 본문 폭, 건너뛰기 링크, safe-area) */
import * as React from 'react';
import { cx } from '../internal';
import { Icon } from './icon';
import { IconButton, type IconButtonProps } from './icon-button';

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
  /** 본문 안 스크롤 영역(Conversation 등)이 위로 밀렸는지 알린다. overlay Bar의 페이드가 따른다 */
  setContentScrolled?: (scrolled: boolean) => void;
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
  /** top(기본): 바가 사이드바 위 전체 폭. main: 사이드바는 위에서 아래까지, 바는 본문 열 위(대화 화면. 사이드바 머리와 바가 한 줄) */
  barPlacement?: 'top' | 'main';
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
  barPlacement = 'top',
  className,
  style,
  ref,
  children,
}: AppShellProps) {
  const mainId = React.useId().replace(/:/g, '') + '-main';
  const mainRef = React.useRef<HTMLElement>(null);
  const [sOpen, setSOpen] = useFlag(sidebarOpen, defaultSidebarOpen, onSidebarOpenChange);
  const [dOpen, setDOpen] = useFlag(drawerOpen, false, onDrawerOpenChange);
  const [mainScrolled, setScrolled] = React.useState(false);
  const [contentScrolled, setContentScrolled] = React.useState(false);
  const scrolled = mainScrolled || contentScrolled;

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
    setContentScrolled,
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
        data-bar-placement={barPlacement === 'main' ? 'main' : undefined}
      >
        <a className="h-shell-skip" href={`#${mainId}`}>
          {skipLabel}
        </a>
        {barPlacement !== 'main' && bar}
        <div className="h-shell-body">
          {sidebar && (
            <aside className="h-shell-sidebar" hidden={!sOpen || undefined}>
              {sidebar}
            </aside>
          )}
          {barPlacement === 'main' ? (
            <div className="h-shell-column">
              {bar}
              <main ref={mainRef} id={mainId} tabIndex={-1} className="h-shell-main">
                <div className="h-shell-content">{children}</div>
              </main>
            </div>
          ) : (
            <main ref={mainRef} id={mainId} tabIndex={-1} className="h-shell-main">
              <div className="h-shell-content">{children}</div>
            </main>
          )}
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
  /** default: 크롬 표면·스크롤하면 흐림과 그림자. overlay(대화 화면): 본문 표면, 경계선 없음, 스크롤하면 아래로 --space-6 페이드 */
  variant?: 'default' | 'overlay';
  className?: string;
  style?: React.CSSProperties;
  ref?: React.Ref<HTMLElement>;
  children?: React.ReactNode;
};

/** 위에 붙는 바. 본문이 밀려 올라가면 그림자와 흐림이 생긴다 */
function AppShellBar({ start, center, end, variant = 'default', className, style, ref, children }: AppShellBarProps) {
  const shell = useAppShell();
  const [own, setOwn] = React.useState(false);
  React.useEffect(() => {
    if (shell) return;
    const read = () => setOwn(window.scrollY > (variant === 'overlay' ? 0 : 4));
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => window.removeEventListener('scroll', read);
  }, [shell, variant]);
  const scrolled = shell ? shell.scrolled : own;
  // center가 있으면 양옆 칸을 같은 폭으로 두어 가운데가 진짜 가운데에 온다(버튼 유무와 무관)
  const centered = center !== undefined && center !== null && children == null;
  return (
    <header
      ref={ref}
      className={cx('h-shell-bar', className)}
      style={style}
      data-scrolled={scrolled || undefined}
      data-variant={variant === 'overlay' ? 'overlay' : undefined}
      data-layout={centered ? 'center' : undefined}
    >
      {(start !== undefined || centered) && <div className="h-shell-bar-start">{start}</div>}
      {center !== undefined && <div className="h-shell-bar-center">{center}</div>}
      {children}
      {(end !== undefined || centered) && <div className="h-shell-bar-end">{end}</div>}
    </header>
  );
}

export type AppShellSidebarToggleProps = Omit<IconButtonProps, 'label' | 'children'> & {
  /** 접근성 이름(기본 'Toggle sidebar') */
  label?: string;
  /** sidebar: 사이드바 머리(열렸을 때). bar: 위 바 start(사이드바가 닫혔거나 좁은 화면에서만 보인다) */
  placement?: 'sidebar' | 'bar';
};

/** 사이드바 열고 닫기 버튼(sm plain). 열림·닫힘은 AppShell이 가진다 */
function AppShellSidebarToggle({ label = 'Toggle sidebar', placement, size = 'sm', variant = 'plain', className, onClick, ...rest }: AppShellSidebarToggleProps) {
  const shell = useAppShell();
  return (
    <IconButton
      {...rest}
      label={label}
      size={size}
      variant={variant}
      className={cx('h-shell-toggle', className)}
      data-placement={placement}
      aria-expanded={shell ? shell.sidebarOpen || shell.drawerOpen : undefined}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) shell?.toggleSidebar();
      }}
    >
      <Icon name="menu-open" />
    </IconButton>
  );
}

export const AppShell = Object.assign(AppShellRoot, { Root: AppShellRoot, Bar: AppShellBar, SidebarToggle: AppShellSidebarToggle });
