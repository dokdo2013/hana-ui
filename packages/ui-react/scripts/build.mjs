// @dokdo2013/hana-ui-react 패키지 빌드: ESM 모듈(dist/**/*.js) + 타입 선언(dist/**/*.d.ts)
import { readFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { build } from 'vite';

const pkgDir = join(import.meta.dirname, '..');
const rootDir = join(pkgDir, '..', '..');
const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));

const deps = [
  ...Object.keys(pkg.dependencies ?? {}),
  ...Object.keys(pkg.peerDependencies ?? {}),
];
const external = deps.map((d) => new RegExp(`^${d.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|/)`));

rmSync(join(pkgDir, 'dist'), { recursive: true, force: true });

await build({
  configFile: false,
  logLevel: 'warn',
  root: pkgDir,
  esbuild: { jsx: 'automatic' },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    minify: false,
    sourcemap: false,
    lib: {
      entry: join(pkgDir, 'src', 'index.ts'),
      formats: ['es'],
    },
    rolldownOptions: {
      external,
      output: {
        preserveModules: true,
        preserveModulesRoot: join(pkgDir, 'src'),
        entryFileNames: '[name].js',
        chunkFileNames: '[name].js',
      },
    },
  },
});

const tscBin = join(rootDir, 'node_modules', '.bin', 'tsc');
execFileSync(tscBin, ['-p', join(pkgDir, 'tsconfig.build.json')], { stdio: 'inherit' });
console.log('ui-react build complete → dist/*.js + dist/*.d.ts');
