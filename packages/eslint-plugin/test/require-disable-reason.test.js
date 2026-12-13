import { RuleTester } from 'eslint';
import './_tester.js';
import plugin from '../lib/index.js';
import rule from '../lib/rules/require-disable-reason.js';

// 주석이 가리키는 규칙(@hana/*, react-hooks/*)이 정의돼 있어야 ESLint가 "규칙 없음"을 내지 않는다
const tester = new RuleTester({
  plugins: { '@hana': plugin, 'react-hooks': { rules: { 'exhaustive-deps': { create: () => ({}) } } }, acme: { rules: { x: { create: () => ({}) } } } },
  languageOptions: { ecmaVersion: 'latest', sourceType: 'module', parserOptions: { ecmaFeatures: { jsx: true } } },
});

tester.run('require-disable-reason', rule, {
  valid: [
    'const a = 1; // 그냥 주석',
    '// eslint-disable-next-line @hana/no-raw-element -- 결제 PG가 네이티브 form을 요구함\n<button />',
    '/* eslint-disable @hana/no-hardcoded-color -- 브랜드 로고 원본 색 */',
    'f(); // eslint-disable-line @hana/no-inline-style-tokens -- 지도 오버레이 픽셀 맞춤',
    // Hana 규칙이 아니면 기본(scope: hana)에서는 보지 않는다
    '// eslint-disable-next-line no-console\nconsole.log(1);',
    '// eslint-disable-next-line react-hooks/exhaustive-deps, no-console\nx();',
    { code: '// eslint-disable-next-line no-console -- 디버그 로그 유지\nconsole.log(1);', options: [{ scope: 'all' }] },
    { code: '// eslint-disable-next-line @hana/no-raw-element -- 외부\n<button />', options: [{ minLength: 2 }] },
    { code: '// eslint-disable-next-line acme/x\nx();', options: [{ prefixes: ['@hana/'] }] },
    // eslint-disabled 같은 단어는 지시어가 아니다
    '// eslint-disabled 상태를 설명하는 주석',
  ],
  invalid: [
    {
      code: '// eslint-disable-next-line @hana/no-raw-element\n<button />',
      errors: [{ messageId: 'missing', data: { rules: '@hana/no-raw-element', example: '@hana/no-raw-element' } }],
    },
    {
      code: 'f(); // eslint-disable-line @hana/no-hardcoded-color',
      errors: [{ messageId: 'missing', data: { rules: '@hana/no-hardcoded-color', example: '@hana/no-hardcoded-color' } }],
    },
    {
      code: '// eslint-disable-next-line no-console, @hana/no-foreign-ui\nimport x from "antd";',
      errors: [{ messageId: 'missing', data: { rules: '@hana/no-foreign-ui', example: '@hana/no-foreign-ui' } }],
    },
    {
      code: 'x();\n/* eslint-disable-next-line */\n<button />',
      errors: [{ messageId: 'missing', data: { rules: '모든 규칙', example: '@hana/no-raw-element' } }],
    },
    {
      code: '// eslint-disable-next-line @hana/no-raw-element -- \n<button />',
      errors: [{ messageId: 'missing' }],
    },
    {
      code: '// eslint-disable-next-line @hana/no-raw-element -- 급함\n<button />',
      errors: [{ messageId: 'short', data: { length: '2', min: '4' } }],
    },
    {
      code: '// eslint-disable-next-line no-console\nconsole.log(1);',
      options: [{ scope: 'all' }],
      errors: [{ messageId: 'missing', data: { rules: 'no-console', example: 'no-console' } }],
    },
  ],
});
