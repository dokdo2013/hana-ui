import * as React from 'react';
import { CodeBlock, DataTable, DocPage, H2, H3, InlineCode, P, Callout } from '../kit';
import { Live } from '../live';
import { COMPONENTS } from '../components';
import { PatternShowcase } from './patterns';
import { useL, useT } from '../i18n';

const EYEBROW = { en: 'Getting Started', ko: '시작하기' };

export function Introduction() {
  const t = useT();
  const L = useL();
  return (
    <DocPage
      eyebrow={t(EYEBROW)}
      title={L('Introduction', '소개')}
      description={L(
        'Hana UI is a design system built on Base UI. Platform-neutral tokens and icons ship in @dokdo2013/hana-ui, and React components in @dokdo2013/hana-ui-react.',
        'Hana UI는 Base UI 위에 만든 디자인 시스템입니다. 플랫폼 공통 토큰과 아이콘은 @dokdo2013/hana-ui, React 컴포넌트는 @dokdo2013/hana-ui-react로 제공합니다.',
      )}
    >
      <PatternShowcase />

      <H2>{{ en: "What's Included", ko: '구성' }}</H2>
      <DataTable
        head={[{ en: 'Layer', ko: '계층' }, { en: 'Contents', ko: '내용' }]}
        mono={[]}
        rows={[
          [<a href="#/foundations/color">Foundations</a>, 'Color, Typography, Spacing, Radius, Elevation, Iconography, Motion, Layout'],
          [<a href="#/docs/design-tokens">Design Tokens</a>, L('Primitive → semantic → component tokens, as CSS custom properties, Kotlin and Swift', 'Primitive → Semantic → Component token, CSS custom property, Kotlin, Swift')],
          [<a href="#/docs/theming">Theming</a>, L('Light and Dark themes, a per-product accent color', '라이트·다크 테마, 서비스별 액센트 색상')],
          [<a href="#/components">Components</a>, L(`${COMPONENTS.length} components in Actions, Forms, Navigation, Layout, Data Display, Media, Feedback, Overlays and Chat`, `${COMPONENTS.length}개. Actions, Forms, Navigation, Layout, Data Display, Media, Feedback, Overlays, Chat`)],
          [<a href="#/themes">Themes</a>, L('A theme customizer that edits token values live and exports CSS or JSON', '토큰 값을 화면에서 바꾸고 CSS·JSON으로 내보내는 테마 커스터마이저')],
        ]}
      />

      <H2>{{ en: 'Stack', ko: '기술 스택' }}</H2>
      <ul className="docs-list">
        <li>
          <b>Base UI 1.9</b>: {L('headless components that handle accessibility and behavior (focus, keyboard, positioning)', '접근성과 동작(포커스, 키보드, 위치 계산)을 맡는 헤드리스 컴포넌트')}
        </li>
        <li>
          <b>CSS custom properties</b>: {L('every style value comes from a token.', '모든 스타일 값은 토큰으로만 참조합니다.')}
        </li>
        <li>
          <b>Hana Icons</b>: {L('UI icons (from Phosphor, MIT) and brand marks, in mono and color', 'UI 아이콘(원본 Phosphor, MIT)과 브랜드 로고(단색·컬러)')}
        </li>
        <li>
          <b>Geist + Pretendard</b>: {L('Geist for Latin and numerals, Pretendard for Hangul', '라틴·숫자는 Geist, 한글은 Pretendard')}
        </li>
      </ul>

      <H2>{{ en: 'Platforms', ko: '플랫폼' }}</H2>
      <P>
        {L(
          'The web uses the React components in @dokdo2013/hana-ui-react, which are the reference. Android (Jetpack Compose) and iOS (SwiftUI) share the same token values, component names and state definitions, and build the UI natively.',
          '웹은 React 컴포넌트(@dokdo2013/hana-ui-react)를 쓰고, 이것이 기준입니다. Android(Jetpack Compose)와 iOS(SwiftUI)는 같은 토큰 값, 컴포넌트 이름, 상태 정의를 공유하고 UI는 각 플랫폼으로 구현합니다.',
        )}{' '}
        <a href="#/guides/multi-platform">{L('Multi-platform guide', '멀티 플랫폼 가이드')}</a>
      </P>
    </DocPage>
  );
}

export function Installation() {
  const t = useT();
  const L = useL();
  return (
    <DocPage eyebrow={t(EYEBROW)} title={L('Installation', '설치')} description={L('Install the packages, import the stylesheets, and wrap your app in the providers.', '패키지를 설치하고 스타일시트를 가져온 뒤 프로바이더로 앱을 감쌉니다.')}>
      <H2>{{ en: 'Install', ko: '설치' }}</H2>
      <CodeBlock language="bash" code="pnpm add @dokdo2013/hana-ui @dokdo2013/hana-ui-react" />
      <H2>{{ en: 'Import Styles', ko: '스타일 가져오기' }}</H2>
      <P>{L('Import the tokens and component styles once, at your app entry. The font files (Geist, Geist Mono, Pretendard) come with them.', '앱 진입점에서 토큰과 컴포넌트 스타일을 한 번 가져옵니다. 폰트 파일(Geist, Geist Mono, Pretendard)이 함께 들어 있습니다.')}</P>
      <CodeBlock
        code={`import '@dokdo2013/hana-ui/tokens.css';
import '@dokdo2013/hana-ui-react/styles.css';`}
      />
      <H2>{{ en: 'Providers', ko: '프로바이더' }}</H2>
      <P>{L('Toast and Tooltip need a provider at the root of your app.', 'Toast와 Tooltip을 쓰려면 앱 최상위에 프로바이더를 둡니다.')}</P>
      <CodeBlock
        code={`import { ToastProvider, TooltipProvider } from '@dokdo2013/hana-ui-react';

export function Root() {
  return (
    <TooltipProvider delay={400}>
      <ToastProvider>
        <App />
      </ToastProvider>
    </TooltipProvider>
  );
}`}
      />
      <H2>{{ en: 'Set the Theme', ko: '테마 지정' }}</H2>
      <P>
        {L(
          <>
            Set <InlineCode>{'<html data-theme="light">'}</InlineCode> or <InlineCode>"dark"</InlineCode>. Do it in an inline script that runs before the first render so the page doesn't flash. See <a href="#/docs/dark-mode">Dark Mode</a>.
          </>,
          <>
            <InlineCode>{'<html data-theme="light">'}</InlineCode> 또는 <InlineCode>"dark"</InlineCode>를 지정합니다. 첫 화면이 깜빡이지 않도록 렌더링 전에 실행되는 인라인 스크립트로 설정합니다. 자세한 내용은 <a href="#/docs/dark-mode">다크 모드</a>를 보세요.
          </>,
        )}
      </P>
      <H2>{{ en: 'Use a Component', ko: '컴포넌트 쓰기' }}</H2>
      <CodeBlock
        code={{
          en: `import { Button } from '@dokdo2013/hana-ui-react';

export function Save() {
  return <Button onClick={save}>Save</Button>;
}`,
          ko: `import { Button } from '@dokdo2013/hana-ui-react';

export function Save() {
  return <Button onClick={save}>저장</Button>;
}`,
        }}
      />
      <H2>{{ en: 'Rules for Apps and AI', ko: '앱과 AI 규칙' }}</H2>
      <P>
        {L(
          <>
            Read <a href="#/guides/adoption">Adoption</a> to add the lint rules and CI checks to your app. AI coding agents can read every rule in one file: <a href="./llms.txt" target="_blank" rel="noreferrer">llms.txt</a>.
          </>,
          <>
            앱에 린트 규칙과 CI 검사를 넣으려면 <a href="#/guides/adoption">앱에 적용하기</a>를 읽습니다. AI 코딩 에이전트는 모든 규칙을 한 파일로 읽을 수 있습니다: <a href="./llms.ko.txt" target="_blank" rel="noreferrer">llms.ko.txt</a>(영어 <a href="./llms.txt" target="_blank" rel="noreferrer">llms.txt</a>).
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
        'A theme decides which primitive value each semantic token points to. Hana UI ships Light and Dark themes, and each product changes only the accent color.',
        '테마는 시맨틱 토큰에 어떤 프리미티브 값을 연결할지 정한 것입니다. Hana UI는 라이트와 다크 두 테마를 제공하고, 서비스마다 액센트 색상만 바꿔 씁니다.',
      )}
    >
      <H2>{{ en: 'Token Layers', ko: '토큰 계층' }}</H2>
      <DataTable
        head={[{ en: 'Layer', ko: '계층' }, { en: 'Example', ko: '예시' }, { en: 'Used by', ko: '사용처' }]}
        mono={[1]}
        rows={[
          ['Primitive tokens', '--gray-12, --yellow-6, --font-size-14', L('Theme definitions only', '테마 정의에서만')],
          ['Semantic tokens', '--color-text-primary, --color-accent, --color-surface', L('Components and product code', '컴포넌트, 제품 코드')],
          ['Component tokens', '--switch-track-off', L('That component', '해당 컴포넌트')],
        ]}
      />
      <Callout>
        {L(
          "Product code never uses primitive tokens directly. Use semantic tokens only, so screens follow when the theme changes.",
          '제품 코드에서는 프리미티브 토큰을 직접 쓰지 않습니다. 테마가 바뀌어도 화면이 함께 바뀌려면 시맨틱 토큰만 써야 합니다.',
        )}
      </Callout>

      <H2>{{ en: 'Customizing Accent Color', ko: '액센트 색상 바꾸기' }}</H2>
      <P>
        {L(
          <>
            When you change the accent color, the hover, pressed, text and subtle values are recalculated to meet the contrast target (WCAG 4.5:1). Try it in <a href="#/themes">Themes</a>.
          </>,
          <>
            액센트 색상을 바꾸면 hover, pressed, text, subtle 값이 대비 기준(WCAG 4.5:1)에 맞게 함께 계산됩니다. <a href="#/themes">테마</a>에서 직접 바꿔 볼 수 있습니다.
          </>,
        )}
      </P>
      <CodeBlock
        language="css"
        code={`:root, [data-theme='light'] {
  --color-accent: #3182f6;
  --color-text-on-accent: #ffffff;
}
[data-theme='dark'] {
  --color-accent: #3182f6;
}`}
      />

      <H2>{{ en: 'Overriding a Token', ko: '토큰 덮어쓰기' }}</H2>
      <P>{L('Tokens are CSS custom properties, so you can redefine them in a narrower scope.', '토큰은 CSS 사용자 지정 속성이므로 범위(scope)를 좁혀 다시 정의할 수 있습니다.')}</P>
      <CodeBlock
        language="css"
        code={`.marketing {
  --radius-scale: 1.4;
  --color-accent: var(--brand-gold-2);
}`}
      />
      <H3>{{ en: 'Scoped Theme', ko: '부분 테마' }}</H3>
      <P>
        {L(
          <>
            Add <InlineCode>data-theme</InlineCode> to an element to render only its contents in another theme.
          </>,
          <>
            요소 하나에 <InlineCode>data-theme</InlineCode>를 붙이면 그 안만 다른 테마로 렌더링됩니다.
          </>,
        )}
      </P>
      <CodeBlock code={`<section data-theme="dark">…</section>`} />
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
        '다크 테마는 라이트 테마의 반전이 아니라 따로 설계한 테마입니다. 순수 검정(#000)을 쓰지 않고, 본문 대비를 약 10:1로 낮춰 눈부심을 줄입니다.',
      )}
    >
      <div className="docs-theme-compare">
        {pane('light')}
        {pane('dark')}
      </div>
      <H2>{{ en: 'Design Decisions', ko: '설계 결정' }}</H2>
      <DataTable
        head={[{ en: 'Decision', ko: '결정' }, { en: 'Value', ko: '값' }]}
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
          <>
            By default the theme follows the system setting (<InlineCode>prefers-color-scheme</InlineCode>), and people can pin Light or Dark. Set <InlineCode>data-theme</InlineCode> in an inline script before the first render to avoid a flash of the wrong theme.
          </>,
          <>
            기본은 시스템 설정(<InlineCode>prefers-color-scheme</InlineCode>)을 따르고, 사용자가 라이트 또는 다크로 고정할 수 있습니다. 첫 렌더링 전에 인라인 스크립트로 <InlineCode>data-theme</InlineCode>를 설정해 화면 깜빡임(FOUC)을 막습니다.
          </>,
        )}
      </P>
      <CodeBlock
        code={`<script>
  const saved = localStorage.getItem('hana-theme'); // 'light' | 'dark' | null(system)
  const dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
</script>`}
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
        'Design tokens store design decisions as named values. The web reads them as CSS custom properties; Android and iOS read the same values as Kotlin and Swift constants.',
        '디자인 결정을 이름이 붙은 값으로 저장한 것이 디자인 토큰입니다. 웹은 CSS 사용자 지정 속성, Android와 iOS는 Kotlin·Swift 상수로 같은 값을 씁니다.',
      )}
    >
      <H2>{{ en: 'Naming Convention', ko: '이름 규칙' }}</H2>
      <CodeBlock
        language="text"
        code={`--{category}-{property}-{variant}-{state}

--color-text-secondary
--color-accent-hover
--color-danger-subtle
--size-control-md
--text-title-1-size`}
      />
      <DataTable
        head={[{ en: 'Category', ko: '분류' }, { en: 'Prefix', ko: '접두사' }, { en: 'Example', ko: '예시' }]}
        mono={[1, 2]}
        rows={[
          ['Color', '--color-', '--color-surface-overlay'],
          ['Typography', '--font-, --text-', '--font-size-14, --text-body-lh'],
          ['Spacing', '--space-', '--space-6'],
          ['Radius', '--radius-', '--radius-xl'],
          ['Elevation', '--shadow-', '--shadow-lg'],
          ['Sizing', '--size-', '--size-touch-target'],
          ['Motion', '--duration-, --easing-', '--duration-base, --easing-out'],
          ['Z-index', '--z-index-', '--z-index-modal'],
          ['Border', '--border-width-, --focus-ring-width', '--border-width-thin'],
        ]}
      />
      <H2>{{ en: 'Semantic Color Roles', ko: '시맨틱 색상 역할' }}</H2>
      <DataTable
        head={[{ en: 'Role', ko: '역할' }, { en: 'Tokens', ko: '토큰' }]}
        mono={[1]}
        rows={[
          ['Background', '--color-background'],
          ['Surface', '--color-surface, -secondary, -tertiary, -overlay, -inverse'],
          ['Text', '--color-text-primary, -secondary, -tertiary, -disabled, -inverse, -on-accent'],
          ['Border', '--color-border, -strong, -overlay'],
          ['Accent', '--color-accent, -hover, -pressed, -text, -subtle, -subtle-text'],
          ['Status', '--color-{success|warning|danger|info}, -text, -subtle'],
          ['State', '--color-state-hover, --color-state-pressed, --color-focus-ring'],
        ]}
      />
      <H2>{{ en: 'Export', ko: '내보내기' }}</H2>
      <P>
        {L(
          <>
            In <a href="#/themes">Themes</a> you can export the current values as CSS or as W3C Design Tokens (DTCG) JSON.
          </>,
          <>
            <a href="#/themes">테마</a>에서 현재 값을 CSS나 W3C Design Tokens(DTCG) 형식의 JSON으로 내보낼 수 있습니다.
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
