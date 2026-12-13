import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Linter } from 'eslint';
import plugin, { configs, rules } from '../lib/index.js';

const lint = (config, code) =>
  new Linter({ configType: 'flat' }).verify(
    code,
    [{ files: ['**/*.jsx'], languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } } }, config],
    'app.jsx',
  );

test('플러그인이 규칙 6개와 recommended·strict를 내보낸다', () => {
  assert.deepEqual(Object.keys(rules).sort(), [
    'no-foreign-ui',
    'no-hardcoded-color',
    'no-inline-style-tokens',
    'no-raw-element',
    'prefer-hana-icon',
    'require-disable-reason',
  ]);
  assert.equal(plugin.meta.name, '@dokdo2013/hana-ui-eslint');
  for (const c of [configs.recommended, configs.strict]) {
    assert.equal(c.plugins['@hana'], plugin);
    assert.equal(Object.keys(c.rules).length, 6);
    for (const id of Object.keys(c.rules)) assert.ok(rules[id.replace('@hana/', '')], id);
  }
});

test('recommended: 간격·아이콘은 warn, 나머지는 error', () => {
  const msgs = lint(configs.recommended, "import x from 'antd';\nconst a = <div style={{ gap: 12 }}><svg /><button /></div>;");
  const sev = Object.fromEntries(msgs.map((m) => [m.ruleId, m.severity]));
  assert.deepEqual(sev, {
    '@hana/no-foreign-ui': 2,
    '@hana/no-inline-style-tokens': 1,
    '@hana/prefer-hana-icon': 1,
    '@hana/no-raw-element': 2,
  });
});

test('strict: a 요소와 Tailwind 팔레트까지 error', () => {
  const rec = lint(configs.recommended, '<a className="bg-red-500" href="/x">x</a>;');
  assert.equal(rec.length, 0);
  const strict = lint(configs.strict, '<a className="bg-red-500" href="/x">x</a>;');
  assert.deepEqual(strict.map((m) => m.ruleId).sort(), ['@hana/no-hardcoded-color', '@hana/no-raw-element']);
  assert.ok(strict.every((m) => m.severity === 2));
});

test('사유 있는 eslint-disable은 위반을 끄고, 사유 없는 것은 require-disable-reason이 잡는다', () => {
  const ok = lint(configs.recommended, '// eslint-disable-next-line @hana/no-raw-element -- 결제 위젯 요구사항\nconst a = <button />;');
  assert.equal(ok.length, 0);
  const bad = lint(configs.recommended, '// eslint-disable-next-line @hana/no-raw-element\nconst a = <button />;');
  assert.deepEqual(bad.map((m) => m.ruleId), ['@hana/require-disable-reason']);
});
