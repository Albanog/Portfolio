import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base: the build works on a root domain and on GitHub Pages subpaths.
export default defineConfig({ base: './', plugins: [react()] })
