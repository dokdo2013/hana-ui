/* Hana UI React: Shiki 강조(지연 로드되는 조각). code-block.tsx가 import()로만 부른다.
 * 테마는 CSS 변수(--h-code-token-*) 하나라 밝은·어두운 테마를 CSS가 바꾼다(code-block.css). */
import { createCssVariablesTheme, createHighlighterCore, type HighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import { bundledLanguages } from 'shiki/langs';

export type ShikiToken = { v: string; c?: string; s?: number };

const theme = createCssVariablesTheme({ name: 'hana', variablePrefix: '--h-code-', fontStyle: true });
let highlighter: Promise<HighlighterCore> | null = null;
const loading = new Map<string, Promise<boolean>>();
const LANGS = bundledLanguages as Record<string, (typeof bundledLanguages)[keyof typeof bundledLanguages]>;

/** Shiki가 아는 언어(별칭 포함)인지 */
export const knownLanguage = (lang: string) => Object.prototype.hasOwnProperty.call(LANGS, lang);

/** 코드를 줄별 토큰으로. 모르는 언어거나 실패하면 null(평문 그대로) */
export async function tokenize(code: string, lang: string): Promise<ShikiToken[][] | null> {
  if (!knownLanguage(lang)) return null;
  highlighter ??= createHighlighterCore({ themes: [theme], langs: [], engine: createJavaScriptRegexEngine({ forgiving: true }) });
  const hl = await highlighter;
  let ready = loading.get(lang);
  if (!ready) {
    ready = hl.loadLanguage(LANGS[lang]).then(
      () => true,
      () => false,
    );
    loading.set(lang, ready);
  }
  if (!(await ready)) return null;
  try {
    return hl.codeToTokensBase(code, { lang, theme: 'hana' }).map((line) => line.map((t) => ({ v: t.content, c: t.color, s: t.fontStyle && t.fontStyle > 0 ? t.fontStyle : undefined })));
  } catch {
    return null;
  }
}
