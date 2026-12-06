import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Docker上のコンテナ内でHMR（自動リロード）が効くようにhost/pollingを設定
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
    watch: {
      usePolling: true,
    },
  },
})
