import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/mygene': {
        target: 'https://mygene.info',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/mygene/, ''),
      },
      '/api/ensembl': {
        target: 'https://rest.ensembl.org',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/ensembl/, ''),
      },
      '/api/myvariant': {
        target: 'https://myvariant.info',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/myvariant/, ''),
      },
    },
  },
});
