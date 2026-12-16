import * as React from 'react';
import { BrandIcon, Icon, SegmentedControl, Text, brandIconNames, copyText, iconNames, type IconWeight } from '@dokdo2013/hana-ui-react';
import { DataTable, DocPage, H2, H3, InlineCode, P, Callout, PlatformCode } from '../kit';
import { S, useL, useT, type Localized } from '../i18n';
import { brandCodeSnippet, formatToken, iconCodeSnippet, usePlatform } from '../platform';
import { readToken, resolveColor, flatten, contrast, useOverrides, SEMANTIC_COLORS } from '../theme';

/* ── Color ── */
function useResolved<T>(fn: () => T) {
  const o = useOverrides();
  const [v, setV] = React.useState<T>(fn);
  React.useEffect(() => setV(fn()), [o]); // eslint-disable-line react-hooks/exhaustive-deps
  return v;
}

function Scale({ name, prefix, from, to, theme = 'light', note }: { name: string; prefix: string; from: number; to: number; theme?: 'light' | 'dark'; note?: string }) {
  const steps: number[] = [];
  for (let i = from; i <= to; i++) steps.push(i);
  const values = useResolved(() => steps.map((s) => resolveColor(`--${prefix}-${s}`, theme)));
  return (
    <div className="docs-scale">
      <div className="docs-scale-head">
        <span>{name}</span>
        {note && <span className="docs-scale-note">{note}</span>}
      </div>
      <div className="docs-scale-row" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        {steps.map((s, i) => (
          <div key={s} className="docs-swatch" title={`--${prefix}-${s} ${values[i]}`}>
            <div className="docs-swatch-chip" style={{ background: `var(--${prefix}-${s})` }} />
            <div className="docs-swatch-step">{s}</div>
            <div className="docs-swatch-hex">{values[i]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const USAGE: Record<string, Localized> = {
  '--color-background': { en: 'Page background', ko: '페이지 배경' },
  '--color-surface': { en: 'Default surface for Card, lists', ko: 'Card, 목록 등의 기본 서피스' },
  '--color-surface-secondary': 'Input, Secondary button, inset Card',
  '--color-surface-tertiary': { en: 'Hovered Input, tracks', ko: '호버된 Input, 트랙' },
  '--color-surface-overlay': 'Popover, Menu, Dialog, Bottom Sheet',
  '--color-surface-inverse': 'Toast, Tooltip',
  '--color-scrim': { en: 'Backdrop behind Dialog', ko: 'Dialog 뒤 백드롭' },
  '--color-text-primary': { en: 'Body text, headings', ko: '본문, 제목' },
  '--color-text-secondary': { en: 'Secondary text', ko: '보조 텍스트' },
  '--color-text-tertiary': { en: 'Non-essential text and icons only (3:1). Anything people must read uses secondary', ko: '읽지 않아도 되는 텍스트·아이콘만(3:1). 꼭 읽어야 하는 텍스트는 secondary' },
  '--color-text-placeholder': { en: 'Input placeholders (4.5:1 on the input fill)', ko: '입력 필드 플레이스홀더(입력 필드 배경 위 4.5:1)' },
  '--color-text-disabled': { en: 'Disabled', ko: '비활성' },
  '--color-text-inverse': { en: 'Text on inverse surfaces', ko: '반전 서피스 위 텍스트' },
  '--color-text-on-accent': { en: 'Text on accent backgrounds', ko: '액센트 배경 위 텍스트' },
  '--color-border': { en: 'Dividers, Table', ko: '구분선, Table' },
  '--color-border-strong': { en: 'Stronger dividers, disabled control edges', ko: '진한 구분선, 비활성 컨트롤 테두리' },
  '--color-border-control': { en: 'Edge of filled controls (secondary Button)', ko: '채운 컨트롤 테두리(secondary Button)' },
  '--color-border-selection': { en: 'Unchecked Checkbox and Radio (3:1)', ko: '선택 안 된 Checkbox, Radio(3:1)' },
  '--color-border-overlay': { en: 'Overlay borders in Dark', ko: '다크 테마의 오버레이 테두리' },
  '--color-accent': 'Primary button, Switch on, Slider',
  '--color-accent-hover': '',
  '--color-accent-pressed': '',
  '--color-accent-text': { en: 'Accent text and links', ko: '액센트 텍스트·링크' },
  '--color-accent-subtle': { en: 'Accent Banner and Tag backgrounds', ko: '액센트 Banner, Tag 배경' },
  '--color-accent-subtle-text': { en: 'Text on subtle backgrounds', ko: '옅은 액센트 배경 위 텍스트' },
  '--color-focus-ring': { en: 'Keyboard focus indicator', ko: '키보드 포커스 표시' },
  '--color-state-hover': 'hover overlay',
  '--color-state-pressed': 'pressed overlay',
};

function SemanticTable() {
  const t = useT();
  const [platform] = usePlatform();
  const rows = useResolved(() =>
    SEMANTIC_COLORS.map((n) => {
      const l = resolveColor(n, 'light');
      const d = resolveColor(n, 'dark');
      return { n, l, d };
    }),
  );
  const cell = (v: string, theme: 'light' | 'dark', n: string) => (
    <span className="docs-token-cell">
      <span className="docs-token-chip" data-theme={theme} style={{ background: `var(${n})` }} />
      {v}
    </span>
  );
  return <DataTable head={['Token', 'Light', 'Dark', 'Usage']} mono={[0, 1, 2]} rows={rows.map(({ n, l, d }) => [formatToken(n, platform), cell(l, 'light', n), cell(d, 'dark', n), t(USAGE[n] ?? '')])} />;
}

function ContrastTable() {
  const pairs: [string, string, string, number][] = [
    ['Text primary / Surface', '--color-text-primary', '--color-surface', 4.5],
    ['Text secondary / Surface', '--color-text-secondary', '--color-surface', 4.5],
    ['Text secondary / Background', '--color-text-secondary', '--color-background', 4.5],
    ['Text secondary / Surface secondary', '--color-text-secondary', '--color-surface-secondary', 4.5],
    ['Placeholder / Input', '--color-text-placeholder', '--color-surface-secondary', 4.5],
    ['Placeholder / Input hover', '--color-text-placeholder', '--color-surface-tertiary', 4.5],
    ['Text tertiary / Surface', '--color-text-tertiary', '--color-surface', 3],
    ['Text tertiary / Surface secondary', '--color-text-tertiary', '--color-surface-secondary', 3],
    ['Selection border / Surface', '--color-border-selection', '--color-surface', 3],
    ['Selection border / Background', '--color-border-selection', '--color-background', 3],
    ['Accent text / Surface', '--color-accent-text', '--color-surface', 4.5],
    ['On accent / Accent', '--color-text-on-accent', '--color-accent', 4.5],
    ['Danger text / Surface', '--color-danger-text', '--color-surface', 4.5],
    ['Success text / Surface', '--color-success-text', '--color-surface', 4.5],
  ];
  const rows = useResolved(() =>
    pairs.map(([label, fg, bg, min]) => {
      const r = (t: 'light' | 'dark') => {
        const b = flatten(resolveColor(bg, t), '#ffffff');
        return contrast(flatten(resolveColor(fg, t), b), b);
      };
      return [label, r('light'), r('dark'), min] as const;
    }),
  );
  const fmt = (v: number, min: number) => (
    <span>
      {v.toFixed(2)}:1 <span className="docs-grade" data-pass={v >= min || undefined}>{v >= min ? (min === 3 ? '3:1' : v >= 7 ? 'AAA' : 'AA') : 'Fail'}</span>
    </span>
  );
  return <DataTable head={['Pair', 'Light', 'Dark']} mono={[]} rows={rows.map(([l, a, b, m]) => [l, fmt(a, m), fmt(b, m)])} />;
}

const EYEBROW = { en: 'Foundations', ko: '파운데이션' };

export function ColorPage() {
  const t = useT();
  const L = useL();
  return (
    <DocPage
      eyebrow={t(EYEBROW)}
      title={L('Color', '색상')}
      description={L(
        'Warm grays carry the interface, with one accent color (Butter #f2c230) and four status colors. Screens use semantic tokens only across Web, Android, and Apple.',
        '웜 그레이 중심의 무채색 위에 액센트 색상(Butter #f2c230) 하나와 상태 색상 4개를 씁니다. Web·Android·Apple 모두 시맨틱 토큰만 씁니다.',
      )}
    >
      <H2>{{ en: 'Usage', ko: '사용법' }}</H2>
      <PlatformCode
        webLang="css"
        composeLang="kotlin"
        swiftuiLang="swift"
        web={`.card {
  background: var(--color-surface);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
}`}
        compose={`Box(
    modifier = Modifier
        .background(HanaTheme.color.surface)
        .border(HanaTheme.border.thin, HanaTheme.color.border),
) {
    HText("Title", color = HanaTheme.color.textPrimary)
}`}
        swiftui={`@Environment(\\.hanaTheme) private var theme

Text("Title")
    .foregroundStyle(theme.color.textPrimary)
    .background(theme.color.surface)`}
      />
      <H2>{{ en: 'Semantic Tokens', ko: '시맨틱 토큰' }}</H2>
      <SemanticTable />
      <H2>{{ en: 'Contrast', ko: '대비' }}</H2>
      <P>{L('Measured against WCAG 2.2. Body text keeps at least 4.5:1 (AA).', 'WCAG 2.2 기준입니다. 본문은 4.5:1(AA) 이상을 지킵니다.')}</P>
      <ContrastTable />
      <H2>{{ en: 'Primitive Scales', ko: '프리미티브 스케일' }}</H2>
      <H3>{{ en: 'Neutral', ko: '무채색' }}</H3>
      <Scale name="Gray" prefix="gray" from={0} to={12} note={L('Light theme', '라이트 테마')} />
      <Scale name="Gray Dark" prefix="gray-dark" from={1} to={12} theme="dark" note={L('Dark theme, no pure black', '다크 테마. 순수 검정 없음')} />
      <H3>Accent</H3>
      <Scale name="Yellow" prefix="yellow" from={1} to={10} note="6 = Butter, accent" />
      <Scale name="Brand Gold" prefix="brand-gold" from={1} to={3} note={L('Hana logo only', 'Hana 로고 전용')} />
      <H3>{{ en: 'Status', ko: '상태' }}</H3>
      <Scale name="Green" prefix="green" from={1} to={10} note="success" />
      <Scale name="Orange" prefix="orange" from={1} to={10} note="warning" />
      <Scale name="Red" prefix="red" from={1} to={10} note="danger" />
      <Scale name="Blue" prefix="blue" from={1} to={10} note="info" />
      <H3>{{ en: 'Data Visualization', ko: '데이터 시각화' }}</H3>
      <Scale name="Chart" prefix="chart" from={1} to={8} />
    </DocPage>
  );
}

/* ── Typography ── */
const TYPE: [string, string, Localized][] = [
  ['display', 'Display', { en: '$1,284.00', ko: '128,400원' }],
  ['title-1', 'Title 1', { en: 'Settings', ko: '설정' }],
  ['title-2', 'Title 2', { en: 'This week', ko: '이번 주 요약' }],
  ['title-3', 'Title 3', { en: 'Notifications', ko: '알림' }],
  ['headline', 'Headline', { en: 'Recent activity', ko: '최근 활동' }],
  ['body-lg', 'Body Large', { en: 'All 3 files received. 파일을 모두 받았습니다.', ko: '파일 3개를 모두 받았습니다. Sync complete.' }],
  ['body', 'Body', { en: 'Next sync tomorrow at 06:00. 다음 동기화는 내일입니다.', ko: '다음 동기화는 내일 오전 6시입니다. Next run at 06:00.' }],
  ['label', 'Label', { en: 'Save changes', ko: '저장하기' }],
  ['callout', 'Callout', { en: 'Changed yesterday at 22:10', ko: '어제 22:10에 변경' }],
  ['caption', 'Caption', { en: 'Checked 3 min ago', ko: '3분 전 확인' }],
  ['caption-2', 'Caption 2', { en: 'BETA 0.4.0', ko: 'BETA 0.4.0' }],
];

export function TypographyPage() {
  const t = useT();
  const L = useL();
  const [platform] = usePlatform();
  const vals = useResolved(() =>
    TYPE.map(([k]) => ({
      size: readToken(`--text-${k}-size`).replace(/var\(--font-size-(\d+)\)/, '$1px'),
      lh: readToken(`--text-${k}-lh`),
      ls: readToken(`--text-${k}-ls`),
      w: readToken(`--text-${k}-weight`),
    })),
  );
  return (
    <DocPage
      eyebrow={t(EYEBROW)}
      title={L('Typography', '타이포그래피')}
      description={L(
        'Geist draws Latin letters and numerals; Pretendard draws Hangul. Body text is 14px/sp/pt and the type scale has 11 steps. Variable TTF fonts ship inside Android and Apple packages.',
        '라틴·숫자는 Geist, 한글은 Pretendard로 렌더링합니다. 본문 기본 크기는 14px/sp/pt이고 타입 스케일은 11단계입니다. Android·Apple 패키지에도 Variable TTF가 함께 번들됩니다.',
      )}
    >
      <H2>{{ en: 'Font Family', ko: '폰트 패밀리' }}</H2>
      <DataTable
        head={[{ en: 'Platform', ko: '플랫폼' }, 'Sans', 'Mono', { en: 'Scaling', ko: '동적 크기' }]}
        mono={[1, 2]}
        rows={[
          ['Web', "'Geist', 'Pretendard', system-ui", "'Geist Mono', ui-monospace", 'px / browser zoom'],
          ['Android (Compose)', 'Pretendard Variable TTF (HanaFonts.sans)', 'Geist Mono Variable TTF (HanaFonts.mono)', 'sp (Android fontScale)'],
          ['Apple (SwiftUI)', 'Geist Variable + CoreText cascade Pretendard Variable', 'Geist Mono Variable TTF', 'iOS Dynamic Type (@ScaledMetric) / macOS exact pt'],
        ]}
      />
      <div className="docs-specimen">
        <div className="docs-specimen-big">Aa 가나 123</div>
        <Text color="secondary">
          {L(
            'Geist and Pretendard share a baseline when mixed on one line. 한글과 영어가 한 줄에 섞여도 같은 높이에 놓입니다.',
            'Geist와 Pretendard가 한 줄에 섞여도 같은 기준선에 놓입니다. The quick brown fox jumps over the lazy dog.',
          )}
        </Text>
      </div>
      <H2>{{ en: 'Type Scale', ko: 'Type scale' }}</H2>
      <div className="docs-type-scale">
        {TYPE.map(([k, label, sample], i) => (
          <div key={k} className="docs-type-row">
            <div className="docs-type-meta">
              <div className="docs-type-name">{label}</div>
              <code>
                {vals[i]?.size} / {vals[i]?.lh} / {vals[i]?.w}
              </code>
            </div>
            <div className={`h-text-${k}`} style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {t(sample)}
            </div>
          </div>
        ))}
      </div>
      <DataTable
        head={[{ en: 'Style', ko: '스타일' }, 'Token', { en: 'Size', ko: '크기' }, { en: 'Line height', ko: '줄 높이' }, { en: 'Letter spacing', ko: '자간' }, { en: 'Weight', ko: '굵기' }]}
        mono={[1, 2, 3, 4, 5]}
        rows={TYPE.map(([k, label], i) => [label, formatToken(`--text-${k}-*`, platform), vals[i]?.size, vals[i]?.lh, vals[i]?.ls, vals[i]?.w])}
      />
      <H2>{{ en: 'Numbers & Usage', ko: '숫자 및 사용법' }}</H2>
      <PlatformCode
        web={`<Text variant="title-3" tabular>1,284.00</Text>
<Text variant="body" color="secondary">Next sync tomorrow at 06:00.</Text>`}
        compose={`HText("1,284.00", style = HTextVariant.Title3, tabular = true)
HText("Next sync tomorrow at 06:00.", style = HTextVariant.Body, tone = HTextTone.Secondary)`}
        swiftui={`HText("1,284.00", style: .title3, tabular: true)
HText("Next sync tomorrow at 06:00.", style: .body, tone: .secondary)
// Or apply to any SwiftUI Text:
Text("1,284.00").hanaText(HanaTheme.typography.title3, tabular: true)`}
      />
      <div className="docs-specimen">
        <Text tabular variant="title-3" as="div">
          1,111.11
        </Text>
        <Text tabular variant="title-3" as="div">
          8,888.88
        </Text>
      </div>
      <H2>{{ en: 'Line Breaking', ko: '줄바꿈' }}</H2>
      <P>
        {L(
          'Web sets word-break: keep-all for Hangul. Android uses LineBreak.Paragraph and Apple uses native CoreText Korean word wrapping.',
          'Web은 word-break: keep-all을 쓰고, Android는 LineBreak.Paragraph, Apple은 CoreText 한글 단어 줄바꿈을 따릅니다.',
        )}
      </P>
    </DocPage>
  );
}

/* ── Spacing ── */
const SPACE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const MULT = [0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 16];
export function SpacingPage() {
  const t = useT();
  const L = useL();
  const [platform] = usePlatform();
  const unit = useResolved(() => parseFloat(readToken('--space-unit')) || 4);
  const unitLabel = platform === 'compose' ? 'dp' : platform === 'swiftui' ? 'pt' : 'px';
  return (
    <DocPage
      eyebrow={t(EYEBROW)}
      title={L('Spacing', '간격')}
      description={L('Every space is a multiple of the 4px/dp/pt base unit across Web, Android, and Apple.', '모든 간격은 Web·Android·Apple 공통으로 4px/dp/pt 기본 단위의 배수입니다.')}
    >
      <H2>{{ en: 'Scale', ko: '스케일' }}</H2>
      <div className="docs-space-scale">
        {SPACE.map((s, i) => (
          <div key={s} className="docs-space-row">
            <code>{formatToken(`--space-${s}`, platform)}</code>
            <span>
              {Math.round(MULT[i] * unit * 10) / 10}
              {unitLabel}
            </span>
            <div className="docs-space-bar" style={{ width: `var(--space-${s})` }} />
          </div>
        ))}
      </div>
      <H2>{{ en: 'Sizing & Control Density', ko: '크기 및 컨트롤 밀도' }}</H2>
      <DataTable
        head={['Token', { en: 'Value', ko: '값' }, { en: 'Usage', ko: '사용법' }]}
        mono={[0, 1]}
        rows={[
          [formatToken('--size-control-sm', platform), `32${unitLabel}`, L('Dense desktop / macOS default / admin tables', '조밀한 데스크톱, macOS 기본, 관리자 표')],
          [formatToken('--size-control-md', platform), `40${unitLabel}`, L('Web, Android, iOS default control height', 'Web·Android·iOS 기본 컨트롤 높이')],
          [formatToken('--size-control-lg', platform), `52${unitLabel}`, L('Primary mobile CTA, large touch fields', '모바일 주요 CTA, 큰 터치 입력칸')],
          [formatToken('--size-touch-target', platform), `44${unitLabel}`, L('Minimum touch target on touch devices', '터치 기기 최소 터치 영역')],
          [formatToken('--size-icon-sm', platform) + ' / md / lg', `16 / 20 / 24${unitLabel}`, ''],
        ]}
      />
    </DocPage>
  );
}

/* ── Radius ── */
export function RadiusPage() {
  const t = useT();
  const L = useL();
  const [platform] = usePlatform();
  const scale = useResolved(() => parseFloat(readToken('--radius-scale')) || 1);
  const unitLabel = platform === 'compose' ? 'dp' : platform === 'swiftui' ? 'pt' : 'px';
  const r: [string, number, string][] = [
    ['xs', 6, 'Tag, Tooltip'],
    ['sm', 10, 'Small button, Menu item'],
    ['md', 14, 'Button, Input'],
    ['lg', 18, 'Popover, Banner, Toast'],
    ['xl', 22, 'Card'],
    ['2xl', 28, 'Dialog, Bottom Sheet'],
  ];
  return (
    <DocPage
      eyebrow={t(EYEBROW)}
      title={L('Radius', '곡률')}
      description={L('Generous radii by default. Scale all radii together with --radius-scale on Web or radiusScale on Compose and SwiftUI.', '큰 곡률을 기본으로 합니다. Web의 --radius-scale, Compose·SwiftUI의 radiusScale 하나로 전체 곡률을 함께 조정합니다.')}
    >
      <div className="docs-radius-grid">
        {r.map(([n, v, use]) => (
          <div key={n}>
            <div className="docs-radius-box" style={{ borderRadius: `var(--radius-${n})` }} />
            <code>{formatToken(`--radius-${n}`, platform)}</code>
            <div className="docs-radius-val">
              {Math.round(v * scale)}
              {unitLabel} <span>{use}</span>
            </div>
          </div>
        ))}
        <div>
          <div className="docs-radius-box" style={{ borderRadius: 'var(--radius-full)' }} />
          <code>{formatToken('--radius-full', platform)}</code>
          <div className="docs-radius-val">
            999{unitLabel} <span>Pill, Avatar, Switch</span>
          </div>
        </div>
      </div>
      <H2>{{ en: 'Usage', ko: '사용법' }}</H2>
      <PlatformCode
        webLang="css"
        composeLang="kotlin"
        swiftuiLang="swift"
        web={`.card { border-radius: var(--radius-xl); }
.compact { --radius-scale: 0.8; }`}
        compose={`Modifier.clip(RoundedCornerShape(HanaTheme.radius.xl))
// Scale globally:
HanaTheme(radiusScale = 0.8f) { App() }`}
        swiftui={`.clipShape(RoundedRectangle(cornerRadius: HanaTheme.radius.xl, style: .continuous))
// Scale globally:
HanaThemeProvider(radiusScale: 0.8) { ContentView() }`}
      />
    </DocPage>
  );
}

/* ── Elevation ── */
export function ElevationPage() {
  const t = useT();
  const L = useL();
  const [platform] = usePlatform();
  const levels = [
    ['--color-background', 'Level 0', 'Page'],
    ['--color-surface', 'Level 1', 'Card'],
    ['--color-surface-secondary', 'Level 2', 'Inset, Input'],
    ['--color-surface-overlay', 'Level 3', 'Popover, Dialog'],
  ];
  const pane = (theme: 'light' | 'dark') => (
    <div data-theme={theme} className="docs-theme-pane">
      <div className="docs-theme-pane-label">{theme === 'light' ? 'Light' : 'Dark'}</div>
      <div className="docs-elev-row">
        {levels.map(([tok, l, u], i) => (
          <div key={tok} className="docs-elev" style={{ background: `var(${tok})`, boxShadow: i === 3 ? 'var(--shadow-lg), inset 0 0 0 1px var(--color-border-overlay)' : i === 0 ? 'inset 0 0 0 1px var(--color-border)' : 'none' }}>
            <b>{l}</b>
            <span>{u}</span>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <DocPage
      eyebrow={t(EYEBROW)}
      title={L('Elevation', '엘리베이션')}
      description={L(
        'Light shows layers as white surfaces on the background; Dark shows them as lighter surfaces the closer they are. Multi-layer shadows are for overlays only.',
        '라이트 테마는 배경 위 흰 서피스로, 다크 테마는 앞에 있을수록 밝은 서피스로 계층을 표현합니다. 다중 그림자는 오버레이에만 씁니다.',
      )}
    >
      <H2>{{ en: 'Surface Levels', ko: '서피스 단계' }}</H2>
      <div className="docs-theme-compare">
        {pane('light')}
        {pane('dark')}
      </div>
      <H2>{{ en: 'Shadow', ko: '그림자' }}</H2>
      <div className="docs-elev-row">
        {['sm', 'md', 'lg'].map((s) => (
          <div key={s} className="docs-elev" style={{ background: 'var(--color-surface-overlay)', boxShadow: `var(--shadow-${s}), inset 0 0 0 1px var(--color-border-overlay)` }}>
            <b>{formatToken(`--shadow-${s}`, platform)}</b>
            <span>{s === 'sm' ? 'Segmented thumb' : s === 'md' ? L('Reserved', '예약') : L('All overlays', '오버레이 전체')}</span>
          </div>
        ))}
      </div>
      <H2>{{ en: 'Usage', ko: '사용법' }}</H2>
      <PlatformCode
        webLang="css"
        composeLang="kotlin"
        swiftuiLang="swift"
        web={`.popover {
  background: var(--color-surface-overlay);
  border: 1px solid var(--color-border-overlay);
  box-shadow: var(--shadow-lg);
}`}
        compose={`Box(
    modifier = Modifier
        .hanaShadow(HanaTheme.shadow.lg, cornerRadius = HanaTheme.radius.lg)
        .background(HanaTheme.color.surfaceOverlay, RoundedCornerShape(HanaTheme.radius.lg)),
)`}
        swiftui={`popoverContent
    .background(theme.color.surfaceOverlay)
    .clipShape(RoundedRectangle(cornerRadius: theme.radius.lg, style: .continuous))
    .hanaShadow(.lg)`}
      />
    </DocPage>
  );
}

/* ── Iconography ── */
const WEIGHTS: IconWeight[] = ['regular', 'bold', 'fill'];
export function IconographyPage() {
  const t = useT();
  const L = useL();
  const [platform] = usePlatform();
  const [weight, setWeight] = React.useState<IconWeight>('regular');
  const [size, setSize] = React.useState('24');
  const [brandVariant, setBrandVariant] = React.useState<'mono' | 'color'>('color');
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  const copyTile = async (key: string, snippet: string) => {
    if (!(await copyText(snippet))) return;
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((cur) => (cur === key ? null : cur)), 1100);
  };

  return (
    <DocPage
      eyebrow={t(EYEBROW)}
      title={L('Iconography', '아이콘')}
      description={L(
        'Hana UI ships 206 UI icons (Phosphor MIT, 3 weights) and 600 brand marks compiled from the same SVG source for Web, Android VectorDrawable, and Apple xcassets.',
        'Hana UI는 같은 SVG 원본에서 Web·Android VectorDrawable·Apple xcassets로 생성한 UI 아이콘 206종(3 굵기)과 브랜드 로고 600종을 제공합니다.',
      )}
    >
      <H2>{{ en: 'Usage', ko: '사용법' }}</H2>
      <PlatformCode
        web={`import { Icon, BrandIcon } from '@dokdo2013/hana-ui-react';

<Icon name="home" size="lg" />
<Icon name="home" size="lg" weight="fill" />  // selected
<BrandIcon name="github" variant="color" />`}
        compose={`import com.dokdo2013.hana.ui.icons.*
import com.dokdo2013.hana.ui.icons.brand.*

HIcon(HIconName.Home, size = HIconSize.Lg)
HIcon(HIconName.Home, size = HIconSize.Lg, weight = HIconWeight.Fill)
HBrandIcon(HBrandIconName.Github, color = true)`}
        swiftui={`import HanaUIIcons
import HanaUIBrandIcons

HIcon(.home, size: .lg)
HIcon(.home, size: .lg, weight: .fill)
HBrandIcon(.github, color: true)`}
      />
      <P>{t(S.clickToCopy)}</P>
      <H2>{{ en: 'Library', ko: '라이브러리' }}</H2>
      <div className="docs-icon-controls">
        <SegmentedControl aria-label="Weight" value={weight} onValueChange={(v) => setWeight(v as IconWeight)} items={WEIGHTS.map((w) => ({ value: w, label: w }))} />
        <SegmentedControl aria-label="Size" value={size} onValueChange={setSize} items={['16', '20', '24'].map((s) => ({ value: s, label: `${s}px` }))} />
      </div>
      <div className="docs-icon-grid">
        {iconNames.map((n) => {
          const k = `ui:${n}`;
          const snippet = iconCodeSnippet(n, weight, size, platform);
          return (
            <button
              key={n}
              type="button"
              className="docs-icon-cell"
              data-copied={copiedKey === k || undefined}
              title={snippet}
              onClick={() => copyTile(k, snippet)}
            >
              <Icon name={n} size={Number(size)} weight={weight} />
              <span>{copiedKey === k ? t(S.copied) : n}</span>
            </button>
          );
        })}
      </div>
      <H2>{{ en: 'Brand Marks', ko: '브랜드 로고' }}</H2>
      <div className="docs-icon-controls">
        <SegmentedControl aria-label="Variant" value={brandVariant} onValueChange={(v) => setBrandVariant(v as 'mono' | 'color')} items={[{ value: 'color', label: 'color' }, { value: 'mono', label: 'mono' }]} />
      </div>
      <div className="docs-brand-grid">
        {brandIconNames.map((n) => {
          const k = `brand:${n}`;
          const snippet = brandCodeSnippet(n, brandVariant, platform);
          return (
            <button
              key={n}
              type="button"
              className="docs-brand-tile"
              data-copied={copiedKey === k || undefined}
              title={snippet}
              onClick={() => copyTile(k, snippet)}
            >
              <BrandIcon name={n} size={76} variant={brandVariant} />
              <span>{copiedKey === k ? t(S.copied) : n}</span>
            </button>
          );
        })}
      </div>
      <H2>{{ en: 'Sizes', ko: '크기' }}</H2>
      <DataTable
        head={['Token', { en: 'Value', ko: '값' }, { en: 'Usage', ko: '사용법' }]}
        mono={[0, 1]}
        rows={[
          [formatToken('--size-icon-sm', platform), '16px / dp / pt', L('Small buttons, inline', 'Small button, inline')],
          [formatToken('--size-icon-md', platform), '20px / dp / pt', 'Button, Icon Button, Banner'],
          [formatToken('--size-icon-lg', platform), '24px / dp / pt', 'Tab Bar, List Row leading'],
        ]}
      />
    </DocPage>
  );
}

/* ── Motion ── */
function MotionDemo({ duration, easing }: { duration: string; easing: string }) {
  const [on, setOn] = React.useState(false);
  return (
    <button className="docs-motion-track" data-on={on || undefined} onClick={() => setOn(!on)} aria-label="Play">
      <span style={{ transition: `left var(${duration}) var(${easing})` }} />
    </button>
  );
}
export function MotionPage() {
  const t = useT();
  const L = useL();
  const [platform] = usePlatform();
  const durs = useResolved(() => ['instant', 'fast', 'base', 'slow'].map((d) => readToken(`--duration-${d}`)));
  return (
    <DocPage
      eyebrow={t(EYEBROW)}
      title={L('Motion', '모션')}
      description={L(
        'Motion is short and decelerating. Reduced motion settings (prefers-reduced-motion, Android animator duration scale, iOS/macOS accessibilityReduceMotion) stop continuous loops and disable non-essential transitions.',
        '짧고 감속하는 움직임을 씁니다. 움직임 줄이기 설정(prefers-reduced-motion, Android 애니메이션 배율, Apple accessibilityReduceMotion)이 켜지면 반복 모션이 멈추고 전환이 즉시 적용됩니다.',
      )}
    >
      <H2>{{ en: 'Duration', ko: '지속 시간' }}</H2>
      <div className="docs-motion-list">
        {['instant', 'fast', 'base', 'slow'].map((d, i) => (
          <div key={d} className="docs-motion-row">
            <code>{formatToken(`--duration-${d}`, platform)}</code>
            <span>{durs[i]}</span>
            <MotionDemo duration={`--duration-${d}`} easing="--easing-out" />
          </div>
        ))}
      </div>
      <H2>{{ en: 'Easing', ko: '가속도' }}</H2>
      <div className="docs-motion-list">
        {[
          ['standard', 'cubic-bezier(0.2, 0, 0, 1)', L('State changes', '상태 변화')],
          ['out', 'cubic-bezier(0.16, 1, 0.3, 1)', L('Entering elements', '들어오는 요소')],
          ['in', 'cubic-bezier(0.4, 0, 1, 1)', L('Exiting elements', '나가는 요소')],
          ['sheet', 'cubic-bezier(0.32, 0.72, 0, 1)', 'Bottom Sheet'],
        ].map(([e, v, u]) => (
          <div key={e} className="docs-motion-row">
            <code>{formatToken(`--easing-${e}`, platform)}</code>
            <span title={v}>{u}</span>
            <MotionDemo duration="--duration-slow" easing={`--easing-${e}`} />
          </div>
        ))}
      </div>
      <H2>{{ en: 'Usage & Reduced Motion', ko: '사용법 및 움직임 줄이기' }}</H2>
      <PlatformCode
        webLang="css"
        composeLang="kotlin"
        swiftuiLang="swift"
        web={`.panel {
  transition: transform var(--duration-base) var(--easing-out);
}
@media (prefers-reduced-motion: reduce) {
  .panel { transition: none; }
}`}
        compose={`val scale by animateFloatAsState(
    targetValue = if (pressed) HanaTheme.motion.scalePressed else 1f,
    animationSpec = tween(
        durationMillis = HanaTheme.motion.fastMs,
        easing = HanaTheme.motion.easingOut,
    ),
)`}
        swiftui={`@Environment(\\.accessibilityReduceMotion) private var reduceMotion

content
    .scaleEffect(isPressed ? HanaTheme.motion.scalePressed : 1)
    .hanaAnimation(
        HanaTheme.motion.easingOut.animation(duration: HanaTheme.motion.fast),
        value: isPressed,
        reduceMotion: reduceMotion
    )`}
      />
      <H2>{{ en: 'Press Feedback', ko: '터치 피드백' }}</H2>
      <P>
        {L(
          <>
            Buttons and interactive Cards shrink to <InlineCode>{formatToken('--scale-pressed', platform)}</InlineCode> (0.97) while pressed. On touch platforms, long press also triggers haptic feedback.
          </>,
          <>
            Button과 인터랙티브 Card는 누르는 동안 <InlineCode>{formatToken('--scale-pressed', platform)}</InlineCode>(0.97)로 줄어듭니다. 터치 기기에서는 길게 누를 때 햅틱 피드백이 함께 동작합니다.
          </>,
        )}
      </P>
    </DocPage>
  );
}

/* ── Layout ── */
export function LayoutPage() {
  const t = useT();
  const L = useL();
  const [platform] = usePlatform();
  const unitLabel = platform === 'compose' ? 'dp' : platform === 'swiftui' ? 'pt' : 'px';
  return (
    <DocPage
      eyebrow={t(EYEBROW)}
      title={L('Layout', '레이아웃')}
      description={L(
        'Window size classes unify responsive layouts across Web, Android phones/foldables/tablets, iPhone/iPad, and macOS windows.',
        '화면 너비 기반 window size class로 Web, Android 폰·폴더블·태블릿, iPhone·iPad, macOS 창의 반응형 레이아웃을 통일합니다.',
      )}
    >
      <H2>{{ en: 'Breakpoints', ko: 'Breakpoint' }}</H2>
      <DataTable
        head={['Size class', { en: 'Width', ko: '너비' }, { en: 'Navigation', ko: '내비게이션' }, 'Token']}
        mono={[1, 3]}
        rows={[
          ['Compact', `< 600${unitLabel}`, 'Tab Bar (Phone / folded Fold)', ''],
          ['Medium', `600 - 839${unitLabel}`, 'Sidebar Rail / Tab Bar (unfolded Fold / iPad split)', formatToken('--breakpoint-compact', platform)],
          ['Expanded', `>= 840${unitLabel}`, 'Sidebar (Tablet / iPad / macOS)', formatToken('--breakpoint-medium', platform)],
          ['Large', `>= 1200${unitLabel}`, L('Sidebar, fixed max content width', 'Sidebar, 본문 최대 폭 고정'), formatToken('--breakpoint-expanded', platform)],
        ]}
      />
      <H2>{{ en: 'Responsive Shell', ko: '반응형 셸' }}</H2>
      <PlatformCode
        web={`<AppShell sidebar={<Sidebar items={nav} />} bottomBar={<TabBar items={tabs} />}>
  <MainContent />
</AppShell>`}
        compose={`val windowClass = HanaWindowClass.fromWidth(maxWidth)
HAppShell(
    windowClass = windowClass,
    sidebar = { HSidebar(items = nav, selected = active, onSelect = ::select) },
    bottomBar = { HTabBar(items = tabs, selected = active, onSelect = ::select) },
) {
    MainContent()
}`}
        swiftui={`// Adapts automatically: TabBar on iPhone, Sidebar on iPad & macOS NavigationSplitView
HAppShell(
    items: navItems,
    selection: $selectedTab
) { tab in
    MainContent(tab: tab)
}`}
      />
      <H2>{{ en: 'Containers', ko: '컨테이너' }}</H2>
      <DataTable
        head={['Token', { en: 'Value', ko: '값' }, { en: 'Usage', ko: '사용법' }]}
        mono={[0, 1]}
        rows={[
          [formatToken('--container-narrow', platform), `720${unitLabel}`, L('Reading, chat', '읽기 화면, 대화')],
          [formatToken('--container-wide', platform), `1120${unitLabel}`, L('Dashboards, lists', '대시보드, 목록')],
        ]}
      />
      <H2>Z-index</H2>
      <DataTable
        head={['Token', { en: 'Value', ko: '값' }]}
        mono={[0, 1]}
        rows={[
          [formatToken('--z-index-base', platform), '0'],
          [formatToken('--z-index-sticky', platform), '10'],
          [formatToken('--z-index-nav', platform), '20'],
          [formatToken('--z-index-overlay', platform), '40'],
          [formatToken('--z-index-modal', platform), '50'],
          [formatToken('--z-index-popover', platform), '60'],
          [formatToken('--z-index-toast', platform), '70'],
          [formatToken('--z-index-tooltip', platform), '80'],
        ]}
      />
      <Callout>{L("CSS media queries can't read custom properties, so match the numeric thresholds above. Compose and SwiftUI read HanaTheme.layout directly.", 'CSS 미디어 쿼리는 사용자 지정 속성을 읽지 못하므로 위 숫자 기준을 맞춰 씁니다. Compose와 SwiftUI는 HanaTheme.layout을 직접 참조합니다.')}</Callout>
    </DocPage>
  );
}
