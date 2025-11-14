import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // IMPORTANT: Set this to your repository name
  // For example, if your repository is https://github.com/user/my-app,
  // then base should be '/my-app/'
  base: '/math-sprint-game/',
})
