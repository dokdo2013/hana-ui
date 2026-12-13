import type { ComponentDoc } from '../types';
import { tr } from '../l10n';

const doc: ComponentDoc = {
  order: 0,
  slug: 'button',
  name: 'Button',
  category: 'Actions',
  description: { en: 'Runs an action or takes people to another page.', ko: '동작을 실행하거나 다른 화면으로 이동하는 버튼입니다.' },
  preview: tr(`<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
  <Button>«Save|저장»</Button>
  <Button variant="secondary">«Cancel|취소»</Button>
  <Button variant="outline" icon={<ArrowClockwise />}>«Refresh|새로고침»</Button>
</div>`),
  usage: `import { Button } from '@dokdo2013/hana-ui-react';

<Button onClick={save}>Save</Button>
<Button variant="outline" href="/kb">KB</Button>`,
  examples: [
    {
      title: 'Variants',
      description: {
        en: 'Use primary for the single most important action on a screen. Outline is for secondary actions inside cards and tables; ghost is a light, text-only action.',
        ko: 'primary는 화면에서 가장 중요한 동작 하나에만 씁니다. outline은 카드·표 안의 보조 동작, ghost는 텍스트만 있는 가벼운 동작입니다.',
      },
      code: `<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
  <Button variant="primary">Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="outline">Outline</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="danger">Danger</Button>
  <Button variant="inverse">Inverse</Button>
</div>`,
    },
    {
      title: 'Sizes',
      description: 'xs 28, sm 32, md 40, lg 52px.',
      code: `<div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
  <Button size="xs" variant="outline">XSmall</Button>
  <Button size="sm" variant="outline">Small</Button>
  <Button size="md" variant="outline">Medium</Button>
  <Button size="lg" variant="outline">Large</Button>
</div>`,
    },
    {
      title: 'Pill',
      description: { en: 'Use the pill shape for small inline actions and approval buttons.', ko: '작은 인라인 동작이나 승인 버튼은 pill 모양으로 씁니다.' },
      code: tr(`<div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
  <Button size="xs" shape="pill" variant="outline">«Open|열기»</Button>
  <Button size="xs" shape="pill">«Allow|허용»</Button>
  <Button size="sm" shape="pill" variant="secondary">«Deny|거절»</Button>
</div>`),
    },
    {
      title: 'Danger Text',
      description: {
        en: 'tone="danger" turns the label of ghost, outline and secondary buttons red. Use it when an irreversible action is not the main action on the screen.',
        ko: 'tone="danger"는 ghost·outline·secondary 버튼의 레이블을 빨갛게 합니다. 되돌릴 수 없는 동작이 화면에서 주인공이 아닐 때 씁니다.',
      },
      code: tr(`<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
  <Button variant="ghost" tone="danger">«Clear history|기록 초기화»</Button>
  <Button variant="outline" tone="danger" icon={<Trash />}>«Delete|삭제»</Button>
  <Button variant="secondary" tone="danger">«Disconnect|연결 끊기»</Button>
</div>`),
    },
    {
      title: 'Link',
      description: {
        en: 'With href, the button renders an <a>. Pass router links through render, for example render={<Link href="/kb" />}.',
        ko: 'href를 주면 <a>로 렌더링합니다. 라우터 링크는 render로 넘깁니다(예시: render={<Link href="/kb" />}).',
      },
      code: tr(`<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
  <Button variant="outline" href="#/components/button" iconEnd={<ArrowSquareOut />}>«Open chat|대화 열기»</Button>
  <Button variant="ghost" render={<a href="#/components/icon-button" />}>Icon Button</Button>
</div>`),
    },
    {
      title: 'With Icon',
      code: tr(`<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
  <Button icon={<Plus weight="bold" />}>«New|새로 만들기»</Button>
  <Button variant="secondary" iconEnd={<CaretRight weight="bold" />}>«Next|다음»</Button>
  <Button variant="outline" icon={<Gear />} aria-label="«Settings|설정»" />
</div>`),
    },
    {
      title: 'Shortcut',
      description: { en: 'Pass a string to shortcut and it renders as a Kbd that follows the button text color.', ko: 'shortcut에 문자열을 주면 버튼 텍스트 색을 따르는 Kbd로 렌더링합니다.' },
      code: tr(`<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
  <Button variant="outline" shortcut="K" aria-keyshortcuts="K">«Keep|보존»</Button>
  <Button variant="secondary" shortcut="⌘K" aria-keyshortcuts="Meta+K" icon={<MagnifyingGlass />}>«Find|찾기»</Button>
  <Button shortcut="↵">«Send|보내기»</Button>
</div>`),
    },
    {
      title: 'Pressed',
      description: {
        en: 'Give a toggle button aria-pressed and it switches to a subtle accent background. Use Toggle when the button should hold its own state.',
        ko: '켜고 끄는 버튼은 aria-pressed를 주면 옅은 액센트 배경으로 바뀝니다. 상태를 스스로 쥐려면 Toggle을 씁니다.',
      },
      code: tr(`function Example() {
  const [on, setOn] = useState(true);
  return (
    <Button variant="outline" icon={<SteeringWheel />} aria-pressed={on} onClick={() => setOn(!on)}>
      «Autopilot|자율 주행»
    </Button>
  );
}`),
    },
    {
      title: 'On Media',
      description: {
        en: 'tone="on-media" is for buttons over video and photos. It uses a dark translucent background on both light and dark images.',
        ko: 'tone="on-media"는 영상·사진 위에 얹는 버튼입니다. 밝은 이미지와 어두운 이미지 모두에서 어두운 반투명 배경을 씁니다.',
      },
      code: tr(`<div style={{ position: 'relative', width: 320, maxWidth: '100%', height: 180, borderRadius: 14, overflow: 'hidden', background: 'linear-gradient(135deg, #8b7f6f, #3b342d)' }}>
  <div style={{ position: 'absolute', left: 12, bottom: 12, display: 'flex', gap: 8 }}>
    <Button size="sm" shape="pill" variant="secondary" tone="on-media" icon={<Play weight="fill" />}>«Play|재생»</Button>
    <Button size="sm" shape="pill" variant="outline" tone="on-media">1.5x</Button>
    <Button size="sm" variant="ghost" tone="on-media">«Skip|건너뛰기»</Button>
  </div>
</div>`),
    },
    {
      title: 'Loading',
      description: { en: 'While loading, the button keeps its width, shows a spinner and cannot be pressed again.', ko: 'loading 중에는 너비를 유지한 채 스피너를 보이고 다시 누를 수 없게 합니다.' },
      code: tr(`<div style={{ display: 'flex', gap: 8 }}>
  <Button loading>«Save|저장»</Button>
  <Button variant="outline" loading icon={<ArrowClockwise />}>«Refresh|새로고침»</Button>
</div>`),
    },
    {
      title: 'Disabled',
      code: tr(`<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
  <Button disabled>«Save|저장»</Button>
  <Button variant="outline" disabled>«Open|열기»</Button>
  <Button variant="ghost" disabled>«Later|나중에»</Button>
  <Button variant="outline" href="#/" disabled>«Link|링크»</Button>
</div>`),
    },
    {
      title: 'Full Width',
      align: 'stretch',
      code: tr(`<div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%', maxWidth: 360 }}>
  <Button size="lg" block>«Continue|계속하기»</Button>
  <Button size="lg" variant="secondary" block>«Later|나중에»</Button>
</div>`),
    },
  ],
  anatomy: [
    ['Container', { en: 'The pressable area with background, border and radius. Its height follows size.', ko: '배경·테두리·곡률을 가진 누를 수 있는 영역. 높이는 size를 따릅니다.' }],
    ['Icon', { en: 'Optional. Before the label (icon) or after it (iconEnd).', ko: '선택 사항. 레이블 앞(icon) 또는 뒤(iconEnd).' }],
    ['Label', { en: 'A verb, such as Save or Send.', ko: '동사로 씁니다. 예시: 저장, 보내기.' }],
    ['Shortcut', { en: 'Optional. A Kbd at the end.', ko: '선택 사항. 끝에 붙는 Kbd.' }],
    ['Spinner', { en: 'Drawn in the center while loading.', ko: 'loading일 때 가운데에 렌더링합니다.' }],
  ],
  props: [
    ['variant', "'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'inverse'", "'primary'", { en: 'Emphasis level', ko: '강조 수준' }],
    ['tone', "'neutral' | 'danger' | 'on-media'", "'neutral'", { en: 'danger turns ghost, outline and secondary labels red; on-media is a dark background for use over video', ko: 'danger는 ghost·outline·secondary 레이블을 빨갛게, on-media는 영상 위 어두운 배경' }],
    ['size', "'xs' | 'sm' | 'md' | 'lg'", "'md'", { en: 'Height 28 / 32 / 40 / 52px', ko: '높이 28 / 32 / 40 / 52px' }],
    ['shape', "'default' | 'pill'", "'default'", { en: 'pill is fully rounded', ko: 'pill은 완전히 둥근 모양' }],
    ['loading', 'boolean', 'false', { en: 'Shows a spinner and blocks presses.', ko: '스피너를 보이고 다시 누를 수 없게 합니다.' }],
    ['block', 'boolean', 'false', { en: 'Fills the width of the parent.', ko: '부모 너비를 꽉 채웁니다.' }],
    ['icon', 'ReactNode', '', { en: 'Icon before the label. Without children, the button is a square icon button.', ko: '레이블 앞 아이콘. children이 없으면 정사각 아이콘 버튼' }],
    ['iconEnd', 'ReactNode', '', { en: 'Icon after the label', ko: '레이블 뒤 아이콘' }],
    ['shortcut', 'ReactNode', '', { en: 'Shortcut slot at the end. A string renders as Kbd.', ko: '끝 단축키 슬롯. 문자열이면 Kbd' }],
    ['href', 'string', '', { en: 'Renders an <a>.', ko: '주면 <a>로 렌더링합니다.' }],
    ['render', 'ReactElement | (props, state) => ReactElement', '', { en: 'Renders as another element (Base UI useRender), such as a router Link', ko: '다른 요소로 렌더링합니다(Base UI useRender). 예시: 라우터 Link' }],
    ['aria-pressed', 'boolean', '', { en: 'Pressed-state style', ko: '눌린 상태 스타일' }],
    ['disabled', 'boolean', 'false', { en: 'On links, switches to aria-disabled and blocks navigation.', ko: '링크일 때는 aria-disabled로 바꾸고 이동을 막습니다.' }],
    ['type', "'button' | 'submit' | 'reset'", "'button'", { en: 'Only for <button>', ko: '<button>일 때만' }],
    ['ref', 'Ref<HTMLElement>', '', { en: 'The rendered element', ko: '렌더링된 요소' }],
  ],
  keyboard: [
    ['Enter', { en: 'Runs the button or follows the link.', ko: '버튼을 실행하거나 링크로 이동합니다.' }],
    ['Space', { en: 'Runs the button (on <button>).', ko: '버튼을 실행합니다(<button>일 때).' }],
  ],
  accessibility: [
    { en: 'Renders a native <button type="button"> by default, or the element given by href or render.', ko: '기본은 네이티브 <button type="button">, href·render면 그 요소를 씁니다.' },
    { en: 'Adds aria-busy="true" while loading.', ko: 'loading일 때 aria-busy="true"를 붙입니다.' },
    { en: 'Icon-only buttons need an aria-label. Prefer IconButton when you can.', ko: '아이콘만 있는 버튼은 aria-label을 꼭 줍니다. 가능하면 IconButton을 씁니다.' },
    { en: 'When you show a shortcut, put the real keys in aria-keyshortcuts too.', ko: 'shortcut을 보일 때는 aria-keyshortcuts에 실제 키를 함께 적습니다.' },
  ],
  guidelines: [
    {
      kind: 'do',
      text: { en: 'Use one primary button per screen.', ko: '한 화면에 primary 버튼은 하나만 둡니다.' },
      code: tr(`<div style={{ display: 'flex', gap: 8 }}><Button>«Save|저장»</Button><Button variant="outline">«Cancel|취소»</Button></div>`),
    },
    {
      kind: 'dont',
      text: { en: "Don't place several primary buttons side by side.", ko: 'primary 버튼을 나란히 여러 개 두지 않습니다.' },
      code: tr(`<div style={{ display: 'flex', gap: 8 }}><Button>«Save|저장»</Button><Button>«Send|보내기»</Button></div>`),
    },
    {
      kind: 'do',
      text: {
        en: 'When there are several secondary actions, lower their weight with outline or ghost. Render navigation as a link with href or render.',
        ko: '보조 동작이 여럿이면 outline이나 ghost로 무게를 낮춥니다. 화면 이동은 href·render를 써서 링크로 렌더링합니다.',
      },
    },
    {
      kind: 'dont',
      text: { en: "Don't repeat variant=\"danger\" on every row. Keep row-level deletes light with ghost and tone=\"danger\".", ko: 'variant="danger"를 행마다 반복하지 않습니다. 행 안의 삭제는 ghost + tone="danger"로 가볍게 둡니다.' },
    },
    { kind: 'dont', text: { en: "Don't put instructions in the label. Use one short verb.", ko: '버튼 레이블에 사용법 설명을 넣지 않습니다. 짧은 동사 하나로 씁니다.' } },
  ],
  tokens: ['--color-accent', '--color-accent-hover', '--color-accent-pressed', '--color-text-on-accent', '--color-surface-secondary', '--color-border-control', '--color-border-strong', '--color-danger-text', '--color-accent-subtle', '--size-control-sm/md/lg', '--radius-xs/sm/md/lg/full', '--scale-pressed', '--color-surface-on-media', '--color-surface-on-media-hover', '--color-text-on-media', '--color-border-on-media'],
};

export default doc;
