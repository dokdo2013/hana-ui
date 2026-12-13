// Platform-aware public API parity gate for Hana UI.
//
// Replaces the old naive "84/84 symbol name found somewhere" regex check. For every component the
// platform matrix says the platform realizes (native or adapted), this gate verifies that the
// platform package actually exposes a public symbol. Platforms marked not-applicable are skipped,
// but they must carry equivalents or notes so the taxonomy stays honest.
//
// Checks:
//   1. Web        packages/ui-react/src/index.ts recursive public re-exports
//   2. Compose    non-test, non-private Kotlin declarations under packages/ui-compose
//   3. Apple      non-test, non-private Swift declarations under packages/ui-apple/Sources
//   4. Docs       apps/docs/src/components/native entry for every Compose/Apple component
//   5. Rationale  equivalents or notes for every not-applicable platform
//   6. Hygeine    no em dashes in the native reference docs
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const SPECS = join(ROOT, 'packages', 'ui', 'specs');
const PLATFORMS = ['web', 'compose', 'ios', 'macos'];
const TIERS = ['core', 'mobile', 'web-desktop', 'macos'];
const SUPPORT = ['native', 'adapted', 'not-applicable'];
const SUPPORTED = new Set(['native', 'adapted']);

const fail = (message) => {
  console.error(`platform-parity: ${message}`);
  process.exit(1);
};

const readJson = (path, label) => {
  if (!existsSync(path)) fail(`${label} not found at ${path}`);
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (e) {
    return fail(`${label} is not valid JSON: ${e.message}`);
  }
};

const manifest = readJson(join(SPECS, 'components.json'), 'components.json');
const matrix = readJson(join(SPECS, 'platform-matrix.json'), 'platform-matrix.json');
const nativeRegistry = readJson(join(SPECS, 'native-components.json'), 'native-components.json');

const components = Array.isArray(manifest.components) ? manifest.components : fail('components.json: components must be an array');
if (components.length === 0) fail('components.json has no components');
if (components.length !== manifest.count) fail(`components.json count ${manifest.count} does not match ${components.length} entries`);
if (components.length !== Object.keys(matrix.components ?? {}).length) {
  fail(`components.json has ${components.length} entries but platform-matrix.json has ${Object.keys(matrix.components ?? {}).length}`);
}

const errors = [];
const warnings = [];
const sourceCache = new Map();

// Test, build and vendor directories never count as public API sources.
const IGNORED_DIRS = new Set(['build', '.gradle', '.build', 'Tests', 'test', 'androidTest', 'node_modules', '.git', 'Resources', 'Lint']);
const isTestFile = (path) => /(?:^|\/)(?:Tests?|androidTest)\//.test(path) || /Tests?\.(?:kt|swift)$/.test(path);

function collectSources(dir, ext, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (IGNORED_DIRS.has(entry.name)) continue;
      collectSources(path, ext, out);
    } else if (entry.name.endsWith(ext) && !isTestFile(path)) {
      out.push({ path, text: readFileSync(path, 'utf8') });
    }
  }
  return out;
}

const composeSources = collectSources(join(ROOT, 'packages', 'ui-compose'), '.kt');
const appleSources = collectSources(join(ROOT, 'packages', 'ui-apple', 'Sources'), '.swift');
if (composeSources.length === 0) fail('no Kotlin sources found under packages/ui-compose');
if (appleSources.length === 0) fail('no Swift sources found under packages/ui-apple/Sources');

// Package sources are concatenated per platform. A declaration only counts when it is public and
// not private or internal, which is why the regexes anchor on the line start.
const composeText = composeSources.map((s) => s.text).join('\n');
const appleText = appleSources.map((s) => s.text).join('\n');

const toPascal = (slug) =>
  slug
    .split('-')
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join('');

/** React export names for a slug. Mostly PascalCase of the slug; the chart and toast families differ. */
const WEB_EXPORT_OVERRIDES = {
  chart: ['LineChart', 'BarChart'],
  toast: ['ToastProvider', 'toast', 'useToast'],
};

const pad = (s, n) => String(s).padEnd(n);

// 1. Web exports. Resolve strictly from packages/ui-react/src/index.ts and recursively follow
// `export * from '...'` and `export { ... } from '...'` so internal unexported files never count.
const webEntry = join(ROOT, 'packages', 'ui-react', 'src', 'index.ts');
if (!existsSync(webEntry)) fail(`Web entrypoint missing at ${relative(ROOT, webEntry)}`);

const resolveTsModule = (fromFile, specifier) => {
  if (!specifier.startsWith('./') && !specifier.startsWith('../')) return null;
  const base = resolve(dirname(fromFile), specifier);
  const candidates = [base, `${base}.ts`, `${base}.tsx`, join(base, 'index.ts'), join(base, 'index.tsx')];
  for (const candidate of candidates) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return null;
};

const webModuleCache = new Map();
const collectModuleExports = (filePath, stack = new Set()) => {
  if (webModuleCache.has(filePath)) return webModuleCache.get(filePath);
  if (stack.has(filePath)) return new Set();
  stack.add(filePath);

  const exported = new Set();
  const text = readFileSync(filePath, 'utf8');

  for (const m of text.matchAll(/export\s+(?:declare\s+)?(?:const|function|class|enum)\s+([A-Za-z_$][\w$]*)/g)) {
    exported.add(m[1]);
  }
  for (const m of text.matchAll(/export\s+\*\s+from\s+['"]([^'"]+)['"]/g)) {
    const target = resolveTsModule(filePath, m[1]);
    if (!target) {
      errors.push(`${relative(ROOT, filePath)}: unresolved re-export ${m[1]}`);
      continue;
    }
    for (const name of collectModuleExports(target, stack)) exported.add(name);
  }
  for (const m of text.matchAll(/export\s+(?!type\s*\{)\{([^}]+)\}(?:\s*from\s*['"]([^'"]+)['"])?/g)) {
    const fromSpec = m[2];
    let targetExports = null;
    if (fromSpec) {
      const target = resolveTsModule(filePath, fromSpec);
      if (!target) {
        errors.push(`${relative(ROOT, filePath)}: unresolved re-export ${fromSpec}`);
        continue;
      }
      targetExports = collectModuleExports(target, stack);
    }
    for (const part of m[1].split(',')) {
      const trimmed = part.trim();
      if (!trimmed || /^type\s+/.test(trimmed)) continue;
      const [origRaw, aliasRaw] = trimmed.split(/\s+as\s+/);
      const orig = origRaw.trim();
      const alias = (aliasRaw ?? origRaw).trim();
      if (!/^[A-Za-z_$][\w$]*$/.test(alias)) continue;
      if (targetExports && orig !== 'default' && !targetExports.has(orig)) {
        errors.push(`${relative(ROOT, filePath)}: re-exported symbol ${orig} not found in ${fromSpec}`);
        continue;
      }
      exported.add(alias);
    }
  }

  stack.delete(filePath);
  webModuleCache.set(filePath, exported);
  return exported;
};

const webExports = collectModuleExports(webEntry);

// 2. Compose public declarations. Matches fun, class, interface, object and enum class with any of
// the usual Kotlin modifiers in front (public, open, abstract, sealed, data, value, enum, annotation).
// private and internal declarations are excluded by the visibility check below.
const KT_MODIFIERS = '(?:public|open|abstract|sealed|data|value|enum|annotation|fun|inner|companion)[ \\t]+';
const KT_DECL = '(?:fun|class|interface|object)';
const composeDeclaration = (symbol) =>
  new RegExp(`(?:^|\\n)[ \\t]*(?:${KT_MODIFIERS}){0,5}${KT_DECL}[ \\t]+(?:<[^>]*>[ \\t]*)?${symbol}\\b`);
const composeHidden = (symbol) =>
  new RegExp(`(?:^|\\n)[ \\t]*(?:private|internal)[ \\t]+(?:[\\w.]+[ \\t]+){0,5}${KT_DECL}[ \\t]+(?:<[^>]*>[ \\t]*)?${symbol}\\b`);

// 3. Apple public declarations. SwiftUI components are structs; a few are funcs (view modifiers)
// and enums. Only `public` declarations count.
const appleDeclaration = (symbol) =>
  new RegExp(`(?:^|\\n)[ \\t]*(?:@[\\w.]+(?:\\([^)]*\\))?[ \\t]+)*public[ \\t]+(?:final[ \\t]+)?(?:struct|class|enum|actor|func|var|let)[ \\t]+${symbol}\\b`);
const appleHidden = (symbol) =>
  new RegExp(`(?:^|\\n)[ \\t]*(?:private|fileprivate|internal)[ \\t]+(?:final[ \\t]+)?(?:struct|class|enum|actor|func|var|let)[ \\t]+${symbol}\\b`);

/** Candidate public symbol names for a component on Compose and Apple. */
const nativeSymbols = (slug, registryEntry) => {
  if (registryEntry?.symbols?.length) return registryEntry.symbols;
  const base = `H${toPascal(slug)}`;
  // Chart ships as line and bar variants, and the umbrella HChart.
  if (slug === 'chart') return ['HChart', 'HLineChart', 'HBarChart'];
  // Field ships HField and HFieldset; toast ships a host plus a remember state holder.
  if (slug === 'toast') return ['toast', 'HToast', 'HToastHost', 'HToastManager'];
  if (slug === 'field') return ['HField', 'HFieldset'];
  return [base];
};

const has = (text, regexes) => regexes.some((re) => re.test(text));

// 4. Native reference docs. One entry per documented component that a native platform supports.
const nativeDocsDir = join(ROOT, 'apps', 'docs', 'src', 'components', 'native');
if (!existsSync(nativeDocsDir)) fail(`native docs directory missing at ${relative(ROOT, nativeDocsDir)}`);
const nativeDocsFiles = readdirSync(nativeDocsDir)
  .filter((f) => f.endsWith('.ts') && f !== 'index.ts')
  .map((f) => ({ file: f, text: readFileSync(join(nativeDocsDir, f), 'utf8') }));
if (nativeDocsFiles.length === 0) fail('no native reference docs found');
const nativeDocsText = nativeDocsFiles.map((x) => x.text).join('\n');
const hasNativeDoc = (slug) => new RegExp(`(?:^|\\n)[ \\t]*['"]?${slug.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&')}['"]?[ \\t]*:[ \\t]*\\{`).test(nativeDocsText);

for (const { file, text } of nativeDocsFiles) {
  if (text.includes('\u2014')) errors.push(`docs/native/${file}: contains a forbidden em dash`);
}

// 5. and 6. Walk every component and check only the platforms the matrix claims.
const stats = {
  total: components.length,
  byTier: Object.fromEntries(TIERS.map((t) => [t, 0])),
  byPlatform: Object.fromEntries(PLATFORMS.map((p) => [p, Object.fromEntries(SUPPORT.map((s) => [s, 0]))])),
  verified: Object.fromEntries(PLATFORMS.map((p) => [p, 0])),
  notApplicableWithoutRationale: 0,
  docs: 0,
};

const nativeRegistryBySlug = Object.fromEntries((nativeRegistry.components ?? []).map((c) => [c.slug, c]));

const checkSymbols = (platform, slug, symbols) => {
  const [text, declaration, hidden] =
    platform === 'compose' ? [composeText, composeDeclaration, composeHidden] : [appleText, appleDeclaration, appleHidden];
  const found = symbols.filter((symbol) => {
    if (has(text, [hidden(symbol)]) && !has(text, [declaration(symbol)])) return false;
    return has(text, [declaration(symbol)]);
  });
  return found;
};

const platformLabel = { compose: 'Android Compose', ios: 'iOS SwiftUI', macos: 'macOS SwiftUI' };

for (const component of components) {
  const slug = component.slug;
  const matrixEntry = matrix.components[slug];
  if (!matrixEntry) {
    errors.push(`${slug}: missing from platform-matrix.json`);
    continue;
  }

  const tier = matrixEntry.tier;
  if (!TIERS.includes(tier)) {
    errors.push(`${slug}: invalid tier ${JSON.stringify(tier)} in platform-matrix.json`);
    continue;
  }
  stats.byTier[tier] += 1;

  const platforms = matrixEntry.platforms ?? {};
  for (const platform of PLATFORMS) {
    const value = platforms[platform];
    if (!SUPPORT.includes(value)) {
      errors.push(`${slug}: platforms.${platform} is ${JSON.stringify(value)}, expected one of ${SUPPORT.join(', ')}`);
      continue;
    }
    stats.byPlatform[platform][value] += 1;
  }

  const notApplicable = PLATFORMS.filter((platform) => platforms[platform] === 'not-applicable');
  const equivalents = Array.isArray(matrixEntry.equivalents) ? matrixEntry.equivalents : [];
  const hasRationale = equivalents.length > 0 || (typeof matrixEntry.notes === 'string' && matrixEntry.notes.trim().length > 0);
  if (notApplicable.length > 0 && !hasRationale) {
    stats.notApplicableWithoutRationale += 1;
    errors.push(`${slug}: not-applicable on ${notApplicable.join(', ')} without equivalents or notes`);
  }
  const adaptedOrMissing = PLATFORMS.filter((platform) => platforms[platform] === 'not-applicable' || platforms[platform] === 'adapted');
  for (const target of equivalents) {
    const targetComponent = components.find((c) => c.slug === target);
    const targetMatrix = matrix.components[target];
    if (!targetComponent || !targetMatrix) {
      errors.push(`${slug}: equivalents point at unknown component ${target}`);
      continue;
    }
    for (const platform of adaptedOrMissing) {
      const targetSupport = targetMatrix.platforms?.[platform];
      if (!SUPPORTED.has(targetSupport)) {
        errors.push(`${slug}: equivalent ${target} is not supported on ${platform} (${targetSupport})`);
      }
    }
  }

  // The generated manifest must carry the taxonomy through unchanged, otherwise consumers read a
  // different story than the gate checked.
  if (component.tier !== tier) errors.push(`${slug}: components.json tier ${JSON.stringify(component.tier)} does not match platform-matrix.json`);
  const platformsInManifest = component.platforms ?? {};
  for (const platform of PLATFORMS) {
    if (platformsInManifest[platform] !== platforms[platform]) {
      errors.push(`${slug}: components.json platforms.${platform} ${JSON.stringify(platformsInManifest[platform])} does not match platform-matrix.json ${JSON.stringify(platforms[platform])}. Run node scripts/gen-component-manifest.mjs`);
    }
  }

  // 1. Web
  if (SUPPORTED.has(platforms.web)) {
    const expected = WEB_EXPORT_OVERRIDES[slug] ?? [toPascal(slug)];
    const found = expected.filter((name) => webExports.has(name));
    if (found.length === 0) {
      errors.push(`${slug}: Web export missing (expected ${expected.join(' or ')} exported from packages/ui-react/src/index.ts)`);
    } else {
      stats.verified.web += 1;
    }
  }

  // 2. Compose, 3. Apple. Native-only registry entries supply their own symbol list.
  for (const platform of ['compose', 'ios', 'macos']) {
    if (!SUPPORTED.has(platforms[platform])) continue;
    const symbols = nativeSymbols(slug, nativeRegistryBySlug[slug]);
    const found = checkSymbols(platform === 'compose' ? 'compose' : 'apple', slug, symbols);
    if (found.length === 0) {
      errors.push(`${slug}: ${platformLabel[platform]} public declaration missing (expected ${symbols.join(' or ')}, ignoring private, internal and test sources)`);
    } else {
      stats.verified[platform] += 1;
    }
  }

  // 4. Docs. Every component a native platform realizes needs a reference entry. A platform that is
  // not-applicable everywhere has no native API to document.
  const nativeSupport = ['compose', 'ios', 'macos'].filter((platform) => SUPPORTED.has(platforms[platform]));
  if (nativeSupport.length > 0 && !hasNativeDoc(slug)) {
    errors.push(`${slug}: apps/docs/src/components/native is missing an entry (native support: ${nativeSupport.join(', ')})`);
  } else if (nativeSupport.length > 0) {
    stats.docs += 1;
  }
}

// Native-only components: declared in native-components.json, have no Web counterpart. Verify the
// platform declarations exist and that they never claim Web support.
for (const entry of nativeRegistry.components ?? []) {
  const slug = entry.slug;
  if (components.some((c) => c.slug === slug)) errors.push(`native-components.json ${slug}: duplicate of a Web component in components.json`);
  if (!Array.isArray(entry.symbols) || entry.symbols.length === 0) {
    errors.push(`native-components.json ${slug}: symbols must be a non-empty array`);
    continue;
  }
  for (const [platform, value] of Object.entries(entry.platforms ?? {})) {
    if (!SUPPORTED.has(value)) continue;
    const found = checkSymbols(platform === 'compose' ? 'compose' : 'apple', slug, entry.symbols);
    if (found.length === 0) {
      errors.push(`native-only ${slug}: ${platformLabel[platform]} public declaration missing (expected ${entry.symbols.join(' or ')})`);
    }
  }
}

if (errors.length > 0) {
  console.error(`platform-parity: ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

const tierText = TIERS.map((t) => `${t} ${stats.byTier[t]}`).join('  ');
const platformText = PLATFORMS.map(
  (p) => `  ${pad(p, 8)} native ${pad(stats.byPlatform[p].native, 3)} adapted ${pad(stats.byPlatform[p].adapted, 3)} not-applicable ${stats.byPlatform[p]['not-applicable']}`,
).join('\n');
const verifiedText = PLATFORMS.map((p) => `${p} ${stats.verified[p]}`).join(', ');

console.log('platform-parity: OK');
console.log(`  components ${stats.total} (native-only registry ${(nativeRegistry.components ?? []).length})`);
console.log(`  by tier: ${tierText}`);
console.log('  by platform (native / adapted / not-applicable):');
console.log(platformText);
console.log(`  verified public API: ${verifiedText}, docs ${stats.docs} entries, 0 em dashes`);
if (warnings.length > 0) for (const w of warnings) console.warn(`  warn: ${w}`);
