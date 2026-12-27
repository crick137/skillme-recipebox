import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the built site works from GitHub Pages
// (https://crick137.github.io/skillme-recipebox/) and any sub-path.
export default defineConfig({
  plugins: [react()],
  base: './',
});
