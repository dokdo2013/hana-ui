// 빌드 뒤 가이드(packages/ui/guidelines/*.md)와 API 규칙(packages/ui-react/CONVENTIONS.md)을 합쳐 문서 사이트 루트에 쓴다.
// 앱 저장소의 AI가 이 한 파일만 읽어도 Hana UI 규칙을 따르게 하는 용도.
// - llms.txt: 영어(기본). 영어 번역은 apps/docs/content/en/ 에 있고, 없으면 한국어 원본을 넣는다.
// - llms.ko.txt: 한국어 원본.
// 영어 번역 첫 줄의 <!-- translated-from: <path> sha1:<hash> --> 가 원본과 다르면 경고한다(빌드는 막지 않는다).
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const docsRoot = join(import.meta.dirname, '..');
const root = join(docsRoot, '..', '..');
const guidelines = join(root, 'packages', 'ui', 'guidelines');
const specsDir = join(root, 'packages', 'ui', 'specs');
const enRoot = join(docsRoot, 'content', 'en');
const dist = join(docsRoot, 'dist');
const REPO = 'https://github.com/dokdo2013/hana-ui/blob/main/';

const platformMatrix = JSON.parse(readFileSync(join(specsDir, 'platform-matrix.json'), 'utf8'));
const nativeSpec = JSON.parse(readFileSync(join(specsDir, 'native-components.json'), 'utf8'));

const TIER_COUNTS = Object.values(platformMatrix.components).reduce((acc, item) => {
  acc[item.tier] = (acc[item.tier] || 0) + 1;
  return acc;
}, {});
const SHARED_COUNT = Object.keys(platformMatrix.components).length;
const BASE_NATIVE_SLUGS = new Set(['menu-item-native', 'modal-presentation']);
const NEW_NATIVE_COMPONENTS = nativeSpec.components.filter((c) => !BASE_NATIVE_SLUGS.has(c.slug));
const TOTAL_COUNT = SHARED_COUNT + NEW_NATIVE_COMPONENTS.length;

if (!existsSync(dist)) {
  console.error('llms: apps/docs/dist가 없습니다. vite build 뒤에 돌립니다.');
  process.exit(1);
}

// AI가 먼저 읽을 순서. 목록에 없는 가이드(tag.md, tabs.md 등)는 뒤에 이름순.
const ORDER = ['AGENTS', 'quality-bar', 'sian', 'adoption', 'lint-rules', 'multi-platform'];
const files = readdirSync(guidelines)
  .filter((f) => f.endsWith('.md'))
  .map((f) => f.slice(0, -3))
  .sort((a, b) => {
    const ia = ORDER.indexOf(a);
    const ib = ORDER.indexOf(b);
    if (ia >= 0 || ib >= 0) return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    return a.localeCompare(b);
  });

/** [한국어 원본, 영어 번역] 경로 쌍 */
const sources = [
  ...files.map((f) => [join(guidelines, `${f}.md`), join(enRoot, 'guidelines', `${f}.md`)]),
  [join(root, 'packages', 'ui-react', 'CONVENTIONS.md'), join(enRoot, 'CONVENTIONS.md')],
].filter(([ko]) => existsSync(ko));

const rel = (p) => relative(root, p).split('\\').join('/');
const sha1 = (s) => createHash('sha1').update(s).digest('hex').slice(0, 12);
const stripComments = (md) => md.replace(/<!--[\s\S]*?-->\n?/g, '');

/** md 안 상대 링크를 저장소 절대 주소로 바꾼다(llms 파일만 받아 읽어도 링크가 산다). 번역도 원본 위치 기준으로 링크를 쓴다. */
function absolutize(md, file) {
  const dir = relative(root, join(file, '..')).split('\\').join('/') + '/';
  return md.replace(/\]\((?!https?:|mailto:|#)([^)\s]+)\)/g, (_, href) => `](${new URL(href, REPO + dir).href})`);
}
const titleOf = (md, fallback) => (md.match(/^#\s+(.+)$/m) || [])[1]?.trim() || fallback;

const stale = [];
const missing = [];
function load(lang) {
  return sources.map(([koPath, enPath]) => {
    const ko = readFileSync(koPath, 'utf8').trim();
    let md = ko;
    let shown = koPath;
    if (lang === 'en') {
      if (existsSync(enPath)) {
        const en = readFileSync(enPath, 'utf8');
        const mark = en.match(/<!--\s*translated-from:\s*\S+\s+sha1:([0-9a-f]+)\s*-->/);
        if (!mark || mark[1] !== sha1(ko)) stale.push(rel(enPath));
        md = stripComments(en).trim();
        shown = enPath;
      } else missing.push(rel(koPath));
    }
    return { rel: rel(shown), title: titleOf(md, rel(shown)), md: absolutize(md, koPath) };
  });
}

const INTRO = {
  en: [
    '# Hana UI',
    '',
    '> Hana UI is a multi-platform design system for Web (React + Base UI), Android (Jetpack Compose), and Apple (iOS 17+ / macOS 14+ SwiftUI) built around a 4-Tier Platform Diversity Philosophy. Build app screens only from Hana UI components (@dokdo2013/hana-ui-react, com.dokdo2013.hana:hana-ui-*, SwiftPM HanaUI) and semantic tokens.',
    '',
    `This file combines packages/ui/guidelines/*.md, packages/ui-react/CONVENTIONS.md, and the 4-tier platform specs (${TOTAL_COUNT} components: ${SHARED_COUNT} shared/adapted + ${NEW_NATIVE_COMPONENTS.length} Mobile/macOS native-only). Props and examples are on the docs site at #/components/<component>. Korean: llms.ko.txt.`,
    '',
    '## 4-Tier Platform Taxonomy',
    '',
    `- **Tier 1 · Cross-Platform Core Primitives (${TIER_COUNTS.core || 0} shared)**: Implemented natively across Web, Compose, iOS, and macOS with shared tokens, names, variants, and slots.`,
    `- **Tier 2 · Mobile-First / Mobile-Only (${TIER_COUNTS.mobile || 0} shared + 11 native-only)**: Touch gestures, safe-area bars, native pickers, OTP input, keyboard accessory bar, permission prompts, and share actions.`,
    `- **Tier 3 · Web & Desktop-Only / Mobile-Adapted (${TIER_COUNTS['web-desktop'] || 0} shared)**: Pointer/keyboard patterns (Table, Tooltip, Kbd, CommandPalette, SplitView, Popover, Pagination, Sidebar, Combobox) with mobile sheet/list adaptations.`,
    `- **Tier 4 · macOS-Native (${TIER_COUNTS.macos || 0} shared + 4 native-only)**: HWindowToolbar, HInspector, HanaMenuCommands (HCommandRegistry), HNativeTable, and NavigationSplitView.`,
    '- **Apple Liquid Glass & Material Coexistence**: Content cards remain `.solid` (`HanaGlassPolicy`) while floating chrome, bars, and overlays use `.hanaChromeSurface` (Liquid Glass on iOS/macOS 26+, `.ultraThinMaterial` on iOS 17-25 / macOS 14-25, solid `surfaceOverlay` on Reduce Transparency).',
    '- **Android Compose Native Idioms**: Edge-to-edge `WindowInsets` (`LocalHanaShellManagesInsets`), `BackHandler`, `HanaWindowPosture` foldable hints, hoisted `HBottomSheetState` + `HPersistentSheet`, 48dp minimum touch targets, TalkBack semantics, and `LocalHanaStrings`.',
    '',
    `## Native-Only Mobile & macOS Components (${NEW_NATIVE_COMPONENTS.length})`,
    '',
    ...NEW_NATIVE_COMPONENTS.map((c) => {
      const plats = Object.entries(c.platforms).map(([p, v]) => `${p}:${v}`).join(', ');
      return `- **${c.name}** (\`${c.slug}\`, ${plats}): ${c.symbols.join(', ')}. ${c.notes}`;
    }),
    '',
    '## Documents',
  ],
  ko: [
    '# Hana UI',
    '',
    '> Hana UI는 Web(React + Base UI), Android(Jetpack Compose), Apple(iOS 17+ / macOS 14+ SwiftUI)을 지원하는 4-Tier 플랫폼 다양성 원칙 기반 멀티 플랫폼 디자인 시스템이다. 앱 화면은 Hana UI 컴포넌트(@dokdo2013/hana-ui-react, com.dokdo2013.hana:hana-ui-*, SwiftPM HanaUI)와 시맨틱 토큰으로만 만든다.',
    '',
    `이 파일은 packages/ui/guidelines/*.md, packages/ui-react/CONVENTIONS.md, 4-Tier 플랫폼 스펙(총 ${TOTAL_COUNT}개 컴포넌트: 공통·적응 ${SHARED_COUNT}개 + Mobile/macOS 네이티브 전용 ${NEW_NATIVE_COMPONENTS.length}개)을 빌드 때 합친 것이다. 컴포넌트별 API와 예제는 문서 사이트 #/components/<컴포넌트>에 있다. 영어: llms.txt.`,
    '',
    '## 4-Tier 플랫폼 분류',
    '',
    `- **Tier 1 · Cross-Platform Core Primitives (공통 ${TIER_COUNTS.core || 0}개)**: Web·Compose·iOS·macOS 모두에서 동일한 이름, variant, tone, token으로 네이티브 구현.`,
    `- **Tier 2 · Mobile-First / Mobile-Only (공통 ${TIER_COUNTS.mobile || 0}개 + 네이티브 전용 11개)**: 터치 제스처, 안전 영역 바, 네이티브 피커, OTP 입력, 키보드 액세서리 바, 권한 안내, 공유 액션.`,
    `- **Tier 3 · Web & Desktop-Only / Mobile-Adapted (공통 ${TIER_COUNTS['web-desktop'] || 0}개)**: 포인터·키보드 패턴(Table, Tooltip, Kbd, CommandPalette, SplitView, Popover, Pagination, Sidebar, Combobox)과 모바일 시트·목록 적응.`,
    `- **Tier 4 · macOS-Native (공통 ${TIER_COUNTS.macos || 0}개 + 네이티브 전용 4개)**: HWindowToolbar, HInspector, HanaMenuCommands(HCommandRegistry), HNativeTable, NavigationSplitView.`,
    '- **Apple Liquid Glass & Material 공존**: 콘텐츠 카드는 `.solid`(`HanaGlassPolicy`)를 유지하고, 플로팅 크롬·바·오버레이는 `.hanaChromeSurface`(iOS/macOS 26+ Liquid Glass, 이전 OS `.ultraThinMaterial`, 투명도 감소 시 `.solid`)를 사용.',
    '- **Android Compose 네이티브 관용구**: Edge-to-Edge `WindowInsets`(`LocalHanaShellManagesInsets`), `BackHandler`, `HanaWindowPosture` 폴더블 힌트, `HBottomSheetState` + `HPersistentSheet`, 48dp 최소 터치 영역, TalkBack 시맨틱, `LocalHanaStrings`.',
    '',
    `## Mobile · macOS 네이티브 전용 컴포넌트 (${NEW_NATIVE_COMPONENTS.length}개)`,
    '',
    ...NEW_NATIVE_COMPONENTS.map((c) => {
      const plats = Object.entries(c.platforms).map(([p, v]) => `${p}:${v}`).join(', ');
      return `- **${c.name}** (\`${c.slug}\`, ${plats}): ${c.symbols.join(', ')}. ${c.notes}`;
    }),
    '',
    '## 문서',
  ],
};

function build(lang) {
  const docs = load(lang);
  const out = [
    ...INTRO[lang],
    '',
    ...docs.map((d) => `- [${d.title}](${REPO}${d.rel})`),
    '',
    ...docs.flatMap((d) => ['---', '', `<!-- ${lang === 'en' ? 'source' : '원본'}: ${d.rel} -->`, '', d.md, '']),
  ].join('\n');
  if (out.includes('\u2014')) {
    console.error(`llms: em dash가 들어 있습니다 (${lang})`);
    process.exit(1);
  }
  return { out, count: docs.length };
}

const en = build('en');
const ko = build('ko');
writeFileSync(join(dist, 'llms.txt'), en.out);
writeFileSync(join(dist, 'llms.ko.txt'), ko.out);
console.log(`llms: ${en.count}개 문서 → apps/docs/dist/llms.txt (${en.out.length}자, 영어), llms.ko.txt (${ko.out.length}자)`);
if (missing.length) console.warn(`llms: 영어 번역이 없어 원본을 넣었습니다: ${missing.join(', ')}`);
if (stale.length) console.warn(`llms: 원본이 바뀌어 영어 번역을 다시 맞춰야 합니다: ${stale.join(', ')} (apps/docs/I18N.md)`);
