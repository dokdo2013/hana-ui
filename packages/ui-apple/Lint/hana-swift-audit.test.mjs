import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, mkdirSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { audit, scanSwiftSource } from './hana-swift-audit.mjs';

const cliPath = fileURLToPath(new URL('./hana-swift-audit.mjs', import.meta.url));

test('scanSwiftSource flags all 6 rule categories', () => {
  const sample = `
import SwiftUI
struct BadView: View {
    var body: some View {
        VStack(spacing: 12) {
            Text("Hello")
                .font(.system(size: 16))
                .foregroundStyle(.blue)
                .background(Color(red: 1, green: 0, blue: 0))
                .padding(16)
            Image(systemName: "star")
            Toggle("Enabled", isOn: .constant(true))
            Picker("Choice", selection: .constant(0)) { Text("A") }
        }
    }
}
`;
  const { messages, suppressed } = scanSwiftSource(sample);
  assert.equal(suppressed, 0);
  const rules = new Set(messages.map((m) => m.rule));
  assert.ok(rules.has('@hana-swift/no-raw-color'));
  assert.ok(rules.has('@hana-swift/no-system-color'));
  assert.ok(rules.has('@hana-swift/no-raw-font'));
  assert.ok(rules.has('@hana-swift/no-raw-spacing'));
  assert.ok(rules.has('@hana-swift/no-system-controls'));
  assert.ok(rules.has('@hana-swift/prefer-hana-icon'));
});

test('scanSwiftSource passes clean HanaUI SwiftUI code with zero violations', () => {
  const clean = `
import SwiftUI
import HanaUI

struct CleanView: View {
    @Environment(\\.hanaTheme) private var theme
    @State private var enabled = true

    var body: some View {
        VStack(spacing: theme.space.s4) {
            HText("Settings", style: .title2)
            HIcon(.settings, size: .md, color: theme.color.iconSecondary)
            HSwitch("Notifications", isOn: $enabled)
            HButton("Save", variant: .primary) {}
        }
        .padding(theme.space.s6)
        .background(theme.color.background)
    }
}
`;
  const { messages } = scanSwiftSource(clean);
  assert.equal(messages.length, 0);
});

test('scanSwiftSource respects inline hana-lint-disable comments', () => {
  const suppressedSample = `
Text("Custom")
    .foregroundStyle(.red) // hana-lint-disable no-system-color
    .padding(12) // hana-lint-disable
`;
  const { messages, suppressed } = scanSwiftSource(suppressedSample);
  assert.equal(messages.length, 0);
  assert.equal(suppressed, 2);
});

test('CLI supports --json, --write, --baseline, and --max contracts', () => {
  const dir = mkdtempSync(join(tmpdir(), 'hana-swift-audit-'));
  try {
    mkdirSync(join(dir, 'App'), { recursive: true });
    writeFileSync(
      join(dir, 'App/Screen.swift'),
      `struct Screen {
        let a = Color(red: 0.5, green: 0.5, blue: 0.5)
        func body() {
            Text("x").foregroundStyle(.blue).padding(16)
        }
      }\n`
    );

    const baselineFile = join(dir, 'baseline.json');

    // --write + --json
    const r1 = spawnSync(process.execPath, [cliPath, 'App', '--json', '--write', baselineFile, '--cwd', dir], {
      encoding: 'utf8',
    });
    assert.equal(r1.status, 0);
    const parsed = JSON.parse(r1.stdout);
    assert.equal(parsed.total, 3);
    assert.equal(parsed.filesScanned, 1);
    assert.equal(JSON.parse(readFileSync(baselineFile, 'utf8')).total, 3);

    // --baseline passes when count unchanged
    const r2 = spawnSync(process.execPath, [cliPath, 'App', '--baseline', baselineFile, '--cwd', dir], {
      encoding: 'utf8',
    });
    assert.equal(r2.status, 0);

    // --max fails when exceeded, passes when equal
    const r3 = spawnSync(process.execPath, [cliPath, 'App', '--max', '2', '--cwd', dir], { encoding: 'utf8' });
    assert.equal(r3.status, 1);
    const r4 = spawnSync(process.execPath, [cliPath, 'App', '--max', '3', '--cwd', dir], { encoding: 'utf8' });
    assert.equal(r4.status, 0);

    // Adding a violation fails --baseline
    writeFileSync(join(dir, 'App/Extra.swift'), `let icon = Image(systemName: "heart")\n`);
    const r5 = spawnSync(process.execPath, [cliPath, 'App', '--baseline', baselineFile, '--cwd', dir], {
      encoding: 'utf8',
    });
    assert.equal(r5.status, 1);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('audit excludes HanaUI directory by default', () => {
  const dir = mkdtempSync(join(tmpdir(), 'hana-swift-audit-ex-'));
  try {
    mkdirSync(join(dir, 'HanaUI'), { recursive: true });
    mkdirSync(join(dir, 'App'), { recursive: true });
    writeFileSync(join(dir, 'HanaUI/Internal.swift'), `let x = Color(red: 1, green: 1, blue: 1)\n`);
    writeFileSync(join(dir, 'App/Main.swift'), `let ok = "clean"\n`);

    const report = audit({ paths: ['.'], cwd: dir, excludes: [] });
    assert.equal(report.filesScanned, 1);
    assert.equal(report.total, 0);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
