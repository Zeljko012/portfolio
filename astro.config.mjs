// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// PLACEHOLDER: zameni pravim domenom kad ga kupiš (npr. https://zeljkoprovic.com).
const SITE = process.env.SITE_URL ?? 'https://zeljkoprovic.vercel.app';

export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
  adapter: vercel(),
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/api/'),
      i18n: { defaultLocale: 'sr', locales: { sr: 'sr-RS', en: 'en-US' } },
    }),
  ],
});
