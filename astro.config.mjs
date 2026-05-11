// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: cloudflare({
    imageService: 'cloudflare-binding',
  }),
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp'
    },
  },
  devToolbar: {
    enabled: false,
  },
  prefetch: true,

  site: 'https://playersclub.crnacura.workers.dev/',

  integrations: [sitemap()],
//  experimental: {
//    svg: true,
//  },
});
