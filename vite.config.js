import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Tailwind CSS v4 must be registered as a Vite plugin.
// Without this configuration, the utility classes in App.jsx are not generated,
// causing the navigation, typography, spacing, colours and image sizing to break.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
