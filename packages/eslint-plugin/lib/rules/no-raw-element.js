import { DOCS, getAttribute, intrinsicName, isInRenderProp, options, staticAttributeValue } from '../utils.js';

/** 네이티브 요소와 대체 컴포넌트. false면 검사하지 않는다. */
export const ELEMENTS = {
  button: 'Button, IconButton',
  input: 'TextField',
  select: 'Select',
  textarea: 'Textarea',
  dialog: 'Dialog, BottomSheet',
  table: 'Table',
  progress: 'Progress',
  meter: 'Meter',
  hr: 'Divider',
  details: 'Accordion',
};

/** strict에서 더 막는 요소 */
export const STRICT_ELEMENTS = {
  a: 'Link, Button href',
  label: 'Field',
  fieldset: 'Fieldset',
};

const INPUT_TYPES = {
  checkbox: 'Checkbox, Switch',
  radio: 'RadioGroup',
  range: 'Slider',
  search: 'SearchField',
  number: 'NumberField',
  text: 'TextField',
  email: 'TextField',
  password: 'TextField',
  tel: 'TextField',
  url: 'TextField',
};

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'problem',
    docs: { description: 'button, input, select 같은 네이티브 요소 대신 Hana UI 컴포넌트를 쓴다', url: `${DOCS}#no-raw-element` },
    schema: [
      {
        type: 'object',
        properties: {
          allow: { type: 'array', items: { type: 'string' } },
          elements: { type: 'object', additionalProperties: { anyOf: [{ type: 'string' }, { const: false }] } },
          allowInputTypes: { type: 'array', items: { type: 'string' } },
          allowInRender: { type: 'boolean' },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      raw: '네이티브 <{{element}}> 요소 대신 컴포넌트를 씁니다 → {{replacement}}',
    },
  },
  create(context) {
    const opt = options(context, { allow: [], elements: {}, allowInputTypes: ['hidden', 'file'], allowInRender: true });
    const table = { ...ELEMENTS, ...opt.elements };
    return {
      JSXOpeningElement(node) {
        const name = intrinsicName(node);
        if (!name || opt.allow.includes(name)) return;
        let replacement = table[name];
        if (!replacement) return;
        if (opt.allowInRender && isInRenderProp(node.parent)) return;
        if (name === 'input') {
          const type = staticAttributeValue(getAttribute(node, 'type'));
          if (type && opt.allowInputTypes.includes(type)) return;
          if (type && INPUT_TYPES[type]) replacement = INPUT_TYPES[type];
        }
        context.report({ node, messageId: 'raw', data: { element: name, replacement } });
      },
    };
  },
};
