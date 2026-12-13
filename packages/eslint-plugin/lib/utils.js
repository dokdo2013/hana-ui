// 규칙들이 같이 쓰는 도우미. 의존성 없이 ESTree 노드만 다룬다.

/** 패턴 하나를 import 경로 정규식으로 바꾼다.
 * - "/.../" 형식은 정규식 그대로
 * - "*"는 아무 문자
 * - 패키지 이름은 하위 경로까지 맞춘다("antd"는 "antd/es/button"도 막는다)
 */
export function sourcePattern(pattern) {
  if (pattern instanceof RegExp) return pattern;
  if (pattern.length > 2 && pattern.startsWith('/') && pattern.endsWith('/')) return new RegExp(pattern.slice(1, -1));
  const body = pattern
    .split('*')
    .map((s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
    .join('.*');
  return new RegExp(`^${body}(?:/.*)?$`);
}

export function matchesAny(source, patterns) {
  return patterns.some((p) => sourcePattern(p).test(source));
}

/** JSX 요소 이름(소문자 네이티브 요소만). <foo.bar>나 <Foo>는 null */
export function intrinsicName(openingElement) {
  const n = openingElement.name;
  if (n.type !== 'JSXIdentifier') return null;
  return /^[a-z]/.test(n.name) ? n.name : null;
}

export function getAttribute(openingElement, name) {
  return openingElement.attributes.find((a) => a.type === 'JSXAttribute' && a.name && a.name.name === name);
}

/** 속성 값이 문자열이면 그 값, 아니면 undefined */
export function staticAttributeValue(attr) {
  if (!attr || !attr.value) return undefined;
  const v = attr.value;
  if (v.type === 'Literal' && typeof v.value === 'string') return v.value;
  if (v.type === 'JSXExpressionContainer') {
    const e = v.expression;
    if (e.type === 'Literal' && typeof e.value === 'string') return e.value;
    if (e.type === 'TemplateLiteral' && e.expressions.length === 0) return e.quasis[0].value.cooked;
  }
  return undefined;
}

/** JSX 요소가 render={<a />} 같은 render 속성 값 위치에 있는가 */
export function isInRenderProp(jsxElement, propNames = ['render']) {
  let p = jsxElement.parent;
  // render={cond ? <a/> : <button/>} 같은 형식도 허용
  while (p && (p.type === 'ConditionalExpression' || p.type === 'LogicalExpression' || p.type === 'ParenthesizedExpression')) p = p.parent;
  if (!p || p.type !== 'JSXExpressionContainer') return false;
  const attr = p.parent;
  return !!attr && attr.type === 'JSXAttribute' && attr.name && propNames.includes(attr.name.name);
}

const SKIP_KEYS = new Set(['parent', 'loc', 'range', 'leadingComments', 'trailingComments', 'tokens', 'comments']);

/** 노드 아래 문자열 리터럴을 모두 모은다. 객체 키는 뺀다.
 * 돌려주는 항목: { node, value, property } (property는 바로 위 객체 속성 이름)
 */
export function collectStrings(root) {
  const out = [];
  const visit = (node, property) => {
    if (!node || typeof node.type !== 'string') return;
    if (node.type === 'Literal') {
      if (typeof node.value === 'string') out.push({ node, value: node.value, property });
      if (typeof node.value === 'number') out.push({ node, value: node.value, property });
      return;
    }
    if (node.type === 'TemplateLiteral') {
      for (const q of node.quasis) out.push({ node: q, value: q.value.cooked ?? q.value.raw, property });
      for (const e of node.expressions) visit(e, property);
      return;
    }
    if (node.type === 'Property') {
      const key = node.key && (node.key.type === 'Identifier' ? node.key.name : node.key.type === 'Literal' ? String(node.key.value) : undefined);
      if (node.computed) visit(node.key, property);
      visit(node.value, key);
      return;
    }
    if (node.type === 'UnaryExpression' && node.operator === '-' && node.argument.type === 'Literal' && typeof node.argument.value === 'number') {
      out.push({ node, value: -node.argument.value, property });
      return;
    }
    // 함수 안쪽(이벤트 처리기 등)은 보지 않는다
    if (node.type === 'ArrowFunctionExpression' || node.type === 'FunctionExpression') return;
    for (const key of Object.keys(node)) {
      if (SKIP_KEYS.has(key)) continue;
      const child = node[key];
      if (Array.isArray(child)) child.forEach((c) => c && typeof c === 'object' && visit(c, property));
      else if (child && typeof child === 'object' && typeof child.type === 'string') visit(child, property);
    }
  };
  visit(root, undefined);
  return out;
}

export const CLASS_FUNCTIONS = ['cx', 'clsx', 'cn', 'classNames', 'classnames', 'twMerge', 'twJoin', 'cva', 'tv'];

export function calleeName(call) {
  const c = call.callee;
  if (c.type === 'Identifier') return c.name;
  if (c.type === 'MemberExpression' && !c.computed && c.property.type === 'Identifier') return c.property.name;
  return undefined;
}

/** 규칙 옵션 하나를 기본값과 합친다(ESLint 9 meta.defaultOptions 없이도 동작) */
export function options(context, defaults) {
  return { ...defaults, ...(context.options[0] || {}) };
}

export const DOCS = 'https://github.com/dokdo2013/hana-ui/blob/main/packages/ui/guidelines/lint-rules.md';
