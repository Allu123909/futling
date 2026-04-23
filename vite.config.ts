import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    // pdf.js uses dynamic imports; exclude from pre-bundling
    exclude: ['pdfjs-dist'],
  },
})
