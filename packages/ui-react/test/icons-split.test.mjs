import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

// Icon만 쓰는 화면의 묶음에 로고 데이터(약 2MB)가 딸려 들어가지 않게, 로고는 @dokdo2013/hana-ui/icons/brands 따로 둔다.
const ui = (p) => readFileSync(new URL(`../../ui/${p}`, import.meta.url), 'utf8');
const src = (p) => readFileSync(new URL(`../src/components/${p}`, import.meta.url), 'utf8');

test('icon data: UI icons and brand logos are separate modules', () => {
  const icons = ui('dist/web/icons.js');
  const brands = ui('dist/web/brand-icons.js');
  assert.doesNotMatch(icons, /export const brandIcons = \{/);
  assert.match(icons, /export \{ brandCategories, brandIcons, brandIconNames \} from '\.\/brand-icons\.js'/, 'old import path still works');
  assert.match(brands, /export const brandIcons = \{/);
  assert.match(brands, /\/\* @__PURE__ \*\/ Object\.keys\(brandIcons\)/);
  const pkg = JSON.parse(ui('package.json'));
  assert.equal(pkg.exports['./icons/brands'].import, './dist/web/brand-icons.js');
  assert.ok(pkg.files.includes('dist/web/brand-icons.js'));
});

test('BrandIcon reads logos from icons/brands, Icon never does', () => {
  assert.match(src('brand-icon.tsx'), /from '@dokdo2013\/hana-ui\/icons\/brands'/);
  assert.doesNotMatch(src('icon.tsx'), /brand/i);
});
