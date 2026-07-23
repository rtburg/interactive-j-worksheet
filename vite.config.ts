import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/interactive-j-worksheet/',
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
