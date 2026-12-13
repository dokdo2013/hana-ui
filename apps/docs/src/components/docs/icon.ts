import type { ComponentDoc } from '../types';

const gallery = `function IconGallery() {
  const [query, setQuery] = useState('');
  const [weight, setWeight] = useState('regular');
  const [copied, setCopied] = useState(null);
  const q = query.trim().toLowerCase();
  const names = iconNames.filter((n) => !q || n.includes(q) || iconAliases[n].some((a) => a.toLowerCase().includes(q)));
  const copy = (n) => {
    const code = weight === 'regular' ? '<Icon name="' + n + '" />' : '<Icon name="' + n + '" weight="' + weight + '" />';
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
  return (
    <div style={{ display: 'grid', gap: 'var(--space-6)', width: '100%' }}>
      <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', alignItems: 'center' }}>
        <input type="search" aria-label="아이콘 찾기" placeholder="찾기" value={query} onChange={(e) => setQuery(e.target.value)} style={field} />
        <div role="radiogroup" aria-label="굵기" style={{ display: 'flex', padding: 'var(--space-1)', gap: 'var(--space-1)', borderRadius: 'var(--radius-sm)', background: 'var(--color-surface-secondary)' }}>
          {['regular', 'bold', 'fill'].map((w) => (
            <button key={w} type="button" role="radio" aria-checked={weight === w} onClick={() => setWeight(w)}
              style={{ height: 'var(--size-control-sm)', padding: '0 var(--space-5)', border: 0, borderRadius: 'var(--radius-xs)', font: 'inherit', fontSize: 'var(--text-callout-size)', cursor: 'pointer',
                background: weight === w ? 'var(--color-surface)' : 'transparent', color: weight === w ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', boxShadow: weight === w ? 'var(--shadow-sm)' : 'none' }}>
              {w}
            </button>
          ))}
        </div>
        <span style={{ color: 'var(--color-text-tertiary)', fontSize: 'var(--text-callout-size)' }}>{names.length}</span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(104px, 1fr))', gap: 'var(--space-2)' }}>
        {names.map((n) => (
          <button key={n} type="button" onClick={() => copy(n)} aria-label={n + ' 코드 복사'}
            style={{ display: 'grid', justifyItems: 'center', gap: 'var(--space-4)', padding: 'var(--space-6) var(--space-2) var(--space-5)', border: 0, borderRadius: 'var(--radius-sm)', background: 'transparent', color: 'var(--color-text-primary)', font: 'inherit', cursor: 'pointer' }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-state-hover)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}>
            <Icon name={n} weight={weight} size="lg" />
            <span style={{ fontSize: 'var(--text-caption-size)', color: copied === n ? 'var(--color-success-text)' : 'var(--color-text-secondary)', wordBreak: 'break-all', textAlign: 'center' }}>
              {copied === n ? '복사함' : n}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}`;

const doc: ComponentDoc = {
  order: 900,
  slug: 'icon',
  name: 'Icon',
  category: 'Data Display',
  description: 'Hana UI 아이콘 세트에서 이름으로 아이콘 하나를 렌더링합니다.',
  preview: `<div style={{ display: 'flex', gap: 20, alignItems: 'center', fontSize: 24 }}>
  <Icon name="search" />
  <Icon name="settings" />
  <Icon name="bell" />
  <Icon name="star" weight="fill" color="var(--color-accent)" />
  <Icon name="warning" weight="bold" color="var(--color-danger)" aria-label="경고" />
</div>`,
  usage: `import { Icon } from '@dokdo2013/hana-ui-react';

<Icon name="search" />`,
  examples: [
    {
      title: 'All icons',
      description: '이름이나 lucide·Material·Phosphor 이름으로 찾습니다. 누르면 코드를 복사합니다.',
      code: gallery,
      align: 'stretch',
    },
    {
      title: 'Weights',
      code: `<div style={{ display: 'flex', gap: 20, fontSize: 24 }}>
  <Icon name="home" weight="regular" />
  <Icon name="home" weight="bold" />
  <Icon name="home" weight="fill" />
</div>`,
    },
    {
      title: 'Sizes',
      description: 'sm·md·lg는 16·20·24px 토큰입니다. 기본은 1em이라 텍스트 크기를 따릅니다.',
      code: `<div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
  <Icon name="bell" size="sm" />
  <Icon name="bell" size="md" />
  <Icon name="bell" size="lg" />
  <Icon name="bell" size={32} />
</div>`,
    },
    {
      title: 'Color',
      code: `<div style={{ display: 'flex', gap: 20, fontSize: 24 }}>
  <Icon name="check-circle" weight="fill" color="var(--color-success)" />
  <Icon name="warning-circle" weight="fill" color="var(--color-warning)" />
  <Icon name="x-circle" weight="fill" color="var(--color-danger)" />
  <Icon name="info" weight="fill" color="var(--color-info)" />
</div>`,
    },
    {
      title: 'Inline with text',
      code: `<span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
  <Icon name="clock" /> 3분 전
</span>`,
    },
  ],
  anatomy: [['svg', 'viewBox 0 0 256 256, fill currentColor, 경로 하나']],
  props: [
    ['name', 'IconName', '', '필수. kebab-case 이름(자동완성). 목록은 iconNames'],
    ['weight', "'regular' | 'bold' | 'fill'", "'regular'", '선택된 상태는 fill'],
    ['size', "'sm' | 'md' | 'lg' | number | string", "'1em'", 'sm·md·lg는 --size-icon-sm/md/lg, 수는 px'],
    ['color', 'string', 'currentColor', 'CSS 색. 시맨틱 토큰을 씁니다'],
    ['aria-label', 'string', '', '있으면 role="img", 없으면 aria-hidden'],
    ['ref', 'Ref<SVGSVGElement>', '', ''],
    ['...svg props', 'SVGProps<SVGSVGElement>', '', 'className·style 등은 svg에 붙습니다'],
  ],
  accessibility: [
    '이름(aria-label)이 없으면 장식으로 보고 스크린 리더에서 숨깁니다. 옆에 텍스트가 있으면 그대로 둡니다.',
    '아이콘만 있는 버튼은 아이콘이 아니라 버튼(IconButton label)에 이름을 줍니다.',
  ],
  guidelines: [
    { kind: 'do', text: '크기는 16·20·24px(sm·md·lg) 셋 중에서 선택하고, 선택된 상태만 fill로 바꿉니다.' },
    { kind: 'do', text: '색은 텍스트 색을 따르게 두고, 상태를 보일 때만 시맨틱 색 토큰을 줍니다.', code: `<Icon name="warning" color="var(--color-danger)" />` },
    { kind: 'dont', text: '행마다 아이콘을 박스에 넣어 꾸미지 않습니다. 아이콘은 뜻을 더할 때만 둡니다.' },
    { kind: 'dont', text: '세트에 없는 아이콘을 다른 라이브러리에서 섞어 쓰지 않습니다. 필요하면 icons/ui/icons.json에 더합니다.' },
  ],
  tokens: ['--size-icon-sm', '--size-icon-md', '--size-icon-lg'],
};

export default doc;
