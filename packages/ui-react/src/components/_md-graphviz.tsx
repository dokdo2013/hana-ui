/* Hana UI React: ```dot / ```graphviz 렌더러(지연 로드). Graphviz WASM(@hpcc-js/wasm-graphviz)도 처음 쓸 때 불러온다.
 * 기본 검정·흰색만 Hana 색으로 바꾸고, 글에서 직접 준 색은 그대로 둔다(markdown.css). */
import * as React from 'react';
import { cleanSvg, DiagramFallback, shortError, type MarkdownFenceProps } from './_md-diagram';

type Graphviz = Awaited<ReturnType<(typeof import('@hpcc-js/wasm-graphviz'))['Graphviz']['load']>>;
let loading: Promise<Graphviz> | null = null;
const ENGINES = ['dot', 'neato', 'fdp', 'sfdp', 'circo', 'twopi', 'osage', 'patchwork'] as const;

export default function GraphvizDiagram({ code, language, meta }: MarkdownFenceProps) {
  const [state, setState] = React.useState<{ svg?: string; error?: string; code?: string }>({});
  const engine = (ENGINES as readonly string[]).find((e) => new RegExp(`\\bengine=${e}\\b`).test(meta)) ?? 'dot';
  React.useEffect(() => {
    let live = true;
    (loading ??= import('@hpcc-js/wasm-graphviz').then((m) => m.Graphviz.load()))
      .then((gv) => {
        const svg = cleanSvg(gv.layout(code, 'svg', engine as Parameters<Graphviz['layout']>[2]));
        if (live) setState({ svg, code });
      })
      .catch((e) => {
        if (live) setState({ error: shortError(e), code });
      });
    return () => {
      live = false;
    };
  }, [code, engine]);
  if (state.error && state.code === code) return <DiagramFallback code={code} language={language} error={state.error} />;
  return (
    <div className="h-md-diagram" data-kind="graphviz" data-ready={state.svg ? true : undefined}>
      {state.svg ? <div className="h-md-diagram-svg" dangerouslySetInnerHTML={{ __html: state.svg }} /> : <DiagramFallback code={code} language={language} />}
    </div>
  );
}
