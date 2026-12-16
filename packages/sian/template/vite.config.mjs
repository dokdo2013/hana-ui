// 시안 앱 빌드. 실제 앱의 vite 설정(플러그인·별칭)이 있으면 같게 맞춘다. 결과는 dist/(hana-sian shot이 찍는다).
import { defineConfig } from 'vite';

export default defineConfig({
  root: import.meta.dirname,
  base: './',
  // React·Hana UI가 두 벌 들어가면 훅이 깨진다: 앱과 같은 한 벌만 쓴다.
  resolve: { dedupe: ['react', 'react-dom', '@dokdo2013/hana-ui-react'] },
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
