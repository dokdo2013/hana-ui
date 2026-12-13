import { DOCS, matchesAny, sourcePattern, options } from '../utils.js';

const UI = '@dokdo2013/hana-ui-react 컴포넌트';
const ICON = '@dokdo2013/hana-ui-react의 Icon';

/** 앱에서 직접 쓰지 않는 UI, 아이콘 라이브러리와 대체 컴포넌트. 위에서부터 처음 맞는 줄을 쓴다. */
export const FOREIGN = [
  // 아이콘 라이브러리
  { pattern: 'lucide-react', replacement: ICON },
  { pattern: '@phosphor-icons/*', replacement: ICON },
  { pattern: 'react-icons', replacement: ICON },
  { pattern: '@heroicons/*', replacement: ICON },
  { pattern: '@tabler/icons-react', replacement: ICON },
  { pattern: '@fortawesome/*', replacement: ICON },
  { pattern: '@mui/icons-material', replacement: ICON },
  // headless 기반: Hana UI 안에서만 쓴다
  { pattern: '@base-ui/react', replacement: `${UI}(Base UI는 Hana UI 안에서만 씁니다)` },
  { pattern: '@base-ui-components/react', replacement: `${UI}(Base UI는 Hana UI 안에서만 씁니다)` },
  { pattern: '@radix-ui/*', replacement: UI },
  { pattern: '@headlessui/*', replacement: UI },
  { pattern: '@ark-ui/*', replacement: UI },
  { pattern: 'react-aria-components', replacement: UI },
  // 완성형 UI 라이브러리
  { pattern: '@mui/*', replacement: UI },
  { pattern: '@material-ui/*', replacement: UI },
  { pattern: 'antd', replacement: UI },
  { pattern: '@ant-design/*', replacement: UI },
  { pattern: '@chakra-ui/*', replacement: UI },
  { pattern: '@mantine/*', replacement: UI },
  { pattern: '@nextui-org/*', replacement: UI },
  { pattern: '@heroui/*', replacement: UI },
  { pattern: 'react-bootstrap', replacement: UI },
  { pattern: 'primereact', replacement: UI },
  { pattern: 'semantic-ui-react', replacement: UI },
  // 한 가지 일만 하는 컴포넌트 라이브러리
  { pattern: 'sonner', replacement: 'Toast' },
  { pattern: 'react-hot-toast', replacement: 'Toast' },
  { pattern: 'react-toastify', replacement: 'Toast' },
  { pattern: 'vaul', replacement: 'BottomSheet' },
  { pattern: 'cmdk', replacement: 'Menu' },
  { pattern: 'react-select', replacement: 'Select' },
  // shadcn/ui가 앱 안에 복사해 둔 컴포넌트 폴더
  { pattern: '/^[@~#]\\/components\\/ui(\\/|$)/', replacement: `${UI}(shadcn 컴포넌트 복사본 대신)` },
  { pattern: '/(^|\\/)components\\/ui(\\/|$)/', replacement: `${UI}(shadcn 컴포넌트 복사본 대신)` },
];

/** @type {import('eslint').Rule.RuleModule} */
export default {
  meta: {
    type: 'problem',
    docs: { description: '다른 UI, 아이콘 라이브러리를 앱에서 직접 쓰지 않는다', url: `${DOCS}#no-foreign-ui` },
    schema: [
      {
        type: 'object',
        properties: {
          allow: { type: 'array', items: { type: 'string' } },
          extra: {
            type: 'array',
            items: {
              type: 'object',
              properties: { pattern: { type: 'string' }, replacement: { type: 'string' } },
              required: ['pattern'],
              additionalProperties: false,
            },
          },
          allowTypeImports: { type: 'boolean' },
        },
        additionalProperties: false,
      },
    ],
    messages: {
      foreign: "'{{source}}'는 앱에서 직접 쓰지 않습니다 → {{replacement}}",
    },
  },
  create(context) {
    const opt = options(context, { allow: [], extra: [], allowTypeImports: true });
    const table = [...opt.extra.map((e) => ({ pattern: e.pattern, replacement: e.replacement || UI })), ...FOREIGN].map((e) => ({ ...e, re: sourcePattern(e.pattern) }));

    const check = (node, source) => {
      if (typeof source !== 'string') return;
      if (matchesAny(source, opt.allow)) return;
      const hit = table.find((e) => e.re.test(source));
      if (hit) context.report({ node, messageId: 'foreign', data: { source, replacement: hit.replacement } });
    };
    const isTypeOnly = (node) => opt.allowTypeImports && (node.importKind === 'type' || node.exportKind === 'type');

    return {
      ImportDeclaration(node) {
        if (isTypeOnly(node)) return;
        check(node.source, node.source.value);
      },
      ExportNamedDeclaration(node) {
        if (node.source && !isTypeOnly(node)) check(node.source, node.source.value);
      },
      ExportAllDeclaration(node) {
        if (!isTypeOnly(node)) check(node.source, node.source.value);
      },
      ImportExpression(node) {
        if (node.source.type === 'Literal') check(node.source, node.source.value);
      },
      CallExpression(node) {
        if (node.callee.type === 'Identifier' && node.callee.name === 'require' && node.arguments[0] && node.arguments[0].type === 'Literal') {
          check(node.arguments[0], node.arguments[0].value);
        }
      },
    };
  },
};
