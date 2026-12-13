import * as React from 'react';
import { Button, Icon, IconButton, SegmentedControl, Tag, copyText } from '@dokdo2013/hana-ui-react';
import { CodeBlock, DataTable, DocPage, H2, H3, InlineCode, P, Callout, PlatformCode } from '../kit';
import { Live } from '../live';
import { COMPONENTS } from '../components';
import { PatternShowcase } from './patterns';
import { S, useL, useT } from '../i18n';

const EYEBROW = { en: 'Getting Started', ko: '시작하기' };

const HERO_INSTALL_SNIPPETS = {
  web: 'pnpm add @dokdo2013/hana-ui @dokdo2013/hana-ui-react',
  compose: 'implementation("com.dokdo2013.hana:hana-ui-core:0.5.0")',
  swiftui: '.package(url: "https://github.com/dokdo2013/hana-ui.git", from: "0.5.0")',
} as const;

type HeroInstallTab = keyof typeof HERO_INSTALL_SNIPPETS;

function HeroQuickInstall() {
  const t = useT();
  const [tab, setTab] = React.useState<HeroInstallTab>('web');
  const [copied, setCopied] = React.useState(false);
  const snippet = HERO_INSTALL_SNIPPETS[tab];

  return (
    <div className="docs-hero-install">
      <div className="docs-hero-install-head">
        <SegmentedControl
          size="sm"
          aria-label="Quick install platform"
          value={tab}
          onValueChange={(v) => {
            setTab(v as HeroInstallTab);
            setCopied(false);
          }}
          items={[
            { value: 'web', label: 'Web' },
            { value: 'compose', label: 'Compose' },
            { value: 'swiftui', label: 'SwiftUI' },
          ]}
        />
        <IconButton
          size="sm"
          label={t(copied ? S.copied : S.copyCode)}
          onClick={async () => {
            if (!(await copyText(snippet))) return;
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
          }}
        >
          <Icon name={copied ? 'check' : 'copy'} />
        </IconButton>
      </div>
      <pre className="docs-hero-install-code" tabIndex={0}>
        <code>{snippet}</code>
      </pre>
    </div>
  );
}

export function Introduction() {
  const L = useL();
  return (
    <article className="docs-article">
      <section className="docs-hero">
        <div className="docs-hero-eyebrow">
          <img src="./hana-mark-color-transparent.svg" alt="" width={24} height={24} />
          <Tag tone="accent" size="sm">v0.5.0</Tag>
          <div className="docs-hero-platforms">
            <Tag variant="outline" size="sm">React 19 + Base UI</Tag>
            <Tag variant="outline" size="sm">Jetpack Compose</Tag>
            <Tag variant="outline" size="sm">SwiftUI · Liquid Glass</Tag>
          </div>
        </div>
        <h1 className="docs-hero-title">
          {L('One design language. Native on every platform.', '하나의 디자인 언어, 모든 플랫폼의 네이티브 완성도.')}
        </h1>
        <p className="docs-hero-sub">
          {L(
            '99 components, DTCG design tokens, 804 icons, and AI chat primitives for Web, Android, and Apple. Built around 4-tier platform diversity instead of awkward web clones.',
            'Web, Android, Apple을 위한 99개 컴포넌트, DTCG 토큰, 804개 아이콘, AI 채팅 프리미티브. 억지 1:1 복제 대신 4-Tier 플랫폼 다양성 원칙으로 각 OS에 자연스럽게 녹아듭니다.',
          )}
        </p>
        <div className="docs-hero-actions">
          <Button variant="primary" size="md" href="#/docs/installation" iconEnd={<Icon name="arrow-right" />}>
            {L('Get Started', '시작하기')}
          </Button>
          <Button variant="secondary" size="md" href="#/components">
            {L('Browse 99 Components', '컴포넌트 99종 보기')}
          </Button>
          <Button variant="ghost" size="md" href="#/themes">
            {L('Theme Customizer', '테마 커스터마이저')}
          </Button>
          <Button
            variant="ghost"
            size="md"
            href="https://github.com/dokdo2013/hana-ui"
            target="_blank"
            rel="noreferrer"
            iconEnd={<Icon name="external-link" />}
          >
            GitHub
          </Button>
        </div>
        <HeroQuickInstall />
      </section>

      <div className="docs-body">
        <PatternShowcase />

      <H2>{{ en: "What's Included", ko: '구성' }}</H2>
      <DataTable
        head={[{ en: 'Layer', ko: '층' }, { en: 'Contents', ko: '내용' }]}
        mono={[]}
        rows={[
          [<a href="#/foundations/color">Foundations</a>, 'Color, Typography, Spacing, Radius, Elevation, Iconography, Motion, Layout'],
          [
            <a href="#/docs/design-tokens">Design Tokens</a>,
            L(
              'DTCG 2025.10 source compiled to CSS custom properties, Kotlin (HanaTheme), and Swift (HanaTheme)',
              'DTCG 2025.10 원본에서 CSS, Kotlin(HanaTheme), Swift(HanaTheme)를 함께 생성',
            ),
          ],
          [
            <a href="#/docs/theming">Theming</a>,
            L(
              'Light and Dark themes, automatic contrast custom accent, radius scaling, and scoped themes on all 3 platforms',
              '라이트·다크 테마, 대비 자동 계산 액센트, 곡률 배율, 부분 테마(Scoped Theme)를 3플랫폼 동일하게 지원',
            ),
          ],
          [
            <a href="#/components">Components</a>,
            L(
              `${COMPONENTS.length} components (84 shared/adapted across Web, Compose, and SwiftUI + 15 native-only Mobile & macOS components) across Actions, Forms, Navigation, Layout, Data Display, Media, Feedback, Overlays and Chat`,
              `총 ${COMPONENTS.length}개 컴포넌트(Web·Compose·SwiftUI 공통·적응형 84개 + Mobile·macOS 네이티브 전용 15개 · Actions, Forms, Navigation, Layout, Data Display, Media, Feedback, Overlays, Chat)`,
            ),
          ],
          [
            <a href="#/guides/lint-rules">Lint & Audit</a>,
            L(
              '@dokdo2013/hana-ui-eslint (Web), hana-ui-lint & detekt (Android), SwiftLint & hana-swift-audit (Apple)',
              '@dokdo2013/hana-ui-eslint(Web), hana-ui-lint·detekt(Android), SwiftLint·hana-swift-audit(Apple)',
            ),
          ],
          [<a href="#/themes">Themes</a>, L('A theme customizer that edits token values live and exports CSS or JSON', '토큰 값을 화면에서 바꾸고 CSS·JSON으로 내보내는 테마 커스터마이저')],
        ]}
      />

      <H2>{{ en: 'Platform Packages', ko: '플랫폼 패키지 구성' }}</H2>
      <DataTable
        head={[{ en: 'Platform', ko: '플랫폼' }, { en: 'Packages / Modules', ko: '패키지 · 모듈' }, { en: 'Targets', ko: '지원 대상' }]}
        mono={[1]}
        rows={[
          ['Web (React)', '@dokdo2013/hana-ui, @dokdo2013/hana-ui-react, @dokdo2013/hana-ui-eslint', 'React 19+, Base UI 1.9, CSS Custom Properties'],
          [
            'Android (Compose)',
            'hana-ui-tokens, hana-ui-icons, hana-ui-brand-icons, hana-ui-core, hana-ui-chat, hana-ui-media, hana-ui-charts, hana-ui-lint',
            'Kotlin 2.1+, Jetpack Compose, minSdk 26, Phone · Foldable · Tablet',
          ],
          [
            'Apple (SwiftUI)',
            'HanaUI (umbrella), HanaUITokens, HanaUIIcons, HanaUIBrandIcons, HanaUICore, HanaUIChat, HanaUIMedia, HanaUICharts',
            'Swift 6.0, Native Multiplatform SwiftUI (iOS 17+, iPadOS 17+, macOS 14+)',
          ],
        ]}
      />

      <H2>{{ en: 'Stack', ko: '기술 스택' }}</H2>
      <ul className="docs-list">
        <li>
          <b>DTCG 2025.10 Tokens</b>: {L('single source of truth compiled to CSS, Kotlin, and Swift with drift verification in CI', '단일 JSON 원본에서 CSS, Kotlin, Swift를 생성하고 CI에서 드리프트를 검사')}
        </li>
        <li>
          <b>Web: Base UI 1.9 + React 19</b>: {L('accessible headless primitives styled strictly with semantic CSS tokens', '접근성과 키보드·포커스 동작을 맡는 headless 컴포넌트 위에 시맨틱 토큰으로 스타일링')}
        </li>
        <li>
          <b>Android: Jetpack Compose Foundation</b>: {L('pure Compose components reading LocalHanaTheme, bundled variable TTF fonts, and Android Lint guards', 'LocalHanaTheme 기반 순수 Compose 컴포넌트, 번들 Variable TTF, 커스텀 Android Lint 가드')}
        </li>
        <li>
          <b>Apple: Native Multiplatform SwiftUI</b>: {L('single Swift Package supporting iOS 17+ and macOS 14+ (not Mac Catalyst) with Environment HanaTheme, Dynamic Type, haptics, hover, and focus rings', 'Mac Catalyst가 아닌 순수 멀티플랫폼 Swift Package(iOS 17+·macOS 14+). Environment HanaTheme, Dynamic Type, 햅틱, 호버·포커스 링 내장')}
        </li>
        <li>
          <b>Hana Icons</b>: {L('204 UI icons (Phosphor MIT, 3 weights) and 600 brand marks compiled to SVG data, Android VectorDrawable, and Apple xcassets', 'UI 아이콘 204종(3 굵기)과 브랜드 로고 600종을 웹 SVG, Android VectorDrawable, Apple xcassets로 자동 생성')}
        </li>
        <li>
          <b>Geist + Pretendard Variable Fonts</b>: {L('bundled as WOFF2 for web and variable TTF for Android and Apple (CoreText cascade Geist -> Pretendard)', '웹은 WOFF2, Android·Apple은 동일 원본 Variable TTF 번들(Apple은 CoreText 캐스케이드로 Geist → Pretendard 연결)')}
        </li>
      </ul>

      <H2>{{ en: 'Platform Adaptation', ko: '플랫폼 적응 원칙' }}</H2>
      <P>
        {L(
          'Tokens, semantic colors, icon names, component names (H prefix on native), variants, tones, sizes, and slots are shared across all three platforms, while each OS follows a 4-Tier Platform Diversity model instead of forcing identical web clones: Core Primitives (67) across all three platforms, Mobile-First / Mobile-Only (16) for touch and handheld ergonomics, Web & Desktop Adapted (11) for pointer, keyboard, and dense layouts, and macOS-Native (5) for desktop windowing.',
          '토큰, 시맨틱 색상, 아이콘 이름, 컴포넌트 이름(네이티브 H 접두사), variant·tone·size·slot은 세 플랫폼에서 공통 계약을 따르되, 억지 웹 복제 대신 4-Tier 플랫폼 다양성 원칙으로 각 OS에 맞게 분화됩니다: 3플랫폼 공통 Core Primitives(67), 터치·모바일 중심 Mobile-First/Mobile-Only(16), 포인터·키보드·고밀도 환경용 Web & Desktop Adapted(11), 데스크톱 윈도우 전용 macOS-Native(5).',
        )}
      </P>
      <P>
        {L(
          'On Apple platforms, Liquid Glass coexists cleanly with Hana semantic surfaces through HanaSurfaceStyle and .hanaChromeSurface. On Android, components integrate WindowInsets, Material 3 ModalBottomSheet, and foldable posture awareness. Across v0.5.0, AppShell formalizes surface hierarchy with workspace, editorial, and clean modes. Switch the platform selector in the header at any time to browse every page in Web, Compose, or SwiftUI.',
          'Apple 플랫폼에서는 HanaSurfaceStyle과 .hanaChromeSurface로 Liquid Glass와 Hana 시맨틱 서피스가 자연스럽게 공존합니다. Android에서는 WindowInsets, Material 3 ModalBottomSheet, 폴더블 자세 인식을 기본 통합합니다. v0.5.0부터는 AppShell이 workspace, editorial, clean 세 가지 서피스 계층을 제공합니다. 헤더의 플랫폼 스위처로 모든 문서를 Web·Compose·SwiftUI 기준으로 전환해 볼 수 있습니다.',
        )}{' '}
        <a href="#/guides/multi-platform">{L('Multi-platform guide', '멀티 플랫폼 가이드')}</a>
      </P>
      </div>
    </article>
  );
}

export function Installation() {
  const t = useT();
  const L = useL();
  return (
    <DocPage
      eyebrow={t(EYEBROW)}
      title={L('Installation', '설치')}
      description={L(
        'Install Hana UI for Web (npm), Android (Gradle), or Apple (Swift Package Manager), wrap your root with the theme provider, and start using components.',
        'Web(npm), Android(Gradle), Apple(Swift Package Manager)에 패키지를 설치하고 루트 테마 Provider로 감싼 뒤 컴포넌트를 씁니다.',
      )}
    >
      <H2>{{ en: 'Install Packages', ko: '패키지 설치' }}</H2>
      <PlatformCode
        webLang="bash"
        composeLang="kotlin"
        swiftuiLang="swift"
        web={`pnpm add @dokdo2013/hana-ui @dokdo2013/hana-ui-react
pnpm add -D @dokdo2013/hana-ui-eslint`}
        compose={`// settings.gradle.kts
// Option A: GitHub Packages Maven (requires a read:packages token)
dependencyResolutionManagement {
    repositories {
        google()
        mavenCentral()
        maven {
            url = uri("https://maven.pkg.github.com/dokdo2013/hana-ui")
            credentials {
                username = providers.gradleProperty("gpr.user").orNull ?: System.getenv("GITHUB_ACTOR")
                password = providers.gradleProperty("gpr.key").orNull ?: System.getenv("GITHUB_TOKEN")
            }
        }
    }
}

// Option B: Local composite build (no GitHub Packages credentials required)
// includeBuild("../hana-ui/packages/ui-compose") {
//     dependencySubstitution {
//         substitute(module("com.dokdo2013.hana:hana-ui-tokens")).using(project(":tokens"))
//         substitute(module("com.dokdo2013.hana:hana-ui-icons")).using(project(":icons"))
//         substitute(module("com.dokdo2013.hana:hana-ui-core")).using(project(":core"))
//         substitute(module("com.dokdo2013.hana:hana-ui-brand-icons")).using(project(":brand-icons"))
//         substitute(module("com.dokdo2013.hana:hana-ui-chat")).using(project(":chat"))
//         substitute(module("com.dokdo2013.hana:hana-ui-media")).using(project(":media"))
//         substitute(module("com.dokdo2013.hana:hana-ui-charts")).using(project(":charts"))
//     }
// }

// build.gradle.kts (app module)
dependencies {
    implementation("com.dokdo2013.hana:hana-ui-tokens:0.4.0")
    implementation("com.dokdo2013.hana:hana-ui-icons:0.4.0")
    implementation("com.dokdo2013.hana:hana-ui-core:0.4.0")

    // Optional domain modules (add only what your app needs)
    implementation("com.dokdo2013.hana:hana-ui-brand-icons:0.4.0")
    implementation("com.dokdo2013.hana:hana-ui-chat:0.4.0")
    implementation("com.dokdo2013.hana:hana-ui-media:0.4.0")
    implementation("com.dokdo2013.hana:hana-ui-charts:0.4.0")
}
// Note: hana-ui-core automatically ships hana-ui-lint checks via lintPublish.`}
        swiftui={`// Package.swift (iOS 17+ / iPadOS 17+ / macOS 14+)
dependencies: [
    .package(url: "https://github.com/dokdo2013/hana-ui.git", from: "0.4.0"),
],
targets: [
    .target(
        name: "MyApp",
        dependencies: [
            // Import the umbrella module, or pick only the modules you need:
            .product(name: "HanaUI", package: "hana-ui"),
            // Granular alternatives:
            // .product(name: "HanaUITokens", package: "hana-ui"),
            // .product(name: "HanaUIIcons", package: "hana-ui"),
            // .product(name: "HanaUIBrandIcons", package: "hana-ui"),
            // .product(name: "HanaUICore", package: "hana-ui"),
            // .product(name: "HanaUIChat", package: "hana-ui"),
            // .product(name: "HanaUIMedia", package: "hana-ui"),
            // .product(name: "HanaUICharts", package: "hana-ui"),
        ]
    ),
]`}
      />

      <H2>{{ en: 'Root Setup & Providers', ko: '루트 설정 및 Provider' }}</H2>
      <P>
        {L(
          'Web imports stylesheets once at the entry point and wraps with ToastProvider and TooltipProvider. Android wraps the root composable in HanaTheme (variable TTF fonts load automatically). Apple wraps the root Scene in HanaThemeProvider (bundled Geist, Geist Mono, and Pretendard variable fonts register automatically via CoreText).',
          'Web은 진입점에서 스타일시트를 불러오고 ToastProvider·TooltipProvider로 감쌉니다. Android는 루트를 HanaTheme으로 감싸고(Variable TTF 자동 포함), Apple은 루트 Scene을 HanaThemeProvider로 감쌉니다(Geist·Geist Mono·Pretendard Variable 폰트가 CoreText로 자동 등록됩니다).',
        )}
      </P>
      <PlatformCode
        web={`import '@dokdo2013/hana-ui/tokens.css';
import '@dokdo2013/hana-ui-react/styles.css';
import { ToastProvider, TooltipProvider } from '@dokdo2013/hana-ui-react';

export function Root() {
  return (
    <TooltipProvider delay={400}>
      <ToastProvider>
        <App />
      </ToastProvider>
    </TooltipProvider>
  );
}`}
        compose={`import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import com.dokdo2013.hana.ui.tokens.HanaAppearance
import com.dokdo2013.hana.ui.tokens.HanaTheme
import com.dokdo2013.hana.ui.core.HToastHost
import com.dokdo2013.hana.ui.core.rememberHToastState

@Composable
fun Root() {
    val toastState = rememberHToastState()
    HanaTheme(appearance = HanaAppearance.System) {
        Box(modifier = Modifier.fillMaxSize()) {
            App(toastState = toastState)
            HToastHost(
                state = toastState,
                modifier = Modifier.align(Alignment.BottomCenter),
            )
        }
    }
}`}
        swiftui={`import SwiftUI
import HanaUI

@main
struct MyApp: App {
    @State private var toastManager = HToastManager()

    var body: some Scene {
        WindowGroup {
            HanaThemeProvider(appearance: .system) {
                ContentView()
                    .hanaToastHost(toastManager)
            }
        }
    }
}`}
      />

      <H2>{{ en: 'Use a Component', ko: '컴포넌트 쓰기' }}</H2>
      <PlatformCode
        web={{
          en: `import { Button, Icon } from '@dokdo2013/hana-ui-react';

export function SaveBar({ onSave }: { onSave: () => void }) {
  return (
    <Button icon={<Icon name="check" weight="bold" />} onClick={onSave}>
      Save
    </Button>
  );
}`,
          ko: `import { Button, Icon } from '@dokdo2013/hana-ui-react';

export function SaveBar({ onSave }: { onSave: () => void }) {
  return (
    <Button icon={<Icon name="check" weight="bold" />} onClick={onSave}>
      저장
    </Button>
  );
}`,
        }}
        compose={{
          en: `import com.dokdo2013.hana.ui.core.HButton
import com.dokdo2013.hana.ui.core.HText
import com.dokdo2013.hana.ui.icons.HIconName

@Composable
fun SaveBar(onSave: () -> Unit) {
    HButton(
        onClick = onSave,
        icon = HIconName.Check,
    ) {
        HText("Save")
    }
}`,
          ko: `import com.dokdo2013.hana.ui.core.HButton
import com.dokdo2013.hana.ui.core.HText
import com.dokdo2013.hana.ui.icons.HIconName

@Composable
fun SaveBar(onSave: () -> Unit) {
    HButton(
        onClick = onSave,
        icon = HIconName.Check,
    ) {
        HText("저장")
    }
}`,
        }}
        swiftui={{
          en: `import SwiftUI
import HanaUI

struct SaveBar: View {
    let onSave: () -> Void

    var body: some View {
        HButton("Save", icon: .check, action: onSave)
    }
}`,
          ko: `import SwiftUI
import HanaUI

struct SaveBar: View {
    let onSave: () -> Void

    var body: some View {
        HButton("저장", icon: .check, action: onSave)
    }
}`,
        }}
      />

      <H2>{{ en: 'Rules for Apps and AI', ko: '앱과 AI 규칙' }}</H2>
      <P>
        {L(
          <>
            Read <a href="#/guides/adoption">Adoption</a> and <a href="#/guides/lint-rules">Lint Rules</a> to enable automated guards on Web (ESLint), Android (Android Lint + detekt), and Apple (SwiftLint + hana-swift-audit). AI agents can read every rule in one file: <a href="./llms.txt" target="_blank" rel="noreferrer">llms.txt</a>.
          </>,
          <>
            Web(ESLint), Android(Android Lint·detekt), Apple(SwiftLint·hana-swift-audit) 자동 가드 설정은 <a href="#/guides/adoption">앱에 적용하기</a>와 <a href="#/guides/lint-rules">린트 규칙</a>을 보세요. AI 에이전트용 통합 문서는 <a href="./llms.ko.txt" target="_blank" rel="noreferrer">llms.ko.txt</a>(영어 <a href="./llms.txt" target="_blank" rel="noreferrer">llms.txt</a>)입니다.
          </>,
        )}
      </P>
    </DocPage>
  );
}

export function Theming() {
  const t = useT();
  const L = useL();
  return (
    <DocPage
      eyebrow={t(EYEBROW)}
      title={L('Theming', '테마 설정')}
      description={L(
        'A theme maps semantic tokens to primitive values. All three platforms ship identical Light and Dark themes, support per-product custom accents with automatic contrast calculation, radius scaling, and nested scoped themes.',
        '테마는 시맨틱 토큰에 프리미티브 값을 연결합니다. 세 플랫폼 모두 동일한 라이트·다크 테마, 대비 자동 계산 커스텀 액센트, 곡률 배율, 부분 테마(Scoped Theme)를 지원합니다.',
      )}
    >
      <H2>{{ en: 'Token Layers', ko: '토큰 층' }}</H2>
      <DataTable
        head={[{ en: 'Layer', ko: '층' }, 'Web (CSS)', 'Android (Compose)', 'Apple (SwiftUI)', { en: 'Used by', ko: '쓰는 곳' }]}
        mono={[1, 2, 3]}
        rows={[
          ['Primitive', '--gray-12, --yellow-6', 'HanaPrimitives.gray12', 'HanaPrimitives.gray12', L('Theme definitions only', '테마 정의에서만')],
          ['Semantic', '--color-text-primary, --color-accent', 'HanaTheme.color.textPrimary', 'theme.color.textPrimary', L('Components and product code', '컴포넌트, 제품 코드')],
          ['Scale', '--space-6, --radius-md', 'HanaTheme.space.s6, HanaTheme.radius.md', 'HanaTheme.space.s6, HanaTheme.radius.md', L('Layout and shape', '배치, 모서리')],
        ]}
      />
      <Callout>
        {L(
          'Product code never uses primitive tokens directly. Use semantic tokens only, so screens follow automatically when the theme changes.',
          '제품 코드에서는 프리미티브 토큰을 직접 쓰지 않습니다. 테마가 바뀌어도 화면이 함께 바뀌려면 시맨틱 토큰만 써야 합니다.',
        )}
      </Callout>

      <H2>{{ en: 'Customizing Accent Color & Radius', ko: '액센트 색상 및 곡률 커스터마이징' }}</H2>
      <P>
        {L(
          'Pass a single brand accent color and Hana UI recalculates hover, pressed, subtle background, and accessible foreground contrast automatically across Light and Dark themes.',
          '서비스 브랜드 액센트 색상 하나만 넘기면 hover, pressed, subtle 배경, 접근성 대비 글자색이 라이트·다크 테마에 맞춰 자동 계산됩니다.',
        )}
      </P>
      <PlatformCode
        webLang="css"
        composeLang="kotlin"
        swiftuiLang="swift"
        web={`:root, [data-theme='light'] {
  --color-accent: #3182f6;
  --color-text-on-accent: #ffffff;
  --radius-scale: 1.2;
}
[data-theme='dark'] {
  --color-accent: #3182f6;
}`}
        compose={`import androidx.compose.ui.graphics.Color
import com.dokdo2013.hana.ui.tokens.HanaAccent
import com.dokdo2013.hana.ui.tokens.HanaTheme

HanaTheme(
    accent = HanaAccent(Color(0xFF3182F6)),
    radiusScale = 1.2f,
) {
    App()
}`}
        swiftui={`import SwiftUI
import HanaUI

HanaThemeProvider(
    accent: HanaAccent(hex: 0x3182F6),
    radiusScale: 1.2
) {
    ContentView()
}`}
      />

      <H2>{{ en: 'Reading Tokens in Custom Layouts', ko: '레이아웃에서 토큰 읽기' }}</H2>
      <PlatformCode
        webLang="css"
        composeLang="kotlin"
        swiftuiLang="swift"
        web={`.panel {
  background: var(--color-surface);
  border: var(--border-width-thin) solid var(--color-border);
  border-radius: var(--radius-xl);
  padding: var(--space-6);
  color: var(--color-text-primary);
}`}
        compose={`@Composable
fun Panel(content: @Composable () -> Unit) {
    Box(
        modifier = Modifier
            .background(HanaTheme.color.surface, RoundedCornerShape(HanaTheme.radius.xl))
            .border(HanaTheme.border.thin, HanaTheme.color.border, RoundedCornerShape(HanaTheme.radius.xl))
            .padding(HanaTheme.space.s6),
    ) {
        content()
    }
}`}
        swiftui={`struct Panel<Content: View>: View {
    @Environment(\\.hanaTheme) private var theme
    @ViewBuilder let content: () -> Content

    var body: some View {
        content()
            .padding(theme.space.s6)
            .background(theme.color.surface)
            .clipShape(RoundedRectangle(cornerRadius: theme.radius.xl, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: theme.radius.xl, style: .continuous)
                    .stroke(theme.color.border, lineWidth: theme.border.thin)
            )
    }
}`}
      />

      <H2>{{ en: 'Scoped Theme', ko: '부분 테마 (Scoped Theme)' }}</H2>
      <P>
        {L(
          'Wrap a subtree to render only that region in another theme or accent without changing the rest of the screen.',
          '화면의 특정 영역만 다른 테마나 액센트로 그리려면 하위 트리만 감싸면 됩니다.',
        )}
      </P>
      <PlatformCode
        web={`<section data-theme="dark">
  <Card title="Preview">…</Card>
</section>`}
        compose={`HanaTheme(appearance = HanaAppearance.Dark) {
    HCard(title = "Preview") { /* ... */ }
}`}
        swiftui={`HCard(title: "Preview") {
    // ...
}
.hanaTheme(appearance: .dark)`}
      />

      <H2>{{ en: 'Platform Default Control Density', ko: '플랫폼 기본 컨트롤 밀도' }}</H2>
      <P>
        {L(
          'Hana UI controls share four heights (xs 28, sm 32, md 40, lg 52). By default, Web, Android, and iOS use md (40), while macOS defaults to sm (32) to match native desktop density. You can override defaultControlSize at the theme provider level.',
          'Hana UI 컨트롤은 4가지 높이(xs 28, sm 32, md 40, lg 52)를 공유합니다. 기본값은 Web·Android·iOS에서 md(40), macOS에서는 데스크톱 밀도에 맞춰 sm(32)입니다. 테마 Provider의 defaultControlSize로 전체 기본값을 바꿀 수 있습니다.',
        )}
      </P>
    </DocPage>
  );
}

const darkPane = (s: Record<string, string>) => `<div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
  <Card padding="none">
    <ListRow title="${s.notifications}" trailing={<Switch defaultChecked />} />
    <Divider inset />
    <ListRow title="${s.sync}" subtitle="${s.when}" chevron onClick={() => {}} />
  </Card>
  <div style={{ display: 'flex', gap: 8 }}><Button>${s.save}</Button><Button variant="secondary">${s.cancel}</Button></div>
  <div style={{ display: 'flex', gap: 6 }}><Tag tone="success">${s.done}</Tag><Tag tone="warning">${s.waiting}</Tag><Tag tone="danger">${s.failed}</Tag></div>
</div>`;
const DARK_PANE = {
  en: darkPane({ notifications: 'Notifications', sync: 'Sync', when: 'Yesterday 22:10', save: 'Save', cancel: 'Cancel', done: 'Done', waiting: 'Waiting', failed: 'Failed' }),
  ko: darkPane({ notifications: '알림', sync: '동기화', when: '어제 22:10', save: '저장', cancel: '취소', done: '완료', waiting: '대기', failed: '실패' }),
};

export function DarkMode() {
  const t = useT();
  const L = useL();
  const pane = (theme: 'light' | 'dark') => (
    <div data-theme={theme} className="docs-theme-pane">
      <div className="docs-theme-pane-label">{theme === 'light' ? 'Light' : 'Dark'}</div>
      <Live code={t(DARK_PANE)} />
    </div>
  );
  return (
    <DocPage
      eyebrow={t(EYEBROW)}
      title={L('Dark Mode', '다크 모드')}
      description={L(
        'The Dark theme is designed on its own, not as an inverted Light theme. It avoids pure black (#000) and lowers body contrast to about 10:1 to reduce glare.',
        '다크 테마는 라이트의 반전이 아니라 따로 설계한 테마입니다. 순수 검정(#000)을 쓰지 않고, 본문 대비를 약 10:1로 낮춰 눈부심을 줄입니다.',
      )}
    >
      <div className="docs-theme-compare">
        {pane('light')}
        {pane('dark')}
      </div>
      <H2>{{ en: 'Design Decisions', ko: '설계 결정' }}</H2>
      <DataTable
        head={[{ en: 'Decision', ko: '항목' }, { en: 'Value', ko: '값' }]}
        mono={[]}
        rows={[
          [L('Background', '배경'), <><code className="docs-inline-code">--gray-dark-1</code> #2e2b29{L(', no pure black', ', 순수 검정 없음')}</>],
          [L('Body contrast', '본문 대비'), L('About 10:1 (Light is 17.5:1), close to GitHub Dark Dimmed', '약 10:1 (라이트 17.5:1). GitHub Dark Dimmed 수준')],
          [L('Elevation', '엘리베이션'), L('Shown with lightness instead of shadow: the closer a surface, the lighter it is', '그림자 대신 밝기로 표현. 앞에 있을수록 밝은 서피스')],
          [L('Gray temperature', '회색 온도'), L('Half the warmth of Light', '라이트보다 따뜻한 기운을 절반으로')],
          [L('Font weight', '폰트 굵기'), L('Same as Light (400 / 500 / 600)', '라이트와 같음(400 / 500 / 600)')],
          ['Accent', L('#f2c230 unchanged. Buttons use the accent background with a dark label', '#f2c230 그대로. Button은 액센트 배경 + 어두운 레이블')],
          ['Overlay', L('A lighter surface with an 8% white border', '더 밝은 서피스 + 8% 흰색 테두리')],
        ]}
      />
      <H2>{{ en: 'Mode Switching', ko: '모드 전환' }}</H2>
      <P>
        {L(
          'By default all three platforms follow the OS setting (prefers-color-scheme, isSystemInDarkTheme(), colorScheme) and allow pinning Light or Dark.',
          '기본은 OS 설정(prefers-color-scheme, isSystemInDarkTheme(), colorScheme)을 따르고, 사용자가 라이트 또는 다크로 고정할 수 있습니다.',
        )}
      </P>
      <PlatformCode
        webLang="tsx"
        composeLang="kotlin"
        swiftuiLang="swift"
        web={`<!-- Put in <head> before first paint to prevent FOUC -->
<script>
  const saved = localStorage.getItem('hana-theme'); // 'light' | 'dark' | null
  const dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
</script>`}
        compose={`var appearance by rememberSaveable { mutableStateOf(HanaAppearance.System) }

HanaTheme(appearance = appearance) {
    // Switch via appearance = HanaAppearance.Light / .Dark / .System
    App(onChangeAppearance = { appearance = it })
}`}
        swiftui={`@AppStorage("hanaAppearance") private var appearance: HanaAppearance = .system

var body: some Scene {
    WindowGroup {
        HanaThemeProvider(appearance: appearance) {
            ContentView(appearance: $appearance)
        }
    }
}`}
      />
    </DocPage>
  );
}

export function DesignTokens() {
  const t = useT();
  const L = useL();
  return (
    <DocPage
      eyebrow={t(EYEBROW)}
      title={L('Design Tokens', '디자인 토큰')}
      description={L(
        'Design tokens store every design decision in W3C DTCG 2025.10 JSON (packages/ui/tokens/*.json). One build compiles them into CSS custom properties, Kotlin (HanaTheme), and Swift (HanaTheme) with zero drift.',
        '모든 디자인 결정은 W3C DTCG 2025.10 JSON(packages/ui/tokens/*.json) 한 곳에 저장합니다. 빌드 한 번으로 CSS 사용자 지정 속성, Kotlin(HanaTheme), Swift(HanaTheme)가 오차 없이 생성됩니다.',
      )}
    >
      <H2>{{ en: 'Cross-Platform Naming', ko: '3플랫폼 토큰 매핑' }}</H2>
      <DataTable
        head={[{ en: 'Category', ko: '분류' }, 'Web (CSS)', 'Android (Compose)', 'Apple (SwiftUI)']}
        mono={[1, 2, 3]}
        rows={[
          ['Color', '--color-surface-overlay', 'HanaTheme.color.surfaceOverlay', 'theme.color.surfaceOverlay'],
          ['Typography', '--text-title-1-*', 'HanaTheme.typography.title1', 'HanaTheme.typography.title1'],
          ['Spacing', '--space-6', 'HanaTheme.space.s6', 'HanaTheme.space.s6'],
          ['Radius', '--radius-xl', 'HanaTheme.radius.xl', 'HanaTheme.radius.xl'],
          ['Elevation', '--shadow-lg', 'HanaTheme.shadow.lg', 'theme.shadow.lg'],
          ['Sizing', '--size-control-md', 'HanaTheme.size.controlMd', 'HanaTheme.size.controlMd'],
          ['Motion duration', '--duration-base', 'HanaTheme.motion.baseMs', 'HanaTheme.motion.base'],
          ['Motion easing', '--easing-out', 'HanaTheme.motion.easingOut', 'HanaTheme.motion.easingOut'],
          ['Z-index', '--z-index-modal', 'HanaTheme.zIndex.modal', 'HanaTheme.zIndex.modal'],
          ['Border', '--border-width-thin', 'HanaTheme.border.thin', 'HanaTheme.border.thin'],
          ['Breakpoint', '--breakpoint-medium', 'HanaTheme.layout.medium', 'HanaTheme.layout.medium'],
        ]}
      />
      <H2>{{ en: 'Semantic Color Roles', ko: '시맨틱 색상 역할' }}</H2>
      <DataTable
        head={[{ en: 'Role', ko: '역할' }, 'CSS', 'Compose / SwiftUI']}
        mono={[1, 2]}
        rows={[
          ['Background', '--color-background', '.background'],
          ['Surface', '--color-surface, -secondary, -tertiary, -overlay, -inverse', '.surface, .surfaceSecondary, .surfaceTertiary, .surfaceOverlay, .surfaceInverse'],
          ['Text', '--color-text-primary, -secondary, -tertiary, -disabled, -inverse, -on-accent', '.textPrimary, .textSecondary, .textTertiary, .textDisabled, .textInverse, .textOnAccent'],
          ['Border', '--color-border, -strong, -control, -selection, -overlay', '.border, .borderStrong, .borderControl, .borderSelection, .borderOverlay'],
          ['Accent', '--color-accent, -hover, -pressed, -text, -subtle, -subtle-text', '.accent, .accentHover, .accentPressed, .accentText, .accentSubtle, .accentSubtleText'],
          ['Status', '--color-{success|warning|danger|info|violet}, -text, -subtle', '.success / .warning / .danger / .info / .violet (+ Text / Subtle)'],
          ['On Media', '--color-surface-on-media, -text-on-media, -border-on-media, -media-scrim', '.surfaceOnMedia, .textOnMedia, .borderOnMedia, .mediaScrim'],
          ['Data Viz', '--color-data-1 .. --color-data-8, --color-data-muted', '.data1 .. .data8, .dataMuted'],
        ]}
      />
      <H2>{{ en: 'Export', ko: '내보내기' }}</H2>
      <P>
        {L(
          <>
            In <a href="#/themes">Themes</a> you can edit values live and export CSS or DTCG JSON. Native token files live in <InlineCode>packages/ui-compose/tokens</InlineCode> and <InlineCode>packages/ui-apple/Sources/HanaUITokens</InlineCode>.
          </>,
          <>
            <a href="#/themes">테마</a>에서 값을 실시간으로 바꾸고 CSS나 DTCG JSON으로 내보낼 수 있습니다. 네이티브 토큰 코드는 <InlineCode>packages/ui-compose/tokens</InlineCode>와 <InlineCode>packages/ui-apple/Sources/HanaUITokens</InlineCode>에 자동 생성됩니다.
          </>,
        )}
      </P>
    </DocPage>
  );
}

export function Changelog() {
  const t = useT();
  const L = useL();
  return (
    <DocPage eyebrow={t(EYEBROW)} title={L('Changelog', '변경 기록')}>
      <H2 id="0-4-0">0.4.0</H2>
      <ul className="docs-list">
        <li>
          {L(
            'Full Android Jetpack Compose suite (8 Gradle modules: tokens, icons, brand-icons, core, chat, media, charts, lint) covering all 84 Hana UI components',
            'Android Jetpack Compose 전체 패키지(8개 Gradle 모듈: tokens, icons, brand-icons, core, chat, media, charts, lint) 및 84개 컴포넌트 완성',
          )}
        </li>
        <li>
          {L(
            'Full Apple Multiplatform SwiftUI package (iOS 17+, iPadOS 17+, macOS 14+ native SwiftPM, 8 modules + umbrella HanaUI) covering all 84 components',
            'Apple 멀티플랫폼 SwiftUI 패키지(iOS 17+·iPadOS 17+·macOS 14+ 네이티브 SwiftPM, 8모듈 + HanaUI) 및 84개 컴포넌트 완성',
          )}
        </li>
        <li>
          {L(
            'Bundled Geist, Geist Mono, and Pretendard variable TTF fonts for Android and Apple (CoreText cascade + iOS Dynamic Type)',
            'Android·Apple용 Geist·Geist Mono·Pretendard Variable TTF 번들(Apple CoreText 캐스케이드 + iOS Dynamic Type 지원)',
          )}
        </li>
        <li>
          {L(
            'Native lint & audit tooling: custom Android Lint detectors + detekt config, SwiftLint custom rules + hana-swift-audit baseline CLI',
            '네이티브 린트·감사 도구: 커스텀 Android Lint Detector·detekt 설정, SwiftLint 규칙·hana-swift-audit 베이스라인 CLI',
          )}
        </li>
        <li>
          {L(
            'Documentation upgraded with a global Web / Compose / SwiftUI platform switcher and full parity docs across Getting Started, Foundations, Guides, Patterns, and all 84 Components',
            '문서 사이트 전역 Web / Compose / SwiftUI 플랫폼 스위처 도입 및 시작하기·파운데이션·가이드·패턴·84개 컴포넌트 전 페이지 3플랫폼 동급화',
          )}
        </li>
      </ul>
      <H2 id="0-3-0">0.3.0</H2>
      <ul className="docs-list">
        <li>{L('First public release on npm: @dokdo2013/hana-ui, @dokdo2013/hana-ui-react, @dokdo2013/hana-ui-eslint', 'npm 첫 공개 배포: @dokdo2013/hana-ui, @dokdo2013/hana-ui-react, @dokdo2013/hana-ui-eslint')}</li>
        <li>{L('Component default text is English in every language', '컴포넌트 기본 문구는 언어와 관계없이 영어')}</li>
        <li>{L('Non-modal BottomSheet with snap points, 600 brand marks', '비모달 BottomSheet와 스냅 포인트, 브랜드 로고 600종')}</li>
        <li>{L('License files for code, fonts (OFL) and icons', '코드·폰트(OFL)·아이콘 라이선스 파일')}</li>
      </ul>
      <H2 id="0-2-0">0.2.0</H2>
      <ul className="docs-list">
        <li>{L('DTCG token source with generated CSS, Jetpack Compose and SwiftUI outputs', 'DTCG 토큰 원본과 CSS, Jetpack Compose, SwiftUI 생성')}</li>
        <li>{L('Hana Icons: UI icons and brand marks (Icon, BrandIcon)', 'Hana 아이콘: UI 아이콘과 브랜드 로고(Icon, BrandIcon)')}</li>
        <li>{L('Controlled and compound APIs across components, render props for links', '모든 컴포넌트에 제어형·조합형 API, 링크용 render prop')}</li>
        <li>{L('Chat, media, forms and overlay components', '채팅, 미디어, 폼, 오버레이 컴포넌트')}</li>
        <li>{L('@dokdo2013/hana-ui-eslint and llms.txt for apps and AI agents', '앱과 AI 에이전트를 위한 @dokdo2013/hana-ui-eslint과 llms.txt')}</li>
        <li>{L('Documentation in English and Korean', '영어·한국어 문서')}</li>
      </ul>
      <H2 id="0-1-0">0.1.0</H2>
      <ul className="docs-list">
        <li>Foundations: Color, Typography, Spacing, Radius, Elevation, Iconography, Motion, Layout</li>
        <li>{L('Light and Dark themes, swappable accent color', '라이트·다크 테마, 액센트 색상 교체')}</li>
        <li>{L('First set of components', '첫 컴포넌트 세트')}</li>
        <li>Theme customizer</li>
      </ul>
    </DocPage>
  );
}
