// CommonMark 0.31.2·GFM 0.29 spec 예제 시험. node --test로 돈다(브라우저 없음).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeStringify from 'rehype-stringify';
import { readSpec, runSpec } from './spec-util.mjs';
import { remarkPlugins, remarkTagfilter } from '../src/components/_md-core.ts';

const req = createRequire(import.meta.url);
const commonmark = readSpec(req.resolve('commonmark-spec/spec.txt'));
const gfm = readSpec(new URL('./fixtures/gfm-spec-0.29.txt', import.meta.url).pathname).filter((e) => !e.disabled);

const html = (plugins) => {
  const p = unified().use(remarkParse).use(plugins).use(remarkRehype, { allowDangerousHtml: true }).use(rehypeStringify, { allowDangerousHtml: true });
  return (md) => String(p.processSync(md));
};
const ids = (r) => r.failed.map((f) => f.example);

test('CommonMark 0.31.2: 파서는 spec 예제를 모두 통과한다', () => {
  const r = runSpec(commonmark, html([]));
  console.log(`CommonMark 0.31.2 ${r.pass}/${r.total}`);
  assert.equal(commonmark.length, 652);
  assert.deepEqual(ids(r), []);
});

test('CommonMark 0.31.2: Hana 확장을 켜도 일부러 다르게 그리는 예제만 다르다', () => {
  const r = runSpec(commonmark, html(remarkPlugins()));
  console.log(`CommonMark 0.31.2 + Hana 확장 ${r.pass}/${r.total}`);
  // 96·98: 글 맨 앞 --- … --- 는 프론트매터(GitHub와 같음)
  // 143·146: 펜스 info 뒤쪽을 data-meta로 넘김(CodeBlock title·강조 줄에 씀)
  // 170–178: GFM tagfilter(script·style·textarea를 글자로)
  // 602–612: GFM 확장 자동 링크
  assert.deepEqual(ids(r), [96, 98, 143, 146, 170, 171, 172, 173, 176, 178, 602, 606, 608, 611, 612]);
});

test('GFM 0.29: 예제마다 그 예제의 확장만 켜고(cmark-gfm spec_tests와 같게) 비교한다', () => {
  const plain = html([]);
  const ext = html([remarkGfm, remarkTagfilter]);
  let pass = 0;
  const failed = [];
  for (const e of gfm) {
    const r = runSpec([e], e.extension ? ext : plain);
    pass += r.pass;
    failed.push(...ids(r));
  }
  console.log(`GFM 0.29 ${pass}/${gfm.length}`);
  // 398·426·434–436·473–477: GFM 0.29는 CommonMark 0.29 강조 규칙이다. 0.30부터 겹친 strong을 그대로 두게 바뀌었고 remark는 0.31을 따른다.
  // 628: ftp:// 자동 링크. GitHub.com과 remark-gfm은 더 이상 ftp를 링크하지 않는다.
  assert.deepEqual(failed, [398, 426, 434, 435, 436, 473, 474, 475, 477, 628]);
  const tagged = gfm.filter((e) => e.extension);
  assert.ok(tagged.length >= 22);
});

test('GFM: 확장 예제(표·취소선·자동 링크·tagfilter)는 ftp 하나 빼고 통과한다', () => {
  const ext = html([remarkGfm, remarkTagfilter]);
  const r = runSpec(gfm.filter((e) => e.extension), ext);
  console.log(`GFM 0.29 확장 예제 ${r.pass}/${r.total}`);
  assert.deepEqual(ids(r), [628]);
});
