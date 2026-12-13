// @dokdo2013/hana-ui-eslint: 앱이 Hana UI 컴포넌트와 시맨틱 토큰만 쓰게 하는 ESLint 9 flat config 플러그인.
import noForeignUi from './rules/no-foreign-ui.js';
import noRawElement, { STRICT_ELEMENTS } from './rules/no-raw-element.js';
import noHardcodedColor from './rules/no-hardcoded-color.js';
import noInlineStyleTokens from './rules/no-inline-style-tokens.js';
import preferHanaIcon from './rules/prefer-hana-icon.js';
import requireDisableReason from './rules/require-disable-reason.js';

export const rules = {
  'no-foreign-ui': noForeignUi,
  'no-raw-element': noRawElement,
  'no-hardcoded-color': noHardcodedColor,
  'no-inline-style-tokens': noInlineStyleTokens,
  'prefer-hana-icon': preferHanaIcon,
  'require-disable-reason': requireDisableReason,
};

const plugin = {
  meta: { name: '@dokdo2013/hana-ui-eslint', version: '0.2.0' },
  rules,
  configs: {},
};

const files = ['**/*.{js,jsx,mjs,cjs,ts,tsx,mts,cts}'];

/** 처음 들일 때: 다른 라이브러리, 네이티브 요소, 하드코딩 색은 error, 간격, 아이콘은 warn */
plugin.configs.recommended = {
  name: '@hana/recommended',
  files,
  plugins: { '@hana': plugin },
  rules: {
    '@hana/no-foreign-ui': 'error',
    '@hana/no-raw-element': 'error',
    '@hana/no-hardcoded-color': 'error',
    '@hana/no-inline-style-tokens': 'warn',
    '@hana/prefer-hana-icon': 'warn',
    '@hana/require-disable-reason': 'error',
  },
};

/** 이행이 끝난 앱: 전부 error, a, label, fieldset과 Tailwind 기본 팔레트까지 막는다 */
plugin.configs.strict = {
  name: '@hana/strict',
  files,
  plugins: { '@hana': plugin },
  rules: {
    '@hana/no-foreign-ui': 'error',
    '@hana/no-raw-element': ['error', { elements: STRICT_ELEMENTS }],
    '@hana/no-hardcoded-color': ['error', { tailwindPalette: true }],
    '@hana/no-inline-style-tokens': 'error',
    '@hana/prefer-hana-icon': 'error',
    '@hana/require-disable-reason': ['error', { scope: 'all' }],
  },
};

export const configs = plugin.configs;
export default plugin;
