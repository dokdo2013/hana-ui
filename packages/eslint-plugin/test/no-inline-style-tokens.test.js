import { tester } from './_tester.js';
import rule from '../lib/rules/no-inline-style-tokens.js';

const style = (property, value) => ({ messageId: 'style', data: { property, value } });
const cls = (value) => ({ messageId: 'className', data: { value } });

tester.run('no-inline-style-tokens', rule, {
  valid: [
    "<div style={{ padding: 'var(--space-4)', gap: 'var(--space-2)' }} />",
    "<div style={{ margin: 'calc(var(--space-4) * -1)' }} />",
    '<div style={{ margin: 0, padding: 0 }} />',
    '<div style={{ borderWidth: 1 }} />',
    // 간격이 아닌 크기는 보지 않는다
    '<div style={{ width: 320, height: 48, fontSize: 14 }} />',
    "<div style={{ top: '50%', left: 'auto' }} />",
    '<div className="p-4 gap-2 mt-[var(--space-6)]" />',
    { code: '<div style={{ gap: 6 }} />', options: [{ allow: [6] }] },
    { code: '<div className="p-[13px]" />', options: [{ tailwind: false }] },
    "const c = cn('p-4');",
  ],
  invalid: [
    { code: '<div style={{ padding: 12 }} />', errors: [style('padding', '12')] },
    { code: "<div style={{ marginTop: '8px' }} />", errors: [style('marginTop', '8px')] },
    { code: "<div style={{ padding: '4px 12px' }} />", errors: [style('padding', '4px')] },
    { code: "<div style={{ gap: '0.5rem' }} />", errors: [style('gap', '0.5rem')] },
    { code: '<div style={{ marginLeft: -8 }} />', errors: [style('marginLeft', '-8')] },
    { code: '<div style={{ top: 10, columnGap: 4 }} />', errors: [style('top', '10'), style('columnGap', '4')] },
    { code: '<div style={{ paddingInline: dense ? 8 : 16 }} />', errors: [style('paddingInline', '8'), style('paddingInline', '16')] },
    { code: '<div className="p-[13px]" />', errors: [cls('p-[13px]')] },
    { code: '<div className="md:gap-x-[0.75rem] flex" />', errors: [cls('md:gap-x-[0.75rem]')] },
    { code: "const c = clsx('mt-[10px]');", errors: [cls('mt-[10px]')] },
    { code: '<div style={{ flexBasis: 12 }} />', options: [{ properties: ['flexBasis'] }], errors: [style('flexBasis', '12')] },
  ],
});
