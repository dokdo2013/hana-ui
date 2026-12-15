// 화면 비교 시험: 문서 사이트 패턴 페이지를 라이트·다크 × 1440·390으로 찍어 기준 이미지와 비교한다.
// 기준 이미지와 CI는 같은 공식 Playwright 컨테이너(mcr.microsoft.com/playwright:v1.66.0-noble)에서 렌더한다.
// 기준 이미지 갱신: 같은 컨테이너에서 `pnpm --filter @hana/docs test:visual --update-snapshots`.
import { defineConfig } from '@playwright/test';

const PORT = 4179;

export default defineConfig({
  testDir: '.',
  testMatch: '*.spec.ts',
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never', outputFolder: 'report' }]] : 'list',
  outputDir: 'results',
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.001, animations: 'disabled', caret: 'hide', scale: 'css' },
  },
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    browserName: 'chromium',
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
    locale: 'en-US',
    timezoneId: 'Asia/Seoul',
  },
  webServer: {
    command: `pnpm exec vite preview --host 127.0.0.1 --port ${PORT} --strictPort`,
    cwd: '..',
    url: `http://127.0.0.1:${PORT}/`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
