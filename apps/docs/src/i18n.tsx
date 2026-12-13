/* Docs language. English is the default; Korean is the alternate.
 * Order of truth: ?lang= in the URL, then the saved choice, then English.
 * The browser language is never used: English is the default for everyone. */
import * as React from 'react';

export type Lang = 'en' | 'ko';
export const LANGS: { value: Lang; label: string }[] = [
  { value: 'en', label: 'EN' },
  { value: 'ko', label: '한국어' },
];

/** A string in one language, or English with an optional Korean version. */
export type Localized = string | { en: string; ko?: string };

const KEY = 'hana-docs-lang';

function initial(): Lang {
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'ko' || q === 'en') return q;
    const saved = localStorage.getItem(KEY);
    if (saved === 'ko' || saved === 'en') return saved;
  } catch {
    /* storage blocked */
  }
  return 'en';
}

let current: Lang = initial();
const listeners = new Set<() => void>();

/** Write the choice to <html lang>, localStorage and ?lang= (English drops the parameter). */
function persist(l: Lang) {
  document.documentElement.lang = l;
  try {
    if (l === 'en') localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, l);
  } catch {
    /* storage blocked */
  }
  const url = new URL(location.href);
  if (l === 'en') url.searchParams.delete('lang');
  else url.searchParams.set('lang', l);
  if (url.href !== location.href) history.replaceState(history.state, '', url.href);
}
persist(current);

export function getLang() {
  return current;
}
export function setLang(l: Lang) {
  if (l === current) return;
  current = l;
  persist(l);
  listeners.forEach((f) => f());
}
const subscribe = (f: () => void) => (listeners.add(f), () => void listeners.delete(f));

export function useLang(): Lang {
  return React.useSyncExternalStore(subscribe, getLang, getLang);
}

/** Pick the text for a language. Missing Korean falls back to English, missing English to Korean. */
export function pick(v: Localized | undefined, lang: Lang = current): string {
  if (v == null) return '';
  if (typeof v === 'string') return v;
  return (lang === 'ko' ? v.ko || v.en : v.en || v.ko) ?? '';
}
/** English text of a value (stable ids, search keys). */
export const en = (v: Localized | undefined) => (v == null ? '' : typeof v === 'string' ? v : v.en || v.ko || '');

/** t(value) for Localized values in the current language. */
export function useT() {
  const lang = useLang();
  return React.useCallback((v: Localized | undefined) => pick(v, lang), [lang]);
}

/** L(english, korean) for JSX: returns the node for the current language. */
export function useL() {
  const lang = useLang();
  return React.useCallback(<T,>(enNode: T, koNode: T): T => (lang === 'ko' ? koNode : enNode), [lang]);
}

/* ── Site strings ── */
export const S = {
  docs: { en: 'Docs', ko: '문서' },
  guides: { en: 'Guides', ko: '가이드' },
  patterns: { en: 'Patterns', ko: '패턴' },
  components: { en: 'Components', ko: '컴포넌트' },
  themes: { en: 'Themes', ko: '테마' },
  menu: { en: 'Menu', ko: '메뉴' },
  search: { en: 'Search', ko: '검색' },
  searchDocs: { en: 'Search documentation', ko: '문서 검색' },
  noResults: { en: 'No results', ko: '결과 없음' },
  allComponents: { en: 'All Components', ko: '모든 컴포넌트' },
  customTheme: { en: 'Custom theme', ko: '사용자 지정 테마' },
  customThemeTitle: { en: 'Custom theme applied', ko: '사용자 지정 테마 적용됨' },
  appearance: { en: 'Appearance', ko: '화면 모드' },
  system: { en: 'System', ko: '시스템' },
  light: { en: 'Light', ko: '라이트' },
  dark: { en: 'Dark', ko: '다크' },
  language: { en: 'Language', ko: '언어' },
  platform: { en: 'Platform', ko: '플랫폼' },
  platformNotes: { en: 'Platform Notes', ko: '플랫폼 노트' },
  platformEquivalents: { en: 'Platform Equivalents', ko: '플랫폼별 대안' },
  webPreviewNotice: {
    en: 'Interactive Web preview. Compose and SwiftUI render with native OS controls and materials.',
    ko: '웹 인터랙티브 미리보기입니다. Compose와 SwiftUI는 각 OS 네이티브 컨트롤과 재질로 렌더링됩니다.',
  },
  tierCore: { en: 'Core', ko: '코어' },
  tierMobile: { en: 'Mobile', ko: '모바일' },
  tierWebDesktop: { en: 'Web & Desktop', ko: '웹 · 데스크톱' },
  tierMacos: { en: 'macOS Native', ko: 'macOS 네이티브' },
  supportNative: { en: 'Native', ko: '네이티브' },
  supportAdapted: { en: 'Adapted', ko: '적응형' },
  supportNA: { en: 'N/A', ko: '미지원' },
  nativeOnlyNotice: { en: 'Native-only component without a Web counterpart.', ko: '웹 대응 컴포넌트가 없는 네이티브 전용 컴포넌트입니다.' },
  clickToCopy: { en: 'Click any tile to copy code for the selected platform.', ko: '타일을 누르면 선택한 플랫폼용 코드가 복사됩니다.' },
  onThisPage: { en: 'On This Page', ko: '이 페이지' },
  previous: { en: 'Previous', ko: '이전' },
  next: { en: 'Next', ko: '다음' },
  notFound: { en: 'Page not found', ko: '페이지를 찾을 수 없습니다' },
  preview: { en: 'Preview', ko: '미리보기' },
  code: { en: 'Code', ko: '코드' },
  copyCode: { en: 'Copy code', ko: '코드 복사' },
  copied: { en: 'Copied', ko: '복사됨' },
  do: { en: 'Do', ko: '권장' },
  dont: { en: "Don't", ko: '금지' },
  // component page sections
  installation: { en: 'Installation', ko: '설치' },
  usage: { en: 'Usage', ko: '사용법' },
  examples: { en: 'Examples', ko: '예시' },
  anatomy: { en: 'Anatomy', ko: '구성 요소' },
  guidelines: { en: 'Guidelines', ko: '가이드라인' },
  apiReference: { en: 'API Reference', ko: 'API 레퍼런스' },
  accessibility: { en: 'Accessibility', ko: '접근성' },
  keyboard: { en: 'Keyboard Interactions', ko: '키보드' },
  designTokens: { en: 'Design Tokens', ko: '디자인 토큰' },
  // table heads
  prop: { en: 'Prop', ko: 'Prop' },
  parameter: { en: 'Parameter', ko: '파라미터' },
  type: { en: 'Type', ko: '타입' },
  default: { en: 'Default', ko: '기본값' },
  description: { en: 'Description', ko: '설명' },
  key: { en: 'Key', ko: '키' },
} satisfies Record<string, Localized>;

/** Display names of component categories (the keys stay English in code and URLs). */
export const CATEGORY_LABEL: Record<string, Localized> = {
  Actions: { en: 'Actions', ko: '동작' },
  Forms: { en: 'Forms', ko: '폼' },
  Navigation: { en: 'Navigation', ko: '내비게이션' },
  Layout: { en: 'Layout', ko: '레이아웃' },
  'Data Display': { en: 'Data Display', ko: '데이터 표시' },
  Media: { en: 'Media', ko: '미디어' },
  Feedback: { en: 'Feedback', ko: '피드백' },
  Overlays: { en: 'Overlays', ko: '오버레이' },
  Chat: { en: 'Chat', ko: '채팅' },
  'Mobile Native': { en: 'Mobile Native', ko: '모바일 네이티브' },
  'macOS Native': { en: 'macOS Native', ko: 'macOS 네이티브' },
};
