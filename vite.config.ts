import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.VITE_BASE || './',
  build: {
    chunkSizeWarningLimit: 650,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) {
            return 'three-vendor';
          }
          if (id.includes('node_modules/postprocessing') || id.includes('node_modules/n8ao')) {
            return 'postfx-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
