// 시험용: 이 패키지 자신을 이름으로 가져오도록 빌드 결과(dist)를 가리킨다. 앱 레포에서는 별칭이 필요 없다.
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  root: import.meta.dirname,
  base: './',
  // React·Hana UI가 두 벌 들어가면 훅이 깨진다: 앱과 같은 한 벌만 쓴다.
  resolve: { dedupe: ['react', 'react-dom', '@dokdo2013/hana-ui-react'], alias: { '@dokdo2013/hana-ui-sian': fileURLToPath(new URL('../../dist/index.js', import.meta.url)) } },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2022',
    rolldownOptions: {
      onwarn(warning, defaultHandler) {
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE') return;
        defaultHandler(warning);
      },
    },
  },
});
