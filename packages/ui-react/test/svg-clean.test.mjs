// 그림 SVG 정제 규칙 시험(레드팀 finding #47). 브라우저 없이 규칙 함수만 확인한다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { SVG_LINK_REL, isUnsafeSvgAttr, needsSvgLinkRel } from '../src/components/_svg-clean.ts';

test('cleanSvg 규칙: on* 이벤트·target 속성은 지운다', () => {
  assert.equal(isUnsafeSvgAttr('onload', 'alert(1)'), true);
  assert.equal(isUnsafeSvgAttr('onClick', 'x'), true);
  assert.equal(isUnsafeSvgAttr('target', '_blank'), true);
  assert.equal(isUnsafeSvgAttr('TARGET', '_blank'), true);
});

test('cleanSvg 규칙: href 는 http(s) 와 # 만 남긴다', () => {
  assert.equal(isUnsafeSvgAttr('href', 'javascript:alert(1)'), true);
  assert.equal(isUnsafeSvgAttr('xlink:href', 'data:text/html,x'), true);
  assert.equal(isUnsafeSvgAttr('href', 'vbscript:x'), true);
  assert.equal(isUnsafeSvgAttr('href', '//evil.example/a'), true);
  assert.equal(isUnsafeSvgAttr('href', 'https://example.com/'), false);
  assert.equal(isUnsafeSvgAttr('href', 'http://example.com/'), false);
  assert.equal(isUnsafeSvgAttr('href', '#node1'), false);
  assert.equal(isUnsafeSvgAttr('xlink:href', 'https://example.com/x'), false);
});

test('cleanSvg 규칙: 남은 <a> 링크에는 rel=noopener noreferrer 를 붙인다', () => {
  assert.equal(needsSvgLinkRel('a', true), true);
  assert.equal(needsSvgLinkRel('A', true), true);
  assert.equal(needsSvgLinkRel('a', false), false);
  assert.equal(needsSvgLinkRel('g', true), false);
  assert.equal(SVG_LINK_REL, 'noopener noreferrer');
});
