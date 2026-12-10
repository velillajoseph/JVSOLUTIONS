import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  // The UI SDK packages ship ESM that must be bundled into the server render too.
  ssr: { noExternal: [/^@ui-sdk\//, /^@hugeicons\//, /^@fontsource/] },
})
