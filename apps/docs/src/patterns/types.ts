import type { Localized } from '../i18n';

/**
 * One file per screen pattern: patterns/<slug>.ts.
 * A pattern is a whole screen made only of @dokdo2013/hana-ui-react components: when to use it, a live example,
 * the order of components, the fixed numbers (spacing tokens, sizes, alignment, button position) and Do/Don't.
 * Text fields take a plain string or { en, ko }. Code uses tr() with «English|한국어» labels (I18N.md).
 */
export type PatternDoc = {
  order: number;
  slug: string;
  /** English Title Case. Also the page title in Korean unless ko is given. */
  title: Localized;
  /** When to use it: one or two sentences. */
  description: Localized;
  examples: { title: Localized; description?: Localized; code: Localized; align?: 'center' | 'start' | 'stretch' }[];
  /** Components in the order they appear: [component, role]. */
  structure: [part: string, role: Localized][];
  /** Fixed numbers: [what, value]. `code` spans render as inline code. */
  specs: [item: Localized, value: Localized][];
  /** Show the shared control size (density) rule. */
  density?: boolean;
  guidelines: { kind: 'do' | 'dont'; text: Localized; code?: Localized }[];
  /** Component slugs used by the pattern (links at the end of the page). */
  components: string[];
};
