// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// GitHub Pages pregled: statička verzija na https://zeljko012.github.io/portfolio/ (bez kontakt API-ja).
const PAGES = process.env.GITHUB_PAGES === '1';

// PLACEHOLDER: zameni pravim domenom kad ga kupiš (npr. https://zeljkoprovic.com).
const SITE = PAGES ? 'https://zeljko012.github.io' : (process.env.SITE_URL ?? 'https://zeljkoprovic.vercel.app');

export default defineConfig({
  site: SITE,
  base: PAGES ? '/portfolio' : undefined,
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  vite: { plugins: [tailwindcss()] },
  adapter: PAGES ? undefined : vercel(),
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/api/'),
      i18n: { defaultLocale: 'sr', locales: { sr: 'sr-RS', en: 'en-US' } },
    }),
  ],
});
