#!/usr/bin/env node
// Verifies Compose & SwiftUI doc snippets in getting-started.tsx, patterns/_native.ts,
// and components/native/*.ts against actual Kotlin/Swift declarations, scans for known
// broken API patterns & forbidden em dashes, and can emit compilable CI smoke fixtures.
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { runInNewContext } from 'node:vm';

const ROOT = resolve(import.meta.dirname, '..');
const DOCS_SRC = join(ROOT, 'apps', 'docs', 'src');
const COMPOSE_DIR = join(ROOT, 'packages', 'ui-compose');
const APPLE_SRC_DIR = join(ROOT, 'packages', 'ui-apple', 'Sources');

/* ── CLI args ────────────────────────────────────────────── */
function parseArgs(argv) {
  const out = {
    emitSmokeSwift: null,
    emitSmokeSwiftConsumer: null,
    emitSmokeChatKotlin: null,
    emitSmokeChartsKotlin: null,
  };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    const next = () => {
      const v = argv[++i];
      if (!v) throw new Error(`${k} requires a file path`);
      return resolve(process.cwd(), v);
    };
    if (k === '--emit-smoke-swift') out.emitSmokeSwift = next();
    else if (k === '--emit-smoke-swift-consumer') out.emitSmokeSwiftConsumer = next();
    else if (k === '--emit-smoke-chat-kotlin') out.emitSmokeChatKotlin = next();
    else if (k === '--emit-smoke-charts-kotlin') out.emitSmokeChartsKotlin = next();
    else throw new Error(`Unknown option: ${k}`);
  }
  return out;
}

/* ── Source collection ───────────────────────────────────── */
function collectFiles(dir, ext, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'build' || entry.name === '.gradle' || entry.name === 'Tests') continue;
      collectFiles(p, ext, out);
    } else if (entry.isFile() && entry.name.endsWith(ext)) {
      out.push({ path: p, text: readFileSync(p, 'utf8') });
    }
  }
  return out;
}

/* ── Balanced delimiter & comment-safe scanners ──────────── */
function findMatching(src, openIdx, openCh, closeCh) {
  let depth = 0;
  let inLineComment = false;
  let inBlockComment = false;
  let inString = false;
  let inTriple = false;
  let escaped = false;

  for (let i = openIdx; i < src.length; i++) {
    const ch = src[i];
    const next = src[i + 1];
    const next2 = src[i + 2];

    if (inLineComment) {
      if (ch === '\n') inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        i++;
      }
      continue;
    }
    if (inTriple) {
      if (ch === '"' && next === '"' && next2 === '"') {
        inTriple = false;
        i += 2;
      }
      continue;
    }
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '/' && next === '/') {
      inLineComment = true;
      i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      inBlockComment = true;
      i++;
      continue;
    }
    if (ch === '"' && next === '"' && next2 === '"') {
      inTriple = true;
      i += 2;
      continue;
    }
    if (ch === '"') {
      inString = true;
      continue;
    }

    if (ch === openCh) depth++;
    else if (ch === closeCh) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function splitTopLevelCommas(str) {
  const parts = [];
  let start = 0;
  let paren = 0;
  let brace = 0;
  let bracket = 0;
  let angle = 0;
  let inString = false;
  let inTriple = false;
  let escaped = false;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    const next = str[i + 1];
    const next2 = str[i + 2];

    if (inLineComment) {
      if (ch === '\n') inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        i++;
      }
      continue;
    }
    if (inTriple) {
      if (ch === '"' && next === '"' && next2 === '"') {
        inTriple = false;
        i += 2;
      }
      continue;
    }
    if (inString) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }

    if (ch === '/' && next === '/') {
      inLineComment = true;
      i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      inBlockComment = true;
      i++;
      continue;
    }
    if (ch === '"' && next === '"' && next2 === '"') {
      inTriple = true;
      i += 2;
      continue;
    }
    if (ch === '"') {
      inString = true;
      continue;
    }

    if (ch === '(') paren++;
    else if (ch === ')' && paren > 0) paren--;
    else if (ch === '{') brace++;
    else if (ch === '}' && brace > 0) brace--;
    else if (ch === '[') bracket++;
    else if (ch === ']' && bracket > 0) bracket--;
    else if (ch === '<' && paren === 0 && brace === 0 && bracket === 0) angle++;
    else if (ch === '>' && str[i - 1] !== '-' && str[i - 1] !== '=' && angle > 0) angle--;
    else if (ch === ',' && paren === 0 && brace === 0 && bracket === 0 && angle === 0) {
      parts.push(str.slice(start, i));
      start = i + 1;
    }
  }
  const tail = str.slice(start);
  if (tail.trim()) parts.push(tail);
  return parts;
}

function stripCommentsAndStrings(src) {
  let out = '';
  let inLineComment = false;
  let inBlockComment = false;
  let inString = false;
  let inTriple = false;
  let escaped = false;

  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    const next = src[i + 1];
    const next2 = src[i + 2];

    if (inLineComment) {
      if (ch === '\n') {
        inLineComment = false;
        out += '\n';
      }
      continue;
    }
    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        i++;
      } else if (ch === '\n') {
        out += '\n';
      }
      continue;
    }
    if (inTriple) {
      if (ch === '"' && next === '"' && next2 === '"') {
        inTriple = false;
        i += 2;
        out += '""';
      } else if (ch === '\n') {
        out += '\n';
      }
      continue;
    }
    if (inString) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') {
        inString = false;
        out += '"';
      }
      continue;
    }

    if (ch === '/' && next === '/') {
      inLineComment = true;
      i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      inBlockComment = true;
      i++;
      continue;
    }
    if (ch === '"' && next === '"' && next2 === '"') {
      inTriple = true;
      i += 2;
      out += '""';
      continue;
    }
    if (ch === '"') {
      inString = true;
      out += '"';
      continue;
    }
    out += ch;
  }
  return out;
}

/* ── Parse Kotlin & Swift Declarations ───────────────────── */
function parseKotlinDeclarations(ktFiles) {
  const symbols = new Map(); // name -> Set<paramName>
  const addSym = (name, params = []) => {
    if (!symbols.has(name)) symbols.set(name, new Set());
    const set = symbols.get(name);
    for (const p of params) set.add(p);
  };

  for (const { text } of ktFiles) {
    // Functions and classes with parameter lists
    const declRe = /\b(?:fun|class)\s+(?:<[^>]+>\s+)?([A-Z][A-Za-z0-9_]*)\s*\(/g;
    let m;
    while ((m = declRe.exec(text)) !== null) {
      const name = m[1];
      const openIdx = m.index + m[0].length - 1;
      const closeIdx = findMatching(text, openIdx, '(', ')');
      if (closeIdx < 0) continue;
      const rawParams = text.slice(openIdx + 1, closeIdx);
      const params = [];
      for (const part of splitTopLevelCommas(rawParams)) {
        const cleaned = part
          .replace(/@[A-Za-z0-9_]+(?:\([^)]*\))?\s*/g, '')
          .replace(/\/\*[\s\S]*?\*\//g, '')
          .replace(/\/\/[^\n]*/g, '')
          .trim();
        const pm = cleaned.match(/^(?:(?:val|var|vararg)\b\s*)?([a-zA-Z_][A-Za-z0-9_]*)\s*:/);
        if (pm) params.push(pm[1]);
      }
      addSym(name, params);
    }

    // Classes, enums, objects, sealed interfaces, typealiases without ctor parens
    const bareRe = /\b(?:enum\s+class|data\s+class|class|object|sealed\s+interface|interface|typealias)\s+([A-Z][A-Za-z0-9_]*)\b/g;
    while ((m = bareRe.exec(text)) !== null) {
      addSym(m[1], []);
    }
  }

  // Extract HIconName enum cases
  const iconNames = new Set();
  const iconFile = ktFiles.find((f) => f.path.endsWith('HanaIconName.kt'));
  if (iconFile) {
    const enumStart = iconFile.text.indexOf('enum class HIconName');
    const bodyStart = iconFile.text.indexOf('{', enumStart);
    const bodyEnd = iconFile.text.indexOf(';', bodyStart);
    const body = iconFile.text.slice(bodyStart, bodyEnd);
    const caseRe = /^\s*([A-Z][A-Za-z0-9_]*)\s*\(/gm;
    let cm;
    while ((cm = caseRe.exec(body)) !== null) iconNames.add(cm[1]);
  }

  return { symbols, iconNames };
}

function parseSwiftDeclarations(swiftFiles) {
  const symbols = new Map(); // name -> Set<externalLabel>
  const addSym = (name, labels = []) => {
    if (!symbols.has(name)) symbols.set(name, new Set());
    const set = symbols.get(name);
    for (const l of labels) set.add(l);
  };

  for (const { text } of swiftFiles) {
    // Public types and extensions
    const typeRe = /\bpublic\s+(?:(?:final|indirect|open)\s+)*(?:struct|class|enum|actor|extension|protocol)\s+([A-Z][A-Za-z0-9_]*)\b/g;
    let m;
    while ((m = typeRe.exec(text)) !== null) {
      const name = m[1];
      addSym(name, []);
      const braceIdx = text.indexOf('{', m.index + m[0].length);
      if (braceIdx < 0) continue;
      const closeIdx = findMatching(text, braceIdx, '{', '}');
      if (closeIdx < 0) continue;
      const body = text.slice(braceIdx + 1, closeIdx);

      // Scan init(...) inside this type or extension block
      const initRe = /\binit\s*\(/g;
      let im;
      while ((im = initRe.exec(body)) !== null) {
        const pOpen = im.index + im[0].length - 1;
        const pClose = findMatching(body, pOpen, '(', ')');
        if (pClose < 0) continue;
        const rawParams = body.slice(pOpen + 1, pClose);
        const labels = [];
        for (const part of splitTopLevelCommas(rawParams)) {
          const cleaned = part
            .replace(/@[A-Za-z0-9_]+(?:\([^)]*\))?\s*/g, '')
            .replace(/\/\/[^\n]*/g, '')
            .trim();
          const pm = cleaned.match(/^([A-Za-z_][A-Za-z0-9_]*)(?:\s+[A-Za-z_][A-Za-z0-9_]*)?\s*:/);
          if (pm && pm[1] !== '_') {
            labels.push(pm[1]);
          }
        }
        addSym(name, labels);
      }
    }

    // Public typealiases
    const aliasRe = /\bpublic\s+typealias\s+([A-Z][A-Za-z0-9_]*)\b/g;
    while ((m = aliasRe.exec(text)) !== null) addSym(m[1], []);
  }

  // Extract Swift HIconName enum cases
  const iconNames = new Set();
  const iconFile = swiftFiles.find((f) => f.path.endsWith('HanaIconName.swift'));
  if (iconFile) {
    const caseRe = /^\s*case\s+(?:`([^`]+)`|([a-z][A-Za-z0-9_]*))\s*=/gm;
    let cm;
    while ((cm = caseRe.exec(iconFile.text)) !== null) {
      iconNames.add(cm[1] || cm[2]);
    }
  }

  return { symbols, iconNames };
}

/* ── Extract snippets from docs files ────────────────────── */
function extractJsStringAt(src, startIdx) {
  const quote = src[startIdx];
  if (quote === '`') {
    let out = '';
    for (let i = startIdx + 1; i < src.length; i++) {
      const ch = src[i];
      if (ch === '\\' && i + 1 < src.length) {
        const nx = src[i + 1];
        if (nx === '\\' || nx === '`' || nx === '$') {
          out += nx;
          i++;
          continue;
        }
        if (nx === 'n') {
          out += '\n';
          i++;
          continue;
        }
      }
      if (ch === '`') return { value: out, endIdx: i + 1 };
      out += ch;
    }
  } else if (quote === "'" || quote === '"') {
    let out = '';
    for (let i = startIdx + 1; i < src.length; i++) {
      const ch = src[i];
      if (ch === '\\' && i + 1 < src.length) {
        out += src[i + 1];
        i++;
        continue;
      }
      if (ch === quote) return { value: out, endIdx: i + 1 };
      out += ch;
    }
  }
  return null;
}

function extractGettingStartedSnippets() {
  const filePath = join(DOCS_SRC, 'pages', 'getting-started.tsx');
  const src = readFileSync(filePath, 'utf8');
  const snippets = [];

  const propRe = /\b(compose|swiftui)=\{/g;
  let m;
  while ((m = propRe.exec(src)) !== null) {
    const platform = m[1];
    const openBrace = m.index + m[0].length - 1;
    const closeBrace = findMatching(src, openBrace, '{', '}');
    if (closeBrace < 0) continue;
    const inner = src.slice(openBrace + 1, closeBrace).trim();
    const line = src.slice(0, m.index).split('\n').length;

    if (inner.startsWith('`') || inner.startsWith("'") || inner.startsWith('"')) {
      const parsed = extractJsStringAt(inner, 0);
      if (parsed) {
        snippets.push({ source: `getting-started.tsx:${line}`, platform, lang: 'default', code: parsed.value });
      }
    } else if (inner.startsWith('{')) {
      // Localized object { en: `...`, ko: `...` }
      const langRe = /\b(en|ko)\s*:\s*([`'"])/g;
      let lm;
      while ((lm = langRe.exec(inner)) !== null) {
        const strStart = lm.index + lm[0].length - 1;
        const parsed = extractJsStringAt(inner, strStart);
        if (parsed) {
          snippets.push({
            source: `getting-started.tsx:${line} (${lm[1]})`,
            platform,
            lang: lm[1],
            code: parsed.value,
          });
          langRe.lastIndex = parsed.endIdx;
        }
      }
    }
  }
  return { filePath, raw: src, snippets };
}

function stripTopLevelTypes(src) {
  let out = src
    .replace(/^import\s+type\s+[^;]+;\s*$/gm, '')
    .replace(/^import\s+\{[^}]+\}\s+from\s+['"][^'"]+['"];\s*$/gm, '');
  const typeRe = /^(?:export\s+)?type\s+[A-Za-z0-9_]+\s*=/gm;
  let m;
  while ((m = typeRe.exec(out)) !== null) {
    const eqIdx = m.index + m[0].length;
    const rest = out.slice(eqIdx);
    const firstNonWs = rest.search(/\S/);
    let endIdx = -1;
    if (firstNonWs >= 0 && rest[firstNonWs] === '{') {
      const closeIdx = findMatching(out, eqIdx + firstNonWs, '{', '}');
      if (closeIdx >= 0) {
        const semi = out.indexOf(';', closeIdx);
        endIdx = semi >= 0 ? semi + 1 : closeIdx + 1;
      }
    } else {
      const semi = out.indexOf(';', eqIdx);
      if (semi >= 0) endIdx = semi + 1;
    }
    if (endIdx > m.index) {
      out = out.slice(0, m.index) + out.slice(endIdx);
      typeRe.lastIndex = m.index;
    }
  }
  return out;
}

function evaluateNativeTsExports(filePath) {
  const raw = readFileSync(filePath, 'utf8');
  const exportNames = [];
  let transformed = stripTopLevelTypes(raw).replace(
    /^export\s+const\s+([A-Z0-9_]+)\s*(?::[^=]+)?=/gm,
    (_, name) => {
      exportNames.push(name);
      return `const ${name} =`;
    },
  );
  transformed = transformed.replace(/^export\s+/gm, '');

  const tr = (code) => ({
    en: code.replace(/«([^|»]*)\|([^»]*)»/g, '$1'),
    ko: code.replace(/«([^|»]*)\|([^»]*)»/g, '$2'),
  });
  const sandbox = { tr };
  const assignExports = exportNames.map((n) => `this.__EXPORTS__[${JSON.stringify(n)}] = ${n};`).join('\n');
  runInNewContext(
    `${transformed}\nthis.__EXPORTS__ = {};\n${assignExports}`,
    sandbox,
    { filename: filePath },
  );
  return { raw, exports: sandbox.__EXPORTS__ };
}

function evaluateNativeTsModule(filePath, exportName) {
  const { raw, exports } = evaluateNativeTsExports(filePath);
  return { raw, data: exports[exportName] ?? {} };
}

function extractPatternSnippets() {
  const filePath = join(DOCS_SRC, 'patterns', '_native.ts');
  const { raw, data } = evaluateNativeTsModule(filePath, 'PATTERN_NATIVE');
  const snippets = [];
  for (const [slug, entry] of Object.entries(data)) {
    for (const platform of ['compose', 'swiftui']) {
      const val = entry[platform];
      if (typeof val === 'string') {
        snippets.push({ source: `patterns/_native.ts:${slug}`, slug, platform, code: val });
      } else if (val && typeof val === 'object') {
        snippets.push({ source: `patterns/_native.ts:${slug} (en)`, slug, platform, code: val.en });
      }
    }
  }
  return { filePath, raw, data, snippets };
}

function extractComponentNativeSnippets() {
  const dir = join(DOCS_SRC, 'components', 'native');
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.ts') && f !== 'index.ts')
    .sort();
  const snippets = [];
  const rawFiles = [];

  for (const file of files) {
    const filePath = join(dir, file);
    const { raw, exports } = evaluateNativeTsExports(filePath);
    rawFiles.push({ file: `components/native/${file}`, raw });
    for (const exported of Object.values(exports)) {
      if (!exported || typeof exported !== 'object') continue;
      for (const [slug, entry] of Object.entries(exported)) {
        if (!entry || typeof entry !== 'object') continue;
        // Partial<ComponentNativeEntry> (e.g. NATIVE_ONLY_COMPONENTS) may define only compose or only swiftui
        for (const platform of ['compose', 'swiftui']) {
          const block = entry[platform];
          if (!block || typeof block !== 'object') continue;
          const pushVal = (kind, v) => {
            if (!v) return;
            const code = typeof v === 'string' ? v : v.en;
            if (typeof code !== 'string') return;
            snippets.push({ source: `${file}:${slug}.${platform}.${kind}`, file, slug, platform, code });
          };
          pushVal('preview', block.preview);
          pushVal('usage', block.usage);
          if (block.examples && typeof block.examples === 'object') {
            for (const [exName, exVal] of Object.entries(block.examples)) {
              pushVal(`examples["${exName}"]`, exVal);
            }
          }
        }
      }
    }
  }
  return { rawFiles, snippets };
}

/* ── Anti-pattern checks across ALL docs snippets ────────── */
function checkKnownBrokenPatterns(snippet, errors) {
  const { source, platform, code } = snippet;
  const stripped = stripCommentsAndStrings(code);

  if (platform === 'compose') {
    if (/\bHToastHost\s*\([^)]*\)\s*\{/.test(stripped)) {
      errors.push(`${source}: HToastHost does not accept a trailing content lambda; place inside Box { ... }`);
    }
    if (/\bHButton\s*\([^)]*\bicon\s*=\s*\{/.test(stripped)) {
      errors.push(`${source}: HButton takes icon = HIconName.*, not a composable lambda`);
    }
    if (/\bHPageHeader\s*\([^)]*\bactions\s*=/.test(stripped)) {
      errors.push(`${source}: HPageHeader parameter is trailing = ..., not actions = ...`);
    }
    if (/\b(?:HBarChart|HLineChart|HChart)\s*\([^)]*\bheight\s*=/.test(stripped)) {
      errors.push(`${source}: Compose chart height parameter is chartHeight = ..., not height = ...`);
    }
    if (/\bHNumberField\s*\([^)]*\bformatValue\s*=\s*\{[^}]*(?:°C|°F|%|kg|ms)\b/.test(code)) {
      errors.push(`${source}: HNumberField formatValue must not embed unit text; use unit = ... slot`);
    }
    if (/\bHMarkdown\s*\(\s*content\s*=/.test(stripped)) {
      errors.push(`${source}: HMarkdown parameter is markdown = ..., not content = ...`);
    }
    if (/\bHListRow\s*\([^)]*\b(?:subtitle|titleContent)\s*=/.test(stripped)) {
      errors.push(`${source}: HListRow does not have subtitle or titleContent parameter`);
    }
    if (/\bHStatDeltaTone\b/.test(stripped)) {
      errors.push(`${source}: HStatDeltaTone does not exist in Compose; use HTone.*`);
    }
    if (/\bHSkeleton\s*\([^)]*\bcornerRadius\s*=/.test(stripped)) {
      errors.push(`${source}: Compose HSkeleton does not have a cornerRadius parameter`);
    }
    if (/\bHEmptyState\s*\([^)]*\bicon\s*=\s*\{/.test(stripped)) {
      errors.push(`${source}: HEmptyState takes icon = HIconName.*, not a composable lambda`);
    }
    if (/\bHIconName\.(?:Tray|ChatCircle)\b/.test(stripped)) {
      errors.push(`${source}: HIconName.Tray / HIconName.ChatCircle do not exist (use Inbox / Chat)`);
    }
    if (/\bHNavItem\b/.test(stripped) || /\bHChatMessage\b/.test(stripped)) {
      errors.push(`${source}: HNavItem / HChatMessage do not exist in Compose`);
    }
    if (/\bHTextField\s*\([^)]*\binvalid\s*=/.test(stripped)) {
      errors.push(`${source}: HTextField does not have invalid = ...; use error = ...`);
    }
    if (/\bHChip\s*\([^)]*\bonSelectedChange\s*=/.test(stripped)) {
      errors.push(`${source}: HChip callback is onClick = ..., not onSelectedChange = ...`);
    }
    if (/HMarkdownParser\.parse\s*\(\s*markdown\s*\)/.test(stripped) && /\bHMarkdown\s*\(\s*markdown\s*=\s*markdown\s*\)/.test(stripped)) {
      errors.push(`${source}: HMarkdown custom renderer must not re-render full markdown document per block`);
    }
  } else {
    if (/\b(?:HSearchField|HTextField)\s*\(\s*text\s*:/.test(stripped)) {
      errors.push(`${source}: SwiftUI HSearchField/HTextField parameter is value:, not text:`);
    }
    if (/\bHTextField\s*\([^)]*\binvalid\s*:/.test(stripped)) {
      errors.push(`${source}: SwiftUI HTextField does not have invalid:; use error:`);
    }
    if (/\bHListRow\s*\([^)]*\bsubtitle\s*:/.test(stripped) || /\bHListRow\s*\([^)]*(?<!show)chevron\s*:/.test(stripped)) {
      errors.push(`${source}: SwiftUI HListRow uses description: and showChevron: (not subtitle:/chevron:)`);
    }
    if (/\bHDivider\s*\(\s*inset\s*:\s*(?:true|false)\s*\)/.test(stripped)) {
      errors.push(`${source}: SwiftUI HDivider inset: takes CGFloat, not Bool`);
    }
    if (/\bHSegmentedControl\s*\([^)]*\bitems\s*:/.test(stripped) || /\bHSegmentItem\b/.test(stripped)) {
      errors.push(`${source}: SwiftUI HSegmentedControl uses options: [HSegmentOption], not items:/HSegmentItem`);
    }
    if (/\bHStat\s*\([^)]*\bdeltaTone\s*:\s*\.(?:positive|negative)\b/.test(stripped)) {
      errors.push(`${source}: SwiftUI HStat deltaTone uses HTone (.success / .danger), not .positive/.negative`);
    }
    if (/\bHMessage\s*\([^)]*\bheaderTitle\s*:/.test(stripped)) {
      errors.push(`${source}: SwiftUI HMessage uses senderName:, not headerTitle:`);
    }
    if (/\bicon\s*:\s*\.(?:tray|chatCircle)\b/.test(stripped)) {
      errors.push(`${source}: HIconName has .inbox / .chat, not .tray / .chatCircle`);
    }
    if (/\bHNavItem\b/.test(stripped)) {
      errors.push(`${source}: HNavItem does not exist in SwiftUI (use HAppShellDestination)`);
    }
    if (/HMarkdownParser\.parse\s*\(\s*source\s*\)/.test(stripped) && /\bHMarkdown\s*\(\s*source\s*\)/.test(stripped)) {
      errors.push(`${source}: SwiftUI HMarkdown custom renderer must not re-render full source document per block`);
    }
    if (/\.sheet\s*\(\s*isPresented\s*:[^)]*\)\s*\{[^}]*\bHConfirmDialog\s*\(/s.test(stripped)) {
      errors.push(`${source}: SwiftUI HConfirmDialog renders its own modal overlay; do not wrap in .sheet`);
    }
  }
}

/* ── Strict symbol & named-arg validation against declarations ─ */
function validateCallsAgainstDecls(snippet, decls, errors) {
  const { source, platform, code } = snippet;
  const stripped = stripCommentsAndStrings(code);

  // Skip Gradle/Package.swift installation snippets
  if (
    stripped.includes('dependencyResolutionManagement') ||
    stripped.includes('dependencies {') ||
    stripped.includes('Package.swift') ||
    code.includes('.package(url:')
  ) {
    return;
  }

  const STANDARD_NON_HANA_H_SYMBOLS = new Set(['HStack']);

  // Verify H* call sites and named arguments
  const callRe = /\b(H[A-Z][A-Za-z0-9_]*)\s*\(/g;
  let m;
  while ((m = callRe.exec(stripped)) !== null) {
    const sym = m[1];
    if (STANDARD_NON_HANA_H_SYMBOLS.has(sym)) continue;
    // Skip local declarations like fun / struct definitions
    const before = stripped.slice(Math.max(0, m.index - 20), m.index);
    if (/\b(?:fun|struct|class|enum|data\s+class)\s+$/.test(before)) continue;

    if (!decls.symbols.has(sym)) {
      errors.push(`${source}: ${platform} symbol "${sym}" not found in native declarations`);
      continue;
    }

    const openIdx = m.index + m[0].length - 1;
    const closeIdx = findMatching(stripped, openIdx, '(', ')');
    if (closeIdx < 0) continue;
    const argsStr = stripped.slice(openIdx + 1, closeIdx);
    const allowedParams = decls.symbols.get(sym);
    if (!allowedParams || allowedParams.size === 0) continue;

    for (const arg of splitTopLevelCommas(argsStr)) {
      const trimmed = arg.trim();
      if (!trimmed) continue;
      if (platform === 'compose') {
        const nm = trimmed.match(/^([a-zA-Z_][A-Za-z0-9_]*)\s*=(?!=)/);
        if (nm && !allowedParams.has(nm[1])) {
          errors.push(`${source}: Compose ${sym} has no parameter "${nm[1]}" (declared: ${[...allowedParams].join(', ')})`);
        }
      } else {
        const nm = trimmed.match(/^([a-zA-Z_][A-Za-z0-9_]*)\s*:/);
        if (nm && !allowedParams.has(nm[1])) {
          errors.push(`${source}: SwiftUI ${sym} has no parameter "${nm[1]}:" (declared: ${[...allowedParams].join(', ')})`);
        }
      }
    }
  }

  // Verify icon enum references
  if (platform === 'compose') {
    const iconRe = /\bHIconName\.([A-Z][A-Za-z0-9_]*)\b/g;
    while ((m = iconRe.exec(stripped)) !== null) {
      if (!decls.iconNames.has(m[1])) {
        errors.push(`${source}: Compose HIconName.${m[1]} not found in HanaIconName.kt`);
      }
    }
  } else {
    const iconArgRe = /\bicon(?:End)?\s*:\s*\.([a-z][A-Za-z0-9_]*)\b/g;
    while ((m = iconArgRe.exec(stripped)) !== null) {
      if (!decls.iconNames.has(m[1])) {
        errors.push(`${source}: SwiftUI HIconName .${m[1]} not found in HanaIconName.swift`);
      }
    }
  }
}

/* ── Smoke fixture generators for CI compilation ─────────── */
function stripImports(code) {
  return code
    .split('\n')
    .filter((l) => !/^\s*import\s+/.test(l))
    .join('\n')
    .trim();
}

function buildSwiftSmokeFiles(gsSnippets, patternData) {
  const saveBar = gsSnippets.find((s) => s.platform === 'swiftui' && s.code.includes('struct SaveBar'));
  const panel = gsSnippets.find((s) => s.platform === 'swiftui' && s.code.includes('struct Panel'));

  const patternViews = Object.values(patternData).map((entry) => stripImports(entry.swiftui));
  const sharedViews = [
    saveBar ? stripImports(saveBar.code) : '',
    panel ? stripImports(panel.code) : '',
    ...patternViews,
  ]
    .filter(Boolean)
    .join('\n\n');

  const consumerSwift = `// Auto-generated by scripts/verify-doc-snippets.mjs. Do not edit manually.
import SwiftUI
import HanaUI

${sharedViews}
`;

  const testsSwift = `// Auto-generated by scripts/verify-doc-snippets.mjs. Do not edit manually.
import XCTest
import SwiftUI
import HanaUI

private struct DocSmokeContentView: View {
    var body: some View { EmptyView() }
}

${sharedViews}

@MainActor
final class DocSnippetsSmokeTests: XCTestCase {
    func testGettingStartedAndPatternViewsInstantiate() {
        let saveBar = SaveBar(onSave: {})
        let panel = Panel { HText("Smoke") }
        let settings = SettingsScreen()
        let dashboard = DashboardScreen(
            labels: ["Mon", "Tue"],
            series: [HChartSeries(name: "Volume", values: [12, 18])]
        )
        let searchFilter = SearchFilterScreen(allItems: ["Alpha", "Beta"])
        let formValidation = FormValidationScreen(onSubmit: { _, _ in })
        let asyncState = AsyncStateView(isLoading: false, errorMessage: nil, items: ["One"], onRetry: {})
        let destructive = DeleteWorkspaceAction(onDelete: {})
        let aiConv = AIConversationScreen(messages: [(.user, "User", "Hello")], onSend: { _ in })
        let responsiveNav = ResponsiveNavScreen()
        let messenger = MessengerScreen(
            rooms: [MessengerRoom(id: "hana", name: "Hana", preview: "Hello", lastAt: Date(), unread: 2)],
            lines: [MessengerLine(id: "1", role: .user, body: "Hello", sentAt: Date(), group: .single, startsDay: true)],
            onSend: { _ in }
        )

        XCTAssertNotNil(saveBar)
        XCTAssertNotNil(panel)
        XCTAssertNotNil(settings)
        XCTAssertNotNil(dashboard)
        XCTAssertNotNil(searchFilter)
        XCTAssertNotNil(formValidation)
        XCTAssertNotNil(asyncState)
        XCTAssertNotNil(destructive)
        XCTAssertNotNil(aiConv)
        XCTAssertNotNil(responsiveNav)
        XCTAssertNotNil(messenger)
    }
}
`;

  return { consumerSwift, testsSwift };
}

function buildKotlinSmokeFiles(gsSnippets, patternData) {
  const rootSnippet = gsSnippets.find((s) => s.platform === 'compose' && s.code.includes('fun Root()'));
  const saveBar = gsSnippets.find((s) => s.platform === 'compose' && s.code.includes('fun SaveBar'));
  const panel = gsSnippets.find((s) => s.platform === 'compose' && s.code.includes('fun Panel('));

  const chatEntries = Object.entries(patternData).filter(([slug]) => slug !== 'dashboard');
  const dashboardEntry = patternData.dashboard;

  const chatBodies = [
    rootSnippet ? stripImports(rootSnippet.code) : '',
    saveBar ? stripImports(saveBar.code) : '',
    panel ? stripImports(panel.code) : '',
    ...chatEntries.map(([, entry]) => stripImports(entry.compose)),
  ]
    .filter(Boolean)
    .join('\n\n');

  const chatKotlin = `// Auto-generated by scripts/verify-doc-snippets.mjs. Do not edit manually.
package com.dokdo2013.hana.ui.chat

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.icons.*
import com.dokdo2013.hana.ui.tokens.*
import org.junit.Test

@Composable
private fun App(toastState: HToastState) {
    HText(text = toastState.items.size.toString())
}

${chatBodies}

class DocSnippetsChatSmokeTest {
    @Test
    fun docSnippetsCompiled() {
        val msg = ChatMessage("1", HMessageRole.User, "User", "Hello")
        org.junit.Assert.assertEquals("1", msg.id)
        val line = MessengerLine("m1", HMessageRole.User, "Hello", java.time.Instant.EPOCH, HMessageGroup.First)
        org.junit.Assert.assertEquals(HMessageGroup.First, line.group)
    }
}
`;

  const chartsKotlin = `// Auto-generated by scripts/verify-doc-snippets.mjs. Do not edit manually.
package com.dokdo2013.hana.ui.charts

import androidx.compose.foundation.layout.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.dokdo2013.hana.ui.core.*
import com.dokdo2013.hana.ui.tokens.*
import org.junit.Test

${stripImports(dashboardEntry.compose)}

class DocSnippetsChartsSmokeTest {
    @Test
    fun dashboardPatternCompiled() {
        val s = HChartSeries(name = "Test", values = listOf(1f, 2f))
        org.junit.Assert.assertEquals("Test", s.name)
    }
}
`;

  return { chatKotlin, chartsKotlin };
}

/* ── Main ────────────────────────────────────────────────── */
const args = parseArgs(process.argv.slice(2));
const errors = [];

const gs = extractGettingStartedSnippets();
const patterns = extractPatternSnippets();
const components = extractComponentNativeSnippets();

// 1. Check zero em dashes across all target doc files
for (const check of [
  { name: 'pages/getting-started.tsx', raw: gs.raw },
  { name: 'patterns/_native.ts', raw: patterns.raw },
  ...components.rawFiles.map((f) => ({ name: f.file, raw: f.raw })),
]) {
  if (check.raw.includes('\u2014')) {
    errors.push(`${check.name}: contains forbidden em dash (\\u2014)`);
  }
}

// 2. Check concrete install guidance in getting-started.tsx
const gsInstall = gs.snippets.find((s) => s.platform === 'compose' && s.code.includes('dependencies'));
if (
  !gsInstall ||
  !gsInstall.code.includes('https://maven.pkg.github.com/dokdo2013/hana-ui') ||
  !gsInstall.code.includes('includeBuild(')
) {
  errors.push('getting-started.tsx: Compose installation snippet must show GitHub Packages maven repo URL and includeBuild(...)');
}

// 3. Parse native Kotlin & Swift declarations
const ktFiles = collectFiles(COMPOSE_DIR, '.kt');
const swiftFiles = collectFiles(APPLE_SRC_DIR, '.swift');
const ktDecls = parseKotlinDeclarations(ktFiles);
const swiftDecls = parseSwiftDeclarations(swiftFiles);

// 4. Scan all snippets for known broken patterns
const allSnippets = [...gs.snippets, ...patterns.snippets, ...components.snippets];
for (const snippet of allSnippets) {
  checkKnownBrokenPatterns(snippet, errors);
}

// 5. Strictly validate symbols and named parameters in getting-started.tsx, patterns/_native.ts, and mobile-macos.ts
const mobileMacosSnippets = components.snippets.filter((s) => s.file === 'mobile-macos.ts');
for (const snippet of [...gs.snippets, ...patterns.snippets, ...mobileMacosSnippets]) {
  validateCallsAgainstDecls(snippet, snippet.platform === 'compose' ? ktDecls : swiftDecls, errors);
}

if (errors.length > 0) {
  console.error(`verify-doc-snippets: ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

// 6. Optionally emit compilable smoke fixture files for CI
if (args.emitSmokeSwift || args.emitSmokeSwiftConsumer) {
  const { consumerSwift, testsSwift } = buildSwiftSmokeFiles(gs.snippets, patterns.data);
  if (args.emitSmokeSwift) {
    mkdirSync(dirname(args.emitSmokeSwift), { recursive: true });
    writeFileSync(args.emitSmokeSwift, testsSwift);
  }
  if (args.emitSmokeSwiftConsumer) {
    mkdirSync(dirname(args.emitSmokeSwiftConsumer), { recursive: true });
    writeFileSync(args.emitSmokeSwiftConsumer, consumerSwift);
  }
}

if (args.emitSmokeChatKotlin || args.emitSmokeChartsKotlin) {
  const { chatKotlin, chartsKotlin } = buildKotlinSmokeFiles(gs.snippets, patterns.data);
  if (args.emitSmokeChatKotlin) {
    mkdirSync(dirname(args.emitSmokeChatKotlin), { recursive: true });
    writeFileSync(args.emitSmokeChatKotlin, chatKotlin);
  }
  if (args.emitSmokeChartsKotlin) {
    mkdirSync(dirname(args.emitSmokeChartsKotlin), { recursive: true });
    writeFileSync(args.emitSmokeChartsKotlin, chartsKotlin);
  }
}

console.log(
  `verify-doc-snippets: OK (${gs.snippets.length} getting-started, ${patterns.snippets.length} pattern, ${components.snippets.length} component native snippets checked; ${ktDecls.symbols.size} Kotlin + ${swiftDecls.symbols.size} Swift symbols indexed)`,
);
