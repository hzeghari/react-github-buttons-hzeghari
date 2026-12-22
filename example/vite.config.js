import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages publishes this demo under the path in package.json "homepage".
const pagesBase = '/react-github-buttons/';

export default defineConfig(({ command }) => ({
  plugins: [
    react({
      jsxRuntime: 'classic',
    }),
  ],
  base: command === 'build' ? pagesBase : '/',
  build: {
    outDir: 'build',
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    fs: {
      allow: ['..'],
    },
  },
}));
