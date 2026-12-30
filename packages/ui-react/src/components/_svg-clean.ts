/* Hana UI React: 그림 SVG 정제 규칙(JSX 없음). node 시험(test/*.test.mjs)이 바로 import 한다.
 * cleanSvg(_md-diagram.tsx)가 DOM 을 돌며 이 규칙을 쓴다. */

/** 남은 <a> 링크에 붙이는 rel(새 창을 열지 않고 opener 를 끊는다, 레드팀 finding #47) */
export const SVG_LINK_REL = 'noopener noreferrer';

/** 이 속성을 지워야 하나? (on* 이벤트, target, http(s)·# 이 아닌 href) */
export function isUnsafeSvgAttr(name: string, value: string): boolean {
  const n = name.toLowerCase();
  if (n.startsWith('on')) return true;
  if (n === 'target') return true;
  if (n === 'href' || n.endsWith(':href')) return !/^(https?:|#)/i.test(value.trim());
  return false;
}

/** <a> 에 rel 을 붙여야 하나? (href 또는 xlink:href 가 남은 링크) */
export function needsSvgLinkRel(tagName: string, hasHref: boolean): boolean {
  return tagName.toLowerCase() === 'a' && hasHref;
}

/**
 * 외부 리소스를 불러오는 속성/태그인가? (레드팀 finding #50)
 * mermaid strict(DOMPurify)는 flowchart 라벨의 <img src="https://..."> 를 foreignObject 안에 남긴다.
 * 문서 CSP 가 `img-src https:` 를 허용하면(ui.hanalabs.kr) 브라우저가 외부 이미지 요청을 실제로 내보낸다.
 * 그래서 그림 SVG 안에서는 외부(절대 URL·프로토콜 상대) 를 가리키는 리소스 참조를 지운다.
 * - img/feImage/image[href]/video/audio/source/poster/iframe/embed/object/use[href] 등
 * 허용: 상대 경로·조각(#)·data: (내장 데이터)
 */
export function isExternalResourceUrl(value: string): boolean {
  const v = value.trim();
  if (!v) return false;
  if (v.startsWith('#')) return false;
  if (/^data:/i.test(v)) return false;
  if (v.startsWith('//')) return true;
  return /^[a-z][a-z0-9+.-]*:/i.test(v);
}

/** 이 요소/속성 조합이 외부 리소스 참조인가? */
export function isExternalResourceRef(tagName: string, attrName: string, value: string): boolean {
  const t = tagName.toLowerCase();
  const a = attrName.toLowerCase();
  const resourceAttr =
    a === 'src' ||
    a === 'href' ||
    a.endsWith(':href') ||
    a === 'srcset' ||
    a === 'poster' ||
    a === 'data' ||
    a === 'background';
  if (!resourceAttr) return false;
  // <a> 는 링크일 뿐 리소스를 불러오지 않는다(따로 href 규칙으로 처리).
  if (t === 'a') return false;
  return isExternalResourceUrl(value);
}

/** 외부 리소스를 부리는 태그 전체(요소는 통째로 지운다) */
export const EXTERNAL_RESOURCE_TAGS = new Set(['iframe', 'embed', 'object', 'video', 'audio', 'source', 'track']);

/**
 * mermaid 에 넘기기 전에 코드 글에서 외부 리소스 참조를 지운다. (레드팀 finding #50)
 * mermaid 는 렌더 과정에서 SVG 를 임시 DOM 에 넣어 브라우저가 이미지 요청을 내보낸다(후속 정제로는 못 막음).
 * 라벨 안 HTML 의 src/srcset/poster/data/background 속성과 CSS url() 중 외부(https·//) 값만 지운다.
 */
export function stripExternalResourceRefsFromText(code: string): string {
  const noAttrs = code.replace(
    /\b(src|srcset|poster|data|background)\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/gi,
    (whole, _name, _v, dq: string, sq: string, bare: string) => {
      const value = dq ?? sq ?? bare ?? '';
      return isExternalResourceUrl(value) ? '' : whole;
    },
  );
  return stripExternalCssUrls(noAttrs);
}

/**
 * CSS 글 안의 외부 url(...) 참조를 지운다. (레드팀 finding #50)
 * 예: `background:url(https://evil.example/a.png)` → `background:none`
 * 허용: data:·상대 경로·#조각
 */
export function stripExternalCssUrls(css: string): string {
  return css.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (whole, _q, url: string) => (isExternalResourceUrl(url) ? 'none' : whole));
}
