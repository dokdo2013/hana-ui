import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const here = import.meta.dirname;
const bin = join(here, '..', 'bin', 'hana-ui-audit.js');
const app = join(here, 'fixtures', 'app');
const run = (...args) => spawnSync(process.execPath, [bin, ...args], { cwd: app, encoding: 'utf8' });

test('hana-ui-audit --json: 파일별 위반 수·규칙별 수·대체 컴포넌트 제안', () => {
  const r = run('src', '--json');
  assert.equal(r.status, 0, r.stderr);
  const report = JSON.parse(r.stdout);
  assert.equal(report.version, 1);
  assert.equal(report.config, 'strict');
  assert.equal(report.filesScanned, 3);
  assert.equal(report.filesWithViolations, 2);
  // settings.jsx: lucide 1, radix 1, button 1, checkbox 1, padding 1, #333 1 = 6
  // legacy/table.jsx: table 1, bg-[#fafafa] 1, p-[13px] 1 = 3
  assert.equal(report.total, 9);
  assert.equal(report.suppressed, 1, '사유를 적은 예외 주석으로 끈 것은 따로 센다');
  assert.deepEqual(report.byRule, {
    '@hana/no-raw-element': 3,
    '@hana/no-foreign-ui': 2,
    '@hana/no-hardcoded-color': 2,
    '@hana/no-inline-style-tokens': 2,
  });
  const settings = report.files.find((f) => f.file === join('src', 'settings.jsx'));
  assert.equal(settings.count, 6);
  assert.ok(settings.suggestions.includes('Button, IconButton'));
  assert.ok(settings.suggestions.includes('Checkbox, Switch'));
  assert.ok(settings.suggestions.includes('@dokdo2013/hana-ui-react의 Icon'));
  assert.ok(settings.messages.every((m) => m.line > 0 && m.rule.startsWith('@hana/')));
  assert.equal(report.files[0].file, join('src', 'settings.jsx'), '위반이 많은 파일부터');
});

test('hana-ui-audit --config recommended는 Tailwind 기본 팔레트·a를 세지 않는다', () => {
  const r = run('src', '--json', '--config', 'recommended');
  assert.equal(r.status, 0, r.stderr);
  assert.equal(JSON.parse(r.stdout).config, 'recommended');
});

test('hana-ui-audit --max: 예산을 넘으면 exit 1', () => {
  assert.equal(run('src', '--max', '9').status, 0);
  const over = run('src', '--max', '8');
  assert.equal(over.status, 1);
  assert.match(over.stderr, /예산 8개/);
});

test('hana-ui-audit --baseline·--write: 늘면 exit 1, 같거나 줄면 0', () => {
  const dir = mkdtempSync(join(tmpdir(), 'hana-audit-'));
  const written = join(dir, 'audit.json');
  assert.equal(run('src', '--write', written).status, 0);
  assert.equal(JSON.parse(readFileSync(written, 'utf8')).total, 9);
  assert.equal(run('src', '--baseline', written).status, 0);
  const smaller = join(dir, 'smaller.json');
  writeFileSync(smaller, JSON.stringify({ total: 5 }));
  const r = run('src', '--baseline', smaller);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /5개에서 9개로 늘었습니다/);
});

test('hana-ui-audit 텍스트 출력과 잘못된 옵션', () => {
  const r = run('src');
  assert.equal(r.status, 0);
  assert.match(r.stdout, /위반 9개/);
  assert.match(r.stdout, /→ /);
  assert.equal(run('--config', 'loose').status, 2);
  assert.equal(run('--nope').status, 2);
});
