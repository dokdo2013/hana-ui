import * as React from 'react';
import { BrandIcon, Icon, SegmentedControl, Text, brandIconNames, iconNames, type IconWeight } from '@dokdo2013/hana-ui-react';
import { CodeBlock, DataTable, DocPage, H2, H3, InlineCode, P, Callout } from '../kit';
import { useL, useT, type Localized } from '../i18n';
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
  return <DataTable head={['Token', 'Light', 'Dark', 'Usage']} mono={[0, 1, 2]} rows={rows.map(({ n, l, d }) => [n, cell(l, 'light', n), cell(d, 'dark', n), t(USAGE[n] ?? '')])} />;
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
        'Warm grays carry the interface, with one accent color (Butter #f2c230) and four status colors. Screens use semantic tokens only.',
        '웜 그레이 중심의 무채색 위에 액센트 색상(Butter #f2c230) 하나와 상태 색상 4개를 씁니다. 화면에서는 시맨틱 토큰만 씁니다.',
      )}
    >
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
  ['caption-2', 'Caption 2', { en: 'BETA 0.2.0', ko: 'BETA 0.2.0' }],
];

export function TypographyPage() {
  const t = useT();
  const L = useL();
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
        'Geist draws Latin letters and numerals; Pretendard draws Hangul. Body text is 14px and the type scale has 11 steps.',
        '라틴 문자와 숫자는 Geist, 한글은 Pretendard로 렌더링합니다. 본문 기본 크기는 14px이고 타입 스케일은 11단계입니다.',
      )}
    >
      <H2>{{ en: 'Font Family', ko: '폰트 패밀리' }}</H2>
      <DataTable
        head={['Token', 'Stack', { en: 'Usage', ko: '사용법' }]}
        mono={[0, 1]}
        rows={[
          ['--font-sans', "'Geist', 'Pretendard', system-ui", L('All UI', 'UI 전체')],
          ['--font-mono', "'Geist Mono', ui-monospace", L('Code, IDs, hashes', '코드, ID, 해시')],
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
        head={[{ en: 'Style', ko: '스타일' }, { en: 'Token prefix', ko: '토큰 접두사' }, { en: 'Size', ko: '크기' }, { en: 'Line height', ko: '줄 높이' }, { en: 'Letter spacing', ko: '자간' }, { en: 'Weight', ko: '굵기' }]}
        mono={[1, 2, 3, 4, 5]}
        rows={TYPE.map(([k, label], i) => [label, `--text-${k}-*`, vals[i]?.size, vals[i]?.lh, vals[i]?.ls, vals[i]?.w])}
      />
      <H2>{{ en: 'Font Weight', ko: '폰트 굵기' }}</H2>
      <DataTable
        head={['Token', { en: 'Value', ko: '값' }, { en: 'Usage', ko: '사용법' }]}
        mono={[0, 1]}
        rows={[
          ['--font-weight-regular', '400', L('Body text', '본문')],
          ['--font-weight-medium', '500', L('Labels, low-emphasis buttons', '레이블, 강조가 약한 버튼')],
          ['--font-weight-semibold', '600', L('Headings, Button', '제목, Button')],
        ]}
      />
      <H2>{{ en: 'Numbers', ko: '숫자' }}</H2>
      <P>
        {L(
          <>
            Numbers use <InlineCode>font-variant-numeric: tabular-nums</InlineCode> so digits line up. It applies automatically with <InlineCode>{'<Text tabular>'}</InlineCode> and in Stat and numeric Table columns.
          </>,
          <>
            숫자는 <InlineCode>font-variant-numeric: tabular-nums</InlineCode>로 자릿수 폭을 맞춥니다. <InlineCode>{'<Text tabular>'}</InlineCode> 또는 Stat, Table의 숫자 열에 자동 적용됩니다.
          </>,
        )}
      </P>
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
          <>
            Korean text uses <InlineCode>word-break: keep-all</InlineCode> so lines never break in the middle of a word.
          </>,
          <>
            한글은 단어 중간에서 줄이 바뀌지 않도록 <InlineCode>word-break: keep-all</InlineCode>을 씁니다.
          </>,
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
  const unit = useResolved(() => parseFloat(readToken('--space-unit')) || 4);
  return (
    <DocPage eyebrow={t(EYEBROW)} title={L('Spacing', '간격')} description={L('Every space is a multiple of the 4px base unit.', '모든 간격은 4px 기본 단위의 배수입니다.')}>
      <H2>{{ en: 'Scale', ko: '스케일' }}</H2>
      <div className="docs-space-scale">
        {SPACE.map((s, i) => (
          <div key={s} className="docs-space-row">
            <code>--space-{s}</code>
            <span>{Math.round(MULT[i] * unit * 10) / 10}px</span>
            <div className="docs-space-bar" style={{ width: `var(--space-${s})` }} />
          </div>
        ))}
      </div>
      <H2>{{ en: 'Sizing', ko: '크기' }}</H2>
      <DataTable
        head={['Token', { en: 'Value', ko: '값' }, { en: 'Usage', ko: '사용법' }]}
        mono={[0, 1]}
        rows={[
          ['--size-control-sm', '32px', 'Small button, compact control'],
          ['--size-control-md', '40px', 'Button, Icon Button, Search Field'],
          ['--size-control-lg', '52px', 'Text Field, Select, Large button'],
          ['--size-touch-target', '44px', L('Minimum touch target', '최소 터치 영역')],
          ['--size-icon-sm / md / lg', '16 / 20 / 24px', ''],
        ]}
      />
    </DocPage>
  );
}

/* ── Radius ── */
export function RadiusPage() {
  const t = useT();
  const L = useL();
  const scale = useResolved(() => parseFloat(readToken('--radius-scale')) || 1);
  const r: [string, number, string][] = [
    ['xs', 6, 'Tag, Tooltip'],
    ['sm', 10, 'Small button, Menu item'],
    ['md', 14, 'Button, Input'],
    ['lg', 18, 'Popover, Banner, Toast'],
    ['xl', 22, 'Card'],
    ['2xl', 28, 'Dialog, Bottom Sheet'],
  ];
  return (
    <DocPage eyebrow={t(EYEBROW)} title={L('Radius', '곡률')} description={L('Generous radii by default. One value, --radius-scale, adjusts them all together.', '큰 곡률을 기본으로 합니다. --radius-scale 하나로 전체 곡률을 함께 조정합니다.')}>
      <div className="docs-radius-grid">
        {r.map(([n, v, use]) => (
          <div key={n}>
            <div className="docs-radius-box" style={{ borderRadius: `var(--radius-${n})` }} />
            <code>--radius-{n}</code>
            <div className="docs-radius-val">
              {Math.round(v * scale)}px <span>{use}</span>
            </div>
          </div>
        ))}
        <div>
          <div className="docs-radius-box" style={{ borderRadius: 'var(--radius-full)' }} />
          <code>--radius-full</code>
          <div className="docs-radius-val">
            999px <span>Pill, Avatar, Switch</span>
          </div>
        </div>
      </div>
    </DocPage>
  );
}

/* ── Elevation ── */
export function ElevationPage() {
  const t = useT();
  const L = useL();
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
        {levels.map(([t, l, u], i) => (
          <div key={t} className="docs-elev" style={{ background: `var(${t})`, boxShadow: i === 3 ? 'var(--shadow-lg), inset 0 0 0 1px var(--color-border-overlay)' : i === 0 ? 'inset 0 0 0 1px var(--color-border)' : 'none' }}>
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
        'Light shows layers as white surfaces on the background; Dark shows them as lighter surfaces the closer they are. Shadows are for overlays only.',
        '라이트 테마는 배경 위 흰 서피스로, 다크 테마는 앞에 있을수록 밝은 서피스로 계층을 표현합니다. 그림자는 오버레이에만 씁니다.',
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
            <b>--shadow-{s}</b>
            <span>{s === 'sm' ? 'Segmented thumb' : s === 'md' ? L('Reserved', '예약') : L('All overlays', '오버레이 전체')}</span>
          </div>
        ))}
      </div>
    </DocPage>
  );
}

/* ── Iconography ── */
const WEIGHTS: IconWeight[] = ['regular', 'bold', 'fill'];
export function IconographyPage() {
  const t = useT();
  const L = useL();
  const [weight, setWeight] = React.useState<IconWeight>('regular');
  const [size, setSize] = React.useState('24');
  const [brandVariant, setBrandVariant] = React.useState<'mono' | 'color'>('color');
  return (
    <DocPage
      eyebrow={t(EYEBROW)}
      title={L('Iconography', '아이콘')}
      description={L(
        'Hana UI ships its own icon set (drawn from Phosphor, MIT) and brand marks. Use regular by default and fill for selected states. Sizes are 16, 20 and 24px.',
        'Hana UI는 자체 아이콘 세트(원본 Phosphor, MIT)와 브랜드 로고를 가집니다. 기본 굵기는 regular, 선택된 상태는 fill입니다. 크기는 16, 20, 24px 세 가지만 씁니다.',
      )}
    >
      <H2>{{ en: 'Usage', ko: '사용법' }}</H2>
      <CodeBlock
        code={`import { Icon, BrandIcon } from '@dokdo2013/hana-ui-react';

<Icon name="home" size="lg" />
<Icon name="home" size="lg" weight="fill" />  // selected
<BrandIcon name="github" variant="color" />`}
      />
      <P>
        {L(
          <>
            Icons are also generated for Android (VectorDrawable) and iOS (asset catalog) under the same names. Import from <InlineCode>@dokdo2013/hana-ui-react</InlineCode>, not from an icon library.
          </>,
          <>
            Android(VectorDrawable)와 iOS(asset catalog)에도 같은 이름으로 생성됩니다. 아이콘 라이브러리가 아니라 <InlineCode>@dokdo2013/hana-ui-react</InlineCode>에서 가져옵니다.
          </>,
        )}
      </P>
      <H2>{{ en: 'Library', ko: '라이브러리' }}</H2>
      <div className="docs-icon-controls">
        <SegmentedControl aria-label="Weight" value={weight} onValueChange={(v) => setWeight(v as IconWeight)} items={WEIGHTS.map((w) => ({ value: w, label: w }))} />
        <SegmentedControl aria-label="Size" value={size} onValueChange={setSize} items={['16', '20', '24'].map((s) => ({ value: s, label: `${s}px` }))} />
      </div>
      <div className="docs-icon-grid">
        {iconNames.map((n) => (
          <div key={n} className="docs-icon-cell">
            <Icon name={n} size={Number(size)} weight={weight} />
            <span>{n}</span>
          </div>
        ))}
      </div>
      <H2>{{ en: 'Brand Marks', ko: '브랜드 로고' }}</H2>
      <div className="docs-icon-controls">
        <SegmentedControl aria-label="Variant" value={brandVariant} onValueChange={(v) => setBrandVariant(v as 'mono' | 'color')} items={[{ value: 'color', label: 'color' }, { value: 'mono', label: 'mono' }]} />
      </div>
      <div className="docs-brand-grid">
        {brandIconNames.map((n) => (
          <div key={n} className="docs-brand-tile">
            <BrandIcon name={n} size={76} variant={brandVariant} />
            <span>{n}</span>
          </div>
        ))}
      </div>
      <H2>{{ en: 'Sizes', ko: '크기' }}</H2>
      <DataTable
        head={['Token', { en: 'Value', ko: '값' }, { en: 'Usage', ko: '사용법' }]}
        mono={[0, 1]}
        rows={[
          ['--size-icon-sm', '16px', L('Small buttons, inline', 'Small button, inline')],
          ['--size-icon-md', '20px', 'Button, Icon Button, Banner'],
          ['--size-icon-lg', '24px', 'Tab Bar, List Row leading'],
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
  const durs = useResolved(() => ['instant', 'fast', 'base', 'slow'].map((d) => readToken(`--duration-${d}`)));
  return (
    <DocPage
      eyebrow={t(EYEBROW)}
      title={L('Motion', '모션')}
      description={L(
        'Motion is short and decelerating. Click a track to play it. With prefers-reduced-motion on, every transition becomes effectively instant.',
        '짧고 감속하는 움직임을 씁니다. 트랙을 누르면 재생됩니다. prefers-reduced-motion이 켜져 있으면 모든 트랜지션이 사실상 0이 됩니다.',
      )}
    >
      <H2>{{ en: 'Duration', ko: '지속 시간' }}</H2>
      <div className="docs-motion-list">
        {['instant', 'fast', 'base', 'slow'].map((d, i) => (
          <div key={d} className="docs-motion-row">
            <code>--duration-{d}</code>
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
            <code>--easing-{e}</code>
            <span title={v}>{u}</span>
            <MotionDemo duration="--duration-slow" easing={`--easing-${e}`} />
          </div>
        ))}
      </div>
      <H2>{{ en: 'Press Feedback', ko: '터치 피드백' }}</H2>
      <P>
        {L(
          <>
            Buttons and interactive Cards shrink to <InlineCode>--scale-pressed</InlineCode> (0.97) while pressed.
          </>,
          <>
            Button과 인터랙티브 Card는 터치하는 동안 <InlineCode>--scale-pressed</InlineCode>(0.97)로 줄어듭니다.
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
  return (
    <DocPage eyebrow={t(EYEBROW)} title={L('Layout', '레이아웃')} description={L('Window size classes follow the width of the screen.', '화면 너비에 따라 window size class를 씁니다.')}>
      <H2>{{ en: 'Breakpoints', ko: 'Breakpoint' }}</H2>
      <DataTable
        head={['Size class', { en: 'Width', ko: '너비' }, { en: 'Navigation', ko: '내비게이션' }, 'Token']}
        mono={[1, 3]}
        rows={[
          ['Compact', '< 600px', 'Tab Bar', ''],
          ['Medium', '600 – 839px', 'Tab Bar', '--breakpoint-compact'],
          ['Expanded', '≥ 840px', 'Sidebar', '--breakpoint-medium'],
          ['Large', '≥ 1200px', L('Sidebar, fixed max content width', 'Sidebar, 본문 최대 폭 고정'), '--breakpoint-expanded'],
        ]}
      />
      <H2>{{ en: 'Containers', ko: '컨테이너' }}</H2>
      <DataTable
        head={['Token', { en: 'Value', ko: '값' }, { en: 'Usage', ko: '사용법' }]}
        mono={[0, 1]}
        rows={[
          ['--container-narrow', '720px', L('Reading, chat', '읽기 화면, 대화')],
          ['--container-wide', '1120px', L('Dashboards, lists', '대시보드, 목록')],
        ]}
      />
      <H2>Z-index</H2>
      <DataTable
        head={['Token', { en: 'Value', ko: '값' }]}
        mono={[0, 1]}
        rows={[
          ['--z-index-base', '0'],
          ['--z-index-sticky', '10'],
          ['--z-index-nav', '20'],
          ['--z-index-overlay', '40'],
          ['--z-index-modal', '50'],
          ['--z-index-popover', '60'],
          ['--z-index-toast', '70'],
          ['--z-index-tooltip', '80'],
        ]}
      />
      <Callout>{L("Media queries can't read CSS custom properties, so write breakpoint values to match this table.", '미디어 쿼리에서는 CSS 사용자 지정 속성을 읽을 수 없으므로 브레이크포인트 값은 이 표에 맞춰 씁니다.')}</Callout>
    </DocPage>
  );
}
