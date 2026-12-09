import { defineConfig } from 'vite';

const base =
  process.env.VITE_BASE ??
  (process.env.GITHUB_ACTIONS ? '/hjdodge/' : './');

export default defineConfig({
  base,
  build: {
    target: 'es2022',
    outDir: 'dist',
    sourcemap: false,
  },
});
