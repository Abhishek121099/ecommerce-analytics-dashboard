import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Basic Vite config for a React single-page dashboard
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});

