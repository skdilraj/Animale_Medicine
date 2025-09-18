import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  base:'./',
  plugins: [tailwindcss(),react()],
  server: {
    allowedHosts: [
     '433a-2409-40e1-10b0-4f41-ecaa-2b8-4d29-ae3a.ngrok-free.app'
    ]
  }
})
