import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/rafid-portfolio/',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1000 },
  test: { environment: 'jsdom', globals: true },
});
