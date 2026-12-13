import { tester } from './_tester.js';
import rule from '../lib/rules/no-hardcoded-color.js';

const style = (value) => ({ messageId: 'style', data: { value } });
const cls = (value) => ({ messageId: 'className', data: { value } });

tester.run('no-hardcoded-color', rule, {
  valid: [
    "<div style={{ color: 'var(--color-text-primary)' }} />",
    "<div style={{ background: 'color-mix(in srgb, var(--color-accent) 20%, transparent)' }} />",
    "<div style={{ borderColor: 'currentColor', outline: 'none' }} />",
    "<div style={{ width: '100%', gridArea: 'main' }} />",
    '<div className="text-sm font-bold" />',
    '<div className="bg-red-500" />',
    "<a href='#section'>x</a>",
    '<div id="#main" />',
    "<div className={cx('row', active && 'is-active')} />",
    "const c = cn('px-2', 'text-sm');",
    // 이벤트 처리기 안 문자열은 보지 않는다
    "<div style={{ color: 'var(--color-text-primary)' }} onClick={() => log('#fff')} />",
    { code: "<div style={{ color: '#fff' }} />", options: [{ allow: ['#fff'] }] },
    // 색과 관계없는 속성의 단어
    "<div style={{ fontFamily: 'Gray Sans' }} />",
    { code: "<div style={{ color: 'white' }} />", options: [{ namedColors: false }] },
  ],
  invalid: [
    { code: "<div style={{ color: '#fff' }} />", errors: [style('#fff')] },
    { code: "<div style={{ background: '#1a2B3c' }} />", errors: [style('#1a2B3c')] },
    { code: "<div style={{ boxShadow: '0 1px 2px rgba(0,0,0,.2)' }} />", errors: [style('rgba()')] },
    { code: "<div style={{ color: 'hsl(210 50% 40%)' }} />", errors: [style('hsl()')] },
    { code: "<div style={{ color: 'oklch(70% 0.1 200)' }} />", errors: [style('oklch()')] },
    { code: "<div style={{ color: active ? '#000' : 'var(--color-text-primary)' }} />", errors: [style('#000')] },
    { code: "<div style={{ border: `1px solid ${'#ccc'}` }} />", errors: [style('#ccc')] },
    { code: "<div style={{ background: 'var(--x, #fafafa)' }} />", errors: [style('#fafafa')] },
    { code: "<div style={{ color: 'white' }} />", errors: [style('white')] },
    { code: "<div style={{ borderColor: 'red' }} />", errors: [style('red')] },
    { code: '<div className="bg-[#fafafa] p-2" />', errors: [cls('bg-[#fafafa]')] },
    { code: '<div className="hover:text-[rgb(0_0_0)]" />', errors: [cls('hover:text-[rgb(0_0_0)]')] },
    { code: '<div className="border-[color:#000]" />', errors: [cls('border-[color:#000]')] },
    { code: "<div className={cx('row', on && 'bg-[#0f0]')} />", errors: [cls('bg-[#0f0]')] },
    { code: "const c = cn('px-2', 'text-[#333]');", errors: [cls('text-[#333]')] },
    { code: "const c = cva('bg-[#111]', { variants: {} });", errors: [cls('bg-[#111]')] },
    { code: '<div className="bg-red-500" />', options: [{ tailwindPalette: true }], errors: [cls('bg-red-500')] },
    { code: '<div className="md:text-white/80" />', options: [{ tailwindPalette: true }], errors: [cls('md:text-white/80')] },
    { code: '<svg fill="#000" />', options: [{ styleAttributes: ['style', 'fill'] }], errors: [style('#000')] },
  ],
});
