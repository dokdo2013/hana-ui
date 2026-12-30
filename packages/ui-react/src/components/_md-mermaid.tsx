/* Hana UI React: ```mermaid 렌더러(지연 로드). mermaid도 처음 쓸 때 불러온다. */
import * as React from 'react';
import { DiagramFallback, resolveColor, shortError, stripExternalResources, useThemeKey, type MarkdownFenceProps } from './_md-diagram';
import { stripExternalResourceRefsFromText } from './_svg-clean';

type Mermaid = (typeof import('mermaid'))['default'];
let loading: Promise<Mermaid> | null = null;
// mermaid는 전역 설정 하나로 그리므로 한 번에 하나씩
let queue: Promise<unknown> = Promise.resolve();
let seq = 0;

function themeVariables(el: Element) {
  const cs = getComputedStyle(el);
  const surface = resolveColor(el, 'var(--color-surface)');
  const c = (v: string) => resolveColor(el, `var(${v})`, surface);
  const text = c('--color-text-primary');
  const text2 = c('--color-text-secondary');
  const line = c('--color-text-tertiary');
  const border = c('--color-border-strong');
  const s2 = c('--color-surface-secondary');
  const s3 = c('--color-surface-tertiary');
  const strong = ['--color-info-text', '--color-success-text', '--color-warning-text', '--color-violet-text', '--color-danger-text', '--color-accent'].map(c);
  const subtle = ['--color-info-subtle', '--color-success-subtle', '--color-warning-subtle', '--color-violet-subtle', '--color-danger-subtle', '--color-accent-subtle'].map(c);
  const dark = (() => {
    const hex = surface.replace('#', '');
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
  })();
  const v: Record<string, unknown> = {
    darkMode: dark,
    background: surface,
    fontFamily: cs.fontFamily,
    fontSize: '14px',
    textColor: text,
    primaryColor: s2,
    primaryTextColor: text,
    primaryBorderColor: border,
    secondaryColor: subtle[0],
    secondaryTextColor: text,
    secondaryBorderColor: border,
    tertiaryColor: s3,
    tertiaryTextColor: text,
    tertiaryBorderColor: border,
    mainBkg: s2,
    nodeBorder: border,
    nodeTextColor: text,
    lineColor: line,
    titleColor: text,
    clusterBkg: surface,
    clusterBorder: border,
    edgeLabelBackground: surface,
    noteBkgColor: subtle[2],
    noteTextColor: text,
    noteBorderColor: border,
    actorBkg: s2,
    actorBorder: border,
    actorTextColor: text,
    actorLineColor: line,
    signalColor: text2,
    signalTextColor: text,
    labelBoxBkgColor: s2,
    labelBoxBorderColor: border,
    labelTextColor: text,
    loopTextColor: text,
    activationBkgColor: s3,
    activationBorderColor: border,
    sequenceNumberColor: surface,
    sectionBkgColor: s2,
    altSectionBkgColor: surface,
    sectionBkgColor2: s3,
    gridColor: border,
    taskBkgColor: subtle[0],
    taskBorderColor: strong[0],
    taskTextColor: text,
    taskTextLightColor: text,
    taskTextOutsideColor: text,
    taskTextDarkColor: text,
    activeTaskBkgColor: subtle[1],
    activeTaskBorderColor: strong[1],
    doneTaskBkgColor: s3,
    doneTaskBorderColor: border,
    critBkgColor: subtle[4],
    critBorderColor: strong[4],
    todayLineColor: strong[4],
    pieStrokeColor: surface,
    pieOuterStrokeColor: border,
    pieTitleTextColor: text,
    pieSectionTextColor: surface,
    pieLegendTextColor: text,
    quadrant1Fill: subtle[0],
    quadrant2Fill: subtle[1],
    quadrant3Fill: subtle[3],
    quadrant4Fill: subtle[2],
    quadrant1TextFill: text,
    quadrant2TextFill: text,
    quadrant3TextFill: text,
    quadrant4TextFill: text,
    quadrantPointFill: strong[0],
    quadrantPointTextFill: text,
    quadrantTitleFill: text,
    quadrantXAxisTextFill: text2,
    quadrantYAxisTextFill: text2,
    quadrantInternalBorderStrokeFill: border,
    quadrantExternalBorderStrokeFill: border,
    git0: strong[0],
    gitBranchLabel0: surface,
    commitLabelColor: text,
    commitLabelBackground: s2,
    tagLabelColor: text,
    tagLabelBackground: s2,
    tagLabelBorder: border,
    relationColor: line,
    relationLabelColor: text,
    relationLabelBackground: surface,
    requirementBackground: s2,
    requirementBorderColor: border,
    requirementTextColor: text,
    attributeBackgroundColorOdd: surface,
    attributeBackgroundColorEven: s2,
    errorBkgColor: subtle[4],
    errorTextColor: text,
    xyChart: { backgroundColor: surface, titleColor: text, xAxisLabelColor: text2, xAxisTitleColor: text2, xAxisTickColor: border, xAxisLineColor: border, yAxisLabelColor: text2, yAxisTitleColor: text2, yAxisTickColor: border, yAxisLineColor: border, plotColorPalette: strong.join(',') },
    radar: { curveOpacity: 0.3, axisColor: border, graticuleColor: border },
  };
  for (let i = 0; i < 12; i++) {
    v[`pie${i + 1}`] = strong[i % strong.length];
    v[`cScale${i}`] = subtle[i % subtle.length];
    v[`cScaleLabel${i}`] = text;
    v[`cScalePeer${i}`] = strong[i % strong.length];
    v[`fillType${i}`] = subtle[i % subtle.length];
  }
  for (let i = 1; i < 8; i++) {
    v[`git${i}`] = strong[i % strong.length];
    v[`gitBranchLabel${i}`] = surface;
    v[`gitInv${i}`] = surface;
  }
  return v;
}

export default function MermaidDiagram({ code, language }: MarkdownFenceProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const theme = useThemeKey(ref);
  const [state, setState] = React.useState<{ svg?: string; error?: string; code?: string }>({});
  React.useEffect(() => {
    if (!theme) return;
    let live = true;
    const job = queue.then(async () => {
      if (!live || !ref.current) return;
      const mermaid = await (loading ??= import('mermaid').then((m) => m.default));
      const id = `h-mermaid-${++seq}`;
      try {
        mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'base', themeVariables: themeVariables(ref.current), logLevel: 'fatal', suppressErrorRendering: true });
        // 레드팀 finding #50: mermaid 는 렌더 중 임시 DOM 에 SVG 를 넣어 외부 이미지 요청을 내보낸다.
        // 렌더 전에 코드에서 외부 리소스 참조를 지운다(후속 정제 stripExternalResources 와 함께).
        const { svg } = await mermaid.render(id, stripExternalResourceRefsFromText(code));
        // 레드팀 finding #50: mermaid strict(DOMPurify)는 flowchart 라벨의 외부 <img src="https://..."> 를
        // foreignObject 안에 남긴다. 문서 CSP 가 img-src https: 를 허용하면 외부 이미지 요청이 실제로 나간다.
        const clean = stripExternalResources(svg);
        if (live) setState({ svg: clean, code });
      } catch (e) {
        if (live) setState({ error: shortError(e), code });
      } finally {
        document.getElementById(id)?.remove();
        document.getElementById(`d${id}`)?.remove();
      }
    });
    queue = job.catch(() => {});
    return () => {
      live = false;
    };
  }, [code, theme]);

  if (state.error && state.code === code) return <DiagramFallback code={code} language={language} error={state.error} />;
  return (
    <div ref={ref} className="h-md-diagram" data-kind="mermaid" data-ready={state.svg ? true : undefined}>
      {state.svg ? <div className="h-md-diagram-svg" dangerouslySetInnerHTML={{ __html: state.svg }} /> : <DiagramFallback code={code} language={language} />}
    </div>
  );
}
