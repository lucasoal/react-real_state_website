import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/react-real_state_website/',
  plugins: [react()],
  server: {
    host: true,
  },
})
