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

test('scanSwiftSource allows native Apple primitives while flagging bypassed system controls', () => {
  const sample = `
import SwiftUI
struct MixedView: View {
    var body: some View {
        NavigationSplitView {
            Picker("Choice", selection: .constant(0)) { Text("A") }
            DatePicker("Date", selection: .constant(.now))
            Slider(value: .constant(0.5))
            ShareLink(item: "https://example.com")
            PhotosPicker("Photo", selection: .constant(nil))
            Table([]) { TableColumn("Name") { (_: Int) in Text("x") } }
        } detail: {
            TabView {
                Text("Hi")
                    .background(.ultraThinMaterial)
                    .glassEffect()
            }
        }
    }
}
`;
  const { messages } = scanSwiftSource(sample);
  assert.equal(messages.length, 0);
});

test('Lint/.swiftlint.yml keeps native Apple primitives unblocked and syncs hana_no_system_controls', () => {
  const ymlPath = fileURLToPath(new URL('./.swiftlint.yml', import.meta.url));
  const yml = readFileSync(ymlPath, 'utf8');
  const blockMatch = yml.match(/hana_no_system_controls:\s*\n([\s\S]*?)(?=\n\s*\n|\n\s*hana_|\s*$)/);
  assert.ok(blockMatch, 'Expected hana_no_system_controls rule in .swiftlint.yml');
  const block = blockMatch[1];
  const regexMatch = block.match(/regex:\s*'([^']+)'/);
  const severityMatch = block.match(/severity:\s*(\w+)/);
  assert.ok(regexMatch, 'Expected regex in hana_no_system_controls');
  assert.equal(severityMatch?.[1], 'warning');

  const controlsRe = new RegExp(regexMatch[1]);
  for (const allowed of [
    'Picker("Choice", selection: .constant(0)) { Text("A") }',
    'DatePicker("Date", selection: .constant(.now))',
    'Slider(value: .constant(0.5))',
    'NavigationSplitView {',
    'TabView {',
    'ShareLink(item: "https://example.com")',
    'PhotosPicker("Photo", selection: .constant(nil))',
    'Table([]) { }',
    '.glassEffect()',
    '.background(.ultraThinMaterial)',
  ]) {
    assert.equal(controlsRe.test(allowed), false, `Expected SwiftLint not to flag: ${allowed}`);
  }
  for (const flagged of [
    'Toggle("Enabled", isOn: .constant(true))',
    'Stepper("Count", value: .constant(1))',
    'ProgressView()',
    'TextEditor(text: .constant(""))',
  ]) {
    assert.equal(controlsRe.test(flagged), true, `Expected SwiftLint to flag: ${flagged}`);
  }
});

test('scanSwiftSource does not truncate https:// or // inside string literals', () => {
  const sample = `
let link = "https://example.com"
Text("https://example.com/a//b").foregroundStyle(.blue)
let ok = "https://hana.dev"
`;
  const { messages } = scanSwiftSource(sample);
  assert.equal(messages.length, 1);
  assert.equal(messages[0].rule, '@hana-swift/no-system-color');
  assert.equal(messages[0].line, 3);
});

test('scanSwiftSource requires explicit rule id on hana-lint-disable', () => {
  const suppressedSample = `
Text("Custom")
    .foregroundStyle(.red) // hana-lint-disable no-system-color
    .background(Color(red: 1, green: 0, blue: 0)) // hana-lint-disable no-raw-color, no-system-color
    .padding(12) // hana-lint-disable
`;
  const { messages, suppressed } = scanSwiftSource(suppressedSample);
  assert.equal(suppressed, 2);
  assert.equal(messages.length, 1);
  assert.equal(messages[0].rule, '@hana-swift/no-raw-spacing');
});

test('CLI supports --json, --write, --baseline, --max, error exit, and 0-file failure', () => {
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

    // --write + --json without --max/--baseline exits 1 when severity=='error' violations exist
    const r1 = spawnSync(process.execPath, [cliPath, 'App', '--json', '--write', baselineFile, '--cwd', dir], {
      encoding: 'utf8',
    });
    assert.equal(r1.status, 1);
    const parsed = JSON.parse(r1.stdout);
    assert.equal(parsed.total, 3);
    assert.equal(parsed.errors, 2);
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

    // Warning-only file without --max/--baseline exits 0
    mkdirSync(join(dir, 'WarnOnly'), { recursive: true });
    writeFileSync(join(dir, 'WarnOnly/Warn.swift'), `let icon = Image(systemName: "heart")\n`);
    const rWarn = spawnSync(process.execPath, [cliPath, 'WarnOnly', '--cwd', dir], { encoding: 'utf8' });
    assert.equal(rWarn.status, 0);

    // 0 Swift files matched fails even with --max 0
    const rZero = spawnSync(process.execPath, [cliPath, 'DoesNotExist', '--max', '0', '--cwd', dir], {
      encoding: 'utf8',
    });
    assert.equal(rZero.status, 1);
    assert.match(rZero.stderr, /No Swift files found/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('audit excludes HanaUI directory by default and supports --include-internal', () => {
  const dir = mkdtempSync(join(tmpdir(), 'hana-swift-audit-ex-'));
  try {
    mkdirSync(join(dir, 'HanaUI'), { recursive: true });
    mkdirSync(join(dir, 'App'), { recursive: true });
    writeFileSync(join(dir, 'HanaUI/Internal.swift'), `let x = Color(red: 1, green: 1, blue: 1)\n`);
    writeFileSync(join(dir, 'App/Main.swift'), `let ok = "clean"\n`);

    const report = audit({ paths: ['.'], cwd: dir, excludes: [] });
    assert.equal(report.filesScanned, 1);
    assert.equal(report.total, 0);

    const internalReport = audit({ paths: ['.'], cwd: dir, excludes: [], includeInternal: true });
    assert.equal(internalReport.filesScanned, 2);
    assert.equal(internalReport.total, 1);
    assert.equal(internalReport.errors, 1);

    const rCli = spawnSync(process.execPath, [cliPath, '.', '--include-internal', '--json', '--cwd', dir], {
      encoding: 'utf8',
    });
    assert.equal(rCli.status, 1);
    assert.equal(JSON.parse(rCli.stdout).filesScanned, 2);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
