/* Hana UI React: Markdown 펜스 렌더러 공용 도우미(작아서 기본 번들에 둔다). 무거운 렌더러는 _md-<이름>.tsx로 지연 로드한다. */
import * as React from 'react';
import { CodeBlock } from './code-block';
import { EXTERNAL_RESOURCE_TAGS, SVG_LINK_REL, isExternalResourceRef, isUnsafeSvgAttr, needsSvgLinkRel, stripExternalCssUrls } from './_svg-clean';

/** 펜스 렌더러가 받는 값. ```mermaid title="x" → language 'mermaid', meta 'title="x"' */
export type MarkdownFenceProps = { code: string; language: string; meta: string };
export type MarkdownFenceRenderer = React.ComponentType<MarkdownFenceProps>;

/** 그리지 못하면 코드 그대로 + 짧은 오류 한 줄 */
export function DiagramFallback({ code, language, error }: { code: string; language: string; error?: string }) {
  return (
    <div className="h-md-diagram-fallback">
      <CodeBlock language={language} code={code} highlight={false} />
      {error ? <p className="h-md-diagram-error">{error}</p> : null}
    </div>
  );
}

/** 오류 메시지 첫 줄(길면 자른다) */
export function shortError(e: unknown): string {
  const raw = e instanceof Error ? e.message : typeof e === 'string' ? e : (e as { str?: string; message?: string } | null)?.str ?? (e as { message?: string } | null)?.message ?? '';
  const line = String(raw).split('\n').map((s) => s.trim()).find(Boolean) ?? 'Could not render';
  return line.length > 140 ? `${line.slice(0, 139)}…` : line;
}

/** 잘못된 수식·아직 덜 온 수식: 원문을 빨간 글자 없이 조용히 보여 준다 */
export function MathSource({ tex, display }: { tex: string; display?: boolean }) {
  return display ? <pre className="h-md-math-src" data-display>{`$$\n${tex}\n$$`}</pre> : <code className="h-md-math-src">{`$${tex}$`}</code>;
}

/** 렌더러가 던진 오류를 코드 블록으로 되돌린다 */
export class FenceBoundary extends React.Component<{ code: string; language: string; children: React.ReactNode }, { error?: string; code?: string }> {
  state: { error?: string; code?: string } = {};
  static getDerivedStateFromError(e: unknown) {
    return { error: shortError(e) };
  }
  static getDerivedStateFromProps(props: { code: string }, state: { error?: string; code?: string }) {
    // 코드가 바뀌면 다시 그려 본다
    return state.code !== props.code ? { code: props.code, error: undefined } : null;
  }
  render() {
    if (this.state.error) return <DiagramFallback code={this.props.code} language={this.props.language} error={this.state.error} />;
    return this.props.children;
  }
}

/* ── 테마 ── */
let canvas: CanvasRenderingContext2D | null | undefined;
/** CSS 색(var·color-mix·oklch 포함)을 불투명 #rrggbb로. 반투명이면 바탕 위에 섞은 색 */
export function resolveColor(el: Element, value: string, over = '#ffffff'): string {
  if (canvas === undefined) {
    const c = document.createElement('canvas');
    c.width = c.height = 1;
    canvas = c.getContext('2d', { willReadFrequently: true });
  }
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none';
  el.appendChild(probe);
  probe.style.color = over;
  const base = getComputedStyle(probe).color;
  probe.style.color = value;
  const color = getComputedStyle(probe).color;
  probe.remove();
  if (!canvas) return color;
  canvas.clearRect(0, 0, 1, 1);
  canvas.fillStyle = base;
  canvas.fillRect(0, 0, 1, 1);
  canvas.fillStyle = color;
  canvas.fillRect(0, 0, 1, 1);
  const [r, g, b] = canvas.getImageData(0, 0, 1, 1).data;
  return `#${[r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')}`;
}

/** 놓인 자리의 테마(밝은·어두운·바꾼 토큰)가 바뀌면 바뀌는 값. 처음 그릴 때는 null */
export function useThemeKey(ref: React.RefObject<Element | null>): string | null {
  const [key, setKey] = React.useState<string | null>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const cs = getComputedStyle(el);
      setKey(`${cs.getPropertyValue('--color-text-primary').trim()}|${cs.getPropertyValue('--color-surface').trim()}|${cs.getPropertyValue('--color-info-text').trim()}|${cs.getPropertyValue('--color-accent').trim()}`);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    const mo = new MutationObserver(schedule);
    mo.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['data-theme', 'class'] });
    // 테마 편집기처럼 <style>을 바꾸는 경우
    mo.observe(document.head, { childList: true, subtree: true, characterData: true });
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    mq?.addEventListener?.('change', schedule);
    return () => {
      mo.disconnect();
      mq?.removeEventListener?.('change', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref]);
  return key;
}

/** 밖에서 만든 SVG 글에서 스크립트·이벤트 속성·위험한 주소를 뺀다 */
export function cleanSvg(src: string): string {
  const doc = new DOMParser().parseFromString(src, 'image/svg+xml');
  const svg = doc.documentElement;
  if (!svg || svg.nodeName.toLowerCase() !== 'svg') throw new Error('Not an SVG');
  svg.querySelectorAll('script, foreignObject, iframe, object, embed, use[href^="http"], use[*|href^="http"]').forEach((n) => n.remove());
  for (const el of [svg, ...Array.from(svg.querySelectorAll('*'))]) {
    for (const a of Array.from(el.attributes)) {
      if (isUnsafeSvgAttr(a.name, a.value)) el.removeAttribute(a.name);
    }
    // 남은 링크는 rel 로 opener 를 끊는다(레드팀 finding #47).
    const hasHref = el.hasAttribute('href') || el.hasAttributeNS('http://www.w3.org/1999/xlink', 'href');
    if (needsSvgLinkRel(el.nodeName, hasHref)) el.setAttribute('rel', SVG_LINK_REL);
  }
  return new XMLSerializer().serializeToString(svg);
}

/**
 * mermaid strict(DOMPurify) 가 통과시킨 SVG 에서 외부 리소스 참조만 더 지운다(레드팀 finding #50).
 * mermaid 는 foreignObject 안에 `<img src="https://...">` 를 남기고, 문서 CSP 가 img-src https: 를
 * 허용하면 브라우저가 외부 이미지 요청을 실제로 내보낸다. 그림 안에서는 외부 리소스를 허용하지 않는다.
 */
export function stripExternalResources(svg: string): string {
  // mermaid SVG 는 foreignObject 안에 `<br>` 같은 HTML 을 담아 XML 로는 파싱되지 않는다.
  // HTML 템플릿으로 파싱한다(브라우저가 실제로 이 마크업을 렌더하는 방식과 같다).
  const tpl = document.createElement('template');
  tpl.innerHTML = svg;
  const root = tpl.content.querySelector('svg');
  if (!root) throw new Error('Not an SVG');
  for (const el of Array.from(root.querySelectorAll('*'))) {
    const tag = el.nodeName.toLowerCase();
    if (EXTERNAL_RESOURCE_TAGS.has(tag)) {
      el.remove();
      continue;
    }
    for (const a of Array.from(el.attributes)) {
      if (isExternalResourceRef(tag, a.name, a.value)) el.removeAttribute(a.name);
    }
    if (tag === 'style' && el.textContent) el.textContent = stripExternalCssUrls(el.textContent);
  }
  return root.outerHTML;
}

/** 그림 상자 */
export function DiagramFrame({ kind, label, children, ...rest }: React.HTMLAttributes<HTMLDivElement> & { kind: string; label?: string }) {
  return (
    <div className="h-md-diagram" data-kind={kind} role="img" aria-label={label} {...rest}>
      {children}
    </div>
  );
}
