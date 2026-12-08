import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Le dock de développement recouvre la navigation sur mobile.
  devtools: false,
  plugins: [react()],
})
