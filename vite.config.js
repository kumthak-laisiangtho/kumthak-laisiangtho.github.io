import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages:
// - Repo named <user>.github.io  -> base must be '/'
// - Any other repo (project page) -> base must be '/<repo-name>/'
// Set VITE_BASE_PATH in GitHub Actions variables, or edit the fallback below.
// The included workflow calculates this automatically.
export default defineConfig({
  plugins: [vue()],
  base: process.env.VITE_BASE_PATH || '/',
})
