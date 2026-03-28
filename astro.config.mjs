// @ts-check
import { defineConfig } from 'astro/config';

import tailwind from '@astrojs/tailwind';

import sitemap from '@astrojs/sitemap';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  output: "server",
  site: "https://ongmespo.com",
  integrations: [tailwind(), sitemap(), react()],
});