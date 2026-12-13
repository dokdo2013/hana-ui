// CommonMark·GFM spec 예제 읽기와 HTML 비교(cmark test/normalize.py와 같은 생각: 꼴만 다른 공백·속성 순서·엔터티는 같게 본다)
import { readFileSync } from 'node:fs';
import { fromHtml } from 'hast-util-from-html';
import { toHtml } from 'hast-util-to-html';

/** spec.txt의 ```` example 블록을 읽는다(→는 탭) */
export function readSpec(file) {
  const data = readFileSync(file, 'utf8').replace(/\r\n?/g, '\n').replace(/^<!-- END TESTS -->(.|[\n])*/m, '');
  const out = [];
  let section = '';
  let n = 0;
  const re = /^`{32} example([^\n]*)\n([\s\S]*?)^\.\n([\s\S]*?)^`{32}$|^#{1,6} *(.*)$/gm;
  let m;
  while ((m = re.exec(data))) {
    if (m[4] !== undefined) {
      section = m[4].trim();
      continue;
    }
    n++;
    const ext = m[1].trim();
    out.push({ example: n, section, extension: ext, disabled: ext === 'disabled', markdown: m[2].replace(/→/g, '\t'), html: m[3].replace(/→/g, '\t') });
  }
  return out;
}

const BLOCK = new Set([
  'address', 'article', 'aside', 'blockquote', 'body', 'dd', 'details', 'div', 'dl', 'dt', 'fieldset', 'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'head', 'header', 'hr', 'html', 'li', 'main', 'nav', 'ol', 'p', 'pre', 'section', 'summary', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'title', 'tr', 'ul',
]);

function norm(node, inPre) {
  if (!node.children) return;
  const pre = inPre || node.tagName === 'pre';
  const kids = [];
  for (const c of node.children) {
    if (c.type === 'comment') {
      kids.push(c);
      continue;
    }
    if (c.type === 'text') {
      if (pre) kids.push(c);
      else kids.push({ type: 'text', value: c.value.replace(/\s+/g, ' ') });
      continue;
    }
    norm(c, pre);
    kids.push(c);
  }
  if (!pre) {
    // 블록 요소 앞뒤·블록 안 처음·끝 공백은 뜻이 없다
    const isBlock = (n) => n && n.type === 'element' && BLOCK.has(n.tagName);
    const blockParent = node.type === 'root' || isBlock(node);
    for (let i = 0; i < kids.length; i++) {
      const c = kids[i];
      if (c.type !== 'text') continue;
      if (blockParent && i === 0) c.value = c.value.replace(/^ /, '');
      if (blockParent && i === kids.length - 1) c.value = c.value.replace(/ $/, '');
      if (isBlock(kids[i - 1])) c.value = c.value.replace(/^ /, '');
      if (isBlock(kids[i + 1])) c.value = c.value.replace(/ $/, '');
    }
  }
  node.children = kids.filter((c) => c.type !== 'text' || c.value !== '');
}

export function normalizeHtml(html) {
  const tree = fromHtml(html.replace(/\s+$/, ""), { fragment: true });
  norm(tree, false);
  return toHtml(tree, { characterReferences: { useNamedReferences: false }, closeSelfClosing: false, tightDoctype: true });
}

/** 예제마다 변환해 비교한다 → { pass, total, failed: [{example, section}] } */
export function runSpec(examples, toHtmlFn) {
  let pass = 0;
  const failed = [];
  for (const ex of examples) {
    let actual;
    try {
      actual = toHtmlFn(ex.markdown);
    } catch (e) {
      actual = `!! ${e.message}`;
    }
    if (normalizeHtml(actual) === normalizeHtml(ex.html)) pass++;
    else failed.push({ example: ex.example, section: ex.section, extension: ex.extension, markdown: ex.markdown, expected: ex.html, actual });
  }
  return { pass, total: examples.length, failed };
}
