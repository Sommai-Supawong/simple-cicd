import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/simple-cicd/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
  },
})
