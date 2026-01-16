import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// For GitHub Pages: Replace 'arnav-patel-portfolio' with your actual repository name
// If deploying to root domain, set base to '/'
const repositoryName = 'arnav-patel-portfolio' // Change this to your repo name

export default defineConfig({
  base: process.env.NODE_ENV === 'production' ? `/${repositoryName}/` : '/',
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})
