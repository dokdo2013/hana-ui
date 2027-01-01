export type ExpectSianOptions = {
  /** 시안 폴더(예: 'sian') */
  dir: string;
  slug: string;
  screen: string;
  theme: 'light' | 'dark';
  /** 뷰포트 이름(기본 '1440'·'390') */
  viewport: string;
  fullPage?: boolean;
  /** 허용 차이(픽셀 비율, 기본 0.001) */
  maxDiffRatio?: number;
  /** 실패할 때 실제·차이 이미지를 둘 곳(기본 test-results/sian) */
  outDir?: string;
  /**
   * 기준 이미지를 읽을 git ref(기본 process.env.SIAN_BASE_REF, 예: 'origin/main').
   * 주면 작업 트리가 아니라 그 ref의 승인 이미지와 비교한다(승인 이미지를 구현에 맞춰 바꿔 끼우는 것을 막는다).
   * base에 없는 새 화면은 작업 트리 이미지를 쓴다.
   */
  baseRef?: string | null;
  /** 작업 트리 approval.json의 prevApprovalHash가 base 기록과 이어질 때만 작업 트리 승인 이미지를 기준으로 허용(의도한 재승인) */
  allowWorkingTreeApproved?: boolean;
  /** 비교할 때마다 한 줄 JSON({slug, file, ok, ratio, baseRef, ts})을 붙일 파일(기본 process.env.SIAN_COVERAGE_FILE 또는 test-results/sian/coverage.jsonl). hana-sian coverage가 읽는다 */
  coverageFile?: string;
};

export type SianCompareResult = { ok: boolean; sizeMismatch: boolean; ratio: number; diffPixels: number | null; expected: [number, number]; actual: [number, number] };

type ScreenshotPage = { screenshot(options?: Record<string, unknown>): Promise<Uint8Array> };

export function expectSian(page: ScreenshotPage, options: ExpectSianOptions): Promise<SianCompareResult>;
