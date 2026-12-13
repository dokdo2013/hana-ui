import type { Localized } from '../i18n';

export type { Localized };

export type Category =
  | 'Actions'
  | 'Forms'
  | 'Navigation'
  | 'Layout'
  | 'Data Display'
  | 'Media'
  | 'Feedback'
  | 'Overlays'
  | 'Chat'
  | 'Mobile Native'
  | 'macOS Native';
export const CATEGORIES: Category[] = [
  'Actions',
  'Forms',
  'Navigation',
  'Layout',
  'Data Display',
  'Media',
  'Feedback',
  'Overlays',
  'Chat',
  'Mobile Native',
  'macOS Native',
];

/** Code that renders the preview. A string, or an English version with an optional Korean one (Korean labels inside). */
export type LocalizedCode = Localized;

/** [name, type, default, description] */
export type PropRow = [name: string, type: string, defaultValue: string, description: Localized];

export type NativeModule = 'core' | 'chat' | 'media' | 'charts' | 'icons' | 'brand-icons';

export type NativeExampleMap = Record<string, Localized>;

export type PlatformComponentDoc = {
  /** Native symbol name(s), e.g. 'HButton' or 'HDialog, HConfirmDialog' */
  symbol: string;
  /** Package / module import path */
  module: NativeModule;
  /** Top preview code snippet */
  preview: Localized;
  /** Complete import + usage example */
  usage: Localized;
  /** Per-example code snippets keyed by English example title (or index string) */
  examples?: NativeExampleMap;
  /** Platform-accurate parameter table */
  props: PropRow[];
  /** Platform-specific behavior, accessibility, and OS idiom notes (iOS, macOS, Android) */
  notes?: Localized[];
};

export type ComponentNativeEntry = {
  compose?: PlatformComponentDoc;
  swiftui?: PlatformComponentDoc;
};

/**
 * One file per component: components/docs/<slug>.ts. See apps/docs/I18N.md.
 * Every text field takes a plain string or { en, ko }. The page shows the chosen language and falls back to the other one.
 */
export type ComponentDoc = {
  /** Order inside the category (smaller first). Without it, the component goes after the ordered ones, by name. */
  order?: number;
  slug: string;
  /** English proper name in both languages (Dialog, Command Palette). */
  name: string;
  category: Category;
  /** One sentence. */
  description: Localized;
  /** True for Wave 3+ native-only components without a Web React counterpart. */
  nativeOnly?: boolean;
  /** Base UI primitive the component is built on (omit for Hana UI's own implementation). */
  primitive?: string;
  /** Top preview. The same code renders on the page (omit for native-only components). */
  preview?: LocalizedCode;
  previewAlign?: 'center' | 'start' | 'stretch';
  usage?: string;
  examples: { title: Localized; description?: Localized; code?: LocalizedCode; align?: 'center' | 'start' | 'stretch' }[];
  anatomy?: [part: string, description: Localized][];
  props?: PropRow[];
  keyboard?: [key: string, description: Localized][];
  accessibility?: Localized[];
  guidelines?: { kind: 'do' | 'dont'; text: Localized; code?: LocalizedCode }[];
  tokens?: string[];
  /**
   * Keyboard shortcuts the examples on this page use themselves, e.g. ['Mod+K'].
   * The site gives them up on this page so only the example reacts (Mod = ⌘ on Mac, Ctrl elsewhere).
   */
  reservesShortcuts?: string[];
};
