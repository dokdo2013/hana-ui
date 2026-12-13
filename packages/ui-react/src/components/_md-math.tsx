/* Hana UI React: 수식(KaTeX, 지연 로드). KaTeX CSS·글꼴은 이 조각과 함께 수식이 있을 때만 불러온다.
 * katex는 mermaid도 쓰므로 import()로 받아 같은 조각을 나눠 쓴다. */
import * as React from 'react';
import 'katex/dist/katex.min.css';
import { MathSource } from './_md-diagram';

type Katex = (typeof import('katex'))['default'];
let katex: Katex | null = null;
/** markdown.tsx의 React.lazy가 이것까지 기다린다 */
export const ready = import('katex').then((m) => {
  katex = m.default;
});

export default function MathView({ tex, display = false }: { tex: string; display?: boolean }) {
  const html = React.useMemo(() => {
    if (!katex) return null;
    try {
      return katex.renderToString(tex, { displayMode: display, throwOnError: true, output: 'htmlAndMathml', strict: 'ignore', trust: false, maxExpand: 1000, maxSize: 40 });
    } catch {
      return null;
    }
  }, [tex, display]);
  if (html == null) return <MathSource tex={tex} display={display} />;
  return display ? <div className="h-md-math" data-display dangerouslySetInnerHTML={{ __html: html }} /> : <span className="h-md-math" dangerouslySetInnerHTML={{ __html: html }} />;
}
