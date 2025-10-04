import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://7-dadak-dr-dracut.online',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      },
      '/n8n-proxy': {
        target: 'https://n8n.ipraful.online',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/n8n-proxy/, '')
      }
    }
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
