import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,
    proxy: {
      "/api": {
        target: "https://technohacks-task-7-blogapp.onrender.com",
        changeOrigin: true
      }
    }
  }
})
