import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // 상대 경로로 빌드해서 어느 주소(루트·하위 경로)에 올려도 동작하게
  base: './',
})
