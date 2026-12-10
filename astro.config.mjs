// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://fauzanalfi.github.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
  redirects: {
    '/research': '/work',
    '/research/[slug]': '/work/[slug]',
    '/professional-projects': '/work',
    '/categories': '/blog',
    '/tags': '/blog',
    '/publications': '/work',
    '/teaching': '/work',
  },
});
