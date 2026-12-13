// Hana UI component contract manifest generator.
// Reads apps/docs/src/components/docs/*.ts, packages/ui/specs/platform-matrix.json and
// packages/ui/specs/native-components.json, then writes packages/ui/specs/components.json.
// Single source of truth for cross-platform component parity (Web / Compose / SwiftUI).
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const DOCS_DIR = join(ROOT, 'apps', 'docs', 'src', 'components', 'docs');
const OUT_DIR = join(ROOT, 'packages', 'ui', 'specs');
const MATRIX_FILE = join(OUT_DIR, 'platform-matrix.json');
const NATIVE_FILE = join(OUT_DIR, 'native-components.json');
const TIERS = ['core', 'mobile', 'web-desktop', 'macos'];
const PLATFORMS = ['web', 'compose', 'ios', 'macos'];
const SUPPORT = ['native', 'adapted', 'not-applicable'];

const MODULE_BY_CATEGORY = {
  Actions: 'core',
  Forms: 'core',
  Navigation: 'core',
  Layout: 'core',
  'Data Display': 'core',
  Feedback: 'core',
  Overlays: 'core',
  Chat: 'chat',
  Media: 'media',
};

const CHARTS_SLUGS = new Set(['chart', 'meter']);
const MEDIA_EXTRA_SLUGS = new Set(['lightbox']);
const ICON_SLUGS = new Set(['icon']);
const BRAND_ICON_SLUGS = new Set(['brand-icon']);

const fail = (message) => {
  console.error(`gen-component-manifest: ${message}`);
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

const toPascal = (slug) =>
  slug
    .split('-')
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join('');

const files = readdirSync(DOCS_DIR)
  .filter((f) => f.endsWith('.ts'))
  .sort();

const components = files.map((file) => {
  const src = readFileSync(join(DOCS_DIR, file), 'utf8');
  const slug = (src.match(/\bslug:\s*['"]([^'"]+)['"]/) ?? [])[1] ?? file.replace(/\.ts$/, '');
  const nameMatch = src.match(/^\s*name:\s*['"]([^'"]+)['"]/m);
  const name = nameMatch ? nameMatch[1] : toPascal(slug);
  const catMatch = src.match(/^\s*category:\s*['"]([^'"]+)['"]/m);
  const category = catMatch ? catMatch[1] : 'Unknown';
  const orderMatch = src.match(/^\s*order:\s*(\d+)/m);
  const order = orderMatch ? Number(orderMatch[1]) : null;
  const primitiveMatch = src.match(/^\s*primitive:\s*['"]([^'"]+)['"]/m);
  const primitive = primitiveMatch ? primitiveMatch[1] : null;

  let module = MODULE_BY_CATEGORY[category] ?? 'core';
  if (CHARTS_SLUGS.has(slug)) module = 'charts';
  else if (MEDIA_EXTRA_SLUGS.has(slug)) module = 'media';
  else if (ICON_SLUGS.has(slug)) module = 'icons';
  else if (BRAND_ICON_SLUGS.has(slug)) module = 'brand-icons';

  const nativeName = `H${toPascal(slug)}`;
  return {
    slug,
    name,
    nativeName,
    category,
    module,
    order,
    primitive,
  };
});

// Fail fast when a documented component has no platform matrix entry, and when the matrix
// describes a slug that no longer exists. Both mean the taxonomy drifted from the docs.
const matrix = readJson(MATRIX_FILE, 'platform-matrix.json');
const matrixSlugs = Object.keys(matrix.components ?? {});
if (matrixSlugs.length === 0) fail('platform-matrix.json has no components');
const docSlugs = new Set(components.map((c) => c.slug));

const missingFromMatrix = components.map((c) => c.slug).filter((s) => !(s in matrix.components));
if (missingFromMatrix.length > 0) {
  fail(`platform-matrix.json is missing ${missingFromMatrix.length} documented component(s): ${missingFromMatrix.join(', ')}`);
}
const staleInMatrix = matrixSlugs.filter((s) => !docSlugs.has(s));
if (staleInMatrix.length > 0) {
  fail(`platform-matrix.json lists ${staleInMatrix.length} unknown component(s): ${staleInMatrix.join(', ')}`);
}

for (const [slug, entry] of Object.entries(matrix.components)) {
  if (!TIERS.includes(entry.tier)) fail(`platform-matrix.json ${slug}: tier must be one of ${TIERS.join(', ')}`);
  for (const platform of PLATFORMS) {
    if (!SUPPORT.includes(entry.platforms?.[platform])) {
      fail(`platform-matrix.json ${slug}: platforms.${platform} must be one of ${SUPPORT.join(', ')}`);
    }
  }
  const notApplicable = PLATFORMS.filter((platform) => entry.platforms[platform] === 'not-applicable');
  const hasEquivalents = Array.isArray(entry.equivalents) && entry.equivalents.length > 0;
  if (notApplicable.length > 0 && !hasEquivalents && !entry.notes) {
    fail(`platform-matrix.json ${slug}: not-applicable on ${notApplicable.join(', ')} needs equivalents or notes`);
  }
  const foreign = (entry.equivalents ?? []).filter((s) => !docSlugs.has(s));
  if (foreign.length > 0) fail(`platform-matrix.json ${slug}: equivalents point at unknown component(s) ${foreign.join(', ')}`);
  if (typeof entry.notes === 'string' && entry.notes.includes('\u2014')) fail(`platform-matrix.json ${slug}: notes contain an em dash`);
}

// Native-only components: no Web counterpart, so they are listed separately and skipped by the
// Web export check. They still need a platform that actually supports them.
const nativeRegistry = readJson(NATIVE_FILE, 'native-components.json');
const nativeComponents = Array.isArray(nativeRegistry.components) ? nativeRegistry.components : fail('native-components.json: components must be an array');
const nativeSlugs = new Set();
for (const entry of nativeComponents) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(entry.slug ?? '')) fail(`native-components.json: bad slug ${JSON.stringify(entry.slug)}`);
  if (nativeSlugs.has(entry.slug) || docSlugs.has(entry.slug)) fail(`native-components.json: duplicate slug ${entry.slug}`);
  nativeSlugs.add(entry.slug);
  const supported = Object.entries(entry.platforms ?? {}).filter(([, v]) => v === 'native' || v === 'adapted');
  if (supported.length === 0) fail(`native-components.json ${entry.slug}: needs at least one supported platform`);
  for (const [platform, value] of Object.entries(entry.platforms ?? {})) {
    if (!['compose', 'ios', 'macos'].includes(platform)) fail(`native-components.json ${entry.slug}: unsupported platform ${platform}`);
    if (value !== 'native' && value !== 'adapted') fail(`native-components.json ${entry.slug}: platforms.${platform} must be native or adapted`);
  }
  if (entry.platforms?.web != null) fail(`native-components.json ${entry.slug}: native-only components must not declare web`);
}

for (const c of components) {
  const entry = matrix.components[c.slug];
  // key order: slug, name, nativeName, category, module, order, primitive, tier, platforms, equivalents, notes
  c.tier = entry.tier;
  c.platforms = PLATFORMS.reduce((acc, platform) => ({ ...acc, [platform]: entry.platforms[platform] }), {});
  if (Array.isArray(entry.equivalents) && entry.equivalents.length > 0) c.equivalents = entry.equivalents;
  c.notes = entry.notes;
}

// Ensure deterministic, unique order values across all components (tie-break by slug).
const usedOrders = new Set();
const byPriority = [...components].sort(
  (a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER) || a.slug.localeCompare(b.slug),
);
let nextFallbackOrder = 1000;
for (const c of byPriority) {
  let candidate = c.order;
  if (candidate === null) {
    while (usedOrders.has(nextFallbackOrder)) nextFallbackOrder += 1;
    candidate = nextFallbackOrder;
  } else {
    while (usedOrders.has(candidate)) candidate += 1;
  }
  c.order = candidate;
  usedOrders.add(candidate);
}
components.sort((a, b) => a.slug.localeCompare(b.slug));

mkdirSync(OUT_DIR, { recursive: true });
const byModule = {};
const byTier = Object.fromEntries(TIERS.map((t) => [t, 0]));
const byPlatform = Object.fromEntries(PLATFORMS.map((p) => [p, Object.fromEntries(SUPPORT.map((s) => [s, 0]))]));
for (const c of components) {
  byModule[c.module] = (byModule[c.module] ?? 0) + 1;
  byTier[c.tier] += 1;
  for (const platform of PLATFORMS) byPlatform[platform][c.platforms[platform]] += 1;
}

writeFileSync(
  join(OUT_DIR, 'components.json'),
  JSON.stringify(
    {
      $description:
        'Hana UI cross-platform component manifest. Generated by scripts/gen-component-manifest.mjs from apps/docs/src/components/docs, packages/ui/specs/platform-matrix.json and packages/ui/specs/native-components.json.',
      count: components.length,
      byModule,
      byTier,
      byPlatform,
      nativeCount: nativeComponents.length,
      components,
    },
    null,
    2,
  ) + '\n',
);

const tierText = TIERS.map((t) => `${t} ${byTier[t]}`).join(', ');
const platformText = PLATFORMS.map(
  (p) => `${p} native ${byPlatform[p].native} adapted ${byPlatform[p].adapted} not-applicable ${byPlatform[p]['not-applicable']}`,
).join(' | ');
console.log(`manifest: ${components.length} components → packages/ui/specs/components.json`);
console.log(`  byModule: ${JSON.stringify(byModule)}`);
console.log(`  byTier: ${tierText}`);
console.log(`  byPlatform: ${platformText}`);
