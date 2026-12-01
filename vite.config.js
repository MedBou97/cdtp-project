// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    basicSsl(),
  ],
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: {
      // Proxies wss://<laptop-ip>:5173/ws -> ws://localhost:80 (or ESP32 IP)
      '/ws': {
        // target: 'ws://localhost:8080',
        target: 'ws://192.168.4.1:80',
        ws: true,
        changeOrigin: true,
      },
    },
  },
});