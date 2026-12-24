// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Change this if the Cloudflare project gets a different name or a custom domain
  site: 'https://baworntatt.baworntatt-t.workers.dev',
  vite: {
    plugins: [tailwindcss()],
  },
});
