import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

// Две страницы: портфолио (/) и демо веб-магазина SÉANCE (/seance/).
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL('./index.html', import.meta.url)),
        seance: fileURLToPath(new URL('./seance/index.html', import.meta.url)),
      },
    },
  },
});
