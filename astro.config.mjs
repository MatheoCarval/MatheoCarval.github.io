import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

// Set `site` to your final URL once deployed (GitHub Pages, Netlify, Cloudflare Pages…).
export default defineConfig({
  site: 'https://matheocarval.github.io',
  integrations: [sitemap(), icon()],
});
