import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE_CONFIG } from './src/config/site.ts';

export default defineConfig({
  site: SITE_CONFIG.siteUrl,
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          es: 'es',
          hi: 'hi',
          ar: 'ar',
          fr: 'fr',
          pt: 'pt',
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'hi', 'ar', 'fr', 'pt'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
