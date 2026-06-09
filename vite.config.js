import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base must match the GitHub Pages project path: isglobal-brge.github.io/DataSHIELD-BRGE/
export default defineConfig({
  base: '/DataSHIELD-BRGE/',
  plugins: [react(), tailwindcss()],
})
