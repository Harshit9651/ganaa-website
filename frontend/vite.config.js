// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vitejs.dev/config/
// export default defineConfig({
//   plugins: [react()],
//   server: {
//     host: 'localhost',
//     port: 5173,
//     hmr: {
//       protocol: 'ws',
//       host: 'localhost',
//       port: 5173,
//     },
//   },
//   build: {
//     outDir: 'dist', // tells Vite to output production files here
//   },
// })

// frontend/vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://ganaa-website.vercel.app',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})