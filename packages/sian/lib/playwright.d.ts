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
};

export type SianCompareResult = { ok: boolean; sizeMismatch: boolean; ratio: number; diffPixels: number | null; expected: [number, number]; actual: [number, number] };

type ScreenshotPage = { screenshot(options?: Record<string, unknown>): Promise<Uint8Array> };

export function expectSian(page: ScreenshotPage, options: ExpectSianOptions): Promise<SianCompareResult>;
