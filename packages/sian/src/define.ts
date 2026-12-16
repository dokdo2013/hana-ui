// 시안 정의. 시안 한 벌(slug) = 화면 여러 장. 화면은 실제 Hana UI 컴포넌트로 그린 React 트리다.
import type { ReactNode } from 'react';

export type SianTheme = 'light' | 'dark';

export type SianViewport = { name: string; width: number; height: number };

/** 기준 수준 10번(라이트·다크 × 1440·390)과 같은 기본 조합. */
export const DEFAULT_VIEWPORTS: readonly SianViewport[] = [
  { name: '1440', width: 1440, height: 900 },
  { name: '390', width: 390, height: 844 },
];
export const DEFAULT_THEMES: readonly SianTheme[] = ['light', 'dark'];

export type SianRenderContext = { theme: SianTheme; viewport: SianViewport };

export type SianScreen = {
  /** 파일 이름에 들어가는 id: 소문자·숫자·하이픈 */
  id: string;
  /** 보드에 붙는 화면 이름(설명문이 아니라 이름만) */
  title: string;
  viewports?: readonly SianViewport[];
  themes?: readonly SianTheme[];
  /** 화면 높이를 넘는 부분까지 찍는다(긴 피드·설정). 기본은 화면 크기만 */
  fullPage?: boolean;
  render: (ctx: SianRenderContext) => ReactNode;
};

export type Sian = {
  /** 폴더 이름과 같아야 한다(sian/<slug>/<slug>.sian.tsx) */
  slug: string;
  title: string;
  /** 찍을 때 고정할 지금 시각(ISO 또는 epoch ms). 상대 시각 표시가 흔들리지 않게 한다 */
  now?: string | number;
  viewports?: readonly SianViewport[];
  themes?: readonly SianTheme[];
  screens: readonly SianScreen[];
};

export type SianModule = { default: Sian };

export type SianManifestScreen = {
  id: string;
  title: string;
  fullPage: boolean;
  themes: SianTheme[];
  viewports: SianViewport[];
};

export type SianManifest = {
  version: 1;
  sians: { slug: string; title: string; now: number | null; screens: SianManifestScreen[] }[];
};

const ID = /^[a-z0-9][a-z0-9-]*$/;

/** 시안을 정의한다. 이름 규칙·중복을 여기서 막는다(찍을 때 파일 이름이 되므로). */
export function defineSian(sian: Sian): Sian {
  if (!ID.test(sian.slug)) throw new Error(`시안 slug는 소문자·숫자·하이픈만: ${sian.slug}`);
  if (!sian.screens.length) throw new Error(`시안 ${sian.slug}에 화면이 없다`);
  const seen = new Set<string>();
  for (const s of sian.screens) {
    if (!ID.test(s.id)) throw new Error(`화면 id는 소문자·숫자·하이픈만: ${sian.slug}/${s.id}`);
    if (seen.has(s.id)) throw new Error(`화면 id가 겹친다: ${sian.slug}/${s.id}`);
    seen.add(s.id);
    for (const v of s.viewports ?? sian.viewports ?? DEFAULT_VIEWPORTS) {
      if (!ID.test(v.name)) throw new Error(`뷰포트 이름은 소문자·숫자·하이픈만: ${v.name}`);
    }
  }
  if (sian.now !== undefined && !Number.isFinite(toEpoch(sian.now))) throw new Error(`시안 ${sian.slug}의 now를 읽지 못했다: ${sian.now}`);
  return sian;
}

function toEpoch(v: string | number): number {
  return typeof v === 'number' ? v : Date.parse(v);
}

export function screenViewports(sian: Sian, screen: SianScreen): SianViewport[] {
  return [...(screen.viewports ?? sian.viewports ?? DEFAULT_VIEWPORTS)];
}

export function screenThemes(sian: Sian, screen: SianScreen): SianTheme[] {
  return [...(screen.themes ?? sian.themes ?? DEFAULT_THEMES)];
}

/** import.meta.glob 결과나 배열에서 시안 목록을 모은다(slug 순). */
export function collectSians(modules: Record<string, SianModule> | readonly Sian[]): Sian[] {
  const list = Array.isArray(modules) ? [...(modules as readonly Sian[])] : Object.values(modules as Record<string, SianModule>).map((m) => m.default);
  const slugs = new Set<string>();
  for (const s of list) {
    if (!s || typeof s !== 'object' || !('slug' in s)) throw new Error('시안 파일은 defineSian(...)을 default로 내보내야 한다');
    if (slugs.has(s.slug)) throw new Error(`시안 slug가 겹친다: ${s.slug}`);
    slugs.add(s.slug);
  }
  return list.sort((a, b) => a.slug.localeCompare(b.slug));
}

export function toManifest(sians: readonly Sian[]): SianManifest {
  return {
    version: 1,
    sians: sians.map((s) => ({
      slug: s.slug,
      title: s.title,
      now: s.now === undefined ? null : toEpoch(s.now),
      screens: s.screens.map((sc) => ({
        id: sc.id,
        title: sc.title,
        fullPage: Boolean(sc.fullPage),
        themes: screenThemes(s, sc),
        viewports: screenViewports(s, sc),
      })),
    })),
  };
}
