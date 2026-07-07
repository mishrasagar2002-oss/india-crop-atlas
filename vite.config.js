import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// India Crop Atlas — Vite configuration.
// Kept intentionally minimal so the project stays easy to build/eject.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false
  },
  build: {
    // Leaflet + GeoJSON payload is the biggest chunk; split it out so the
    // app shell loads fast and the map lazy-loads behind it.
    rollupOptions: {
      output: {
        manualChunks: {
          leaflet: ['leaflet', 'react-leaflet']
        }
      }
    }
  }
});
