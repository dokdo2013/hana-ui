// 패턴 페이지 네 조합(라이트·다크 × 1440·390) 화면 비교. 임계값 0.1%(playwright.config.ts).
import { expect, test } from '@playwright/test';

const PATTERNS = ['messenger', 'ai-conversation', 'settings', 'loading-empty-error'];
const THEMES = ['light', 'dark'] as const;
const WIDTHS = [1440, 390];

for (const slug of PATTERNS) {
  for (const theme of THEMES) {
    for (const width of WIDTHS) {
      test(`${slug} ${theme} ${width}`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await page.addInitScript((t) => {
          localStorage.setItem('hana-theme', t);
          localStorage.removeItem('hana-docs-lang');
        }, theme);
        await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
        await page.goto(`/#/patterns/${slug}`);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        await expect(page.locator('.site-main h1').first()).toBeVisible();
        await page.waitForLoadState('networkidle');
        await page.evaluate(() => document.fonts.ready);
        // 예시 코드가 하나라도 그려지지 못하면 실패
        await expect(page.locator('.docs-live-error')).toHaveCount(0);
        await page.waitForTimeout(300);
        await expect(page).toHaveScreenshot(`${slug}-${theme}-${width}.png`, { fullPage: true });
      });
    }
  }
}
