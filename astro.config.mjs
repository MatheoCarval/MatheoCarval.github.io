import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://matheocarval.github.io',
  // The pro version used to live at /pro/: old links land on the root.
  redirects: {
    '/pro': '/',
    '/pro/fr': '/fr/',
  },
  integrations: [
    // The pixel version stays online at /pixel/ but is not listed anywhere.
    sitemap({ filter: (page) => !page.includes('/pixel/') && !page.includes('/pro/') }),
    icon(),
  ],
});
