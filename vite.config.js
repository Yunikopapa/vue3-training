import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Vite の設定ファイル
// https://ja.vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    open: true // npm run dev でブラウザを自動で開く
  }
})
