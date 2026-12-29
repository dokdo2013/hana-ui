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
