import { defineConfig } from 'vitest/config';

// GitHub Pages 주소: https://ryuay-web.github.io/ryuay-web-eirumare/
export default defineConfig({
  base: '/ryuay-web-eirumare/',
  build: { outDir: 'dist', assetsInlineLimit: 0, chunkSizeWarningLimit: 2000 },
  test: { include: ['tests/**/*.test.ts'] },
});
