// 시안 캡처: 빌드한 시안 앱(dist)을 정적으로 띄우고 Chromium으로 화면·보드를 찍는다.
// 공식 Playwright 컨테이너 안에서만 부른다(bin이 컨테이너로 옮겨 준다). 렌더 환경이 CI 화면 비교와 같아야 하기 때문이다.
import http from 'node:http';
import { createReadStream, existsSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';
import { chromium } from 'playwright-core';
import { boardName, pngName } from './core.mjs';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.json': 'application/json',
  '.wasm': 'application/wasm',
};

export function serveStatic(dist) {
  const base = resolve(dist);
  const server = http.createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    let file = resolve(base, `.${decodeURIComponent(url.pathname)}`);
    if (!(file === base || file.startsWith(base + sep))) {
      res.writeHead(403);
      return res.end();
    }
    if (!existsSync(file) || statSync(file).isDirectory()) {
      if (extname(url.pathname)) {
        res.writeHead(404);
        return res.end();
      }
      file = join(base, 'index.html');
    }
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' });
    createReadStream(file).pipe(res);
  });
  return new Promise((ok) => server.listen(0, '127.0.0.1', () => ok({ server, url: `http://127.0.0.1:${server.address().port}` })));
}

const READY = () => document.documentElement.dataset.sianReady === '1' || Boolean(document.documentElement.dataset.sianError);

async function settle(page, errors, label) {
  const until = Date.now() + 60_000;
  for (;;) {
    if (errors.length) throw new Error(`${label}: 화면 오류: ${errors.join(' | ')}`);
    if (await page.evaluate(READY)) break;
    if (Date.now() > until) throw new Error(`${label}: 60초 안에 다 그려지지 않았다(html[data-sian-ready] 없음)`);
    await page.waitForTimeout(200);
  }
  const err = await page.evaluate(() => document.documentElement.dataset.sianError ?? null);
  if (err) throw new Error(`${label}: 없는 시안(${err})`);
  if (errors.length) throw new Error(`${label}: 화면 오류: ${errors.join(' | ')}`);
  await page.waitForTimeout(300);
}

/**
 * @param {{ root: string; dist: string; out: string; only?: string[] | null; locale?: string; timezone?: string; log?: (s: string) => void }} o
 * @returns {Promise<{ slug: string; files: string[] }[]>}
 */
export async function capture(o) {
  const log = o.log ?? ((s) => console.log(s));
  const { server, url } = await serveStatic(o.dist);
  const browser = await chromium.launch();
  const common = { locale: o.locale ?? 'ko-KR', timezoneId: o.timezone ?? 'Asia/Seoul', deviceScaleFactor: 1, reducedMotion: 'reduce', serviceWorkers: 'block' };
  const results = [];
  try {
    const probe = await browser.newContext(common);
    const p0 = await probe.newPage();
    const e0 = [];
    p0.on('pageerror', (e) => e0.push(e.message));
    await p0.goto(`${url}/#/`);
    await settle(p0, e0, '시안 목록');
    const manifest = await p0.evaluate(() => window.__HANA_SIAN__);
    await probe.close();
    const sians = manifest.sians.filter((s) => !o.only?.length || o.only.includes(s.slug));
    for (const missing of o.only ?? []) if (!manifest.sians.some((s) => s.slug === missing)) throw new Error(`시안이 없다: ${missing}`);

    for (const sian of sians) {
      const slugDir = join(o.root, sian.slug);
      if (!existsSync(slugDir)) throw new Error(`시안 폴더가 없다: ${sian.slug}/ (slug와 폴더 이름이 같아야 한다)`);
      const outDir = join(slugDir, o.out);
      rmSync(outDir, { recursive: true, force: true });
      mkdirSync(outDir, { recursive: true });
      const files = [];
      const open = async (viewport, theme) => {
        const ctx = await browser.newContext({ ...common, viewport, colorScheme: theme });
        const page = await ctx.newPage();
        if (sian.now != null) await page.clock.setFixedTime(sian.now);
        const errors = [];
        page.on('pageerror', (e) => errors.push(e.message));
        return { ctx, page, errors };
      };
      for (const sc of sian.screens) {
        for (const theme of sc.themes) {
          for (const vp of sc.viewports) {
            const { ctx, page, errors } = await open({ width: vp.width, height: vp.height }, theme);
            const label = `${sian.slug}/${sc.id} ${theme} ${vp.name}`;
            await page.goto(`${url}/#/s/${encodeURIComponent(sian.slug)}/${encodeURIComponent(sc.id)}?theme=${theme}`);
            await settle(page, errors, label);
            const name = pngName(sc.id, theme, vp.name);
            await page.screenshot({ path: join(outDir, name), fullPage: sc.fullPage, animations: 'disabled', caret: 'hide', scale: 'css' });
            files.push(name);
            log(`  ${label} → ${name}`);
            await ctx.close();
          }
        }
      }
      const themes = [...new Set(sian.screens.flatMap((s) => s.themes))];
      for (const theme of themes) {
        const { ctx, page, errors } = await open({ width: 2400, height: 900 }, theme);
        const label = `${sian.slug} 보드 ${theme}`;
        await page.goto(`${url}/#/b/${encodeURIComponent(sian.slug)}?theme=${theme}`);
        await settle(page, errors, label);
        await page.waitForFunction(
          () => Array.from(document.querySelectorAll('iframe')).every((f) => {
            const d = f.contentDocument?.documentElement;
            return d && (d.dataset.sianReady === '1' || d.dataset.sianError);
          }),
          null,
          { timeout: 120_000 },
        );
        const width = await page.evaluate(() => Math.ceil(document.querySelector('[data-sian-board]')?.getBoundingClientRect().width ?? document.documentElement.scrollWidth));
        await page.setViewportSize({ width, height: 900 });
        await page.waitForTimeout(500);
        const name = boardName(theme);
        await page.screenshot({ path: join(outDir, name), fullPage: true, animations: 'disabled', caret: 'hide', scale: 'css' });
        files.push(name);
        log(`  ${label} → ${name}`);
        await ctx.close();
      }
      results.push({ slug: sian.slug, files });
    }
  } finally {
    await browser.close();
    server.close();
  }
  return results;
}
