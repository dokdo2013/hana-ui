import type { PatternDoc } from './types';

export type { PatternDoc };
export { DENSITY } from './_shared';

/** One file per pattern: patterns/<slug>.ts. Files whose names start with _ are helpers. */
const files = import.meta.glob<{ default: PatternDoc }>(['./*.ts', '!./_*.ts', '!./index.ts', '!./types.ts'], { eager: true });

export const PATTERNS: PatternDoc[] = Object.values(files)
  .map((m) => m.default)
  .sort((a, b) => a.order - b.order);
