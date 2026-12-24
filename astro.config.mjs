// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Change this if the Cloudflare Pages project gets a different name or a custom domain
  site: 'https://baworntatt.pages.dev',
  vite: {
    plugins: [tailwindcss()],
  },
});
