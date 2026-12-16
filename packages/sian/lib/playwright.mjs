// 구현 화면을 승인한 시안 이미지와 비교한다(앱의 Playwright 화면 비교 시험에서 쓴다).
//   await expectSian(page, { dir: 'sian', slug: 'feed', screen: 'home', theme: 'light', viewport: '1440' });
// 시안을 그린 fixture 데이터와 같은 데이터로 구현 화면을 띄운 뒤 부른다. 차이가 허용치를 넘으면 실패하고 diff 이미지를 남긴다.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { APPROVED, DEFAULT_MAX_DIFF, comparePng, pngName } from './core.mjs';

export async function expectSian(page, { dir, slug, screen, theme, viewport, fullPage = false, maxDiffRatio = DEFAULT_MAX_DIFF, outDir = 'test-results/sian' }) {
  const name = pngName(screen, theme, viewport);
  const approved = resolve(dir, slug, APPROVED, name);
  if (!existsSync(approved)) throw new Error(`승인된 시안 이미지가 없다: ${approved} (hana-sian approve ${slug})`);
  const actual = await page.screenshot({ fullPage, animations: 'disabled', caret: 'hide', scale: 'css' });
  const r = comparePng(readFileSync(approved), actual, { maxDiffRatio });
  if (!r.ok) {
    const out = resolve(outDir, slug);
    mkdirSync(out, { recursive: true });
    writeFileSync(join(out, `actual-${name}`), actual);
    if (r.diff) writeFileSync(join(out, `diff-${name}`), r.diff);
    const why = r.sizeMismatch ? `크기가 다르다 ${r.expected.join('x')} → ${r.actual.join('x')}` : `${(r.ratio * 100).toFixed(3)}% 다르다(허용 ${(maxDiffRatio * 100).toFixed(3)}%)`;
    throw new Error(`승인한 시안과 다르다: ${slug}/${name}: ${why}. 실제·차이 이미지: ${out}`);
  }
  return r;
}
