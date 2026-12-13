import { CLASS_FUNCTIONS, DOCS, calleeName, collectStrings, options } from '../utils.js';

const SPACING = /^(?:margin|padding|scrollMargin|scrollPadding)(?:Top|Right|Bottom|Left|Inline|Block|InlineStart|InlineEnd|BlockStart|BlockEnd)?$|^(?:gap|rowGap|columnGap|inset|insetInline|insetBlock|insetInlineStart|insetInlineEnd|insetBlockStart|insetBlockEnd|top|right|bottom|left)$/;
const LENGTH = /(?<![\w-])-?\d*\.?\d+(?:px|rem|em)(?![\w-])/;
const TW_SPACING = /(?<![\w-])(?:[\w-]+:)*-?(?:p|px|py|pt|pr|pb|pl|ps|pe|m|mx|my|mt|mr|mb|ml|ms|me|gap|gap-x|gap-y|space-x|space-y|inset|inset-x|inset-y|top|right|bottom|left|start|end)-\[[^\]]*\d(?:px|rem|em)[^\]]*\]/;

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: { description: 'style, className의 간격을 px로 박지 않고 var(--space-*) 토큰을 쓴다', url: `${DOCS}#no-inline-style-tokens` },
    schema: [
      {
        type: 'object',
        properties: {
          allow: { type: 'array', items: { anyOf: [{ type: 'number' }, { type: 'string' }] } },
          properties: { type: 'array', items: { type: 'string' } },
          tailwind: { type: 'boolean' },
          classFunctions: { type: 'array', items: { type: 'string' } },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      style: "'{{property}}: {{value}}' 대신 간격 토큰을 씁니다 → var(--space-*)",
      className: "'{{value}}' 대신 간격 토큰을 씁니다 → var(--space-*) 또는 컴포넌트의 gap, padding prop",
    },
  },
  create(context) {
    const opt = options(context, { allow: [0, '0', '0px', 1, '1px'], properties: [], tailwind: true, classFunctions: CLASS_FUNCTIONS });
    const isSpacing = (p) => !!p && (SPACING.test(p) || opt.properties.includes(p));
    const allowed = (v) => opt.allow.some((a) => String(a) === String(v));
    const scanClasses = (root) => {
      if (!opt.tailwind) return;
      for (const { node, value } of collectStrings(root)) {
        if (typeof value !== 'string') continue;
        const m = value.match(TW_SPACING);
        if (m) context.report({ node, messageId: 'className', data: { value: m[0] } });
      }
    };
    return {
      JSXAttribute(node) {
        if (!node.value || !node.name || node.name.type !== 'JSXIdentifier') return;
        if (node.name.name === 'style') {
          for (const { node: n, value, property } of collectStrings(node.value)) {
            if (!isSpacing(property)) continue;
            if (typeof value === 'number') {
              if (!allowed(value)) context.report({ node: n, messageId: 'style', data: { property, value: String(value) } });
              continue;
            }
            const s = value.replace(/var\([^)]*\)/g, '');
            const m = s.match(LENGTH);
            if (m && !allowed(m[0])) context.report({ node: n, messageId: 'style', data: { property, value: m[0] } });
          }
        } else if (node.name.name === 'className' || node.name.name === 'class') {
          scanClasses(node.value);
        }
      },
      CallExpression(node) {
        const name = calleeName(node);
        if (!name || !opt.classFunctions.includes(name)) return;
        let p = node.parent;
        while (p && p.type !== 'JSXAttribute' && p.type !== 'Program') p = p.parent;
        if (p && p.type === 'JSXAttribute') return;
        for (const arg of node.arguments) scanClasses(arg);
      },
    };
  },
};
