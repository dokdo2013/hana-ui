import type { ComponentDoc } from '../types';

const gallery = `function BrandGallery() {
  const [query, setQuery] = useState('');
  const [variant, setVariant] = useState('color');
  const [category, setCategory] = useState('all');
  const [copied, setCopied] = useState(null);
  const q = query.trim().toLowerCase();
  const keys = (n) => [n, brandIcons[n].title, ...brandIcons[n].aliases].map((key) => key.toLowerCase());
  const scoped = brandIconNames.filter((n) => category === 'all' || brandIcons[n].category === category);
  const exact = q ? scoped.filter((n) => keys(n).includes(q)) : [];
  const names = exact.length ? exact : scoped.filter((n) => !q || keys(n).some((key) => key.includes(q)));
  const groups = Object.keys(brandCategories)
    .map((c) => [c, names.filter((n) => brandIcons[n].category === c).sort((a, b) => brandIcons[a].title.localeCompare(brandIcons[b].title))])
    .filter(([, list]) => list.length);
  const copy = (n) => {
    const code = variant === 'mono' ? '<BrandIcon name="' + n + '" />' : '<BrandIcon name="' + n + '" variant="' + variant + '" />';
    copyText(code).then((ok) => {
      if (!ok) return;
      setCopied(n);
      setTimeout(() => setCopied((c) => (c === n ? null : c)), 1200);
    });
  };
  const field = {
    flex: '1 1 220px', height: 'var(--size-control-md)', padding: '0 var(--space-5)', borderRadius: 'var(--radius-sm)',
    border: 'var(--border-width-thin) solid var(--color-border)', background: 'var(--color-surface)', color: 'var(--color-text-primary)',
    font: 'inherit', fontSize: 'var(--text-body-size)',
  };
  const seg = (on) => ({
    height: 'var(--size-control-sm)', padding: '0 var(--space-5)', border: 0, borderRadius: 'var(--radius-xs)', font: 'inherit', fontSize: 'var(--text-callout-size)', cursor: 'pointer', whiteSpace: 'nowrap',
    background: on ? 'var(--color-surface)' : 'transparent', color: on ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', boxShadow: on ? 'var(--shadow-sm)' : 'none',
  });
  const track = { display: 'flex', flexWrap: 'wrap', padding: 'var(--space-1)', gap: 'var(--space-1)', borderRadius: 'var(--radius-sm)', background: 'var(--color-surface-secondary)' };
  return (
    <div style={{ display: 'grid', gap: 'var(--space-6)', width: '100%' }}>
      <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', alignItems: 'center' }}>
        <input type="search" aria-label="로고 찾기" placeholder="이름·별칭으로 찾기" value={query} onChange={(e) => setQuery(e.target.value)} style={field} />
        <div role="radiogroup" aria-label="변형" style={track}>
          {['mono', 'color'].map((v) => (
            <button key={v} type="button" role="radio" aria-checked={variant === v} onClick={() => setVariant(v)} style={seg(variant === v)}>{v}</button>
          ))}
        </div>
        <span style={{ color: 'var(--color-text-tertiary)', fontSize: 'var(--text-callout-size)', fontVariantNumeric: 'tabular-nums' }}>{names.length}</span>
      </div>
      <div role="radiogroup" aria-label="분류" style={{ ...track, justifySelf: 'start' }}>
        {[['all', '전체'], ...Object.entries(brandCategories)].map(([c, label]) => (
          <button key={c} type="button" role="radio" aria-checked={category === c} onClick={() => setCategory(c)} style={seg(category === c)}>{label}</button>
        ))}
      </div>
      {groups.length === 0 && <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>맞는 로고가 없습니다.</p>}
      {groups.map(([c, list]) => (
        <section key={c} style={{ display: 'grid', gap: 'var(--space-3)' }}>
          <h3 style={{ margin: 0, fontSize: 'var(--text-callout-size)', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
            {brandCategories[c]} <span style={{ fontWeight: 400, color: 'var(--color-text-tertiary)' }}>{list.length}</span>
          </h3>
          <div className="docs-brand-grid">
            {list.map((n) => (
              <button key={n} type="button" onClick={() => copy(n)} aria-label={brandIcons[n].title + ' 코드 복사'} className="docs-brand-tile">
                <BrandIcon name={n} variant={variant} size={76} />
                <span style={{ fontSize: 'var(--text-caption-size)', color: copied === n ? 'var(--color-success-text)' : 'var(--color-text-secondary)', textAlign: 'center' }}>
                  {copied === n ? '복사함' : brandIcons[n].title}
                </span>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}`;

const doc: ComponentDoc = {
  order: 910,
  slug: 'brand-icon',
  name: 'Brand Icon',
  category: 'Data Display',
  description: '공급사·서비스의 브랜드 로고를 단색이나 공식 색으로 렌더링합니다.',
  preview: `<div style={{ display: 'grid', gap: 16 }}>
  <div style={{ display: 'flex', gap: 20, alignItems: 'center', fontSize: 28 }}>
    <BrandIcon name="openai" />
    <BrandIcon name="claude" />
    <BrandIcon name="gemini" />
    <BrandIcon name="deepseek" />
    <BrandIcon name="github" />
    <BrandIcon name="hana" />
    <BrandIcon name="kakaotalk" />
    <BrandIcon name="docker" />
  </div>
  <div style={{ display: 'flex', gap: 20, alignItems: 'center', fontSize: 28 }}>
    <BrandIcon name="openai" variant="color" />
    <BrandIcon name="claude" variant="color" />
    <BrandIcon name="gemini" variant="color" />
    <BrandIcon name="deepseek" variant="color" />
    <BrandIcon name="github" variant="color" />
    <BrandIcon name="hana" variant="color" />
    <BrandIcon name="kakaotalk" variant="color" />
    <BrandIcon name="docker" variant="color" />
  </div>
</div>`,
  usage: `import { BrandIcon, resolveBrandIcon } from '@dokdo2013/hana-ui-react';

<BrandIcon name="claude" variant="color" />

// 공급사 id(opencode-go2, agy-cli, gemini-credits …)로 로고 찾기
const name = resolveBrandIcon(provider);
{name && <BrandIcon name={name} />}`,
  examples: [
    {
      title: 'All marks',
      description: '이름·별칭으로 찾습니다. 누르면 코드를 복사합니다.',
      code: gallery,
      align: 'stretch',
    },
    {
      title: 'By category',
      description: 'brandIcons[name].category로 묶습니다. 분류 이름은 brandCategories에 있습니다.',
      code: `<div style={{ display: 'grid', gap: 12 }}>
  {['ai', 'dev', 'messenger', 'payment', 'home'].map((c) => (
    <div key={c} style={{ display: 'flex', gap: 16, alignItems: 'center', fontSize: 24 }}>
      <span style={{ width: 96, fontSize: 'var(--text-callout-size)', color: 'var(--color-text-secondary)' }}>{brandCategories[c]}</span>
      {brandIconNames.filter((n) => brandIcons[n].category === c).slice(0, 8).map((n) => (
        <BrandIcon key={n} name={n} variant="color" aria-label={brandIcons[n].title} />
      ))}
    </div>
  ))}
</div>`,
    },
    {
      title: 'Our providers',
      description: 'AI 분류 안에서 하나 하네스가 쓰는 공급사와 모델 제작사입니다. 공급사 id를 resolveBrandIcon으로 로고 이름으로 바꿉니다.',
      code: `<div style={{ display: 'grid', gap: 12 }}>
  {[
    ['공급사', ['claude', 'chatgpt', 'gemini-credits', 'agy', 'commandcode', 'opencode-go', 'opendesign', 'opengateway', 'openrouter', 'kimi', 'mistral-vibe', 'hermes', 'hana-local']],
    ['제작사', ['anthropic', 'openai', 'google', 'deepseek', 'moonshot', 'xai', 'upstage', 'kt', 'hana']],
  ].map(([label, ids]) => (
    <div key={label} style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap', fontSize: 24 }}>
      <span style={{ width: 64, fontSize: 'var(--text-callout-size)', color: 'var(--color-text-secondary)' }}>{label}</span>
      {ids.map((id) => {
        const name = resolveBrandIcon(id);
        return <BrandIcon key={id} name={name} variant="color" aria-label={brandIcons[name].title} />;
      })}
    </div>
  ))}
</div>`,
    },
    {
      title: 'Variants',
      description: 'mono는 텍스트 색, color는 공식 색입니다. 검정 계열 로고는 다크 테마에서 color가 다크용으로 바뀝니다.',
      code: `<div style={{ display: 'flex', gap: 20, alignItems: 'center', fontSize: 28 }}>
  <BrandIcon name="google" variant="mono" />
  <BrandIcon name="google" variant="color" />
  <BrandIcon name="meta" variant="color" />
  <BrandIcon name="mistral" variant="color" />
  <BrandIcon name="anthropic" variant="color" />
  <BrandIcon name="openrouter" variant="color" />
</div>`,
    },
    {
      title: 'On dark surface',
      code: `<div style={{ display: 'flex', gap: 20, padding: 16, borderRadius: 14, background: 'var(--color-surface-inverse)', fontSize: 28 }}>
  <BrandIcon name="openai" variant="on-dark" />
  <BrandIcon name="github" variant="on-dark" />
  <BrandIcon name="x" variant="on-dark" />
  <BrandIcon name="notion" variant="on-dark" />
</div>`,
    },
    {
      title: 'With a label',
      description: '옆에 이름 텍스트가 있으면 aria-label 없이 둡니다.',
      code: `<span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
  <BrandIcon name="anthropic" size="md" /> Claude Opus
</span>`,
    },
  ],
  anatomy: [['svg', '로고마다 viewBox(둘레 여백 포함), 단색은 fill currentColor']],
  props: [
    ['name', 'BrandIconName', '', '필수. 목록은 brandIconNames, 색·분류·출처는 brandIcons[name], 분류 이름은 brandCategories'],
    ['variant', "'mono' | 'color' | 'on-dark'", "'mono'", 'color에 공식 색이 없는 로고는 mono로 렌더링합니다'],
    ['size', "'sm' | 'md' | 'lg' | number | string", "'1em'", 'Icon과 같습니다'],
    ['aria-label', 'string', '', '있으면 role="img", 없으면 aria-hidden'],
    ['ref', 'Ref<SVGSVGElement>', '', ''],
  ],
  accessibility: ['로고만 있고 옆에 이름이 없으면 aria-label에 회사·서비스 이름을 줍니다.'],
  guidelines: [
    { kind: 'do', text: '목록·메뉴처럼 여러 로고가 나란히 있으면 mono로 맞춥니다. 로고 하나가 주인공일 때만 color를 씁니다.' },
    { kind: 'do', text: '어느 회사·서비스의 것인지 알아보게 하는 표시로만 씁니다.' },
    { kind: 'dont', text: '로고 색·모양을 바꾸거나 다른 로고와 합치지 않습니다.' },
    { kind: 'do', text: '공급사·제작사 id는 resolveBrandIcon으로 로고 이름을 찾습니다. 계정 번호(opencode-go2)와 상품 이름(mistral-vibe)도 같은 회사 로고로 이어집니다.' },
    { kind: 'dont', text: '출처(CC0·MIT, 없으면 회사가 자기 사이트에 올린 SVG, 자체)가 없는 로고를 더하지 않습니다. 래스터만 있으면 따라 그리지 않고 뺍니다. 새 로고는 icons/brand/brands.json에 출처·받은 날짜·분류와 함께 넣습니다.' },
    { kind: 'dont', text: '가로로 긴 텍스트 로고(워드마크)를 정사각 영역에 넣지 않습니다. 심볼 마크가 없는 브랜드는 목록에서 뺐습니다(brands.json excluded).' },
  ],
  tokens: ['--size-icon-sm', '--size-icon-md', '--size-icon-lg'],
};

export default doc;
