import { CLASS_FUNCTIONS, DOCS, calleeName, collectStrings, options } from '../utils.js';

const HEX = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{3,4})(?![0-9a-zA-Z_-])/;
const COLOR_FN = /(?<![\w-])(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(/;
const NAMED = /^(?:white|black|red|green|blue|gray|grey|yellow|orange|purple|pink|brown|navy|silver|gold)$/i;
const COLOR_PROPS = /(?:^|[a-z])(?:color|Color|background|Background|fill|stroke|border|Border|outline|Outline|shadow|Shadow|caret|accent)/;

// Tailwind 임의 값 색: bg-[#fff], text-[rgb(0_0_0)], border-[color:#000]
const TW_ARBITRARY = /(?<![\w-])(?:[\w-]+:)*-?[a-z][\w-]*-\[(?:color:)?(?:#[0-9a-fA-F]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\([^\]]*\))\]/;
// Tailwind 기본 팔레트: bg-red-500, text-white (strict에서 켠다)
const TW_PALETTE =
  /(?<![\w-])(?:[\w-]+:)*(?:bg|text|border(?:-[trblxyse])?|ring(?:-offset)?|fill|stroke|from|via|to|outline|divide|placeholder|caret|accent|decoration|shadow)-(?:(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|[1-9]00|950)|white|black)(?:\/\d+)?(?![\w-])/;

function styleHit(value, property, opt) {
  if (typeof value !== 'string') return null;
  const s = value.replace(/var\(--[\w-]+\)/g, '');
  const m = s.match(HEX) || s.match(COLOR_FN);
  if (m) return m[0].replace(/\($/, '()');
  if (opt.namedColors && property && COLOR_PROPS.test(property)) {
    const word = value.trim().split(/\s+/).find((w) => NAMED.test(w));
    if (word) return word;
  }
  return null;
}

function classHit(value, opt) {
  if (typeof value !== 'string') return null;
  const m = value.match(TW_ARBITRARY) || (opt.tailwindPalette ? value.match(TW_PALETTE) : null);
  return m ? m[0] : null;
}

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'problem',
    docs: { description: 'style, className에 색 값을 직접 쓰지 않고 시맨틱 토큰(var(--color-*))을 쓴다', url: `${DOCS}#no-hardcoded-color` },
    schema: [
      {
        type: 'object',
        properties: {
          allow: { type: 'array', items: { type: 'string' } },
          styleAttributes: { type: 'array', items: { type: 'string' } },
          classAttributes: { type: 'array', items: { type: 'string' } },
          classFunctions: { type: 'array', items: { type: 'string' } },
          tailwindPalette: { type: 'boolean' },
          namedColors: { type: 'boolean' },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      style: "style의 색 '{{value}}' 대신 시맨틱 토큰을 씁니다 → var(--color-*)",
      className: "className의 색 '{{value}}' 대신 시맨틱 토큰 클래스를 씁니다 → var(--color-*) 또는 컴포넌트의 tone, variant",
    },
  },
  create(context) {
    const opt = options(context, {
      allow: [],
      styleAttributes: ['style'],
      classAttributes: ['className', 'class'],
      classFunctions: CLASS_FUNCTIONS,
      tailwindPalette: false,
      namedColors: true,
    });
    const allowed = (v) => opt.allow.some((a) => v.toLowerCase() === a.toLowerCase());
    const scanClasses = (root) => {
      for (const { node, value } of collectStrings(root)) {
        const hit = classHit(value, opt);
        if (hit && !allowed(hit)) context.report({ node, messageId: 'className', data: { value: hit } });
      }
    };
    return {
      JSXAttribute(node) {
        if (!node.value || !node.name || node.name.type !== 'JSXIdentifier') return;
        const name = node.name.name;
        if (opt.styleAttributes.includes(name)) {
          for (const { node: n, value, property } of collectStrings(node.value)) {
            const hit = styleHit(value, property, opt);
            if (hit && !allowed(hit)) context.report({ node: n, messageId: 'style', data: { value: hit } });
          }
        } else if (opt.classAttributes.includes(name)) {
          scanClasses(node.value);
        }
      },
      CallExpression(node) {
        const name = calleeName(node);
        if (!name || !opt.classFunctions.includes(name)) return;
        // className 속성 안의 cx(...)는 JSXAttribute에서 이미 본다
        let p = node.parent;
        while (p && p.type !== 'JSXAttribute' && p.type !== 'Program') p = p.parent;
        if (p && p.type === 'JSXAttribute' && p.name && opt.classAttributes.includes(p.name.name)) return;
        for (const arg of node.arguments) scanClasses(arg);
      },
    };
  },
};
