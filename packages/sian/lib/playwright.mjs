// 구현 화면을 승인한 시안 이미지와 비교한다(앱의 Playwright 화면 비교 시험에서 쓴다).
//   await expectSian(page, { dir: 'sian', slug: 'feed', screen: 'home', theme: 'light', viewport: '1440' });
// 시안을 그린 fixture 데이터와 같은 데이터로 구현 화면을 띄운 뒤 부른다. 차이가 허용치를 넘으면 실패하고 diff 이미지를 남긴다.
//
// 기준 이미지 잠금(SIAN_BASE_REF / baseRef): 기준을 작업 트리가 아니라 base ref(예: origin/main)의 승인 이미지에서 읽는다.
// 같은 PR에서 승인 이미지를 구현에 맞춰 바꿔 끼워도 시험이 통과하지 않는다. 의도한 재승인이면
// allowWorkingTreeApproved: true + 작업 트리 approval.json의 prevApprovalHash가 base 기록과 이어질 때만 작업 트리를 기준으로 쓴다.
// 비교할 때마다 coverageFile(기본 test-results/sian/coverage.jsonl)에 한 줄을 붙인다(hana-sian coverage가 읽는다).
import { appendFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { APPROVAL_FILE, APPROVED, DEFAULT_MAX_DIFF, comparePng, gitRefExists, gitShow, pngName, sha256 } from './core.mjs';

function readBaseline({ approved, slug, name, baseRef, allowWorkingTreeApproved }) {
  const approvedDir = dirname(approved);
  const hasWorking = existsSync(approved);
  if (!baseRef) {
    if (!hasWorking) throw new Error(`승인된 시안 이미지가 없다: ${approved} (hana-sian approve ${slug})`);
    return readFileSync(approved);
  }
  if (!gitRefExists(approvedDir, baseRef)) throw new Error(`SIAN_BASE_REF(${baseRef})를 찾지 못했다. git fetch 뒤 다시 (또는 baseRef를 비운다)`);
  const baseImage = gitShow(approvedDir, baseRef, name);
  if (!baseImage) {
    // base에 없는 새 화면: 작업 트리의 새 승인 이미지를 쓴다(새 승인은 hana-sian guard가 따로 본다)
    if (!hasWorking) throw new Error(`승인된 시안 이미지가 없다: ${approved} (hana-sian approve ${slug})`);
    return readFileSync(approved);
  }
  if (allowWorkingTreeApproved && hasWorking) {
    const baseRecord = gitShow(approvedDir, baseRef, APPROVAL_FILE);
    const workRecordFile = join(approvedDir, APPROVAL_FILE);
    if (baseRecord && existsSync(workRecordFile)) {
      try {
        const work = JSON.parse(readFileSync(workRecordFile, 'utf8'));
        if (work.prevApprovalHash === sha256(baseRecord)) return readFileSync(approved);
      } catch {
        /* 사슬을 못 읽으면 base 이미지로 */
      }
    }
  }
  return baseImage;
}

export async function expectSian(
  page,
  {
    dir,
    slug,
    screen,
    theme,
    viewport,
    fullPage = false,
    maxDiffRatio = DEFAULT_MAX_DIFF,
    outDir = 'test-results/sian',
    baseRef = process.env.SIAN_BASE_REF || null,
    allowWorkingTreeApproved = false,
    coverageFile = process.env.SIAN_COVERAGE_FILE || 'test-results/sian/coverage.jsonl',
  },
) {
  const name = pngName(screen, theme, viewport);
  const approved = resolve(dir, slug, APPROVED, name);
  const expected = readBaseline({ approved, slug, name, baseRef, allowWorkingTreeApproved });
  const actual = await page.screenshot({ fullPage, animations: 'disabled', caret: 'hide', scale: 'css' });
  const r = comparePng(expected, actual, { maxDiffRatio });
  if (coverageFile) {
    mkdirSync(dirname(resolve(coverageFile)), { recursive: true });
    appendFileSync(resolve(coverageFile), `${JSON.stringify({ slug, file: name, ok: r.ok, ratio: r.ratio, baseRef: baseRef ?? null, ts: new Date().toISOString() })}\n`);
  }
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
