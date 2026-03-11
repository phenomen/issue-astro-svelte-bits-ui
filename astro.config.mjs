// @ts-check
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';

// https://astro.build/config
export default defineConfig({
  /* Does not fix the issue
  vite: {
    ssr: {
      noExternal: ['bits-ui']
    }
  },
  */
  integrations: [svelte()]
});