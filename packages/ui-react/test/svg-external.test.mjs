// 그림 SVG 외부 리소스 차단 규칙 시험(레드팀 finding #50). 브라우저 없이 규칙 함수만 확인한다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EXTERNAL_RESOURCE_TAGS, isExternalResourceRef, isExternalResourceUrl, stripExternalCssUrls, stripExternalResourceRefsFromText } from '../src/components/_svg-clean.ts';

test('외부 리소스 URL 판정: https·프로토콜 상대는 외부, data:·#·상대 경로는 아님', () => {
  assert.equal(isExternalResourceUrl('https://evil.example/a.png'), true);
  assert.equal(isExternalResourceUrl('//evil.example/a.png'), true);
  assert.equal(isExternalResourceUrl('HTTP://evil.example/a.png'), true);
  assert.equal(isExternalResourceUrl('data:image/png;base64,AAAA'), false);
  assert.equal(isExternalResourceUrl('#x'), false);
  assert.equal(isExternalResourceUrl('/assets/a.png'), false);
  assert.equal(isExternalResourceUrl(''), false);
});

test('외부 리소스 참조: img src 는 지우고 <a> href 는 유지(링크는 리소스 아님)', () => {
  assert.equal(isExternalResourceRef('img', 'src', 'https://evil.example/a.png'), true);
  assert.equal(isExternalResourceRef('img', 'srcset', 'https://evil.example/a.png 1x'), true);
  assert.equal(isExternalResourceRef('image', 'xlink:href', 'https://evil.example/a.svg'), true);
  assert.equal(isExternalResourceRef('feimage', 'href', 'https://evil.example/a.svg'), true);
  assert.equal(isExternalResourceRef('a', 'href', 'https://evil.example/'), false);
  assert.equal(isExternalResourceRef('a', 'xlink:href', 'https://evil.example/'), false);
  assert.equal(isExternalResourceRef('img', 'src', 'data:image/png;base64,AAAA'), false);
  assert.equal(isExternalResourceRef('img', 'alt', 'https://evil.example/a.png'), false);
});

test('외부 리소스 태그(iframe·video 등)는 통째로 지운다', () => {
  for (const t of ['iframe', 'embed', 'object', 'video', 'audio', 'source', 'track']) assert.equal(EXTERNAL_RESOURCE_TAGS.has(t), true);
  assert.equal(EXTERNAL_RESOURCE_TAGS.has('img'), false);
});

test('CSS style 안의 외부 url() 도 지운다', () => {
  assert.equal(stripExternalCssUrls('background:url(https://evil.example/a.png)'), 'background:none');
  assert.equal(stripExternalCssUrls('background:url("//evil.example/a.png")'), 'background:none');
  assert.equal(stripExternalCssUrls('background:url(data:image/png;base64,AA)'), 'background:url(data:image/png;base64,AA)');
  assert.equal(stripExternalCssUrls('background:url(#grad)'), 'background:url(#grad)');
});

test('mermaid 코드 글에서 외부 리소스 참조를 미리 지운다(렌더 중 요청 차단, finding #50)', () => {
  const code = 'flowchart LR\n  A["<img src=https://evil.example/a.png>"] --> B\n  B["<img src=\'//evil.example/b.png\'>"] --> C\n  C["<img src="data:image/png;base64,AA">"] --> D';
  const out = stripExternalResourceRefsFromText(code);
  assert.doesNotMatch(out, /evil\.example/);
  assert.match(out, /data:image\/png;base64,AA/);
  assert.match(out, /flowchart LR/);
});
