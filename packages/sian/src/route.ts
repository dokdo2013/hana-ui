// 시안 앱 주소(해시). 찍는 도구(bin/hana-sian.mjs)와 같은 모양을 쓴다.
//   #/                          시안 목록
//   #/s/<slug>/<screen>?theme=  화면 한 장(찍는 대상, 실제 뷰포트 크기 그대로)
//   #/b/<slug>?theme=           보드: 모든 화면을 뷰포트 크기 그대로 iframe으로 나란히
import type { SianTheme } from './define';

export type SianRoute =
  | { kind: 'index'; theme: SianTheme | null }
  | { kind: 'screen'; slug: string; screen: string; theme: SianTheme | null }
  | { kind: 'board'; slug: string; theme: SianTheme | null };

export function parseSianHash(hash: string): SianRoute {
  const raw = hash.replace(/^#/, '');
  const [path = '', query = ''] = raw.split('?');
  const t = new URLSearchParams(query).get('theme');
  const theme: SianTheme | null = t === 'light' || t === 'dark' ? t : null;
  const parts = path.split('/').filter(Boolean).map(decodeURIComponent);
  if (parts[0] === 's' && parts[1] && parts[2]) return { kind: 'screen', slug: parts[1], screen: parts[2], theme };
  if (parts[0] === 'b' && parts[1]) return { kind: 'board', slug: parts[1], theme };
  return { kind: 'index', theme };
}

export function screenHash(slug: string, screen: string, theme: SianTheme): string {
  return `#/s/${encodeURIComponent(slug)}/${encodeURIComponent(screen)}?theme=${theme}`;
}

export function boardHash(slug: string, theme: SianTheme): string {
  return `#/b/${encodeURIComponent(slug)}?theme=${theme}`;
}
