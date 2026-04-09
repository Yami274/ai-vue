import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
<<<<<<< HEAD
  // 核心配置：开启 SourceMap
  build: {
    sourcemap: true
  },
  server: {
    sourcemap: true,
=======
  server: {
>>>>>>> f6542e7 (first-version)
    proxy: {
      '/api': {
        target: 'http://159.75.169.224:1235',
        changeOrigin: true
      }
    }
  }
})
