import { DOCS, options } from '../utils.js';

const DIRECTIVE = /^\s*eslint-(disable|disable-line|disable-next-line)(?=\s|$)([\s\S]*)$/;

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: { description: 'Hana UI 규칙을 끄는 eslint-disable 주석에는 "-- 사유"를 적는다', url: `${DOCS}#require-disable-reason` },
    schema: [
      {
        type: 'object',
        properties: {
          scope: { enum: ['hana', 'all'] },
          prefixes: { type: 'array', items: { type: 'string' } },
          minLength: { type: 'integer', minimum: 1 },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      missing: '{{rules}}를 끄는 주석에 사유가 없습니다 → "// eslint-disable-next-line {{example}} -- 사유"',
      short: '끄는 사유가 너무 짧습니다({{length}}자, 최소 {{min}}자) → 왜 Hana UI 컴포넌트로 안 되는지 적습니다',
    },
  },
  create(context) {
    const opt = options(context, { scope: 'hana', prefixes: ['@hana/'], minLength: 4 });
    const sourceCode = context.sourceCode ?? context.getSourceCode();
    return {
      Program() {
        for (const comment of sourceCode.getAllComments()) {
          const m = comment.value.match(DIRECTIVE);
          if (!m) continue;
          const rest = m[2];
          const sep = rest.search(/\s--\s|\s--$/);
          const rulePart = (sep >= 0 ? rest.slice(0, sep) : rest).trim();
          const reason = sep >= 0 ? rest.slice(sep).replace(/^\s--/, '').trim() : '';
          const rules = rulePart ? rulePart.split(',').map((r) => r.trim()).filter(Boolean) : [];
          // 규칙 이름 없는 eslint-disable은 Hana 규칙도 끈다
          const inScope = opt.scope === 'all' || rules.length === 0 || rules.some((r) => opt.prefixes.some((p) => r.startsWith(p)));
          if (!inScope) continue;
          const scoped = rules.filter((r) => opt.scope === 'all' || opt.prefixes.some((p) => r.startsWith(p)));
          const shown = rules.length ? scoped.join(', ') : '모든 규칙';
          if (!reason) {
            context.report({ loc: comment.loc, messageId: 'missing', data: { rules: shown, example: scoped[0] || '@hana/no-raw-element' } });
          } else if ([...reason].length < opt.minLength) {
            context.report({ loc: comment.loc, messageId: 'short', data: { length: String([...reason].length), min: String(opt.minLength) } });
          }
        }
      },
    };
  },
};
