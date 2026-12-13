import * as React from 'react';
import { Button, Icon, SegmentedControl, copyText } from '@dokdo2013/hana-ui-react';
import { CodeBlock, DataTable, H2, P } from '../kit';
import { Live } from '../live';
import { S, useL, useT, type Localized } from '../i18n';
import {
  ACCENT_PRESETS,
  DEFAULT_ACCENT,
  FONT_PRESETS,
  GRAY_PRESETS,
  RADIUS_PRESETS,
  SCALING_PRESETS,
  SEMANTIC_COLORS,
  buildCss,
  exportDtcg,
  resolveColor,
  themeStore,
  useOverrides,
} from '../theme';

const EXAMPLE: Localized = {
  en: `<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12, width: '100%' }}>
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    <Card>
      <Stat label="This month" value="1,284" unit="USD" />
      <div style={{ height: 12 }} />
      <BarChart labels={['Mon','Tue','Wed','Thu','Fri','Sat','Sun']} values={[4, 7, 5, 9, 6, 2, 3]} highlight={3} height={96} />
    </Card>
    <Card padding="none">
      <ListRow leading={<Bell />} title="Notifications" trailing={<Switch defaultChecked />} />
      <Divider inset />
      <ListRow leading={<Lock />} title="Lock" subtitle="Changed yesterday at 22:10" chevron onClick={() => {}} />
      <Divider inset />
      <ListRow leading={<Folder />} title="Files" trailing={<Badge count={3} />} chevron onClick={() => {}} />
    </Card>
  </div>
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    <Banner tone="accent" action={<Button size="sm">Update</Button>}>A new version is available.</Banner>
    <Card>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <TextField label="Name" placeholder="Jane Kim" />
        <SegmentedControl block defaultValue="week" items={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]} />
        <Slider defaultValue={60} label="Volume" />
        <div>
          <Checkbox label="Photos" defaultChecked />
          <Checkbox label="Videos" />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button block>Save</Button>
          <Button variant="secondary" block>Cancel</Button>
        </div>
      </div>
    </Card>
  </div>
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    <Card>
      <Tabs items={[{ value: 'a', label: 'All', content: <Progress value={64} label="Uploading" valueText="64%" /> }, { value: 'b', label: 'Done', content: <Text color="secondary">12 items</Text> }]} />
    </Card>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      <Tag tone="accent">Accent</Tag><Tag tone="success">Success</Tag><Tag tone="warning">Warning</Tag><Tag tone="danger">Danger</Tag><Tag tone="info">Info</Tag>
    </div>
    <Message.Root role="user"><Message.Content>Where is the file I got yesterday?</Message.Content></Message.Root>
    <Message.Root role="assistant"><Message.Content>It is in Received Files.</Message.Content></Message.Root>
    <PromptInput.Root><PromptInput.Textarea /><PromptInput.Submit /></PromptInput.Root>
  </div>
</div>`,
  ko: `<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12, width: '100%' }}>
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    <Card>
      <Stat label="이번 달" value="128,400" unit="원" />
      <div style={{ height: 12 }} />
      <BarChart labels={['월','화','수','목','금','토','일']} values={[4, 7, 5, 9, 6, 2, 3]} highlight={3} height={96} />
    </Card>
    <Card padding="none">
      <ListRow leading={<Bell />} title="알림" trailing={<Switch defaultChecked />} />
      <Divider inset />
      <ListRow leading={<Lock />} title="잠금" subtitle="어제 22:10에 변경" chevron onClick={() => {}} />
      <Divider inset />
      <ListRow leading={<Folder />} title="파일" trailing={<Badge count={3} />} chevron onClick={() => {}} />
    </Card>
  </div>
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    <Banner tone="accent" action={<Button size="sm">업데이트</Button>}>새 버전이 있습니다.</Banner>
    <Card>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <TextField label="이름" placeholder="홍길동" />
        <SegmentedControl block defaultValue="week" items={[{ value: 'day', label: '일' }, { value: 'week', label: '주' }, { value: 'month', label: '월' }]} />
        <Slider defaultValue={60} label="볼륨" />
        <div>
          <Checkbox label="사진" defaultChecked />
          <Checkbox label="동영상" />
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button block>저장</Button>
          <Button variant="secondary" block>취소</Button>
        </div>
      </div>
    </Card>
  </div>
  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    <Card>
      <Tabs items={[{ value: 'a', label: '전체', content: <Progress value={64} label="업로드 중" valueText="64%" /> }, { value: 'b', label: '완료', content: <Text color="secondary">12개</Text> }]} />
    </Card>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      <Tag tone="accent">Accent</Tag><Tag tone="success">Success</Tag><Tag tone="warning">Warning</Tag><Tag tone="danger">Danger</Tag><Tag tone="info">Info</Tag>
    </div>
    <Message.Root role="user"><Message.Content>어제 받은 파일 어디 있어?</Message.Content></Message.Root>
    <Message.Root role="assistant"><Message.Content>받은 파일 폴더에 있습니다.</Message.Content></Message.Root>
    <PromptInput.Root><PromptInput.Textarea /><PromptInput.Submit /></PromptInput.Root>
  </div>
</div>`,
};

function Field({ label, children }: { label: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="themes-field">
      <div className="themes-label">{label}</div>
      {children}
    </div>
  );
}

function TokenRow({ name, theme }: { name: string; theme: 'light' | 'dark' }) {
  const o = useOverrides();
  const key = `${theme}:${name}`;
  const [v, setV] = React.useState('');
  React.useEffect(() => setV(resolveColor(name, theme)), [o, name, theme]);
  const hex = v.slice(0, 7);
  return (
    <div className="themes-token">
      <label className="themes-token-chip" data-theme={theme} style={{ background: `var(${name})` }}>
        <input type="color" value={/^#[0-9a-f]{6}$/i.test(hex) ? hex : '#000000'} onChange={(e) => themeStore.set(key, e.target.value)} aria-label={`${name} ${theme}`} />
      </label>
      <code>{v}</code>
      {o[key] && (
        <button className="themes-token-reset" onClick={() => themeStore.set(key, undefined)} aria-label={`Reset ${name}`} title="Reset">
          <Icon name="reset" />
        </button>
      )}
    </div>
  );
}

export function ThemesPage({ appearance, setAppearance }: { appearance: string; setAppearance: (v: string) => void }) {
  const t = useT();
  const L = useL();
  const o = useOverrides();
  const [copied, setCopied] = React.useState(false);
  const accent = o['meta:accent'] || DEFAULT_ACCENT;
  const fileRef = React.useRef<HTMLInputElement>(null);
  const count = Object.keys(o).length;
  const download = () => {
    const blob = new Blob([exportDtcg()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'hana.tokens.json';
    a.click();
  };
  const css = buildCss();
  return (
    <div className="themes">
      <div className="themes-head">
        <div>
          <h1 className="docs-h1">{t(S.themes)}</h1>
          <p className="docs-description">
            {L(
              'Pick an accent color, gray, radius, scaling and font. The whole site and every component update at once. Export the result as CSS or Design Tokens JSON.',
              '액센트 색상, 회색, 곡률, 스케일링, 폰트를 선택하면 사이트 전체와 모든 컴포넌트에 즉시 적용됩니다. 결과는 CSS나 Design Tokens JSON으로 내보냅니다.',
            )}
          </p>
        </div>
      </div>

      <div className="themes-layout">
        <aside className="themes-panel">
          <Field label={t(S.appearance)}>
            <SegmentedControl block aria-label={t(S.appearance)} value={appearance} onValueChange={setAppearance} items={[{ value: 'system', label: t(S.system) }, { value: 'light', label: t(S.light) }, { value: 'dark', label: t(S.dark) }]} />
          </Field>
          <Field label="Accent color">
            <div className="themes-swatches">
              {ACCENT_PRESETS.map((p) => (
                <button key={p.value} className="themes-swatch" data-active={accent.toLowerCase() === p.value || undefined} style={{ background: p.value }} title={`${p.name} ${p.value}`} onClick={() => themeStore.set('meta:accent', p.value === DEFAULT_ACCENT ? undefined : p.value)}>
                  {accent.toLowerCase() === p.value && <Icon name="check" weight="bold" />}
                </button>
              ))}
              <label className="themes-swatch themes-swatch-custom" title={L('Custom', '사용자 지정')}>
                <input type="color" aria-label={L('Custom accent color', '사용자 지정 액센트 색상')} value={accent} onChange={(e) => themeStore.set('meta:accent', e.target.value)} />
              </label>
            </div>
            <code className="themes-value">{accent}</code>
          </Field>
          <Field label="Gray">
            <SegmentedControl block aria-label="Gray" value={o['meta:gray'] || 'warm'} onValueChange={(v) => themeStore.set('meta:gray', v === 'warm' ? undefined : v)} items={Object.entries(GRAY_PRESETS).map(([k, g]) => ({ value: k, label: g.label }))} />
          </Field>
          <Field label="Radius">
            <div className="themes-options">
              {RADIUS_PRESETS.map((r) => {
                const active = String(r.value) === (o['meta:radius'] || '1');
                return (
                  <button key={r.label} data-active={active || undefined} onClick={() => themeStore.set('meta:radius', r.value === 1 ? undefined : String(r.value))}>
                    <span className="themes-radius-preview" style={{ borderTopLeftRadius: Math.min(16, r.value * 14) }} />
                    {r.label}
                  </button>
                );
              })}
            </div>
          </Field>
          <Field label="Scaling">
            <div className="themes-options">
              {SCALING_PRESETS.map((s) => {
                const active = String(s) === (o['meta:scaling'] || '1');
                return (
                  <button key={s} data-active={active || undefined} onClick={() => themeStore.set('meta:scaling', s === 1 ? undefined : String(s))}>
                    {Math.round(s * 100)}%
                  </button>
                );
              })}
            </div>
          </Field>
          <Field label="Font">
            <SegmentedControl block aria-label="Font" value={o['meta:font'] || 'geist'} onValueChange={(v) => themeStore.set('meta:font', v === 'geist' ? undefined : v)} items={Object.entries(FONT_PRESETS).map(([k, f]) => ({ value: k, label: f.label.replace(' + Pretendard', '') }))} />
          </Field>
          <div className="themes-actions">
            <Button
              variant="secondary"
              size="sm"
              icon={<Icon name={copied ? 'check' : 'copy'} />}
              disabled={!css}
              onClick={async () => {
                if (!(await copyText(css))) return;
                setCopied(true);
                setTimeout(() => setCopied(false), 1200);
              }}
            >
              {L('Copy CSS', 'CSS 복사')}
            </Button>
            <Button variant="secondary" size="sm" icon={<Icon name="download" />} onClick={download}>
              {L('Export JSON', 'JSON 내보내기')}
            </Button>
            <Button variant="secondary" size="sm" icon={<Icon name="upload" />} onClick={() => fileRef.current?.click()}>
              {L('Import', '가져오기')}
            </Button>
            <Button variant="ghost" size="sm" icon={<Icon name="reset" />} disabled={!count} onClick={() => themeStore.reset()}>
              {L('Reset', '초기화')}
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              hidden
              onChange={async (e) => {
                const f = e.target.files?.[0];
                if (!f) return;
                try {
                  const j = JSON.parse(await f.text());
                  // Keep reading the pre-rename DTCG namespace without using it in new exports.
                  const legacy = j.$extensions?.['hae\u006eu.overrides'];
                  themeStore.replace(j.$extensions?.['hana.overrides'] ?? legacy ?? j.overrides ?? {});
                } catch {
                  /* invalid file */
                }
              }}
            />
          </div>
        </aside>

        <div className="themes-preview">
          <Live code={t(EXAMPLE)} />
        </div>
      </div>

      <H2>{{ en: 'Generated CSS', ko: '생성된 CSS' }}</H2>
      {css ? <CodeBlock language="css" code={css} /> : <P>{L("You're using the default theme. Nothing has changed.", '기본 테마를 쓰고 있습니다. 바꾼 값이 없습니다.')}</P>}

      <H2>{{ en: 'Advanced: Semantic Tokens', ko: '고급: 시맨틱 토큰' }}</H2>
      <P>{L('Change each semantic token for Light and Dark separately. Click a color chip to open the color picker.', '시맨틱 토큰 하나하나를 라이트·다크 테마별로 직접 바꿉니다. 색상 칩을 누르면 색상 선택기가 열립니다.')}</P>
      <DataTable
        head={['Token', 'Light', 'Dark']}
        mono={[0]}
        rows={SEMANTIC_COLORS.map((n) => [n, <TokenRow name={n} theme="light" />, <TokenRow name={n} theme="dark" />])}
      />
    </div>
  );
}
