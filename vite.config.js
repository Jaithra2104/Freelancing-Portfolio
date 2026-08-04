import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Code splitting for optimal loading
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-dom') || id.includes('react')) {
              return 'vendor';
            }
            if (id.includes('framer-motion')) {
              return 'animations';
            }
            if (id.includes('react-icons')) {
              return 'icons';
            }
          }
        },
      },
    },
    // Modern browser target for smaller bundles
    target: 'es2020',
    // CSS minification
    cssMinify: true,
    // Increase chunk size warning limit
    chunkSizeWarningLimit: 600,
  },
})
