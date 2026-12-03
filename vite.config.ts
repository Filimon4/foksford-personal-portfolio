import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // GitHub Pages отдаёт сайт из подкаталога с именем репозитория
  base: '/foksford-personal-portfolio/',
  plugins: [react(), tailwindcss()],
})
