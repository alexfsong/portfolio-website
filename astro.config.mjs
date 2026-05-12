import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
// import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://portfolio.195-201-99-206.sslip.io',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    mdx(),
    // sitemap(), // enable post-launch once canonical site URL is set
  ],
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
});
