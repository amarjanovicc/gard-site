// @ts-check
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gard-site.vercel.app',
  vite: { plugins: [tailwindcss()] },
});
