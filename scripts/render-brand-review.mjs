// Generate the exact SVG bodies and viewBoxes used by BrandIcon for the visual audit.
// Run after node packages/ui/scripts/build-icons.mjs (Node 24+).
import { brandIcons } from '../packages/ui/dist/web/icons.ts';
import { mkdirSync, writeFileSync } from 'node:fs';
const dir = process.argv[2] ?? 'artifacts/brand-review';
mkdirSync(dir, { recursive: true });
const rows = Object.entries(brandIcons).sort(([a], [b]) => a.localeCompare(b)).map(([id, brand]) => {
  const modes = [brand.color ?? brand.mono, brand.onDark ?? brand.color ?? brand.mono, brand.mono];
  const svgs = modes.map((body, i) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="76" height="76" viewBox="${brand.viewBox}" color="${i === 1 ? '#fafafa' : '#151515'}" fill="currentColor">${body.replaceAll('__HID__', `r${i}`)}</svg>`);
  return { id, title: brand.title, source: brand.source, svgs };
});
writeFileSync(`${dir}/render-input.json`, JSON.stringify(rows));
