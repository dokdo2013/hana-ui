import { DOCS, getAttribute, intrinsicName, isInRenderProp, options, staticAttributeValue } from '../utils.js';

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'suggestion',
    docs: { description: '네이티브 <svg>나 .svg 이미지 대신 Hana UI Icon(브랜드 로고 포함)을 쓴다', url: `${DOCS}#prefer-hana-icon` },
    schema: [
      {
        type: 'object',
        properties: {
          svg: { type: 'boolean' },
          img: { type: 'boolean' },
          allowAriaHidden: { type: 'boolean' },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      svg: '네이티브 <svg> 아이콘 대신 Icon을 씁니다 → Icon (차트, 일러스트면 이 줄만 예외 처리)',
      img: "'{{src}}' 아이콘 이미지 대신 Icon을 씁니다 → Icon (브랜드 로고는 Icon의 로고 변형)",
    },
  },
  create(context) {
    const opt = options(context, { svg: true, img: true, allowAriaHidden: false });
    return {
      JSXOpeningElement(node) {
        const name = intrinsicName(node);
        if (!name || isInRenderProp(node.parent)) return;
        if (name === 'svg' && opt.svg) {
          // <svg> 안쪽 <path> 등은 보지 않는다(바깥 <svg> 하나만 알린다)
          if (opt.allowAriaHidden && staticAttributeValue(getAttribute(node, 'aria-hidden')) === 'true') return;
          context.report({ node, messageId: 'svg' });
        }
        if (name === 'img' && opt.img) {
          const src = staticAttributeValue(getAttribute(node, 'src'));
          if (src && /\.svg(?:[?#].*)?$/i.test(src)) context.report({ node, messageId: 'img', data: { src } });
        }
      },
    };
  },
};
