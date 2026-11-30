import { defineConfig } from 'vite';

export default defineConfig({
  // Base path: change to '/repo-name/' if deploying to GitHub Pages subpath
  base: './',
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild',
  },
});
